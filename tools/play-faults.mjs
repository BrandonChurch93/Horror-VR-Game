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
//   effect        the state's `effects` has what the map says this fault does (two faults, J5 and J7, only pull creatures: the
//                 state has no name for that, so for those the line reads that the fault is listed broken and sounds; the pull is UNKNOWN)
//   job sheet     the tablet is lifted and its words are read from the picture (with `tesseract`, if the machine has it; else UNKNOWN)
//   feet break    stood at the fault with `put`; E held until the state says the fault is being worked on; A pressed: the
//                 state says it is no longer worked on, and the fault is still broken
//   fix           stood at the fault again; E held, feet still: the seconds the state says it is worked on before it is
//                 fixed (wanted: the map's hold time, to the step); the step's list has `fault fixed`; the effect is gone
//   job sheet     read again: the fault is no longer on it
import fs from 'node:fs';
import { openPage, makeLines, tries, round, rules, map, DT, stepsFor, read, words, holds, TABLET } from './play-lib.mjs';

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
  async function sheet(P, name) {
    await P.put(...HOME);
    await P.tap('Tab');
    await P.settle((s) => s.player.tablet === true, null, 1, 40);
    await P.page.setViewportSize({ width: 1280, height: 720 });
    await P.settle((s) => s.player.tablet === true, null, 3, 40);
    const png = await P.png(opt.shots ? name : null), t = (await P.last()).t;
    await P.page.setViewportSize(P.size);
    await P.tap('Tab');
    await P.settle((s) => s.player.tablet === false, null, 1, 40);
    const r = await read(ctx, png, { words: TABLET.words }, { words: [3, 4] });
    return { words: words(r.parts.words.png), t };
  }

  for (const J of LIST) {
    const F = FIRST[J.code];
    if (!F) { skip(J.code, `${J.code}, ${J.what} (${J.place})`, 'no seed found in which it is the first fault'); continue; }
    const r = await tries(async (m) => {
      const P = await openPage(ctx, F.seed, look);
      const o = { seed: F.seed, stoodFor: F.stand, wait: m };
      try {
        await P.start();
        const T = await P.things(), g = T.faults.find((f) => f.code === J.code);
        o.nightSaid = (await P.night()).faultsToCome;
        if (F.stand !== 'the start desk') o.putAtTheStand = await P.put(F.x, F.z, F.x, F.z - 1);
        // starts
        const broke = await P.until((e) => e.faults.some((f) => f.brokeAt >= 0), null, stepsFor(F.breaksAt) + 20 * m, 0);
        if (!broke) return { ok: false, ...o, starts: 'no fault broke' };
        const first = broke.faults.find((f) => f.brokeAt >= 0);
        o.starts = { fault: first.code, at: broke.t, searchSaid: F.breaksAt, sound: list(broke.sounds['fault starts']).map((s) => s.job), room: first.room, holdSeconds: first.secs, loud: first.loud };
        o.ok = { starts: first.code === J.code && Math.abs(broke.t - F.breaksAt) <= DT && o.starts.sound.includes(J.code) };
        if (first.code !== J.code) return { ok: false, ...o };
        // effect
        const want = J.readInState?.effects ?? null, after = await P.until((e, a) => e.step > a, broke.step, 4 * m, broke.step);
        const at = after ?? broke;
        o.effect = { wanted: want ?? 'none that the state names (it pulls creatures: UNKNOWN, request R30)', state: at.effects, listedBroken: at.faults.some((f) => f.code === J.code && f.brokeAt >= 0 && f.fixedAt < 0), soundsEachStep: list(at.sounds.fault).some((s) => s.job === J.code) };
        o.ok.effect = (want ? has(at.effects, want) : true) && o.effect.listedBroken && o.effect.soundsEachStep;
        // job sheet, open
        const s1 = await sheet(P, `fault-${J.code}-sheet-open`);
        o.sheetOpen = { words: s1.words ?? 'UNKNOWN: no tesseract on this machine', namesIt: holds(s1.words, J.what, 3), t: s1.t };
        o.ok.sheetOpen = o.sheetOpen.namesIt !== false;
        // the feet break the hold
        o.putAtTheFault = await P.put(g.node[0], g.node[1], g.x, g.z);
        await P.screenIs(() => window.__game.screen().prompt.length > 0, null, 8 * m);
        o.prompt = (await P.screen()).prompt;
        let s0 = await P.stepNow();
        await P.down('KeyE');
        const work = await P.until((e, c) => e.player.fixing === c, J.code, 8 * m, s0);
        if (work) {
          await P.down('KeyA');
          const stop = await P.until((e, a) => e.step > a && e.player.fixing === null, work.step, 8 * m, work.step);
          await P.up('KeyA'); await P.up('KeyE');
          o.feet = { workedOnFrom: work.t, stoppedAt: stop?.t ?? null, pace: stop?.player.pace ?? null, stillBroken: stop ? stop.faults.some((f) => f.code === J.code && f.fixedAt < 0) : null, moved: stop ? round(Math.hypot(stop.x - work.x, stop.z - work.z)) : null, workedSecondsKept: stop ? stop.faults.find((f) => f.code === J.code)?.worked ?? null : null };
        } else { await P.up('KeyE'); o.feet = { workedOn: false }; }
        o.ok.feetBreakTheHold = !!o.feet.stoppedAt && o.feet.stillBroken === true;
        // the fix: stood at the fault again, E held, feet still
        await P.until((e) => e.player.pace === 'still', null, 8 * m);
        await P.put(g.node[0], g.node[1], g.x, g.z);
        s0 = await P.stepNow();
        await P.down('KeyE');
        const fixed = await P.until((e, c) => e.faults.some((f) => f.code === c && f.fixedAt >= 0), J.code, stepsFor(J.holdSeconds) + 16 * m, s0);
        await P.up('KeyE');
        const rec = await P.record(s0 + 1), worked = rec.filter((e) => e.player.fixing === J.code && (!fixed || e.step <= fixed.step));
        const end = await P.until((e, a) => e.step > a, fixed?.step ?? s0, 4 * m, fixed?.step ?? s0) ?? await P.last();
        o.fix = { fixed: !!fixed, fixedAt: fixed?.t ?? null, heldSeconds: round(worked.length * DT), wantedSeconds: J.holdSeconds, feetStill: worked.every((e) => e.player.pace === 'still'), sound: fixed ? list(fixed.sounds['fault fixed']).map((s) => s.job) : null, soundWhileWorking: worked.filter((e) => list(e.sounds.fixing).some((s) => s.job === J.code)).length, effectsAfter: end.effects, over: end.over, result: end.result };
        o.ok.fix = !!fixed && o.fix.heldSeconds <= J.holdSeconds + 2 * DT && o.fix.heldSeconds + (o.feet.workedSecondsKept ?? 0) >= J.holdSeconds - DT && o.fix.sound.includes(J.code);
        o.ok.effectGone = !!fixed && (want ? gone(end.effects, want) : true) && !list(end.sounds.fault).some((s) => s.job === J.code);
        // job sheet, done
        if (fixed) {
          const s2 = await sheet(P, `fault-${J.code}-sheet-done`);
          o.sheetDone = { words: s2.words ?? 'UNKNOWN: no tesseract on this machine', stillNamesIt: holds(s2.words, J.what, 3), t: s2.t };
          o.ok.sheetDone = o.sheetDone.stillNamesIt !== true;
        } else o.ok.sheetDone = false;
        const fin = await P.last();
        o.creatures = fin.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, mode: c.mode, room: c.room, far: c.far }));
        return { ...o, ok: Object.values(o.ok).every(Boolean), parts: o.ok };
      } finally { errors.push(...P.errors); await P.close(); }
    });
    const { ok, ...m } = r;
    line(J.code, `${J.code}, ${J.what} (${J.place}): starts when the night says; its effect is in the state; E held ${J.holdSeconds} s with the feet still ends it; moving the feet breaks the hold; the job sheet shows it open and then done`, !!ok, m);
  }
  line('errors', 'no page errors in the nights of the faults', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { look, seeds: Object.fromEntries(LIST.map((J) => [J.code, FIRST[J.code]?.seed ?? null])) } };
}
