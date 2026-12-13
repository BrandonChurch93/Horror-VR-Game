// node tools/qa1.mjs [--nights 300] [--seed 1]
// kit/09-QA-GAUNTLET.md section 1, lines 2 and 4, counted on scripted nights of the game's own rules (src/sim/night.js) in Node.
// No browser. Lines 1, 3 and 5 of that section have their own checks (npm run bot, npm run balance, npm run determinism).
//   line 2  "Ten seeded nights give different faults, wake orders and open hiding spots": the ten nights seed .. seed + 9 of the
//           average player, each played to its end; how many different sets of faults, wake orders and sets of shut hiding
//           spots they give, and whether any two nights are alike in all three.
//   line 4  "No wake within 20 m. No catch within 2 s of a wake. Warning music before every catch from out of view":
//           --nights nights of each of the three scripted players. For every wake: how far the creature was from the player
//           (the rules' own distance, `dP`: the longer of the walk and the straight line) in the step before it woke, and how
//           long after its hour it woke. For every catch: the seconds since the one that caught woke, and for how many seconds
//           without a break the warning music had named it (its distance within `musicR`, as src/game/session.js sends it).
//           "Out of view" is mine, not the kit's: at the catch the one that caught is more than 60 degrees off the way the
//           player faces.
// The rules hold a creature back while the player is within `wakeClear` metres; held back `wakeWait` seconds it wakes anyway and
// takes `wakeTell` seconds before it does anything (config/rules.json; Round 15). The lead ruled on Dec 12, 11:40 PM MT that the
// kit's sentence is read as the rules run: a wake within `wakeClear` fails unless the creature was held back the full
// `wakeWait`, and one held back must not act (leave the place it woke at, stop patrolling, or catch) before `wakeTell` has
// passed. How many wakes were held back is said beside the line as a number.
// Nothing here changes a rule. The record is out/qa1.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSim, SKILLS } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), X = W.X, Y = W.Y, dt = rules.dt;
const N = +arg('nights', 300), S0 = +arg('seed', 1), OUT_OF_VIEW = 60;
const round = (v, n = 2) => +(+v).toFixed(n);
const out = { nights: N, firstSeed: S0, rules: { wakeClear: rules.wakeClear, wakeWait: rules.wakeWait, wakeTell: rules.wakeTell, music: rules.music, wakes: rules.wakes }, lines: [] };
let pass = true;
const line = (id, what, ok, facts) => { out.lines.push({ id, what, ok, ...facts }); if (!ok) pass = false; console.log(`${ok ? 'ok  ' : 'FAIL'} ${id}  ${what}  ${JSON.stringify(facts)}`); };

// one night to its end, with what the lines above ask for
function play(skill, seed) {
  const A = sim.openNight(rules, SKILLS[skill], seed, { tell: true });
  const wakes = [], wokeAt = [-1, -1, -1], musicSince = [-1, -1, -1], mine = [null, null, null], from = [-1, -1, -1];
  for (;;) {
    const before = A.C.map((c) => (c.awake ? null : c.dP));
    const more = A.tick(), t = A.t;
    for (const c of A.C) {
      if (c.awake && wokeAt[c.i] < 0) {
        wokeAt[c.i] = t;
        const straight = Math.hypot(X[c.node] - A.P.px, Y[c.node] - A.P.py);
        wakes.push(mine[c.i] = { who: c.id, t, late: round(t - c.wakeAt), far: round(before[c.i] ?? c.dP), straight: round(straight), acted: null }); from[c.i] = c.node;
      }
      // the first thing it does after waking: it leaves the place it woke at, or stops patrolling
      else if (c.awake && mine[c.i].acted === null && (c.node !== from[c.i] || c.mode !== 'patrol')) mine[c.i].acted = round(t - wokeAt[c.i]);
      if (c.awake && c.dP <= A.musicR(c)) { if (musicSince[c.i] < 0) musicSince[c.i] = t; } else musicSince[c.i] = -1;
    }
    if (!more) break;
  }
  const r = A.result; let caught = null;
  if (r.caughtBy) {
    const c = A.C.find((k) => k.id === r.caughtBy), P = A.P;
    const to = [X[c.node] - P.px, Y[c.node] - P.py], fl = Math.hypot(P.fx || 0, P.fy || 0), tl = Math.hypot(to[0], to[1]);
    const off = fl > 1e-6 && tl > 1e-6 ? Math.acos(Math.max(-1, Math.min(1, (to[0] * P.fx + to[1] * P.fy) / (fl * tl)))) * 180 / Math.PI : null;
    caught = { who: c.id, t: r.tCatch, afterWake: round(r.tCatch - wokeAt[c.i]), music: musicSince[c.i] < 0 ? 0 : round(r.tCatch - musicSince[c.i] + dt), offView: off === null ? null : round(off, 0), while: r.catchWhile };
  }
  return { seed, skill, wakes, caught, win: r.win, reason: r.reason, faults: r.jobs, order: r.order, shut: r.shut };
}

/* ---------- line 2 ---------- */
const ten = []; for (let s = S0; s < S0 + 10; s++) ten.push(play('average', s));
const key = { faults: (n) => [...n.faults].sort().join(' '), order: (n) => n.order.join(' '), shut: (n) => [...n.shut].sort().join(' ') };
const kinds = Object.fromEntries(Object.entries(key).map(([k, f]) => [k, new Set(ten.map(f)).size]));
const whole = new Set(ten.map((n) => key.faults(n) + '|' + key.order(n) + '|' + key.shut(n))).size;
line('1.2', 'ten seeded nights differ: no two alike in faults, wake order and shut hiding spots together, and each of the three takes more than one value',
  whole === 10 && kinds.faults > 1 && kinds.order > 1 && kinds.shut > 1,
  { seeds: `${S0} to ${S0 + 9}`, differentNights: whole, differentFaultSets: kinds.faults, differentWakeOrders: kinds.order, ofWakeOrdersThereAre: 6, differentShutSets: kinds.shut });
out.ten = ten.map((n) => ({ seed: n.seed, faults: n.faults, order: n.order, shut: n.shut }));

/* ---------- line 4 ---------- */
const all = []; for (const k of ['careless', 'average', 'careful']) for (let s = S0; s < S0 + N; s++) all.push(play(k, s));
const wakes = all.flatMap((n) => n.wakes.map((w) => ({ ...w, seed: n.seed, skill: n.skill })));
const onTime = wakes.filter((w) => w.late < rules.wakeWait), held = wakes.filter((w) => w.late >= rules.wakeWait);
const nearOnTime = onTime.filter((w) => w.far <= rules.wakeClear), nearHeld = held.filter((w) => w.far <= rules.wakeClear);
const least = (a, f) => (a.length ? a.reduce((m, v) => (f(v) < f(m) ? v : m)) : null);
// the kit's sentence as the lead ruled it on Dec 12, 11:40 PM MT: read as the rules run
const early = nearHeld.filter((w) => w.acted !== null && w.acted < rules.wakeTell), caughtEarly = all.filter((n) => n.caught && n.wakes.some((w) => w.who === n.caught.who && w.late >= rules.wakeWait && w.far <= rules.wakeClear) && n.caught.afterWake < rules.wakeTell);
line('1.4a', `no wake within ${rules.wakeClear} m of the player unless the creature was held back the full ${rules.wakeWait} s, and then ${rules.wakeTell} s before it acts`, nearOnTime.length === 0 && early.length === 0 && caughtEarly.length === 0,
  { wakes: wakes.length, withinAndNotHeldBackTheFullWait: nearOnTime.length, nearestNotHeldBack: least(onTime, (w) => w.far), heldBackTheFullWait: held.length, ofThoseWithin: nearHeld.length, nearestOfThose: least(nearHeld, (w) => w.far),
    ofThoseActedBeforeTheTell: early.length, soonestActed: least(nearHeld.filter((w) => w.acted !== null), (w) => w.acted)?.acted ?? null, caughtBeforeTheTell: caughtEarly.length });
// every wake with the player inside wakeClear, held back or not: a number beside the line above
const allNear = wakes.filter((w) => w.far <= rules.wakeClear);
out.wakesWithin = { line: 'No creature wakes within 20 m of the player (kit/02, kit/07, kit/09 line 4)', heldBackTheFullWait: nearHeld.length, wakes: wakes.length, within: allNear.length, share: round(allNear.length / Math.max(1, wakes.length), 3),
  byCreature: Object.fromEntries(['statue', 'lamp', 'listener'].map((w) => [w, { wakes: wakes.filter((k) => k.who === w).length, within: allNear.filter((k) => k.who === w).length }])),
  byPlayer: Object.fromEntries(['careless', 'average', 'careful'].map((p) => [p, { wakes: wakes.filter((k) => k.skill === p).length, within: allNear.filter((k) => k.skill === p).length }])) };
console.log(`note 1.4a  ${allNear.length} of ${wakes.length} wakes had the player within ${rules.wakeClear} m, ${nearHeld.length} of them held back the full wait  ${JSON.stringify({ byCreature: out.wakesWithin.byCreature, byPlayer: out.wakesWithin.byPlayer })}`);
const catches = all.filter((n) => n.caught).map((n) => ({ ...n.caught, seed: n.seed, skill: n.skill }));
const soon = catches.filter((c) => c.afterWake < 2);
line('1.4b', 'no catch within 2 s of the wake of the one that caught', soon.length === 0,
  { catches: catches.length, within2s: soon.length, soonest: least(catches, (c) => c.afterWake) });
const unseen = catches.filter((c) => c.offView !== null && c.offView > OUT_OF_VIEW), silent = unseen.filter((c) => c.music <= 0);
const byWho = Object.fromEntries(['statue', 'lamp', 'listener'].map((w) => { const u = unseen.filter((c) => c.who === w); return [w, { catches: u.length, leastMusic: u.length ? least(u, (c) => c.music).music : null }]; }));
line('1.4c', `the warning music names the one that caught before every catch from out of view (more than ${OUT_OF_VIEW} degrees off the way the player faces)`, silent.length === 0,
  { catchesFromOutOfView: unseen.length, withNoMusic: silent.length, leastSecondsOfMusic: least(unseen, (c) => c.music), byCreature: byWho,
    allCatches: { catches: catches.length, withNoMusic: catches.filter((c) => c.music <= 0).length, leastSecondsOfMusic: least(catches, (c) => c.music)?.music ?? null, facingUnknown: catches.filter((c) => c.offView === null).length } });
out.byPlayer = Object.fromEntries(['careless', 'average', 'careful'].map((k) => { const n = all.filter((v) => v.skill === k); return [k, { nights: n.length, wins: n.filter((v) => v.win).length, caught: n.filter((v) => v.caught).length }]; }));
out.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/qa1.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`players: ${JSON.stringify(out.byPlayer)}`);
console.log(pass ? 'QA1 PASS' : 'QA1 FAIL');
process.exit(pass ? 0 : 1);
