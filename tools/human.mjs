// npm run human                 checks of the stepped night with a real player's inputs (tick(human)), in Node
// npm run human -- --ghost 100  how many nights the replay check plays for each scripted player (default 60)
// 1. Replay: a scripted night is played with tick(); beside it the same seed is played with tick(human), fed what the
//    scripted player's body did in each step (place, pace, lights, hiding, fixing, switches, bumps). The three creatures
//    must then do exactly the same thing in every step of both nights, and both must end the same way at the same time.
//    That shows a real player's inputs meet the same rules as the scripted players the balance was measured with.
// 2. Each kind of input by itself: a switch, a hiding spot, a fault, a bump, a throw, a lure, each creature's rule.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSim, SKILLS } from '../src/sim/night.js';
import { loadWorld } from './lib/world-node.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')); delete rules._from;
const W = loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 1500 });
const sim = createSim(W), nav = W.nav, X = W.X, Y = W.Y, dt = rules.dt, t0 = Date.now();
const out = { checks: [], ghost: {} }; let pass = true;
const check = (name, ok, facts) => { out.checks.push({ name, ok, ...facts }); if (!ok) pass = false; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}  ${JSON.stringify(facts)}`); };

/* ---------- 1. the replay ---------- */
const WATCH = ['node', 'mode', 'awake', 'lit', 'sees', 'last', 'station', 'knowsHide', 'heardAt', 'budget', 'dP', 'eP'];
function ghost(skill, seed) {
  const A = sim.openNight(rules, SKILLS[skill], seed, { tell: true }), B = sim.openNight(rules, null, seed, { tell: true });
  let wasIn = false, wasOut = false; const prog = [];
  for (;;) {
    for (let i = 0; i < A.jobs.length; i++) prog[i] = A.jobs[i].prog;
    const more = A.tick(), P = A.P, told = A.told;
    const h = { node: P.node, along: P.tgt === undefined ? null : [P.tgt, P.budget], x: P.px, y: P.py, fx: P.fx, fy: P.fy, pace: P.moved ? P.mode : 'still', flash: P.flash, tablet: P.tablet, hide: -1, leave: false, fix: -1, sw: -1, bumps: [] };
    if (P.aim >= 0) { const c = A.C[P.aim]; h.fx = X[c.node] - X[P.node]; h.fy = Y[c.node] - Y[P.node]; }
    if (P.entering > 0 && !wasIn) h.hide = P.hideIdx;
    if (P.exiting > 0 && !wasOut) h.leave = true;
    wasIn = P.entering > 0; wasOut = P.exiting > 0;
    for (let i = 0; i < A.jobs.length; i++) if (A.jobs[i].prog > (prog[i] ?? 0)) h.fix = i;
    for (const e of told) {
      if (e.type === 'bump') h.bumps.push(sim.noises.findIndex((m) => m.code === e.what));
      if (e.type === 'light') { let bd = 1e9; nav.switches.forEach((s, i) => { if (s.room !== e.room) return; const d = Math.hypot(X[s.node] - P.px, Y[s.node] - P.py); if (d < bd) { bd = d; h.sw = i; } }); }
    }
    const moreB = B.tick(h);
    for (let i = 0; i < 3; i++) for (const k of WATCH) if (A.C[i][k] !== B.C[i][k]) return { same: false, at: A.t, why: `${A.C[i].id}.${k}: scripted ${A.C[i][k]}, by hand ${B.C[i][k]}` };
    if (!more || !moreB) { const a = A.result, b = B.result;
      const keys = ['win', 'reason', 'caughtBy', 'tCatch', 'endT', 'jobsFixed', 'hides', 'forcedHides', 'lightsOn', 'snuffs', 'bumps', 'closeCalls', 'chases', 'fixDelay', 'runTime', 'flashTime', 'tension', 'jobs', 'faultsAtEnd', 'shut', 'order'];
      const off = !more && !moreB ? keys.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])) : ['one night ended before the other'];
      return { same: !off.length, at: A.t, why: off.length ? `ending differs in ${off.join(', ')}: scripted ${a.reason} ${a.caughtBy} ${a.endT}, by hand ${b.reason || 'still going'} ${b.caughtBy} ${b.endT}` : '', win: a.win }; }
  }
}
const G = +arg('ghost', 60);
for (const k of ['careless', 'average', 'careful']) {
  let same = 0, wins = 0; const off = [];
  for (let s = 0; s < G; s++) { const r = ghost(k, s); if (r.same) { same++; if (r.win) wins++; } else if (off.length < 3) off.push({ seed: s, t: r.at, why: r.why }); }
  out.ghost[k] = { nights: G, identical: same, wins, firstDifferences: off };
  console.log(`replay ${k.padEnd(9)} ${same} of ${G} nights: the creatures did the same in every step and the night ended the same (${wins} of them wins)` + (off.length ? '  first differences: ' + JSON.stringify(off) : ''));
}
const allSame = Object.values(out.ghost).every((g) => g.identical === g.nights);
check('replay: a scripted night fed back through tick(human) is the same night', allSame, { nights: 3 * G, identical: Object.values(out.ghost).reduce((a, g) => a + g.identical, 0) });

/* ---------- 2. each input by itself ---------- */
// a body that walks the graph by hand and says what it did, as the game's player will
function walker(night, at = nav.start.node) {
  const b = { node: at, x: X[at], y: Y[at], fx: 0, fy: -1, flash: false, tablet: false, budget: 0 };
  b.h = (extra = {}) => ({ x: b.x, y: b.y, fx: b.fx, fy: b.fy, pace: 'still', flash: b.flash, tablet: b.tablet, ...extra });
  b.stay = (secs, extra) => { for (let i = 0; i < Math.round(secs / dt) && !night.done; i++) night.tick(b.h(extra)); };
  // walks toward a point of the graph for one step; true when there
  b.step = (to, pace = 'walk', extra = {}) => {
    b.budget += rules.player[pace] * dt; let moved = false;
    while (b.node !== to) { const nh = sim.nextHop(b.node, to), w = Math.hypot(X[nh] - X[b.node], Y[nh] - Y[b.node]); if (b.budget < w) break; b.budget -= w; b.fx = X[nh] - X[b.node]; b.fy = Y[nh] - Y[b.node]; b.node = nh; moved = true; }
    if (b.node === to) b.budget = 0;
    b.x = X[b.node]; b.y = Y[b.node];
    night.tick(b.h({ pace: moved || b.node !== to ? pace : 'still', ...extra }));
    return b.node === to;
  };
  b.go = (to, pace, extra, limit = 600) => { let n = 0; while (!night.done && n++ < limit / dt && !b.step(to, pace, extra)); return b.node === to; };
  return b;
}
const has = (night, type) => night.told.some((e) => e.type === type);
const R = sim.R;

{ // standing still and hiding all night never wins; the same inputs give the same night
  const run = (hide) => { const n = sim.openNight(rules, null, 5, { tell: true }), b = walker(n); if (hide) { b.go(sim.hides[21].node); n.tick(b.h({ hide: 21 })); } while (n.tick(b.h())); return n.result; };
  const a = run(false), a2 = run(false), c = run(true);
  check('standing at the desk all night does not win, and the night repeats exactly', !a.win && JSON.stringify(a) === JSON.stringify(a2), { reason: a.reason, caughtBy: a.caughtBy, endT: a.endT });
  check('hiding all night does not win', !c.win, { reason: c.reason, caughtBy: c.caughtBy, endT: c.endT, hides: c.hides });
}
{ // a light switch on the tired breaker
  const n = sim.openNight(rules, null, 1, { tell: true, only: [] }), b = walker(n), sw = nav.switches.findIndex((s) => s.room === 'office'), r = R.office;
  b.go(nav.switches[sw].node);
  n.tick(b.h({ sw })); const on = n.roomLit[r] === 1 && has(n, 'light');
  let lit = 0; while (n.roomLit[r] && lit < 100) { n.tick(b.h()); lit += dt; }
  n.tick(b.h({ sw })); const resting = n.roomLit[r] === 0 && n.told.some((e) => e.type === 'click' && e.why === 'resting');
  let rest = dt; for (;;) { n.tick(b.h({ sw })); if (n.roomLit[r]) break; rest += dt; if (rest > 100) break; }
  n.tick(b.h({ sw })); const off = n.roomLit[r] === 0;
  n.tick(b.h({ sw })); const restsAfterHand = n.roomLit[r] === 0;
  const far = sim.openNight(rules, null, 1, { tell: true, only: [] }); far.tick({ x: nav.start.x, y: nav.start.y, sw: nav.switches.findIndex((s) => s.room === 'dock') });
  check('a switch lights its room, the breaker pops and rests, a switch across the building does nothing', on && resting && off && restsAfterHand && Math.abs(lit - rules.lights.hold) <= dt && Math.abs(rest - rules.lights.cool) <= 2 * dt && far.roomLit[R.dock] === 0,
    { on, litSeconds: lit, hold: rules.lights.hold, restSeconds: rest, cool: rules.lights.cool, offByHand: off, restsAfterHand });
}
{ // a hiding spot: in, out, and a shut one
  const n = sim.openNight(rules, null, 2, { tell: true, only: [] }), b = walker(n), hi = 21;
  b.go(sim.hides[hi].node);
  let tIn = 0; n.tick(b.h({ hide: hi })); while (n.P.hidden < 0 && tIn < 5) { n.tick(b.h()); tIn += dt; }
  const told = has(n, 'hide');
  let tOut = 0; n.tick(b.h({ leave: true })); tOut += dt; while (n.P.hidden >= 0 && tOut < 5) { n.tick(b.h()); tOut += dt; }
  const shut = sim.hides.findIndex((h) => !n.hideOpen[h.i]); const b2 = walker(n, sim.hides[shut].node); n.tick(b2.h({ hide: shut }));
  check('getting into a hiding spot and out again takes the rules\' times; a shut one stays shut', told && n.P.hidden < 0 && n.P.entering <= 0 && Math.abs(tIn - rules.player.hideEnter) <= dt && Math.abs(tOut - rules.player.hideExit) <= dt,
    { secondsIn: tIn, hideEnter: rules.player.hideEnter, secondsOut: tOut, hideExit: rules.player.hideExit, shutTried: sim.hides[shut].code, openTonight: n.openHides.length });
}
{ // a fault: break, walk there, hold, fixed; out of reach does nothing
  const n = sim.openNight(rules, null, 3, { tell: true, only: [] }), b = walker(n);
  while (!n.jobs.length && !n.done) n.tick(b.h());
  const j = n.jobs[0]; n.tick(b.h({ fix: 0 })); const farProg = j.prog;
  b.go(j.node, 'walk');
  let held = 0; while (j.fixedAt < 0 && held < 30) { n.tick(b.h({ fix: 0 })); held += dt; }
  while (n.tick(b.h()));
  check('a fault is fixed by a hold of its own length, only within reach; dawn with the others broken is a loss', farProg === 0 && j.fixedAt >= 0 && Math.abs(held - j.secs) <= dt && !n.result.win && n.result.reason === 'jobs left broken',
    { job: j.code, secs: j.secs, held, brokeAt: j.brokeAt, fixedAt: j.fixedAt, reason: n.result.reason, faultsAtEnd: n.result.faultsAtEnd });
}
{ // all three fixed by hand with nothing awake: dawn is a win
  const n = sim.openNight(rules, null, 4, { tell: true, only: [] }), b = walker(n);
  while (!n.done) { const k = n.jobs.findIndex((j) => j.fixedAt < 0); if (k < 0) { n.tick(b.h()); continue; } if (b.node !== n.jobs[k].node) b.step(n.jobs[k].node, 'walk'); else n.tick(b.h({ fix: k })); }
  check('three faults fixed by hand, then dawn: a win', n.result.win && n.result.reason === 'dawn' && n.result.jobsFixed === 3, { reason: n.result.reason, jobs: n.result.jobs, fixDelay: n.result.fixDelay.map((x) => +x.toFixed(1)), endT: n.result.endT });
}
{ // the Listener: hears a run, comes, and does not take a body that keeps still; hears a bump; follows a throw and a lure
  const open = () => sim.openNight(rules, null, 6, { tell: true, only: ['listener'], wakeAll: true });
  let n = open(), b = walker(n, sim.roomAnchor[R.corridor]); const E = n.C[2];
  b.stay(1); const before = E.mode;
  for (let i = 0; i < 8; i++) b.step(sim.roomAnchor[R.workshop], 'run');
  const heard = E.mode === 'hunt' && n.t - E.heardAt <= 2 * dt;
  b.stay(40); const stillAlive = !n.done;
  // run with it on top of you
  let caught = false; for (let i = 0; i < 400 && !n.done; i++) b.step(E.node, 'run'); caught = n.result.caughtBy === 'listener';
  check('the Listener comes to a run, leaves a still body alone, and takes one that keeps making noise', before === 'patrol' && heard && stillAlive && caught, { before, heard, aliveAfterStandingStill: stillAlive, caughtBy: n.result.caughtBy, tCatch: n.result.tCatch });
  n = open(); b = walker(n, sim.roomAnchor[R.corridor]); b.stay(1);
  const mi = sim.noises.findIndex((m) => m.code === 'N13'); const bb = walker(n, sim.noises[mi].node); n.tick(bb.h({ bumps: [mi] }));
  const bumped = has(n, 'bump') && n.C[2].mode === 'hunt' && n.C[2].loud; n.tick(bb.h({ bumps: [mi] })); const once = !has(n, 'bump');
  check('a knocked noise maker is heard and brings the Listener at a charge; it does not sound twice at once', bumped && once, { what: 'N13', mode: n.C[2].mode, charging: n.C[2].loud });
  n = open(); b = walker(n, sim.roomAnchor[R.corridor]); b.stay(1);
  const ti = sim.noises.findIndex((m) => m.throwable), land = sim.roomAnchor[R.storage], h0 = n.C[2].heardAt;
  n.tick(b.h({ throws: [{ i: ti, x: X[land], y: Y[land] }] }));
  const thrown = has(n, 'thrown') && n.C[2].mode === 'hunt' && n.C[2].last === land && n.C[2].heardAt === h0;
  check('a thrown thing draws the Listener to where it lands and is not counted as the player\'s own sound', thrown, { from: sim.noises[ti].code, landed: [X[land], Y[land]], listenerGoesTo: [X[n.C[2].last], Y[n.C[2].last]] });
  n = open(); const li = sim.noises.findIndex((m) => m.code === 'N8'); b = walker(n, sim.noises[li].node); b.stay(1);
  n.tick(b.h({ lures: [li] })); const rang = has(n, 'lure'); let sounding = 0, came = false; while (n.sounds.some((e) => e.what === 'lure') && sounding < 60) { n.tick(b.h({ lures: [li] })); sounding += dt; if (n.C[2].mode === 'hunt') came = true; }
  check('a lure set going by hand sounds for its time, brings the Listener, and then rests', rang && Math.abs(sounding - rules.hand.lure.N8) <= dt && came, { what: 'N8', soundedSeconds: sounding, set: rules.hand.lure.N8, listenerCame: came });
}
{ // the Statue: held by the beam, moves in the dark, catches
  const n = sim.openNight(rules, null, 7, { tell: true, only: ['statue'], wakeAll: true }), S = n.C[0];
  const b = walker(n, sim.roomAnchor[R.sculpture]); b.flash = true;
  const aim = () => { b.fx = X[S.node] - b.x; b.fy = Y[S.node] - b.y; };
  while (!n.done && !(S.awake && n.t >= S.graceUntil + dt)) { aim(); n.tick(b.h()); }       // it will not wake with the player this close until it has waited
  const wokeAt = n.t, at = S.node; let moved = false, lit = 0;
  for (let i = 0; i < 40; i++) { aim(); n.tick(b.h()); if (S.node !== at) moved = true; if (S.lit) lit++; }
  const heldLit = lit === 40 && !moved && !n.done;
  b.flash = false; b.stay(60);
  check('the Statue stands still while the beam is on it and comes when the light goes', heldLit && n.result.caughtBy === 'statue', { wokeAt, heldSeconds: lit * dt, movedWhileLit: moved, caughtBy: n.result.caughtBy, tCatch: n.result.tCatch, warnedSeconds: n.result.warn });
}
{ // the Lamplighter: comes to a light, loses a dark body out of its own lamp
  const n = sim.openNight(rules, null, 8, { tell: true, only: ['lamp'], wakeAll: true }), L = n.C[1];
  const b = walker(n, sim.roomAnchor[R.hall]); b.stay(20); const dark = L.mode;
  b.flash = true; let saw = false; for (let i = 0; i < 2400 && !n.done && !saw; i++) { n.tick(b.h()); if (L.mode === 'chase') saw = true; }
  check('the Lamplighter leaves a dark, still body alone and hunts a flashlight it can see', dark === 'patrol' && saw, { modeInTheDark: dark, chasedTheLight: saw, t: n.t });
}
out.seconds = Math.round((Date.now() - t0) / 1000); out.pass = pass;
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/human.json'), JSON.stringify(out, null, 1));
console.log(pass ? `HUMAN STEP PASS (${out.seconds} s)` : `HUMAN STEP FAIL (${out.seconds} s)`);
process.exit(pass ? 0 : 1);
