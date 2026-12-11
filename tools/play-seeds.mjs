// node tools/play-seeds.mjs [--max 400] [--json]
// Step 2 of the hand-play check, in Node, no browser: which seeds' nights hold which faults and which open hiding spots,
// and the fewest seeds that together hold all twelve faults and all 23 spots.
//
// What the seed alone decides: which seven hiding spots are shut, the wake order, the three times a fault breaks.
// What it does not decide alone: WHICH fault breaks. The rules pick it when its time comes, from the faults in a wing not
// yet used tonight that are at least `jobs.minWalk` metres' walk from where the player stands at that moment. So a night's
// faults are named here for a stated player:
//   'goes'   stands at the start desk until the first fault breaks, is then at that fault until the second breaks, then at
//            the second until the third breaks (a player who goes to each fault and stays by it);
//   'desk'   never leaves the start desk;
//   'first'  the first fault only, for a player standing at a named place (the start desk, or the Plant room's breaker for
//            the faults of the front wing, which are too near the desk to break first for a player at it).
// Creatures are left asleep in this search (they do not take part in the pick).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSim } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8'));
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, X = W.X, Y = W.Y;
const MAX = +arg('max', 400);
const JOBS = map.jobs.map((j) => j.code), HIDES = map.hides.map((h) => h.code);
const jobNode = Object.fromEntries(nav.jobs.map((j) => [j.code, j.node]));
const at = (node) => ({ x: X[node], y: Y[node] });
const START = at(nav.start.node);

// One night for a stated player. where(k, night): the place to stand while waiting for fault k (0, 1, 2).
export function nightOf(seed, where, upTo = 3) {
  const n = sim.openNight(rules, null, seed, { tell: true, only: [] });
  const shut = HIDES.filter((_, i) => !n.hideOpen[i]);
  const times = [...n.jobTimes].map((t) => +t.toFixed(3));
  let more = true;
  while (more && n.jobs.length < upTo) { const p = where(n.jobs.length, n); more = n.tick({ x: p.x, y: p.y, pace: 'still', flash: false, tablet: false }); }
  return { seed, faults: n.jobs.map((j) => j.code), brokeAt: n.jobs.map((j) => j.brokeAt), walk: n.jobs.map((j) => +j.walk.toFixed(1)), times, shut, open: HIDES.filter((c) => !shut.includes(c)), order: n.order.map((i) => ['statue', 'lamp', 'listener'][i]) };
}
const goes = (k, n) => (k === 0 ? START : at(n.jobs[k - 1].node));
const desk = () => START;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const t0 = Date.now();
  const G = [], D = [];
  for (let s = 0; s < MAX; s++) { G.push(nightOf(s, goes)); D.push(nightOf(s, desk)); }
  const bit = (codes, all) => codes.reduce((m, c) => m | (1 << all.indexOf(c)), 0);
  const FULLJ = (1 << JOBS.length) - 1;

  // hiding spots: two nights hold all 23 when no spot is shut in both
  let pair = null;
  for (let b = 1; b < MAX && !pair; b++) for (let a = 0; a < b && !pair; a++) if (!G[a].shut.some((c) => G[b].shut.includes(c))) pair = [a, b];

  // faults, player 'goes': the fewest seeds whose nights hold all twelve. Searched by size, smallest seeds first.
  function cover(N, size, needPair) {
    const masks = G.slice(0, N).map((g) => bit(g.faults, JOBS));
    const found = []; const pick = [];
    (function go(from, have) {
      if (found.length) return;
      if (pick.length === size) {
        if (have !== FULLJ) return;
        if (needPair && !pick.some((a, i) => pick.slice(i + 1).some((b) => !G[a].shut.some((c) => G[b].shut.includes(c))))) return;
        found.push([...pick]); return;
      }
      for (let s = from; s < N && !found.length; s++) {
        const add = masks[s] & ~have; if (!add) continue;
        // not enough picks left to reach twelve: each night adds three at most
        const left = size - pick.length - 1, missing = JOBS.length - bitCount(have | masks[s]);
        if (missing > left * 3) continue;
        pick.push(s); go(s + 1, have | masks[s]); pick.pop();
      }
    })(0, 0);
    return found[0] ?? null;
  }
  function bitCount(m) { let c = 0; while (m) { c += m & 1; m >>>= 1; } return c; }
  const sizes = {};
  for (const size of [4, 5, 6]) { let hit = null; for (let N = size; N <= MAX && !hit; N += 1) hit = N >= size ? cover(N, size, false) : null; sizes[size] = hit; if (hit) break; }
  const fewest = Object.entries(sizes).find(([, v]) => v);
  let both = null;
  if (fewest) for (let N = +fewest[0]; N <= MAX && !both; N++) both = cover(N, +fewest[0], true);

  // the first fault only: for each fault, the lowest seed whose first fault it is, for a player at the desk, else at the Plant room breaker
  const PLANT = at(jobNode.J1);
  const first = {};
  for (const g of D) { const j = g.faults[0]; if (j && !(j in first)) first[j] = { seed: g.seed, stand: 'the start desk', x: START.x, z: START.y, breaksAt: g.brokeAt[0], walk: g.walk[0], shut: g.shut }; }
  for (let s = 0; s < MAX && JOBS.some((j) => !(j in first)); s++) { const g = nightOf(s, () => PLANT, 1), j = g.faults[0]; if (j && !(j in first)) first[j] = { seed: s, stand: 'the Plant room breaker (J1)', x: PLANT.x, z: PLANT.y, breaksAt: g.brokeAt[0], walk: g.walk[0], shut: g.shut }; }

  const wings = {}; for (const j of map.jobs) (wings[j.wing] = wings[j.wing] || []).push(j.code);
  const deskNever = JOBS.filter((j) => !D.some((g) => g.faults.includes(j)));
  const tenDiffer = { faults: new Set(G.slice(0, 10).map((g) => g.faults.join())).size, orders: new Set(G.slice(0, 10).map((g) => g.order.join())).size, shut: new Set(G.slice(0, 10).map((g) => g.shut.join())).size };
  const out = {
    searched: { seeds: `0 to ${MAX - 1}`, seconds: +((Date.now() - t0) / 1000).toFixed(1) },
    faultWings: wings,
    hidingSpots: { fewestSeeds: 2, why: 'a night shuts one of each of the six pairs and one of the three optional spots; two nights hold all 23 when no spot is shut in both, and one night never can', seeds: pair, shut: pair ? Object.fromEntries(pair.map((s) => [s, G[s].shut])) : null },
    faults: {
      fewestSeeds: fewest ? +fewest[0] : null,
      why: 'a night has three faults in three different wings; the back wing has five faults, so five nights at least',
      noSetOf: Object.entries(sizes).filter(([, v]) => !v).map(([k]) => +k),
      player: 'goes to each fault as it breaks and stays by it',
      seeds: fewest ? fewest[1] : null,
      carry: fewest ? Object.fromEntries(fewest[1].map((s) => [s, { faults: G[s].faults, breakAtSeconds: G[s].brokeAt, walkMetres: G[s].walk }])) : null,
    },
    both: both ? { seeds: both, carry: Object.fromEntries(both.map((s) => [s, { faults: G[s].faults, breakAtSeconds: G[s].brokeAt, shut: G[s].shut, wakeOrder: G[s].order }])), allSpots: both.filter((a) => both.some((b) => b !== a && !G[a].shut.some((c) => G[b].shut.includes(c)))) } : null,
    atTheDeskAllNight: { neverBreak: deskNever, note: 'for a player who never leaves the start desk, in the seeds searched' },
    firstFault: Object.fromEntries(JOBS.map((j) => [j, first[j] ?? null])),
    tenNights: { seeds: '0 to 9', differentFaultSets: tenDiffer.faults, differentWakeOrders: tenDiffer.orders, differentShutSets: tenDiffer.shut, nights: G.slice(0, 10).map((g) => ({ seed: g.seed, faults: g.faults, order: g.order, shut: g.shut })) },
  };
  if (arg('json', false)) console.log(JSON.stringify(out));
  else console.log(JSON.stringify(out, null, 1));
}
