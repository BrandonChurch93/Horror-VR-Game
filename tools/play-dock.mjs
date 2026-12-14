// An extra kind, asked by the lead on Dec 12 (12:27 AM MT, after `play-08` made the loading dock the first rough room on the
// Play settings): the three creatures' stand-ins in the rough dock with the flashlight off: can each be made out at 5 m?
// Brandon's words this is held to: "I do not like the idea of your eyes, not being able to see an enemy."
//
// This is the game's own creature in a night (the ones that move), not the still figures of the judged pictures. Each is got
// into the dock by the rules, in a night of its own in which it wakes first, with the flashlight put out with F at the start:
//   the Lamplighter   wakes in the dock (the map). The player is stood far off (the Plant room) for the wake.
//   the Listener      wakes in Storage. The player walks into the pallet jack in the dock (N1, W held: a knock) and is stood far
//                     off in the picture of the knock; the Listener comes to the noise.
//   the Statue        wakes in the Sculpture court and hunts by sight. The player is stood 5 m ahead of it, picture by picture,
//                     along a walk from the court through the Armour hall and the corridor into the dock; it follows.
// When the creature is in the dock its speeds are set to a centimetre a second with the game's test-only `window.__game.set`
// (allowed by the lead for the kind `standins`; nothing of how it is drawn is set) and the clock is stopped. The player is then
// stood 5 m from it, facing it, where the floor is free and the straight line to it is clear, and the picture is taken twice at
// the same instant: as drawn, and with the creature left out of the drawing (tools/play-lib.mjs, framesCtx). What differs is
// the creature. The check hands the game the time of each picture (a quarter of a second a picture), so the same seed gives
// the same pictures on any machine.
//
// The same again in the Armour hall, the second rough room (`play-09`; asked by the lead Dec 12, 1:10 AM MT), as the kind
// `armour` (tools/play-armour.mjs runs this file with the other room). The ways into it, by the rules:
//   the Statue        the same walk, shorter: from the court through the arch into the Armour hall.
//   the Listener      the player walks into the rack of halberds (N15, a noise that carries a wing) and is stood far off.
//   the Lamplighter   hunts light. The flashlight is put on with F after its wake and the player is stood 5 m ahead of it,
//                     facing it, along a walk from the dock through the corridor into the Armour hall; when it is in the
//                     hall its speeds are set and the flashlight is put out with F again for the picture.
//
// My measure, not the kit's, and the same as in the kind `standins`: the two pictures are compared in squares of 4 pixels by
// brightness (Rec. 709 weights); made out = twelve squares or more differ by more than 12 of 255, by 16 or more on average.
// Given beside it and held to nothing: how many squares differ by more than 2, 4 and 8 (how big the figure is in the frame and
// how faint), how bright its own squares are against what is behind them, and the same pair again with the flashlight on.
import fs from 'node:fs';
import { openPage, makeLines, round, rules, map, stepsFor, read, differ, isFree, clearWalk, roomAt, framesCtx, framesOf, NAV, say, SETTING, second, secondSaid, SECOND_WORDS } from './play-lib.mjs';

export const kind = 'dock';
const NAMES = { statue: 'the Statue', lamp: 'the Lamplighter', listener: 'the Listener' };
const WHOLE = [0, 0, 1, 1], OFF = 5;
// the two rough rooms. `doors`: the creature is held to be in the room when it is 2.5 m or more from each of these
const ROOMS = {
  dock: { room: 'dock', name: 'the loading dock', which: 'the first rough room', short: 'the dock',
    statue: { to: [6.1, 3.1], doors: ['D1'] }, listener: { thing: 'N1', doors: ['D6'] }, lamp: null },
  armour: { room: 'armour', name: 'the Armour hall', which: 'the second rough room', short: 'the Armour hall',
    statue: { to: [8.3, 18.5], doors: ['D10', 'D13', 'D15'] }, listener: { thing: 'N15', doors: ['D10', 'D13', 'D15'] }, lamp: { to: [8.3, 24.5], doors: ['D10', 'D13', 'D15'] } },
  // Antiquities, asked by the lead on Dec 12 (2:33 AM MT, with play-10): "the fourth rough room". The middle of the room is the
  // tomb; the walks end in the open floor south-east of it (54, 23.5), 52 m from the court and 62 m from the dock by my walk.
  antiq: { room: 'antiq', name: 'Antiquities', which: 'the fourth rough room', short: 'Antiquities',
    statue: { to: [54, 23.5], doors: ['D12', 'D14', 'D17'], deep: { from: [49.4, 18.8] } }, listener: { thing: 'N22', doors: ['D12', 'D14', 'D17'] }, lamp: { to: [54, 23.5], doors: ['D12', 'D14', 'D17'] } },
};
let ROOM = 'dock';

// a walk from a to b over the floor a body can stand on, keeping `keep` metres from everything else (squares of 20 cm)
export function walk(a, b, keep = 0.3, cell = 0.2) {
  const NX = Math.round(map.W / cell), NY = Math.round(map.H / cell), ok = new Uint8Array(NX * NY);
  const ring = Array.from({ length: 8 }, (_, k) => [Math.cos(k * Math.PI / 4) * keep, Math.sin(k * Math.PI / 4) * keep]);
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = (i + 0.5) * cell, z = (j + 0.5) * cell; ok[j * NX + i] = isFree(x, z) && ring.every(([dx, dz]) => isFree(x + dx, z + dz)) ? 1 : 0; }
  const id = (p) => Math.floor(p[1] / cell) * NX + Math.floor(p[0] / cell), s = id(a), e = id(b);
  const from = new Int32Array(NX * NY).fill(-1), far = new Float64Array(NX * NY).fill(Infinity), done = new Uint8Array(NX * NY), open = [s];
  const N = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
  far[s] = 0; from[s] = s;
  while (open.length) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (far[open[k]] < far[open[bi]]) bi = k;
    const u = open.splice(bi, 1)[0]; if (done[u]) continue; done[u] = 1; if (u === e) break;
    const ui = u % NX, uj = Math.floor(u / NX);
    for (const [di, dj, w] of N) {
      const i = ui + di, j = uj + dj; if (i < 0 || j < 0 || i >= NX || j >= NY) continue;
      const v = j * NX + i; if (!ok[v] || done[v]) continue;
      if (di && dj && (!ok[uj * NX + i] || !ok[j * NX + ui])) continue;
      if (far[u] + w < far[v]) { far[v] = far[u] + w; from[v] = u; open.push(v); }
    }
  }
  if (from[e] < 0) return null;
  const pts = []; for (let u = e; ; u = from[u]) { pts.push([round((u % NX + 0.5) * cell), round((Math.floor(u / NX) + 0.5) * cell)]); if (u === s) break; }
  pts.reverse();
  const cum = [0]; for (let k = 1; k < pts.length; k++) cum.push(round(cum[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]), 3));
  return { pts, cum, metres: round(cum[cum.length - 1], 1) };
}
// where to look from: in the room, OFF metres from the creature, the floor free there and the straight line clear up to a
// metre short of it. With `toward` (where the player stood at the last step of the rules, which is where a creature that hunts
// the player is turned to): the nearest that holds to the line from the creature to that place, going out from it in steps of
// five degrees to either side, so that the creature is seen from in front, as a player it comes for sees it. (Runs 1 to 4
// went round from east, and from the side the Statue shows its arms; from in front it is a thin post.) Without it: from east.
function lookFrom(cx, cz, toward = null, refused = null) {
  const a0 = toward ? Math.atan2(toward[1] - cz, toward[0] - cx) : 0;
  for (let k = 0; k < 72; k++) {
    const off = toward ? (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 36 : k * Math.PI / 36, a = a0 + off, x = cx + Math.cos(a) * OFF, z = cz + Math.sin(a) * OFF;
    if (!isFree(x, z) || roomAt(x, z) !== ROOM || roomAt(x + 0.3, z) !== ROOM || roomAt(x - 0.3, z) !== ROOM || roomAt(x, z + 0.3) !== ROOM || roomAt(x, z - 0.3) !== ROOM) continue;
    if (!clearWalk(x, z, cx + Math.cos(a) * 1.0, cz + Math.sin(a) * 1.0, 0.05)) continue;
    if (refused?.has(`${round(x)},${round(z)}`)) continue;                       // the game's `put` would not stand the player there
    return toward ? { x: round(x), z: round(z), degreesOffTheLineToWhereThePlayerStood: round(off * 180 / Math.PI, 0) } : { x: round(x), z: round(z), degreesRoundFromEast: k * 5 };
  }
  return null;
}
// where to start a walk into a thing at (mx, mz): a place a body can stand, about a metre off, with a clear run to it
function runUp(mx, mz) {
  for (const d of [1.2, 1.0, 1.4, 0.8]) for (let k = 0; k < 24; k++) {
    const a = k * Math.PI / 12, x = mx + Math.cos(a) * d, z = mz + Math.sin(a) * d;
    if (isFree(x, z) && roomAt(x, z) === ROOM && clearWalk(x, z, mx + Math.cos(a) * 0.5, mz + Math.sin(a) * 0.5, 0.05)) return { x: round(x), z: round(z), metresOff: d };
  }
  return null;
}
// In the page, picture by picture, with the check's clock at `inc` seconds a picture: fn(the night, arg, the record, the game) is
// called once a picture; when it gives back something true the clock is stopped in that picture. Gives up after `most` pictures.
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

export const run = (ctx, opt = {}) => runIn(ctx, opt, 'dock');
export async function runIn(ctx, opt, where) {
  const R = ROOMS[where]; ROOM = R.room;
  const L = makeLines(where), { line, skip } = L, errors = [], nights = [];
  const all = JSON.parse(fs.readFileSync(new URL('../out/play.json', import.meta.url), 'utf8'));
  const firstOf = (id) => all.seeds.tenNights.nights.find((n) => n.order[0] === id)?.seed;
  const FAR = [59.05, 2.75, 59.05, 1.75], SMALL = { width: 320, height: 180 }, FC = framesCtx(ctx);
  const seen = (d) => !!d && d.changed >= 12 && d.meanDifference >= 16;
  const speeds = (id) => Object.keys(rules[id]).filter((k) => ['patrol', 'chase', 'investigate', 'charge', 'searchSpeed'].includes(k)).map((k) => `${id}.${k}`);
  const door = (code) => { const d = map.doors.find((q) => q.code === code); return [d.x, d.y]; };
  // in the page, once a picture: the player is stood `ahead` metres along the walk in front of the creature, facing it, until
  // the creature is in the room and `inside` metres or more from each of the doors; then its speeds are set
  const lead = (P, id, W, doors, inside = 2.5) => drive(P, (n, a, hand, game) => {
    const s = n.creatures.find((q) => q.id === a.id);
    if (n.phase !== 'night') throw new Error('the night ended: ' + n.phase);
    if (s.room === a.room && a.doors.every((d) => Math.hypot(s.x - d[0], s.z - d[1]) >= a.inside)) return { at: [s.x, s.z], room: s.room, mode: s.mode, t: n.t, set: a.set.map((p) => [p, game.set(p, 0.01)]) };
    let bi = 0, bd = 1e9; for (let i = 0; i < a.pts.length; i++) { const d = Math.hypot(a.pts[i][0] - s.x, a.pts[i][1] - s.z); if (d < bd) { bd = d; bi = i; } }
    let j = bi; while (j < a.pts.length - 1 && a.cum[j] - a.cum[bi] < a.ahead) j++;
    game.put(a.pts[j][0], a.pts[j][1], s.x, s.z);
    (window.__way ??= []).push([n.t, s.x, s.z, s.room, s.mode, a.pts[j][0], a.pts[j][1], +bd.toFixed(2)]);
    return null;
  }, { id, room: ROOM, doors: doors.map(door), inside, pts: W.pts, cum: W.cum, ahead: OFF, set: speeds(id) }, 0.25, 400);

  for (const c of map.creatures) {
    if (opt.who && opt.who !== c.id) continue;                                 // npm run play -- --only dock --who statue
    const seed = opt.seed ?? firstOf(c.id), o = { seed, wakesFirst: c.id, metresOffWanted: OFF };
    const P = await openPage(FC, seed, 'full', { tune: 'hidden' }), F = framesOf(P);   // `set` needs the tuning panel made (it stays hidden)
    const me = (n) => n.creatures.find((q) => q.id === c.id);
    let why = null;
    try {
      await P.start();
      await P.tap('KeyF');
      o.flashlightOff = !!(await P.until((e) => e.player.flashlight === false, null, 12));
      await P.put(...FAR);
      await P.page.setViewportSize(SMALL);
      if (c.id === 'lamp' && !R.lamp) o.set = await P.G((paths) => paths.map((p) => [p, window.__game.set(p, 0.01)]), speeds(c.id));   // it stands where it wakes
      const woke = await P.until((e, id) => e.creatures.some((q) => q.id === id && q.awake), c.id, stepsFor(rules.wakes[0] + rules.wakeWait + 6), 0);
      if (!woke) why = 'it did not wake in the time given';
      else {
        o.wokeAt = woke.t;
        await F.pace(0); await F.wait(2);
        // the clock is brought to the edge of a step of the rules (5 ms a picture until the step's number changes): up to here the
        // night ran in real time, so the clock stood anywhere inside a step, and the 0.02 s of the put below fell over the edge
        // in some runs and not in others (Dec 12: the dock's Lamplighter t 31.5 and 31.75, Antiquities' 48.25 and 48.5).
        // With --edge only: it moves all three set-ups (Dec 12, 7:37 AM MT, the Armour hall: the Statue stood 0.8 m from where it stood
        // without it and the count went from 7 squares to 164), so the line's own way stays as it was and this is a side run.
        if (opt.edge) o.broughtToTheEdgeOfAStep = await F.align();
        if (c.id === 'lamp' && R.lamp) {
          const W = walk([c.wake.x, c.wake.y], R.lamp.to);
          o.how = { way: `it hunts light: the flashlight is put on with F and the player is stood 5 m ahead of it, facing it, picture by picture, on a walk from the dock into ${R.short}; then the flashlight is put out with F for the picture`, walkMetres: W?.metres ?? null };
          if (!W) why = `no walk found from the dock to ${R.short}`;
          else {
            await P.tap('KeyF'); await F.on(0.25); await F.on(0.25);
            o.how.flashlightOnForTheWalk = (await P.night()).player.flashlight;
            const r = await lead(P, c.id, W, R.lamp.doors);
            Object.assign(o.how, r); o.set = r.got?.set ?? null;
            o.how.itsWay = await P.G(() => (window.__way ?? []).filter((_, i, w) => i % 8 === 0 || i === w.length - 1));
            if (!r.ok) why = `the Lamplighter did not follow the flashlight into ${R.short} in ${round(r.pictures * 0.25)} s` + (r.error ? ` (${r.error})` : '');
            await P.tap('KeyF'); await F.on(0.25); await F.on(0.25);
            o.flashlightOff = (await P.night()).player.flashlight === false;
          }
        } else if (c.id === 'lamp') {
          const r = await drive(P, (n, a) => { const s = n.creatures.find((q) => q.id === a.id); return n.t >= a.until ? { at: [s.x, s.z], room: s.room, mode: s.mode, t: n.t } : null; }, { id: c.id, until: woke.t + rules.stage.wakeStep + 0.5 }, 0.25, 40);
          o.how = { way: 'it wakes in the dock; its speeds were set to a centimetre a second before the wake', ...r };
          if (!r.ok || r.got.room !== ROOM) why = `after its wake it was not in ${R.short}`;
        } else if (c.id === 'listener') {
          const n1 = map.noise.find((q) => q.code === R.listener.thing), A = runUp(n1.x, n1.y);
          o.how = { way: `the player walks into ${n1.code} (${n1.name}) in ${R.short} and is stood far off in the picture of the knock`, thing: [n1.x, n1.y], reach: n1.reach, metresFromItsWake: round(Math.hypot(n1.x - c.wake.x, n1.y - c.wake.y)), walkFrom: A };
          if (!A) why = `no place to walk into ${n1.code} from`;
          else {
            await P.put(A.x, A.z, n1.x, n1.y); await F.on(0.25);
            await P.down('KeyW');
            const k = await drive(P, (n, a, hand, game) => {
              const e = hand.steps[hand.steps.length - 1], hit = e && [].concat(e.sounds.knocked ?? []).find((q) => q.thing === a.code);
              if (!hit) return null;
              game.put(...a.far);
              const s = n.creatures.find((q) => q.id === 'listener');
              // kit/02: "A sting plays when a hunt starts within 30 m" (on foot: the lead, Dec 12, 3:20 AM MT). Given here, held to nothing in this kind (the kind `answers` holds it)
              return { t: e.t, knocked: hit, sting: !!e.sounds.sting, huntStarts: [].concat(e.sounds['hunt starts'] ?? []).map((q) => q.who), listenerAt: [s.x, s.z], listenerRoom: s.room, listenerMode: s.mode,
                playerAtTheKnock: [+e.x.toFixed(2), +e.z.toFixed(2)], metresToTheListenerInAStraightLine: +Math.hypot(s.x - e.x, s.z - e.z).toFixed(1) };
            }, { code: n1.code, far: FAR }, 0.25, 60);
            await P.up('KeyW');
            o.how.knock = k;
            if (k.ok) { const w = walk(k.got.listenerAt, [A.x, A.z]); k.got.metresToTheListenerByAWalk = w?.metres ?? null; }   // my own walk, 0.3 m kept from things, to where the player's run at the thing began
            if (!k.ok) why = `the walk into ${n1.code} gave no knock`;
            else {
              const r = await drive(P, (n, a, hand, game) => {
                const s = n.creatures.find((q) => q.id === 'listener');
                (window.__way ??= []).push([n.t, s.x, s.z, s.room, s.mode]);
                if (n.phase !== 'night') throw new Error('the night ended: ' + n.phase);
                if (!(s.room === a.room && (a.doors.every((d) => Math.hypot(s.x - d[0], s.z - d[1]) >= a.inside) || Math.hypot(s.x - a.thing[0], s.z - a.thing[1]) <= 1.5))) return null;
                return { at: [s.x, s.z], room: s.room, mode: s.mode, t: n.t, set: a.set.map((p) => [p, game.set(p, 0.01)]) };
              }, { room: ROOM, doors: R.listener.doors.map(door), inside: 2.5, thing: [n1.x, n1.y], set: speeds(c.id) }, 0.25, 240);
              Object.assign(o.how, r); o.set = r.got?.set ?? null;
              o.how.itsWay = await P.G(() => (window.__way ?? []).filter((_, i, w) => i % 4 === 0 || i === w.length - 1));
              if (!r.ok) why = `the Listener did not come into ${R.short} in ${round(r.pictures * 0.25)} s after the knock` + (r.error ? ` (${r.error})` : '');
            }
          }
        } else {
          // --deep (a look beside the line, kept out of the record with --to): the Statue is led and stopped as in the line, and
          // is then looked at not from in front but from the side of `deep.from`, a place chosen on the map so that what is
          // behind it in the picture is the room's own wall and not a doorway with another room behind it. (Three tries at
          // leading it further in, 2:46 to 2:54 AM MT on Dec 12, ended with the player caught: it cuts the corners of my walk.)
          const deep = opt.deep ? R.statue.deep : null;
          const W = walk([c.wake.x, c.wake.y + 1.2], R.statue.to);
          o.how = { way: `the player is stood 5 m ahead of it, picture by picture, on a walk from the court into ${R.short}; it follows by sight` + (deep ? `; for the picture it is looked at from the side of ${deep.from.join(', ')}, so that the room's own wall is behind it` : ''), walkMetres: W?.metres ?? null };
          if (!W) why = `no walk found from the court to ${R.short}`;
          else {
            const r = await lead(P, c.id, W, R.statue.doors);
            Object.assign(o.how, r); o.set = r.got?.set ?? null;
            o.how.itsWay = await P.G(() => (window.__way ?? []).filter((_, i, w) => i % 8 === 0 || i === w.length - 1));
            if (!r.ok) why = `the Statue did not follow into ${R.short} in ${round(r.pictures * 0.25)} s` + (r.error ? ` (${r.error})` : '');
          }
        }
      }
      if (!why) {
        // the picture: the clock is stopped; the player 5 m from it, facing it; as drawn and with it left out, the same instant.
        // The player is stood with `put` and the clock goes on by 0.02 s in one picture: the body takes the put and the view
        // moves, but no step of the rules is taken (a step is 0.25 s), so the creature stays where it is. Runs 1 and 2 let two
        // steps of the rules pass after the put, and in them the Statue, its speeds at a centimetre a second, changed place by
        // 0.44 to 0.62 m a time (between 6.25, 7.61 and 6.85, 7.55), so the pair was not at 5 m. If a step of the rules does
        // fall in the 0.02 s and the creature has moved, the player is stood again (up to twelve times). Where the game's
        // `put` gives false for a place (the dock, 2:17 AM: 7.71, 2.42), the next place round is tried.
        const live = () => P.G(() => { const b = window.__hand.body; return { x: +b.x.toFixed(2), z: +b.z.toFixed(2), yaw: b.yaw }; });
        // the Statue hunts by sight and is turned to the player: it is looked at from in front (see lookFrom)
        const last = await P.last(), toward = c.id === 'statue' ? (opt.deep && R.statue.deep ? R.statue.deep.from : [last.x, last.z]) : null;
        o.playerAtTheLastStepOfTheRules = [round(last.x), round(last.z)];
        let s = me(await P.night()), from = lookFrom(s.x, s.z, toward);
        o.stood = [];
        const refused = new Set();                                               // places the game's `put` gave false for: the next is tried
        for (let i = 0; from && i < 12; i++) {
          const step0 = await P.stepNow(), put = await P.put(from.x, from.z, s.x, s.z);
          await F.on(0.02);
          const s2 = me(await P.night()), moved = round(Math.hypot(s2.x - s.x, s2.z - s.z)), b = await live();
          o.stood.push({ put, wanted: [from.x, from.z], player: [b.x, b.z], itsPlace: [s2.x, s2.z], movedMetres: moved, mode: s2.mode, stepsOfTheRulesSinceThePut: (await P.stepNow()) - step0 });
          s = s2;
          if (put && moved <= 0.02) break;
          if (!put) refused.add(`${from.x},${from.z}`);
          from = lookFrom(s.x, s.z, toward, refused);
        }
        o.itStandsAt = [s.x, s.z]; o.lookedFrom = from;
        if (from && opt.deep && c.id === 'statue' && R.statue.deep) o.lookedFrom = { x: from.x, z: from.z, notFromInFront: true, theSideChosen: R.statue.deep.from, degreesOffTheLineToThatSide: from.degreesOffTheLineToWhereThePlayerStood };
        if (!from) why = `no free place 5 m from it in ${R.short} with a clear line to it`;
        else {
          await P.page.setViewportSize(P.size);
          await F.wait(4);
          const pair = async (tag) => {
            const n = await P.now(), q = me(await P.night()), b = await live(), ck = await P.G(() => window.__game.clock()), A = await P.png(`${where}-${c.id}${tag}`), A2 = await P.png(null);
            const left = await F.show('night creatures', c.id, false); await F.wait(2);
            const B = await P.png(`${where}-${c.id}${tag}-without`);
            await F.show('night creatures', c.id, true); await F.wait(1);
            // measured only, holds no line: how much the count moves with nothing changed. Five pictures on, the clock still stopped,
            // the same view is taken again (what differs from the first is the drawing's own unrest); then the pair is taken twice more.
            await F.wait(5); const A3 = await P.png(null), unrest = {}, again = [];
            for (const t of [1, 2, 4]) { const x = await differ(ctx, A, A3, WHOLE, 4, t); unrest[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference }; }
            for (let k = 0; k < (opt.shots ? 2 : 0); k++) {                           // (with --shots only: it was the same count twice more in every line of Dec 12, 6:23 to 7:10 AM MT)
              await F.wait(3); const Ak = await P.png(null); await F.show('night creatures', c.id, false); await F.wait(2); const Bk = await P.png(null);
              await F.show('night creatures', c.id, true); await F.wait(1);
              const x = await differ(ctx, Ak, Bk, WHOLE, 4, 12), y = await differ(ctx, Ak, Bk, WHOLE, 4, 2);
              again.push({ squares: x.changed, meanDifference: x.meanDifference, moreThan2: y.changed, itsBrightness: y.brightnessInFirst, behindIt: y.brightnessInSecond });
            }
            const d = await differ(ctx, A, B, WHOLE, 4, 12), r = (await read(ctx, A, { v: WHOLE })).parts.v, by = {};
            for (const t of [2, 4, 8]) { const x = await differ(ctx, A, B, WHOLE, 4, t); by[`moreThan${t}`] = { squares: x.changed, meanDifference: x.meanDifference, itsBrightness: x.brightnessInFirst, behindIt: x.brightnessInSecond, box: x.box }; }
            return { t: n.t, phase: n.screen.phase, over: n.over, flashlight: n.player.flashlight, pace: n.player.pace, player: [b.x, b.z], playerAtTheLastStepOfTheRules: [round(n.x), round(n.z)], eye: n.eye, itsPlace: [q.x, q.z], itsRoom: q.room, itsMode: q.mode, awake: q.awake,
              metresFromThePlayer: round(Math.hypot(q.x - b.x, q.z - b.z)), roomLit: n.lit.includes(ROOM), effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe }, faultsBroken: n.faults.filter((f) => f.brokeAt >= 0 && !(f.fixedAt >= 0)).map((f) => f.code),
              shownOnTheScreen: n.screen.creatures?.find((w) => w.name === c.id)?.shown ?? null, partsLeftOut: left, sameInstantTwice: (await differ(ctx, A, A2, WHOLE, 4, 2)).changed,
              picture: { brightness: r.mean, shareBrighterThan16: r.notBlack }, differs: d, itsBrightness: d.brightnessInFirst, behindIt: d.brightnessInSecond, fainter: by,
              theSameViewFivePicturesOn: unrest, thePairTakenTwiceMore: again,
              // measured only: the game's own count of steps since the page opened (the title's steps too). The game seeds its grain and
              // sample pattern with it (src/main.js: drawView(..., clock.step)), so two runs agree to the pixel only where it agrees.
              theGamesClock: ck, exact: { player: [b.x, b.z, b.yaw], itsPlace: [q.x, q.z] } };
          };
          o.off = await pair('');
          // measured only, holds no line: the same pair on each of the next six steps of the game's clock (a sixtieth of a second
          // each, the clock stopped between them). The game seeds its grain and its sample pattern with that count of steps
          // (src/main.js: drawView(..., clock.step)), so this is how far the count of squares moves with the seed alone, the
          // creature and the player where they are (the creature's speeds are a centimetre a second: under 2 mm in the six).
          o.off.theCountOnTheNextStepsOfTheClock = [];
          try { for (let k = 0; k < 6; k++) {
            await F.on(1 / 60);
            const ck = await P.G(() => window.__game.clock()), q = me(await P.night()), e = await P.last();
            const Ak = await P.png(null); await F.show('night creatures', c.id, false); await F.wait(2); const Bk = await P.png(null);
            await F.show('night creatures', c.id, true); await F.wait(1);
            const x = await differ(ctx, Ak, Bk, WHOLE, 4, 12), y = await differ(ctx, Ak, Bk, WHOLE, 4, 2);
            o.off.theCountOnTheNextStepsOfTheClock.push({ steps: ck.steps, t: e.t, itsPlace: [q.x, q.z], itsMode: q.mode, squares: x.changed, meanDifference: x.meanDifference, moreThan2: y.changed, itsBrightness: x.brightnessInFirst, behindIt: x.brightnessInSecond });
          } } catch (e) { o.off.theCountOnTheNextStepsOfTheClockStopped = String(e.message ?? e).split('\n')[0]; await F.show('night creatures', c.id, true).catch(() => {}); }
          // the same again with the flashlight on (given, held to nothing)
          await P.tap('KeyF'); await F.on(0.25); await F.on(0.25); await F.wait(3);
          o.on = await pair('-flashlight');
        }
      }
    } catch (e) { why = 'the check stopped: ' + String(e.message ?? e).split('\n')[0]; }
    finally { errors.push(...P.errors); await P.close(); nights.push({ seed, creature: c.id }); }
    const d = o.off?.differs, fair = !!d && o.flashlightOff && o.off.flashlight === false && o.off.itsRoom === ROOM && o.off.awake && !o.off.over && o.off.phase === 'night' && o.off.roomLit === false && Math.abs(o.off.metresFromThePlayer - OFF) <= 0.25 && o.off.partsLeftOut > 0 && o.off.sameInstantTwice === 0;
    say(SETTING, c.id, why ?? `squares that differ ${d?.changed} mean ${d?.meanDifference}; ${secondSaid(d, fair)}; more than 2: ${o.off?.fainter.moreThan2.squares}; flashlight on ${o.on?.differs.changed} mean ${o.on?.differs.meanDifference}`);
    const what = `extra, asked by the lead: ${NAMES[c.id]} standing in ${R.name} (${R.which}), the player ${OFF} m from it and facing it, flashlight off: it can be made out`;
    const pictures = ['', '-without', '-flashlight', '-flashlight-without'].map((w) => `out/play/${where}-${c.id}${w}${SETTING === 'desktop' ? '' : '-' + SETTING}.png`);
    if (why || !fair) skip(c.id, what, why ?? `not a fair pair: ${JSON.stringify({ flashlightOff: o.flashlightOff, off: o.off && { flashlight: o.off.flashlight, itsRoom: o.off.itsRoom, awake: o.off.awake, over: o.off.over, phase: o.off.phase, roomLit: o.off.roomLit, metres: o.off.metresFromThePlayer, partsLeftOut: o.off.partsLeftOut, sameInstantTwice: o.off.sameInstantTwice } })}`);
    else line(c.id, what, seen(d), { ...o, pictures, second: second(d, fair) });
    if (why || !fair) L.lines[L.lines.length - 1].measured = { ...o, pictures };
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5), nights: nights.length });
  return { lines: L.lines, run: { look: 'full, 960 by 540', nights, measure: 'mine, not the kit\'s, the same as in the kind standins: the picture as drawn and the same instant with the creature left out are compared in squares of 4 pixels by brightness (Rec. 709 weights); a square counts when it differs by more than 12 of 255; made out means twelve squares or more, by 16 of 255 or more on average. The squares that differ by more than 2, 4 and 8 are given beside it and held to nothing. ' + SECOND_WORDS } };
}
