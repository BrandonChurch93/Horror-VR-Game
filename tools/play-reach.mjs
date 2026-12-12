// Hand-play check, step 5 (the player's eye): can a hiding spot be reached once the warning music starts?
// node tools/play-reach.mjs            no browser; writes out/work/reach.json and prints a summary
//
// The kit (kit/02): "Warning music starts when a hunter is within 16 m." Brandon: "music starts to play when one of them is
// close and you know you have to hide somewhere". The brief's step 5 asks where the game would feel unfair, and names "a
// hiding spot too far to reach once the music starts".
//
// The measure is mine, not the kit's, and it is a rough bound, not a night that was played:
//   - for every free 10 cm square of the walking grid (data/free.u8), the walk over the grid to the nearest place where a
//     player stands to get into a hiding spot (the spot's `door` in out/play.json's list, taken from data/map.json);
//   - the seconds to be hidden from there: that walk at the player's run (or walk) speed plus the config's time to get in;
//   - the seconds a hunter needs for the 16 m at its fastest speed in config/rules.json, if it comes straight for the player
//     from the instant the music starts (the worst case: the hunter knows where the player is and there is no detour).
// A square counts as "too far" for a hunter when the first is more than the second. Nothing random or clock-based is used.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, rules, NAV, isFree, roomAt, round } from './play-lib.mjs';
import { walkFrom } from './play-answers.mjs';
import { nightOf } from './play-seeds.mjs';

const play = JSON.parse(fs.readFileSync(path.join(ROOT, 'out/play.json'), 'utf8'));
const hides = play.things.hides.things, shut = play.seeds.hidingSpots.shut;
const res = NAV.res, NX = NAV.NX, NY = NAV.NY;
const cells = []; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const x = (i + 0.5) * res, z = (j + 0.5) * res; if (isFree(x, z)) cells.push([x, z]); }
const from = Object.fromEntries(hides.map((h) => [h.code, walkFrom(h.door[0], h.door[1])]));
const dist = Object.fromEntries(hides.map((h) => [h.code, Float32Array.from(cells, ([x, z]) => from[h.code](x, z))]));

const P = rules.player, music = rules.music;
const hunters = [['the Statue', rules.statue.chase], ['the Lamplighter', rules.lamp.chase], ['the Listener at its charge', rules.listener.charge], ['the Listener going to a sound', rules.listener.investigate]]
  .map(([who, speed]) => ({ who, metresASecond: speed, secondsForTheMusicsMetres: round(music / speed) }));
const pct = (sorted, q) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];

function look(name, open) {
  const n = cells.length, d = new Float32Array(n).fill(Infinity), which = new Array(n).fill(null);
  for (const h of open) { const D = dist[h.code]; for (let k = 0; k < n; k++) if (D[k] < d[k]) { d[k] = D[k]; which[k] = h.code; } }
  const reach = []; for (let k = 0; k < n; k++) if (Number.isFinite(d[k])) reach.push(k);
  const sorted = Float32Array.from(reach, (k) => d[k]).sort();
  let far = reach[0]; for (const k of reach) if (d[k] > d[far]) far = k;
  const byRoom = {};
  for (const k of reach) { const r = roomAt(cells[k][0], cells[k][1]) ?? 'none'; const b = (byRoom[r] ??= { squares: 0, farthest: 0, at: null, sum: 0 }); b.squares++; b.sum += d[k]; if (d[k] > b.farthest) { b.farthest = d[k]; b.at = cells[k]; } }
  const tooFar = (speedOfThePlayer) => Object.fromEntries(hunters.map((h) => [h.who, round(reach.filter((k) => d[k] / speedOfThePlayer + P.hideEnter > music / h.metresASecond).length / reach.length, 3)]));
  return { name, openSpots: open.map((h) => h.code), freeSquares: n, squaresWithNoWalkToASpot: n - reach.length,
    metresToTheNearestSpot: { half: round(pct(sorted, 0.5), 1), nineInTen: round(pct(sorted, 0.9), 1), farthest: round(d[far], 1), farthestAt: cells[far].map((v) => round(v, 1)), farthestRoom: roomAt(cells[far][0], cells[far][1]), itsNearestSpot: which[far] },
    secondsToBeHidden: { atARun: { half: round(pct(sorted, 0.5) / P.run + P.hideEnter, 1), nineInTen: round(pct(sorted, 0.9) / P.run + P.hideEnter, 1), farthest: round(d[far] / P.run + P.hideEnter, 1) },
      atAWalk: { half: round(pct(sorted, 0.5) / P.walk + P.hideEnter, 1), nineInTen: round(pct(sorted, 0.9) / P.walk + P.hideEnter, 1), farthest: round(d[far] / P.walk + P.hideEnter, 1) } },
    shareOfTheFloorTooFar: { atARun: tooFar(P.run), atAWalk: tooFar(P.walk) },
    byRoom: Object.fromEntries(Object.entries(byRoom).sort((a, b) => b[1].farthest - a[1].farthest).map(([r, b]) => [r, { squares: b.squares, meanMetres: round(b.sum / b.squares, 1), farthestMetres: round(b.farthest, 1), at: b.at.map((v) => round(v, 1)) }])) };
}

const out = { what: 'Hand-play check, step 5: the walk to the nearest hiding spot from every free square of the floor, against the time a hunter needs for the 16 m of the warning music. A rough bound of the check\'s own; no night was played.',
  config: { music, player: { run: P.run, walk: P.walk, hideEnter: P.hideEnter }, hunters },
  looks: [look('all 23 spots open (no night has that: 16 are open)', hides), ...Object.entries(shut).map(([seed, codes]) => look(`the night of seed ${seed} (shut: ${codes.join(', ')})`, hides.filter((h) => !codes.includes(h.code))))] };

// ---- at a fault: the player holds E with the feet still for the fix's time; how far is the nearest open spot from there? ----
// Nights of seeds 0 to 399 for the player of step 2 who goes to each fault as it breaks and stays by it (tools/play-seeds.mjs).
const faults = play.things.faults.things, MAX = 400;
const at = (node) => ({ x: NAV.x[node], y: NAV.y[node] }), jobNode = Object.fromEntries(NAV.jobs.map((j) => [j.code, j.node]));
const goes = (k, n) => (k === 0 ? at(NAV.start.node) : at(n.jobs[k - 1].node));
const fromFault = Object.fromEntries(faults.map((f) => [f.code, Object.fromEntries(hides.map((h) => [h.code, from[h.code](f.stand[0], f.stand[1])]))]));
const cases = [];
for (let seed = 0; seed < MAX; seed++) { const n = nightOf(seed, goes); for (const code of n.faults) { let best = null; for (const h of n.open) { const d = fromFault[code][h]; if (best === null || d < best.d) best = { d, h }; } cases.push({ seed, fault: code, metres: round(best.d, 1), spot: best.h }); } }
const cs = cases.map((c) => c.metres).sort((a, b) => a - b), worst = cases.reduce((a, b) => (b.metres > a.metres ? b : a));
out.atAFault = { what: `the walk from where the player stands to fix a fault to the nearest hiding spot open that night, over the ${cases.length} faults of the nights of seeds 0 to ${MAX - 1} (a player who goes to each fault as it breaks and stays by it)`,
  metres: { half: pct(cs, 0.5), nineInTen: pct(cs, 0.9), most: worst.metres, mostIs: worst },
  secondsToBeHiddenAtARun: { half: round(pct(cs, 0.5) / P.run + P.hideEnter, 1), nineInTen: round(pct(cs, 0.9) / P.run + P.hideEnter, 1), most: round(worst.metres / P.run + P.hideEnter, 1) },
  shareTooFar: { atARun: Object.fromEntries(hunters.map((h) => [h.who, round(cases.filter((c) => c.metres / P.run + P.hideEnter > music / h.metresASecond).length / cases.length, 3)])), atAWalk: Object.fromEntries(hunters.map((h) => [h.who, round(cases.filter((c) => c.metres / P.walk + P.hideEnter > music / h.metresASecond).length / cases.length, 3)])) },
  byFault: Object.fromEntries(faults.map((f) => { const mine = cases.filter((c) => c.fault === f.code), w = mine.length ? mine.reduce((a, b) => (b.metres > a.metres ? b : a)) : null; const all = Object.entries(fromFault[f.code]).sort((a, b) => a[1] - b[1]);
    return [f.code, { place: f.place, holdSeconds: f.holdSeconds, nights: mine.length, nearestOfAll23: { spot: all[0][0], metres: round(all[0][1], 1) }, fewestMetres: mine.length ? Math.min(...mine.map((c) => c.metres)) : null, mostMetres: w?.metres ?? null, mostIs: w ? { seed: w.seed, spot: w.spot } : null }]; })) };
fs.mkdirSync(path.join(ROOT, 'out/work'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/work/reach.json'), JSON.stringify(out, null, 1) + '\n');
for (const l of out.looks) {
  console.log(`\n${l.name}: ${l.freeSquares} free squares, ${l.squaresWithNoWalkToASpot} with no walk to a spot`);
  console.log(`  metres to the nearest spot: half the floor within ${l.metresToTheNearestSpot.half}, nine tenths within ${l.metresToTheNearestSpot.nineInTen}, farthest ${l.metresToTheNearestSpot.farthest} at ${l.metresToTheNearestSpot.farthestAt} (${l.metresToTheNearestSpot.farthestRoom}, nearest spot ${l.metresToTheNearestSpot.itsNearestSpot})`);
  console.log(`  seconds to be hidden at a run: ${JSON.stringify(l.secondsToBeHidden.atARun)}; at a walk: ${JSON.stringify(l.secondsToBeHidden.atAWalk)}`);
  console.log(`  share of the floor too far, at a run: ${JSON.stringify(l.shareOfTheFloorTooFar.atARun)}`);
  console.log(`  share of the floor too far, at a walk: ${JSON.stringify(l.shareOfTheFloorTooFar.atAWalk)}`);
  console.log(`  rooms, farthest first: ${Object.entries(l.byRoom).slice(0, 6).map(([r, b]) => `${r} ${b.farthestMetres} m (mean ${b.meanMetres})`).join('; ')}`);
}
const F = out.atAFault;
console.log(`\nat a fault (${cases.length} faults of ${MAX} nights): metres to the nearest open spot: half within ${F.metres.half}, nine tenths within ${F.metres.nineInTen}, most ${F.metres.most} (${JSON.stringify(F.metres.mostIs)})`);
console.log(`  seconds to be hidden at a run: ${JSON.stringify(F.secondsToBeHiddenAtARun)}`);
console.log(`  share too far at a run: ${JSON.stringify(F.shareTooFar.atARun)}`);
console.log(`  share too far at a walk: ${JSON.stringify(F.shareTooFar.atAWalk)}`);
for (const [c, b] of Object.entries(F.byFault)) console.log(`  ${c} ${b.place}: ${b.nights} nights, nearest of all 23 ${b.nearestOfAll23.spot} ${b.nearestOfAll23.metres} m; that night's nearest open: ${b.fewestMetres} to ${b.mostMetres} m${b.mostIs ? ` (most: seed ${b.mostIs.seed}, ${b.mostIs.spot})` : ''}`);
console.log(`\nhunters: ${hunters.map((h) => `${h.who} ${h.metresASecond} m/s, ${h.secondsForTheMusicsMetres} s for ${music} m`).join('; ')}`);
