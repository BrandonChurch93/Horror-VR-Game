// node tools/ladder.mjs --nights 1000     Where the gap between the scripted player in a body and the simulator's player comes
//                                         from, one step at a time, in Node, with no 3D body at all. Writes out/bot-ladder.json.
// The scripted head thinks inside the rules four times a second (night.wish). In the simulator its own body does at once what
// it has just thought. In the game the head's wish is read by a body, which acts on it in the quarter second that follows, so
// the rules hear of it one step later. This tool plays that with a body that is only a point on the walking graph, moving
// exactly as the simulator's player does (same speeds, same links, hands that act at the thing's own point), and then takes
// the simulator's favours away one by one:
//   simulator     the Round 15 simulator's player (sim.runNight): thinks and acts in the same step
//   on time       the same head with the point body, told to the rules as a real body is (where it is, which way the
//                 flashlight points), acting in the step in which the head thought. What is left between this row and the
//                 simulator is what the rules do differently for any body that is not the simulator's own: the simulator's
//                 player lights a creature by naming it (P.aim), a body by pointing a 25 degree beam from its graph point
//   walking late / hands late / feet and hands late / flashlight late
//                 only that part of the body acts on the wish of the step before (hands: hiding, leaving a hiding spot,
//                 fixing a fault, a light switch, the tablet)
//   late          the whole body acts on the wish of the step before (what any body driven through night.wish does)
//   late, placed  and the rules are given only where it is (x, y), as for a real body: they find its point of the graph and
//                 its reach themselves, and it is not counted as part of the way along a link
//   late, turns   and the flashlight comes round to the Statue at the scripted body's turning speed, not at once
//   late, knocks  and it knocks noise makers by the scripted player's own chances (the point body otherwise knocks nothing)
// Nothing here is a rule or ships. The rules stay at Round 15.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSim, SKILLS } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';
import { Random } from '../src/core/random.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, X = W.X, Y = W.Y, dt = rules.dt, pl = rules.player, t0 = Date.now();
const N = Number(arg('nights', 400)), first = Number(arg('seed', 1)), skills = String(arg('skill', 'average,careful')).split(',');
const TURN = 9;                                   // radians a second: the scripted body's turning speed (src/game/bot.js)
const wrap = (a) => { a %= Math.PI * 2; if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return a; };

// one night of the scripted head with a point body. v: { placed, turns, knocks }
function night(skill, seed, v) {
  const n = sim.openNight(rules, SKILLS[skill], seed, { tell: true, wish: true }), B = SKILLS[skill];
  const b = { node: nav.start.node, budget: 0, face: Math.atan2(0, -1), fx: 0, fy: -1 };
  const dice = v.knocks ? new Random(seed >>> 0).stream('point body knocks') : null, done = new Float64Array(sim.noises.length);
  const near = new Map(); for (const m of sim.noises) { if (m.kind === 'lure') continue; for (let k = 0; k < X.length; k++) if (Math.hypot(X[k] - m.x, Y[k] - m.y) <= 0.9) { if (!near.has(k)) near.set(k, []); near.get(k).push(m.i); } }
  // what the point body does in one step: its feet and hands on the wish w, its flashlight on the wish wb
  // (wh: its hands, when they are not on the same wish as its feet)
  const act = (w, wb, wh = w) => {
    const P = n.P, h = { fx: b.fx, fy: b.fy, pace: 'still', flash: wb.flash, tablet: wh.tablet, hide: -1, leave: wh.leave, fix: -1, sw: wh.sw, bumps: [] };
    let nh = -1, len = 0;
    if (P.entering > 0 || P.exiting > 0 || P.hidden >= 0) { b.node = P.node; b.budget = 0; }
    else if (wh.fix >= 0 && n.jobs[wh.fix] && n.jobs[wh.fix].fixedAt < 0 && b.node === n.jobs[wh.fix].node) { h.fix = wh.fix; b.budget = 0; }
    else {
      const sp = w.mode === 'run' ? pl.run : w.mode === 'walk' ? pl.walk : w.mode === 'sneak' ? pl.sneak : 0;
      if (sp > 0 && b.node !== w.target) {
        b.budget += sp * dt; h.pace = w.mode;
        while (b.node !== w.target) {
          nh = sim.nextHop(b.node, w.target); len = Math.hypot(X[nh] - X[b.node], Y[nh] - Y[b.node]);
          if (b.budget < len) break;
          b.budget -= len; b.fx = (X[nh] - X[b.node]) / (len || 1); b.fy = (Y[nh] - Y[b.node]) / (len || 1); b.node = nh; nh = -1;
          if (dice) for (const mi of near.get(b.node) ?? []) { const m = sim.noises[mi]; if (done[mi] > n.t) continue; done[mi] = n.t + (m.kind === 'shatter' ? 1e9 : 6);
            const p = m.kind === 'auto' ? (w.mode === 'sneak' ? B.bumpAuto * 0.3 : B.bumpAuto) : (w.mode === 'run' ? B.bumpRun : w.mode === 'walk' ? B.bumpWalk : B.bumpWalk * 0.25);
            if (dice() < p) h.bumps.push(mi); }
        }
        if (b.node === w.target) { b.budget = 0; nh = -1; }
      } else b.budget = 0;
      if (wh.hide >= 0 && n.hideOpen[wh.hide] && b.node === sim.hides[wh.hide].node) h.hide = wh.hide;
    }
    const k = nh >= 0 && len > 0 ? b.budget / len : 0;
    h.x = nh >= 0 ? X[b.node] + (X[nh] - X[b.node]) * k : X[b.node]; h.y = nh >= 0 ? Y[b.node] + (Y[nh] - Y[b.node]) * k : Y[b.node];
    if (!v.placed) { h.node = b.node; h.along = nh >= 0 ? [nh, b.budget] : null; }
    // the flashlight: on the Statue (or whatever the head means to hold it on), else the way the feet go (placed: at the creature where it is, as the game's body aims)
    let want = Math.atan2(b.fy, b.fx);
    if (wb.aim >= 0 && n.C[wb.aim].awake) { const c = n.C[wb.aim], at = v.placed ? n.posOf(c) : [X[c.node], Y[c.node]], dx = at[0] - h.x, dy = at[1] - h.y; if (Math.hypot(dx, dy) > 0.01) want = Math.atan2(dy, dx); }
    if (v.turns) { const d = wrap(want - b.face), most = TURN * dt; b.face += Math.max(-most, Math.min(most, d)); } else b.face = want;
    h.fx = Math.cos(b.face); h.fy = Math.sin(b.face);
    return h;
  };
  for (;;) {
    const was = { ...n.wish };                    // what the head wanted at the step before
    const go = v.time === 'on' ? (w) => act(w, w) : v.time === 'feet late' ? (w) => act(was, w) : v.time === 'beam late' ? (w) => act(w, was)
      : v.time === 'walk late' ? (w) => act(was, w, w) : v.time === 'hands late' ? (w) => act(w, w, was) : act(was, was);
    if (!n.tick(go)) return n.result;
  }
}

const STEPS = [['on time', { time: 'on' }], ['walking late', { time: 'walk late' }], ['hands late', { time: 'hands late' }], ['feet and hands late', { time: 'feet late' }], ['flashlight late', { time: 'beam late' }], ['late', {}], ['late, placed', { placed: true }], ['late, turns', { turns: true }], ['late, knocks', { knocks: true }], ['late, placed, turns, knocks', { placed: true, turns: true, knocks: true }],
  // since night-07 the game's scripted body acts in the step its head thinks in: the same three things, on time
  ['on time and placed', { time: 'on', placed: true }], ['on time and turns', { time: 'on', turns: true }], ['on time and knocks', { time: 'on', knocks: true }],
  ['on time with all three', { time: 'on', placed: true, turns: true, knocks: true }]];
if (arg('rows', null)) { const want = String(arg('rows')).split(',').map((w) => w.trim()); for (let i = STEPS.length - 1; i >= 0; i--) if (!want.includes(STEPS[i][0])) STEPS.splice(i, 1); }   // --rows "on time,walking late": only these
const out = { nights: N, firstSeed: first, players: {}, counts: {} };
const tally = () => ({ wins: 0, statue: 0, lamp: 0, listener: 0, left: 0, fixed: 0, bumps: 0, hides: 0 });
const add = (T, M) => { if (M.win) T.wins++; else if (M.reason === 'caught') T[M.caughtBy]++; else T.left++; T.fixed += M.jobsFixed; T.bumps += M.bumps; T.hides += M.hides; };
function report(skill, rows, nights, from) {
  const pct = (k) => +(100 * k / nights).toFixed(1), se = (k) => +(100 * Math.sqrt((k / nights) * (1 - k / nights) / nights)).toFixed(1);
  out.players[skill] = {}; out.counts[skill] = rows;
  console.log(`${skill}, ${nights} nights ${from}  (a share of ${nights} nights moves about ${se(rows.simulator.wins)} points by the luck of the seeds alone)`);
  for (const [name, T] of Object.entries(rows)) {
    const r = { wins: T.wins, share: pct(T.wins), fromTheSimulator: +(pct(T.wins) - pct(rows.simulator.wins)).toFixed(1), caughtByTheStatue: pct(T.statue), caughtByTheLamplighter: pct(T.lamp), caughtByTheListener: pct(T.listener), dawnWithAFaultLeft: pct(T.left),
      faultsFixedANight: +(T.fixed / nights).toFixed(2), knocksANight: +(T.bumps / nights).toFixed(2), hidesANight: +(T.hides / nights).toFixed(2) };
    out.players[skill][name] = r;
    console.log(`  ${name.padEnd(30)} won ${String(r.share).padStart(5)} %  (${r.fromTheSimulator >= 0 ? '+' : ''}${r.fromTheSimulator})   of all nights: Statue ${String(r.caughtByTheStatue).padStart(5)} %  Lamplighter ${String(r.caughtByTheLamplighter).padStart(5)} %  Listener ${String(r.caughtByTheListener).padStart(5)} %  fault left ${String(r.dawnWithAFaultLeft).padStart(5)} %   fixed ${r.faultsFixedANight}  knocks ${r.knocksANight}  hides ${r.hidesANight}`);
  }
}
if (arg('join', false)) {
  // --join a,b,c: add up the runs out/bot-ladder-<a>.json ... (different seeds of the same players) into out/bot-ladder.json
  const parts = String(arg('join')).split(',').map((w) => JSON.parse(fs.readFileSync(path.join(ROOT, `out/bot-ladder-${w}.json`), 'utf8')));
  const all = {}, nightsOf = {}, seedsOf = {};
  for (const p of parts) for (const [skill, rows] of Object.entries(p.counts)) {
    nightsOf[skill] = (nightsOf[skill] ?? 0) + p.nights; (seedsOf[skill] ??= []).push(`${p.firstSeed} to ${p.firstSeed + p.nights - 1}`);
    all[skill] ??= {}; for (const [name, T] of Object.entries(rows)) { const A = (all[skill][name] ??= tally()); for (const k in T) A[k] += T[k]; }
  }
  out.nights = nightsOf; out.seeds = seedsOf; delete out.firstSeed;
  for (const skill of Object.keys(all)) report(skill, all[skill], nightsOf[skill], `(seeds ${seedsOf[skill].join(', ')})`);
  out.seconds = +parts.reduce((a, p) => a + p.seconds, 0).toFixed(1);
  fs.writeFileSync(path.join(ROOT, 'out/bot-ladder.json'), JSON.stringify(out, null, 1));
  console.log(`LADDER JOINED from ${parts.length} runs, ${out.seconds} s of work (out/bot-ladder.json)`);
  process.exit(0);
}
for (const skill of skills) {
  const rows = { simulator: tally() }; for (const [name] of STEPS) rows[name] = tally();
  for (let seed = first; seed < first + N; seed++) {
    add(rows.simulator, sim.runNight(rules, SKILLS[skill], seed));
    for (const [name, v] of STEPS) add(rows[name], night(skill, seed, v));
  }
  report(skill, rows, N, `from seed ${first}`);
}
out.seconds = +((Date.now() - t0) / 1000).toFixed(1);
const file = arg('part', null) ? `out/bot-ladder-${arg('part')}.json` : 'out/bot-ladder.json';     // --part <word>: one of several runs side by side
fs.writeFileSync(path.join(ROOT, file), JSON.stringify(out, null, 1));
console.log(`LADDER DONE in ${out.seconds} s (${file})`);
