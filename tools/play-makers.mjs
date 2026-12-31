// The 33 noise makers, by hand: walking into it knocks it and the step's list of sounds names it. Each of the nine that can be
// thrown: a click picks it up, a click throws it, it lands, and the list names it where it landed.
// What should happen is taken from kit/02-SUBJECT.md ("33 noise makers: 10 that shatter, 8 that clang, 11 that clatter, 2 lures,
// 2 that go off by themselves. Nine can be thrown"), kit/09 line 8, data/map.json (each one's kind and place) and
// config/rules.json (hand: bump, brush, auto, use; the lures' seconds), not from the game's code.
//
// The map has three ways a noise maker is set off, and each is tried as the map has it:
//   29 that are knocked   the player is stood with `put` about a metre off, on the side a body can come nearest from, facing
//                         it; W is held (a walk: the pace the keys give with nothing else held) until a step's list has `knocked`
//                         with this thing, its name and its place
//   2 that go off alone   the same walk towards it: the list has `knocked`, kind `auto`, before the body reaches it
//   2 lures               stood at it; the prompt says what E does; E; the list has `lure starts` with this thing, and `lure`
//                         in as many steps as the config's seconds for it
// The nine throws are a night of their own (a thing thrown is no longer where it stood): stood a metre off, facing it; the
// prompt; a click; the state has it in the hand; a click; a step's list has `landed` with this thing and a place.
// Every thing is tried before the first creature wakes (a new night is started when the night's time nears the first wake), so
// no line depends on a creature. The second half of kit/09 line 8 ("and the Listener answers it") is therefore NOT in these lines.
// The words on the screen are read only once they name this thing (the words of the thing before can still be up for a picture).
// How far off the body was at the knock is held to config/rules.json `hand` (bump, brush, auto): see `limit` below.
// The rules look at the body once a step (config/rules.json dt, 0.25 s; a walk goes 0.5 m in it), so the place they find it at
// is up to that much nearer than the limit. The walk starts on a step of the rules (P.walkFrom in play-lib.mjs) so that this
// place is the same on the same seed every time (Dec 14: two runs on one game had given other numbers in 31 of 43 lines).
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, DT, stepsFor, isFree, clearWalk, NAV, say } from './play-lib.mjs';

// where to start the walk into a thing at (mx, mz): the nearest places a body can stand, and from each a straight clear run of d metres
function approaches(mx, mz, far, ds = [1.2, 1.0, 0.8, 1.6, 0.6]) {
  const cells = [];
  for (let dz = -1.6; dz <= 1.6; dz += NAV.res) for (let dx = -1.6; dx <= 1.6; dx += NAV.res) {
    const x = (Math.floor((mx + dx) / NAV.res) + 0.5) * NAV.res, z = (Math.floor((mz + dz) / NAV.res) + 0.5) * NAV.res, r = Math.hypot(x - mx, z - mz);
    if (r > 0.05 && r <= 1.6 && isFree(x, z)) cells.push({ x, z, r });
  }
  cells.sort((a, b) => a.r - b.r);
  const out = [];
  for (const c of cells) {
    const ux = (c.x - mx) / c.r, uz = (c.z - mz) / c.r;
    if (out.some((o) => o.ux * ux + o.uz * uz > 0.7)) continue;                 // one start for each side
    for (const d of ds) {
      const sx = c.x + ux * d, sz = c.z + uz * d;
      if (Math.hypot(sx - mx, sz - mz) < far) continue;
      if (isFree(sx, sz) && clearWalk(sx, sz, c.x, c.z, 0.05)) { out.push({ x: +sx.toFixed(2), z: +sz.toFixed(2), ux, uz, nearest: +c.r.toFixed(2), from: +Math.hypot(sx - mx, sz - mz).toFixed(2) }); break; }
    }
    if (out.length >= 4) break;
  }
  return out;
}

export const kind = 'makers';
export async function run(ctx, opt = {}) {
  const look = opt.look ?? 'quick';
  const L = makeLines(kind), { line } = L;
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const LIST = all.things.makers.things, H = rules.hand;
  // a seed whose Listener wakes last (it comes to every noise) and whose first creature is not the Lamplighter
  const seed = opt.seed ?? 9;
  const errors = [], nights = [], WAKE = Math.min(...rules.wakes);
  const res = {}, thrown = {}, tries = {}, triesT = {};
  const list = (v) => [].concat(v ?? []);
  const NEAR = [0, 0.1, 0.2, 0.3, 0.4, 0.6, 0.8];                  // to use a thing by hand: as near as a body can stand, but not near enough to knock it

  async function night(codes, m, doThrows) {
    let P = null; const note = { seed, look, wait: m, what: doThrows ? 'throws' : 'knocks and lures', restarts: -1 };
    const fresh = async () => { if (P) { errors.push(...P.errors); await P.close(); } P = await openPage(ctx, seed, look); await P.start(); note.restarts++; };
    await fresh();
    for (const n of LIST) {
      if (!codes.includes(n.code)) continue;
      // every thing is tried while the three creatures are still asleep (the first wakes at WAKE s): a creature that comes
      // would make the line depend on how fast this machine draws. A lure sounds for seconds of its own, so it gets more room.
      { const e = await P.last(), need = (n.kind === 'lure' && !doThrows ? (H.lure?.[n.code] ?? 0) : 0) + 8 * m; if (e.over || e.t > WAKE - need) await fresh(); }
      const [mx, mz] = n.at, s0 = await P.stepNow(); say(n.code, doThrows ? 'throw' : n.kind, 'night at', (await P.last()).t, 's');
      if (doThrows) {
        const A = approaches(mx, mz, H.bump + 0.15, NEAR)[0];
        const r = (thrown[n.code] = { seed, wait: m, stoodAt: A ? [A.x, A.z] : null, from: A?.from ?? null });
        if (!A) { r.noPlace = true; continue; }
        r.put = await P.put(A.x, A.z, mx, mz);
        r.sawPrompt = await P.screenIs((name) => { const q = window.__game.screen().prompt; return /pick up/.test(q) && q.includes(name); }, n.name, 8 * m);   // this thing's own name: the words of the thing before can still be up
        r.prompt = (await P.screen()).prompt; r.promptNamesIt = r.prompt.includes(n.name);
        await P.click();
        const held = await P.until((e, c) => e.player.holding === c, n.code, 8 * m, s0);
        r.inHand = !!held;
        if (held) {
          await P.screenIs((name) => { const q = window.__game.screen().prompt; return /throw/.test(q) && q.includes(name); }, n.name, 8 * m);
          r.promptInHand = (await P.screen()).prompt; r.promptInHandNamesIt = r.promptInHand.includes(n.name);
          const s1 = await P.stepNow(), at = await P.last();
          await P.click();
          const land = await P.until((e, c) => [].concat(e.sounds.landed ?? []).some((k) => k.thing === c), n.code, 24 * m, s1);
          const snd = land ? list(land.sounds.landed).find((k) => k.thing === n.code) : null;
          r.landed = snd; r.handEmpty = land ? land.player.holding === null : null;
          // How long it flew is not in the line: the click falls between two steps of the rules, and by where it falls the
          // landing is listed 0.75 s or 1 s after the last step that had the thing in the hand (both seen on one game, Dec 14).
          r.metresFromThePlayer = snd ? round(Math.hypot(snd.x - at.x, snd.z - at.z)) : null;
          r.landedOnTheFloorPlan = snd ? snd.x >= 0 && snd.x <= map.W && snd.z >= 0 && snd.z <= map.H : null;
        }
        continue;
      }
      if (n.kind === 'lure') {
        const A = approaches(mx, mz, H.bump + 0.15, NEAR)[0], secs = H.lure[n.code];
        const r = (res[n.code] = { seed, wait: m, stoodAt: A ? [A.x, A.z] : null, from: A?.from ?? null, how: 'E' });
        if (!A) { r.noPlace = true; continue; }
        r.put = await P.put(A.x, A.z, mx, mz);
        const label = n.code === 'N27' ? 'ring ticket bell' : `set it going (${n.name})`;
        r.sawPrompt = await P.screenIs(text => window.__game.screen().prompt === text, 'E: ' + label, 8 * m);
        r.prompt = (await P.screen()).prompt; r.promptNamesIt = r.prompt.includes(label);
        await P.tap('KeyE');
        const st = await P.until((e, c) => [].concat(e.sounds['lure starts'] ?? []).some((k) => k.thing === c), n.code, 12 * m, s0);
        r.starts = st ? list(st.sounds['lure starts']).find((k) => k.thing === n.code) : null;
        if (st) {
          await P.until((e, a) => e.step > a && !e.sounds.lure, st.step, stepsFor(secs) + 8 * m, st.step);
          const rec = await P.record(st.step);
          let k = 0; while (k < rec.length && rec[k].sounds.lure) k++;
          r.soundedSteps = k; r.soundedSeconds = round(k * DT); r.wantedSeconds = secs;
        }
        continue;
      }
      // knocked, or goes off alone: the walk into it
      const far = n.kind === 'auto' ? H.auto + 0.6 : H.bump + 0.15, As = approaches(mx, mz, far);
      const r = (res[n.code] = { seed, wait: m, how: 'W held, a walk', tried: [] });
      for (const A of As.slice(0, 2)) {
        const a0 = await P.stepNow();
        // the walk starts on a step of the rules (P.walkFrom), so the same seed gives the same place at the knock every time;
        // where the body stops after the key is let go hangs on the clock and is written only for a walk that knocked nothing.
        // Until that step the key is already down and the body walks, at most one step's length (DT at the walk's pace). From a
        // start that near to the limit it would knock the thing before the counted start, so there it is first stood with its
        // back to the thing: it walks away for that moment, and is stood at the start facing the thing on the step.
        const near = A.from - rules.player.walk * DT - 0.1 <= limit(n).configLimit;
        const put = near ? await P.put(A.x, A.z, 2 * A.x - mx, 2 * A.z - mz) : await P.put(A.x, A.z, mx, mz);
        const started = await P.walkFrom('KeyW', A.x, A.z, mx, mz);
        const hit = await P.until((e, c) => [].concat(e.sounds.knocked ?? []).some((k) => k.thing === c), n.code, 10 * m, a0);
        await P.up('KeyW');
        const end = await P.last(), snd = hit ? list(hit.sounds.knocked).find((k) => k.thing === n.code) : null;
        const counted = started !== null && (!hit || hit.step > started);
        r.tried.push({ stoodAt: [A.x, A.z], metresOff: A.from, put, ...(near ? { backToItUntilTheStart: true } : {}), startedOnAStepOfTheRules: counted, knocked: !!hit,
          ...(hit ? { knockedAt: [round(hit.x), round(hit.z)], ...(counted ? { stepsWalked: hit.step - started } : {}) } : { stoppedAt: [round(end.x), round(end.z)], metresOffAtTheEnd: round(Math.hypot(end.x - mx, end.z - mz)) }),
          pace: hit?.player.pace ?? end.player.pace });
        if (hit) { r.sound = snd; r.bodyWasMetresOff = round(Math.hypot(hit.x - mx, hit.z - mz)); Object.assign(r, limit(n)); r.others = list(hit.sounds.knocked).filter((k) => k.thing !== n.code).map((k) => k.thing); break; }
      }
      if (!As.length) r.noPlace = true;
    }
    const end = await P.last(); note.endedAt = end.t; note.over = end.over;
    errors.push(...P.errors); await P.close(); nights.push(note);
  }
  // how far off the config lets a body set a thing off (config/rules.json, hand, in its own note's words): `auto` for a thing that
  // goes off by itself; `bump` for a thing standing on the floor; for a thing on furniture `brush` beyond the closest place a body
  // can stand. Which is which is my reading, not the map's word: a thing is on furniture when a body cannot stand on its own place.
  function limit(n) {
    const [mx, mz] = n.at; let best = Infinity;
    for (let dz = -2; dz <= 2; dz += NAV.res) for (let dx = -2; dx <= 2; dx += NAV.res) { const x = (Math.floor((mx + dx) / NAV.res) + 0.5) * NAV.res, z = (Math.floor((mz + dz) / NAV.res) + 0.5) * NAV.res; if (isFree(x, z)) best = Math.min(best, Math.hypot(x - mx, z - mz)); }
    const onFurniture = !isFree(mx, mz);
    return n.kind === 'auto' ? { stands: 'goes off by itself', configLimit: H.auto } : onFurniture ? { stands: 'on furniture', closestABodyCanStand: round(best), configLimit: round(best + H.brush) } : { stands: 'on the floor', configLimit: H.bump };
  }
  const same = (snd, n) => !!snd && snd.thing === n.code && snd.name === n.name && Math.abs(snd.x - n.at[0]) < 0.06 && Math.abs(snd.z - n.at[1]) < 0.06;
  const okKnock = (n) => { const r = res[n.code]; if (!r) return false; return n.kind === 'lure' ? same(r.starts, n) && Math.abs(r.soundedSeconds - r.wantedSeconds) <= DT : same(r.sound, n) && r.sound.kind === n.kind && r.bodyWasMetresOff <= r.configLimit + 0.01; };
  const okThrow = (n) => { const r = thrown[n.code]; return !!r && r.inHand && !!r.landed && r.landed.thing === n.code && r.landed.name === n.name && r.landed.kind === n.kind && r.landedOnTheFloorPlan && r.handEmpty; };

  let codes = LIST.map((n) => n.code);
  for (let k = 0; k < 3 && codes.length; k++) { await night(codes, 2 ** k, false); for (const c of codes) tries[c] = k + 1; codes = LIST.filter((n) => codes.includes(n.code) && !okKnock(n)).map((n) => n.code); }
  codes = LIST.filter((n) => n.thrown).map((n) => n.code);
  for (let k = 0; k < 3 && codes.length; k++) { await night(codes, 2 ** k, true); for (const c of codes) triesT[c] = k + 1; codes = LIST.filter((n) => codes.includes(n.code) && !okThrow(n)).map((n) => n.code); }

  const slow = (pass, t) => (t > 1 ? { slow: pass ? 'passed only in a later night with longer waits: a slow machine, not a fault' : 'failed three nights with the waits doubled each time: not a slow machine' } : {});
  for (const n of LIST) {
    const pass = okKnock(n), what = n.kind === 'lure' ? 'E sets it going and the step\'s list of sounds names it' : n.kind === 'auto' ? 'walking up to it sets it off and the step\'s list of sounds names it' : 'walking into it knocks it and the step\'s list of sounds names it';
    line(n.code, `${n.code}, ${n.name} (${n.kind}, ${n.room}): ${what}`, pass, { ...res[n.code], at: n.at, tries: tries[n.code], ...slow(pass, tries[n.code]) });
  }
  for (const n of LIST.filter((q) => q.thrown)) {
    const pass = okThrow(n);
    line(`${n.code}-throw`, `${n.code}, ${n.name}: a click picks it up, a click throws it, it lands, and the list names it where it landed`, pass, { ...thrown[n.code], at: n.at, tries: triesT[n.code], ...slow(pass, triesT[n.code]) });
  }
  line('errors', 'no page errors in the nights of the noise makers', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { seed, look, nights } };
}
