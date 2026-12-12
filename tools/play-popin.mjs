// An extra kind, asked by the lead on Dec 11 (after `play-04`): the night's small things (noise makers, hiding spots, light
// switches, fault boxes, cameras) are now left out of the drawing when none of their rooms is seen. Walking up to one noise
// maker, one hiding spot and one light switch from the next room through a doorway: does any of them appear late (pop in)?
// What should happen: nothing a player can see changes; a thing in view is drawn from the first picture it is in view.
// How it is walked: the player is stood with `put` in the next room, three to four metres back from the doorway, on the straight
// line through the doorway to the thing, facing it (the walking grid has that line clear, so the thing is in view from the
// start). Then real keys: Ctrl and W, a stride at a time, the feet still again after each. At every stop two pictures are taken
// of the same view: as the game draws it, and with everything drawn (the game's own test switch,
// `window.__play.unseen.test(false)`, which draws what was left out and changes nothing else). They are compared in squares of
// 4 pixels; a square that differs by more than 12 of 255 counts. A thing that pops in would be in the second picture and not
// in the first at the stops before it appears.
// My measure, not the kit's: a stop passes when eight squares or fewer differ (two pictures of one view taken one after the other
// differed in 0 squares when I measured that on Dec 11). Motion is judged from these stops in a row, feet still at each: what a
// picture taken in mid-stride shows is not measured here.
import { openPage, makeLines, round, rules, map, differ, isFree, clearWalk, roomAt, LOOKS, say, SETTING } from './play-lib.mjs';

export const kind = 'popin';
LOOKS.small ??= { q: {}, size: { width: 640, height: 360 } };
// the three walks, picked in Node from data/map.json and the walking grid (the first of each kind in the north of the building
// with a clear straight line through a doorway; the Statue, which wakes first on seed 5, starts far to the south-west)
const WALKS = [
  { id: 'noise-maker', what: 'noise maker', code: 'N6', door: 'D3' },
  { id: 'hiding-spot', what: 'hiding spot', code: 'H9', door: 'D11' },
  { id: 'light-switch', what: 'light switch', code: 'switch 6', door: 'D1' },
];
function thingOf(w) {
  if (w.what === 'noise maker') { const n = map.noise.find((q) => q.code === w.code); return { name: n.name, room: n.room, x: n.x, z: n.y }; }
  if (w.what === 'hiding spot') { const h = map.hides.find((q) => q.code === w.code); return { name: h.name, room: h.room, x: h.x, z: h.y }; }
  const i = Number(w.code.split(' ')[1]) - 1, s = map.switches[i]; return { name: `the ${s.room} light switch`, room: s.room, x: s.x, z: s.y };
}
function lineOf(w) {
  const t = thingOf(w), d = map.doors.find((q) => q.code === w.door), other = d.a === t.room ? d.b : d.a;
  const L = Math.hypot(d.x - t.x, d.y - t.z), u = [(d.x - t.x) / L, (d.y - t.z) / L];
  for (const back of [4, 3.5, 3]) {
    const sx = d.x + u[0] * back, sz = d.y + u[1] * back, ex = t.x + u[0] * 1.2, ez = t.z + u[1] * 1.2;
    if (isFree(sx, sz) && roomAt(sx, sz) === other && isFree(ex, ez) && clearWalk(sx, sz, ex, ez, 0.15)) return { t, d, other, start: [round(sx), round(sz)], back, metresToTheDoorway: back, metresFromDoorwayToThing: round(L) };
  }
  return { t, d, other, start: null };
}

export async function run(ctx, opt = {}) {
  const seed = opt.seed ?? 5, L = makeLines(kind), { line } = L, errors = [];
  for (const w of WALKS) {
    if (opt.who && opt.who !== w.id) continue;
    const g = lineOf(w), m = { seed, thing: w.code, name: g.t.name, itsRoom: g.t.room, at: [g.t.x, g.t.z], through: w.door, from: g.other, startedAt: g.start, stops: [] };
    if (!g.start) { line(w.id, `extra, asked by the lead: walking up to a ${w.what} (${w.code}) through a doorway, it does not appear late`, false, { ...m, note: 'no clear straight line on the walking grid' }); continue; }
    const P = await openPage(ctx, seed, 'small');
    try {
      await P.start();
      m.hasTheSwitch = await P.G(() => !!window.__play?.unseen?.test);
      await P.put(g.start[0], g.start[1], g.t.x, g.t.z);
      await P.down('ControlLeft');
      for (let k = 0; k < 16; k++) {
        await P.settle((s) => s.player.pace === 'still', null, 2, 40);
        const n = await P.now(), far = Math.hypot(n.x - g.t.x, n.z - g.t.z);
        const last = await P.G(() => { const l = window.__play?.unseen?.last?.(); return l ? { leftOut: Array.isArray(l.hidden) ? l.hidden.length : l.hidden } : null; });
        const a = await P.png(`popin-${w.id}-${String(k).padStart(2, '0')}`);
        await P.G(() => window.__play.unseen.test(false));
        await P.settle(() => true, null, 2, 12);
        const lastAll = await P.G(() => { const l = window.__play?.unseen?.last?.(); return l ? { leftOut: Array.isArray(l.hidden) ? l.hidden.length : l.hidden } : null; });
        const b = await P.png(`popin-${w.id}-${String(k).padStart(2, '0')}-all`);
        await P.G(() => window.__play.unseen.test(true));
        await P.settle(() => true, null, 1, 12);
        const d = await differ(ctx, a, b, [0, 0, 1, 1]);
        const awake = n.creatures.filter((c) => c.awake).map((c) => ({ id: c.id, room: c.room, metresOff: round(Math.hypot(c.x - n.x, c.z - n.z)) }));
        m.stops.push({ stop: k, t: n.t, at: [round(n.x), round(n.z)], room: roomAt(n.x, n.z), metresToTheThing: round(far), squaresThatDiffer: d.changed, of: d.squares, box: d.box, meanDifference: d.meanDifference, leftOutByTheGame: last?.leftOut ?? null, leftOutWithAllDrawn: lastAll?.leftOut ?? null,
          effects: { dark: n.effects.dark, haze: n.effects.haze, strobe: n.effects.strobe }, creaturesAwake: awake, over: n.over });
        say(SETTING, w.code, 'stop', k, 'at', round(n.x), round(n.z), 'to go', round(far), 'squares that differ', d.changed, 'left out', last?.leftOut);
        if (far < 1.5 || n.over || n.t > 60) break;
        const before = [n.x, n.z];
        await P.down('KeyW'); await P.steps(1); await P.up('KeyW');
        await P.until((e) => e.player.pace === 'still', null, 12);
        const n2 = await P.last();
        if (Math.hypot(n2.x - before[0], n2.z - before[1]) < 0.05) { m.stoppedBy = 'the feet did not move (something in the way)'; break; }
      }
      await P.up('ControlLeft');
    } finally { errors.push(...P.errors); await P.close(); }
    const s = m.stops, clean = s.every((q) => !q.effects.dark && !q.effects.haze && !q.effects.strobe && !q.over && q.creaturesAwake.every((c) => c.metresOff > 15));
    const worst = s.reduce((a, q) => (q.squaresThatDiffer > (a?.squaresThatDiffer ?? -1) ? q : a), null);
    const strides = s.slice(1).map((q, i) => round(Math.hypot(q.at[0] - s[i].at[0], q.at[1] - s[i].at[1])));
    line(w.id, `extra, asked by the lead: walking up to a ${w.what} (${w.code}, ${g.t.name}) from the next room (${g.other}) through doorway ${w.door}, it does not appear late`,
      m.hasTheSwitch && s.length >= 4 && clean && s.every((q) => q.squaresThatDiffer <= 8) && s[s.length - 1].metresToTheThing < 2.5 && s.some((q) => q.room === g.other) && s.some((q) => q.room === g.t.room),
      { ...m, stopsMade: s.length, stopsInTheNextRoom: s.filter((q) => q.room === g.other).length, stopsInItsRoom: s.filter((q) => q.room === g.t.room).length, stridesMetres: strides, mostSquaresThatDiffer: worst?.squaresThatDiffer ?? null, atStop: worst?.stop ?? null, nothingElseGoingOn: clean,
        pictures: `out/play/popin-${w.id}-NN${SETTING === 'desktop' ? '' : '-' + SETTING}.png (as drawn) and -NN-all (everything drawn)` });
  }
  line('errors', 'no page errors in the nights of this kind', errors.length === 0, { errors: errors.slice(0, 5) });
  return { lines: L.lines, run: { seed, look: 'small, 640 by 360, default drawing', measure: 'mine, not the kit\'s: at each stop the picture as drawn and the picture with everything drawn are compared in squares of 4 pixels; a square counts when it differs by more than 12 of 255; a stop passes with eight squares or fewer' } };
}
