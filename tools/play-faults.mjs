// The 12 faults, by hand: it starts when the night says; its effect on the night can be read in the state; E held with the feet
// still for the fix's time ends it; moving the feet breaks the hold; the job sheet on the tablet shows it open and then done.
// What should happen is taken from kit/02-SUBJECT.md ("12 faults ... Each changes the night until fixed. Each fix is done with
// one hand ... and takes 2 to 8 s"), kit/09 line 7, data/map.json (each fault's place, hold time and effect) and
// config/rules.json (jobs), not from the game's code.
//
// Which fault breaks depends on the seed and on where the player stands when its time comes, so each fault has a night of its
// own in which it is the FIRST to break, found in Node (out/play.json, seeds.firstFault; tools/play-seeds.mjs): the player
// stays at the start desk, or for the four faults of the front wing is stood with `put` at the Plant room's breaker.
//   starts        the fault that breaks is this one, at the second the search said, and the step's list has `fault starts` for it
//   effect        the state's `effects` has what the map says this fault does; for the five faults the kit says pull a
//                 creature (J2, J5, J6, J7, J8) `effects.pull` names each creature the kit names, with rooms
//   job sheet     the tablet is lifted and its words are read from the picture (with `tesseract`, if the machine has it; else UNKNOWN)
//   feet break    stood at the fault with `put`; E held until the state says the fault is being worked on; A pressed: the
//                 state says it is no longer worked on, and the fault is still broken
//   fix           stood at the fault again; E held, feet still: the seconds the state says it is worked on before it is
//                 fixed (wanted: the map's hold time, to the step); the step's list has `fault fixed`; the effect is gone
//   job sheet     read again: the fault is no longer on it
import fs from 'node:fs';
import { openPage, makeLines, tries, round, rules, map, DT, stepsFor, read, words, holds, TABLET, pool, say, SETTING, framesCtx, framesOf } from './play-lib.mjs';

// RULED by the lead, Dec 14, 8:24 AM MT (mail 227): the put at the fault falls on a set step after the break in every row, on
// both settings, so that the load of the machine no longer counts; one step, fixed once, as early as the tool can make it and not
// later than 10 s after the break. It is PUT seconds after the break: the step after the break is read for the effect, the job
// sheet is read at the desk (the tablet up, a picture, the tablet down), and the put follows after the step PUT s after the break.
// How: from a little after the start of the night the check hands the game its clock (framesCtx in tools/play-lib.mjs: the time
// of each picture). The clock stands still while the check reads, takes a picture or thinks, and goes on one step of the rules a
// picture when the check says so. So every key and every put falls on the same step of the night on any machine.
// The step: 1 s after the break. The tool needs 0.75 s (MEASURED in a trial on J6, Dec 14: one step after the break for the
// effect, one step for the tablet to come up, one for it to go down); one step is kept in hand.
export const PUT = 1;
// In the page, picture by picture, with the check's clock at `inc` seconds a picture, until fn gives back something true; then
// the clock stands still again.
const drive = (P, fn, arg, inc, most) => P.G(({ src, arg, inc, most }) => new Promise((done) => {
  const f = (0, eval)('(' + src + ')'), F = window.__frames; let n = 0; F.inc = inc;
  const tick = () => {
    n++; let r = null;
    try { r = f(window.__game.night(), arg, window.__hand, window.__game); } catch (e) { F.inc = 0; return done({ ok: false, error: String(e.message ?? e), pictures: n }); }
    if (r) { F.inc = 0; return done({ ok: true, pictures: n, got: r }); }
    if (n >= most) { F.inc = 0; return done({ ok: false, pictures: n }); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}), { src: fn.toString(), arg, inc, most });

export const kind = 'faults';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'quick';
  const L = makeLines(kind), { line, skip } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const LIST = all.things.faults.things, FIRST = all.seeds.firstFault, errors = [];
  const list = (v) => [].concat(v ?? []);
  const HOME = [map.start.x, map.start.y, map.start.x + 1, map.start.y];
  const has = (effects, want) => Object.entries(want).every(([k, v]) => (Array.isArray(v) ? v.every((room) => (effects[k] ?? []).includes(room)) : effects[k] === v));
  const gone = (effects, want) => Object.entries(want).every(([k, v]) => (Array.isArray(v) ? v.every((room) => !(effects[k] ?? []).includes(room)) : !effects[k]));

  // the tablet's words, read from a picture: the player is stood at the desk (a wall near the eyes cuts through the tablet),
  // the window is made larger for the one picture so the words can be read
  // does one of the sheet's readings hold the fault's words (at most three letters wrong)? null: nothing could be read at all
  const namesIn = (s, what) => { const got = Object.entries(s.wordsAt ?? { 'brightened 4 times': s.words }).map(([k, w]) => [k, holds(w, what, 3)]); const hit = got.find(([, v]) => v === true); return { names: hit ? true : got.every(([, v]) => v === null) ? null : false, in: hit ? hit[0] : null }; };
  async function sheet(P, C, name) {
    await P.put(...HOME); await C.on(0.02);                                 // (the body takes the put)
    await P.tap('Tab');
    const lift = await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over ? { over: true } : n.player.tablet === true ? { t: e.t } : null; }, null, DT, 16);
    await P.page.setViewportSize({ width: 1280, height: 720 });
    await C.wait(3);
    const png = await P.png(opt.shots ? name : null), e = await P.last(), n = await P.night();
    await P.page.setViewportSize(P.size); await C.wait(2);
    await P.tap('Tab');
    const lower = await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over ? { over: true } : n.player.tablet === false ? { t: e.t } : null; }, null, DT, 16);
    // the words are read three times from the same picture: the part three times bigger and brightened 4 times (as always), then
    // 2 times, then not at all. Brightened 4 times the letters run thick and the reader takes a p for an n (MEASURED Dec 14 on J6
    // and J7, game of build f289b74); a sheet names a fault when one of the three readings holds its words.
    const wordsAt = {};
    for (const gain of [4, 2, 1]) { const r = await read(ctx, png, { words: TABLET.words }, { words: [3, gain] }); wordsAt[`brightened ${gain} times`] = words(r.parts.words.png); }
    return { words: wordsAt['brightened 4 times'], wordsAt, t: e.t, theNightStillRan: n.phase === 'night' && !e.over, tabletUp: n.player.tablet === true, stepsToLift: lift.pictures, stepsToLower: lower.pictures, loweredAt: (await P.last()).t };
  }

  // what the kit says each fault pulls, for the faults whose effect has it (kit/02-SUBJECT.md, the faults' table): the state
  // names a pull as `effects.pull` = [{ who, rooms }] since `night-06` (request R30)
  const PULL = { J2: ['listener'], J5: ['listener', 'lamp'], J6: ['lamp'], J7: ['listener'], J8: ['listener'] };
  // J5 has a night of its own choosing: in seed 3 (the first found) the Listener wakes first, at 30 s, the alarm pulls it to
  // the dock, and it catches the player 0.75 s into the hold (MEASURED on ed4237e, three times of three). That is the pull
  // doing what the kit says, not a fault, so the fix is tried in seed 9, where the Statue wakes first and the alarm breaks
  // at 26.5 s (found in Node with tools/play-seeds.mjs, player at the start desk). Seed 3 is kept for the line `J5-pull`.
  const OWN = { J5: { ...FIRST.J5, seed: 9, breaksAt: 26.5, stand: 'the start desk' } };
  const FC = framesCtx(ctx), AFTER = Number.isFinite(opt.put) ? opt.put : PUT;   // `--put N` with `--to file`: a look with the put N s after the break (never a line of the record)
  const results = await pool(LIST.filter((J) => !opt.who || opt.who.split(',').includes(J.code)), opt.jobs ?? 3, async (J) => {
    const F = OWN[J.code] ?? FIRST[J.code];
    if (!F) return { J, none: 'no seed found in which it is the first fault' };
    const r = await tries(async (m) => {
      const P = await openPage(FC, F.seed, look), C = framesOf(P);
      const o = { seed: F.seed, stoodFor: F.stand, wait: m };
      try {
        await P.start();
        const T = await P.things(), g = T.faults.find((f) => f.code === J.code);
        o.nightSaid = (await P.night()).faultsToCome;
        if (F.stand !== 'the start desk') o.putAtTheStand = await P.put(F.x, F.z, F.x, F.z - 1);
        o.putAtSecond = (await P.last())?.t ?? null;                // on a slow machine the put can come after the fault's time: then the night is not the one searched for
        // starts
        // from here the check's own clock: stopped, brought to the edge of a step of the rules, then a step a picture to the break
        await C.pace(0); await C.wait(2); o.theChecksClockFrom = (await C.align()).t;
        await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e && (e.over || e.faults.some((f) => f.brokeAt >= 0)) ? { t: e.t } : null; }, null, DT, stepsFor(F.breaksAt) + 20 * m);
        const broke = (await P.record(0)).find((e) => e.faults.some((f) => f.brokeAt >= 0)) ?? null;
        if (!broke) return { ok: false, ...o, starts: 'no fault broke' };
        const first = broke.faults.find((f) => f.brokeAt >= 0);
        o.starts = { fault: first.code, at: broke.t, searchSaid: F.breaksAt, sound: list(broke.sounds['fault starts']).map((s) => s.job), room: first.room, holdSeconds: first.secs, loud: first.loud };
        o.ok = { starts: first.code === J.code && Math.abs(broke.t - F.breaksAt) <= DT && o.starts.sound.includes(J.code) };
        if (first.code !== J.code) return { ...o, parts: o.ok, ok: false };   // (ok last: o.ok is a list of parts, and a list is not a no)
        // effect
        await C.toTime(round(broke.t + DT));
        const want = J.readInState?.effects ?? null, after = (await P.record(broke.step + 1))[0] ?? null;
        const at = after ?? broke;
        o.effect = { wanted: want ?? 'none but the pull', state: at.effects, listedBroken: at.faults.some((f) => f.code === J.code && f.brokeAt >= 0 && f.fixedAt < 0), soundsEachStep: list(at.sounds.fault).some((s) => s.job === J.code) };
        o.ok.effect = (want ? has(at.effects, want) : true) && o.effect.listedBroken && o.effect.soundsEachStep;
        if (PULL[J.code]) {
          const pull = list(at.effects.pull), mine = pull.filter((q) => PULL[J.code].includes(q.who));
          o.pull = { kitSaysItPulls: PULL[J.code], state: pull, awakeThen: at.creatures.filter((c) => c.awake).map((c) => c.id) };
          o.ok.pull = PULL[J.code].every((who) => mine.some((q) => q.who === who && list(q.rooms).length > 0));
        }
        // job sheet, open
        const s1 = await sheet(P, C, `fault-${J.code}-sheet-open`);
        const n1 = namesIn(s1, J.what);
        o.sheetOpen = { words: s1.words ?? 'UNKNOWN: no tesseract on this machine', namesIt: n1.names, namedInTheReading: n1.in, readings: s1.wordsAt, t: s1.t, theNightStillRan: s1.theNightStillRan, stepsToLift: s1.stepsToLift, stepsToLower: s1.stepsToLower, loweredAt: s1.loweredAt };
        o.ok.sheetOpen = o.sheetOpen.namesIt === true;                       // (ruled Dec 14 for the sheet when done; the same here: the words must have been read)
        // the feet break the hold
        // the put, on the set step: the clock is brought to PUT s after the break and stands still there
        await C.toTime(round(broke.t + AFTER));
        const bp = await P.last();
        o.putAtTheFault = await P.put(g.node[0], g.node[1], g.x, g.z); await C.on(0.02);
        // R294 (the lead, Dec 14): the second of the put. The put falls between two steps of the rules: the last step on record
        // before it and the first after it are given (the first after is read from the record at the end: no wait is added for it), and how
        // long after the break that is.
        o.thePut = { setStep: `the put falls after the step ${AFTER} s after the break`, onTheSetStep: round(bp.t - broke.t) === AFTER && !bp.over, lastStepBefore: bp.t, secondsAfterTheBreak: round(bp.t - broke.t), overBeforeThePut: !!bp.over, playerBefore: [round(bp.x), round(bp.z)], flashlightBefore: bp.player.flashlight, stepBefore: bp.step };
        o.ok.putOnTheSetStep = o.thePut.onTheSetStep;
        if (!(await P.screen()).prompt) await drive(P, (n, a, hand, game) => (hand.steps[hand.steps.length - 1].over || game.screen().prompt.length > 0 ? { t: n.t } : null), null, DT, 8 * m);
        o.prompt = (await P.screen()).prompt;
        // `--shots`: the fault as the player meets it, for the sheet of step 4 (the player's whole view, the game's own prompt in it)
        if (opt.shots) { await P.png(`fault-${J.code}-at${SETTING === 'desktop' ? '' : '-' + SETTING}`); o.pictureAtTheFault = { t: (await P.last()).t, look }; }
        let s0 = await P.stepNow();
        await P.down('KeyE');
        const w1 = await drive(P, (n, c, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over ? { over: true } : e.player.fixing === c ? { step: e.step } : null; }, J.code, DT, 8 * m);
        const work = w1.ok && !w1.got.over ? await P.last() : null;
        if (work) {
          await P.down('KeyA');
          const w2 = await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over ? { over: true } : e.step > a && e.player.fixing === null ? { step: e.step } : null; }, work.step, DT, 8 * m);
          const stop = w2.ok && !w2.got.over ? await P.last() : null;
          await P.up('KeyA'); await P.up('KeyE');
          o.feet = { workedOnFrom: work.t, stoppedAt: stop?.t ?? null, pace: stop?.player.pace ?? null, stillBroken: stop ? stop.faults.some((f) => f.code === J.code && f.fixedAt < 0) : null, moved: stop ? round(Math.hypot(stop.x - work.x, stop.z - work.z)) : null, workedSecondsKept: stop ? stop.faults.find((f) => f.code === J.code)?.worked ?? null : null };
        } else { await P.up('KeyE'); o.feet = { workedOn: false }; }
        o.ok.feetBreakTheHold = !!o.feet.stoppedAt && o.feet.stillBroken === true;
        // the fix: stood at the fault again, E held, feet still
        await drive(P, (n, a, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over || e.player.pace === 'still' ? { t: e.t } : null; }, null, DT, 8 * m);
        await P.put(g.node[0], g.node[1], g.x, g.z); await C.on(0.02);
        s0 = await P.stepNow();
        await P.down('KeyE');
        const w3 = await drive(P, (n, c, hand) => { const e = hand.steps[hand.steps.length - 1]; return e.over ? { over: true } : e.faults.some((f) => f.code === c && f.fixedAt >= 0) ? { step: e.step } : null; }, J.code, DT, stepsFor(J.holdSeconds) + 16 * m);
        await P.up('KeyE');
        const fixed = (await P.record(s0)).find((e) => e.faults.some((f) => f.code === J.code && f.fixedAt >= 0)) ?? null;
        const rec = await P.record(s0 + 1), worked = rec.filter((e) => e.player.fixing === J.code && (!fixed || e.step <= fixed.step));
        if (!(await P.last()).over) await C.go(1, DT);                      // one step more: what the night is after the fix
        const end = await P.last();
        o.fix = { fixed: !!fixed, fixedAt: fixed?.t ?? null, heldSeconds: round(worked.length * DT), wantedSeconds: J.holdSeconds, feetStill: worked.every((e) => e.player.pace === 'still'), sound: fixed ? list(fixed.sounds['fault fixed']).map((s) => s.job) : null, soundWhileWorking: worked.filter((e) => list(e.sounds.fixing).some((s) => s.job === J.code)).length, effectsAfter: end.effects, over: end.over, result: end.result };
        o.ok.fix = !!fixed && o.fix.heldSeconds <= J.holdSeconds + 2 * DT && o.fix.heldSeconds + (o.feet.workedSecondsKept ?? 0) >= J.holdSeconds - DT && o.fix.sound.includes(J.code);
        // the game's rule (the lead's ruling, Dec 11, 6:15 PM MT): a broken hold keeps the seconds already worked. Worked before
        // the feet moved, plus held after, plus the step in which it is fixed, come to the fault's seconds (to the step).
        o.kept = { workedBeforeTheFeetMoved: o.feet.workedSecondsKept ?? null, heldAfter: o.fix.heldSeconds, theStepItIsFixedIn: DT, together: round((o.feet.workedSecondsKept ?? 0) + o.fix.heldSeconds + DT), theFaultsSeconds: J.holdSeconds };
        o.ok.brokenHoldKeepsItsSeconds = !!fixed && (o.feet.workedSecondsKept ?? 0) > 0 && Math.abs(o.kept.together - J.holdSeconds) <= DT;
        o.ok.effectGone = !!fixed && (want ? gone(end.effects, want) : true) && !list(end.sounds.fault).some((s) => s.job === J.code);
        // job sheet, done
        // RULED Dec 14, 8:24 AM MT: the part needs words read. It passes only when the sheet is read while the night still runs
        // after the fix and its words no longer name the fault as broken. A sheet that is empty because the night is over does
        // not count.
        if (fixed && !end.over) {
          const s2 = await sheet(P, C, `fault-${J.code}-sheet-done`), read2 = typeof s2.words === 'string' && s2.words.trim().length > 0;
          const n2 = namesIn(s2, J.what);
          o.sheetDone = { words: s2.words ?? 'UNKNOWN: no tesseract on this machine', wordsRead: read2, theNightStillRan: s2.theNightStillRan, tabletUp: s2.tabletUp, stillNamesIt: n2.names, namedInTheReading: n2.in, readings: s2.wordsAt, t: s2.t };
          o.ok.sheetDone = read2 && s2.theNightStillRan && s2.tabletUp && o.sheetDone.stillNamesIt === false;
        } else { o.sheetDone = { words: null, wordsRead: false, why: fixed ? 'the night was over at the step after the fix: there was no sheet to read' : 'the fault was not fixed' }; o.ok.sheetDone = false; }
        // if the night ended in this row: by what, at what second, how far off (ruled Dec 14: a row that a creature ends before the
        // fix is FAIL and says by which creature, at what second and at what distance)
        const dead = (await P.record(broke.step)).find((e) => e.over) ?? null;
        if (dead) { const by = dead.result?.caughtBy ?? null, c = dead.creatures.find((q) => q.id === by) ?? null;
          o.theNightEnded = { atSecond: dead.t, secondsAfterThePut: o.thePut ? round(dead.t - o.thePut.lastStepBefore) : null, reason: dead.result?.reason ?? null, by, itsMode: c?.mode ?? null, metresStraight: c ? round(Math.hypot(c.x - dead.x, c.z - dead.z)) : null, metresByTheState: c?.far ?? null, beforeTheFix: !fixed || dead.step < fixed.step, fixedAt: fixed?.t ?? null }; }
        const fin = await P.last();
        o.creatures = fin.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, mode: c.mode, room: c.room, far: c.far }));
        // R294: for a fault that pulls a creature, every step of the rules from the break to the last step on record: each pulled
        // creature's mode, its distance to the player as the state gives it (`far`) and in a straight line from its place to the
        // player's body, whether it sees the player, and the flashlight. Read from the steps' record, nothing moved for it.
        if (o.thePut) { const ap = (await P.record(o.thePut.stepBefore + 1))[0] ?? null; Object.assign(o.thePut, { firstStepAfter: ap?.t ?? null, playerAfter: ap ? [round(ap.x), round(ap.z)] : null, flashlightAfter: ap?.player.flashlight ?? null, overAtTheFirstStepAfter: ap ? !!ap.over : null }); }
        if (PULL[J.code]) {
          const all = await P.record(broke.step), who = PULL[J.code];
          o.fromTheBreak = { steps: all.length, from: all[0]?.t ?? null, to: all[all.length - 1]?.t ?? null, columns: ['t', 'flashlight', 'player room', 'player x', 'player z', 'hidden', ...who.flatMap((w) => [`${w} mode`, `${w} room`, `${w} far (state)`, `${w} metres straight`, `${w} sees`, `${w} x`, `${w} z`, `music names ${w} at (m walked)`]), 'view yaw', 'sting', 'hunt starts'],
            rows: all.map((e) => [e.t, e.player.flashlight, e.player.room ?? null, round(e.x), round(e.z), e.player.hidden ?? null, ...who.flatMap((w) => { const c = e.creatures.find((q) => q.id === w); const mu = list(e.sounds.music).flatMap((q) => list(q.near)).find((q) => q.who === w) ?? null; return c && c.awake ? [c.mode, c.room, c.far, round(Math.hypot(c.x - e.x, c.z - e.z)), c.sees ?? null, round(c.x), round(c.z), mu ? round(mu.far) : null] : [null, null, null, null, null, null, null, mu ? round(mu.far) : null]; }), typeof e.yaw === 'number' ? round(e.yaw, 3) : null, !!e.sounds.sting, list(e.sounds['hunt starts']).map((q) => q.who)]) };
          o.fromTheBreak.inWords = who.map((w) => {
            const of = (e) => e.creatures.find((q) => q.id === w), on = all.filter((e) => of(e)?.awake), chase = on.find((e) => of(e).mode === 'chase'), near = on.reduce((a, e) => (a === null || Math.hypot(of(e).x - e.x, of(e).z - e.z) < a.m ? { t: e.t, m: Math.hypot(of(e).x - e.x, of(e).z - e.z), mode: of(e).mode } : a), null);
            const named = (e) => list(e.sounds.music).flatMap((q) => list(q.near)).find((q) => q.who === w), mus = all.filter(named), hs = all.find((e) => list(e.sounds['hunt starts']).some((q) => q.who === w));
            return { who: w, theMusicNamesItInSteps: mus.length, theMusicFirstNamesItAt: mus[0]?.t ?? null, thenMetresWalked: mus[0] ? round(named(mus[0]).far) : null, theMusicStartsWithin: mus[0] ? named(mus[0]).within ?? null : null, huntStartsAt: hs?.t ?? null, stingAt: all.find((e) => e.sounds.sting)?.t ?? null, awakeInSteps: on.length, modesInOrder: on.reduce((a, e) => (a.length && a[a.length - 1].mode === of(e).mode ? a : [...a, { mode: of(e).mode, from: e.t }]), []), firstChaseAt: chase?.t ?? null, chaseBeforeThePut: chase && o.thePut ? chase.t <= o.thePut.lastStepBefore : null, nearest: near ? { t: near.t, metresStraight: round(near.m), mode: near.mode } : null };
          });
          o.fromTheBreak.flashlight = { onInSteps: all.filter((e) => e.player.flashlight === true).length, offInSteps: all.filter((e) => e.player.flashlight === false).length, changes: all.reduce((a, e) => (a.length && a[a.length - 1].flashlight === e.player.flashlight ? a : [...a, { flashlight: e.player.flashlight, from: e.t }]), []) };
        }
        return { ...o, ok: Object.values(o.ok).every(Boolean), parts: o.ok };
      } finally { errors.push(...P.errors); await P.close(); }
    });
    say(SETTING, J.code, r.ok ? 'PASS' : 'FAIL', JSON.stringify(r.parts ?? r.ok ?? ''));
    return { J, r };
  });
  for (const { J, r, none } of results) {
    if (none) { skip(J.code, `${J.code}, ${J.what} (${J.place})`, none); continue; }
    const { ok, ...m } = r;
    line(J.code, `${J.code}, ${J.what} (${J.place}): starts when the night says; its effect is in the state; E held ${J.holdSeconds} s with the feet still ends it; moving the feet breaks the hold, and the seconds already worked are kept; the job sheet shows it open and then done${PULL[J.code] ? '; the state names what it pulls' : ''}; the player is put at the fault after the step ${AFTER} s after the break${AFTER === PUT ? '' : ' (a look: the set step is ' + PUT + ' s)'}`, !!ok, m);
  }
  // extra, from what seed 3 showed: the pull, seen. The player stays at the start desk, away from the dock; the Listener
  // wakes at 30 s; the alarm breaks at 47.5 s; wanted: within 60 s of the alarm the Listener is in a room the pull names.
  if (!opt.who || opt.who.split(',').includes('J5-pull')) {
    const r = await tries(async (m) => {
      const P = await openPage(ctx, FIRST.J5.seed, look);
      try {
        await P.start();
        const broke = await P.until((e) => e.faults.some((f) => f.brokeAt >= 0), null, stepsFor(FIRST.J5.breaksAt) + 20 * m, 0);
        if (!broke || broke.faults.find((f) => f.brokeAt >= 0).code !== 'J5') return { ok: false, broke: broke?.faults.find((f) => f.brokeAt >= 0)?.code ?? null };
        const rooms = list(list(broke.effects.pull).find((q) => q.who === 'listener')?.rooms);
        const before = broke.creatures.find((c) => c.id === 'listener');
        const came = await P.until((e, rooms) => e.creatures.some((c) => c.id === 'listener' && c.awake && rooms.includes(c.room)), rooms, stepsFor(60) * m, broke.step);
        const rec = await P.record(broke.step), path = [];
        for (const e of rec) { const c = e.creatures.find((q) => q.id === 'listener'); if (c && path[path.length - 1]?.room !== c.room) path.push({ t: e.t, room: c.room, mode: c.mode }); }
        const c = came?.creatures.find((q) => q.id === 'listener');
        // the same night with the alarm kept from breaking (asked by the lead): a page of its own, opened with the tuning panel
        // made but hidden so that the game's test-only `set` works; `jobs.first` (the time of the night's first fault, 40 s as
        // shipped) is set to 400 s at the title, before the night starts. No file of the game is touched.
        const Q = await openPage(ctx, FIRST.J5.seed, look, { tune: 'hidden' }); let without = null;
        try {
          const set = await Q.G(() => window.__game.set('jobs.first', 400));
          await Q.start();
          const at = await Q.until((e, t) => e.t >= t, came?.t ?? broke.t + 60, stepsFor((came?.t ?? broke.t + 60)) + 20 * m, 0);
          const rec2 = (await Q.record(0)).filter((e) => e.t >= broke.t && e.t <= (came?.t ?? broke.t + 60)), path2 = [];
          for (const e of rec2) { const q = e.creatures.find((k) => k.id === 'listener'); if (q && path2[path2.length - 1]?.room !== q.room) path2.push({ t: e.t, room: q.room, mode: q.mode }); }
          const q = at?.creatures.find((k) => k.id === 'listener'), w = came?.creatures.find((k) => k.id === 'listener');
          without = { set, faultsBrokenByThen: at ? at.faults.filter((f) => f.brokeAt >= 0).map((f) => f.code) : null, pull: at ? list(at.effects.pull) : null, atSecond: at?.t ?? null, listener: q ? { room: q.room, mode: q.mode, x: q.x, z: q.z } : null,
            roomsItWentThrough: path2.slice(0, 12), metresFromWhereItWasWithTheAlarm: q && w ? round(Math.hypot(q.x - w.x, q.z - w.z)) : null, sameWakeSecond: at && came ? at.creatures.find((k) => k.id === 'listener').wakeAt === w.wakeAt : null };
        } finally { errors.push(...Q.errors); await Q.close(); }
        const proven = !!came && !!without?.listener && without.set === true && without.faultsBrokenByThen.length === 0 && !rooms.includes(without.listener.room);
        return { ok: !!came && proven, withTheAlarm: 'below', withoutTheAlarm: without, pullProven: proven, seed: FIRST.J5.seed, wait: m, alarmAt: broke.t, pullNames: rooms, listenerAtTheAlarm: before ? { awake: before.awake, room: before.room, mode: before.mode } : null,
          cameAt: came?.t ?? null, secondsAfterTheAlarm: came ? round(came.t - broke.t) : null, room: c?.room ?? null, mode: c?.mode ?? null, roomsItWentThrough: path.slice(0, 12), playerStayedAt: [round(broke.x), round(broke.z)] };
      } finally { errors.push(...P.errors); await P.close(); }
    });
    const { ok, ...m } = r;
    line('J5-pull', 'extra, mine and the lead\'s: with the Listener awake and the player at the start desk, the roller door alarm brings the Listener into a room the state names as pulled, within 60 s; in the same night with the alarm kept from breaking it is not in one of those rooms at that second', !!ok, m);
  }
  line('errors', 'no page errors in the nights of the faults', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { look, seeds: Object.fromEntries(LIST.map((J) => [J.code, FIRST[J.code]?.seed ?? null])) } };
}
