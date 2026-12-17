// node tools/hideexit.mjs         R414 (lead mails 673 and 674 of Dec 16, 2026): getting out of a hiding spot is one unbroken walk.
//                                In Node, no browser: the real rules (src/sim/night.js), the real body (src/game/body.js) and
//                                the session that joins them, on quiet nights; and beside them the body as it was before the
//                                change (read from git), given the same hand at every step.
//   --before REF                 the commit the earlier body is read from (else a6659df2, the build this change was made on).
//                                If it cannot be read, or is the same file as now, the check FAILS: it cannot then show that
//                                the night is untouched, and that is not counted as passed.
// Every spot (23), on a night it is open, at each of the 15 body steps a use can fall on between two steps of the rules, three
// ways out: standing still, walking on and running on (the stick held from the use to get out). 23 x 15 x 3 = 1035 ways out.
// Ends `HIDE EXIT PASS` or `HIDE EXIT FAIL`, exit 0 or 1. Record: out/hideexit.json.
//
// The test stands the player at a spot's node, looking at the spot (`put`), and from then on gives only what a hand gives: a
// use, a use, and a stick. No creature is awake (wakes are far off in a copy of the rules; the rules file is not changed).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { loadWorld } from './lib/world-node.mjs';
import { createSim } from '../src/sim/night.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { blankIntent } from '../src/game/input.js';
import { BODY_DT, BODY_HZ, BODY_PER_RULE, RULES_DT } from '../src/core/time.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
process.chdir(ROOT);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i >= 0 ? process.argv[i + 1] : d; };
const REF = arg('before', 'a6659df2'), T0 = Date.now();
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const map = json('data/map.json'), rules0 = json('config/rules.json');
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const free = new Uint8Array(fs.readFileSync('data/free.u8'));
let pass = true; const checks = [];
const say = (check, ok, more = {}) => { if (!ok) pass = false; checks.push({ check, ok, ...more }); console.log(JSON.stringify({ check, ok, ...more })); };
const EPS = 1e-9;                                            // metres: two numbers that should be one
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---- the body as it was
let makeBefore = null, beforeNote = '';
try {
  const now = fs.readFileSync('src/game/body.js', 'utf8'), was = execFileSync('git', ['show', `${REF}:src/game/body.js`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  if (was === now) beforeNote = `the body at ${REF} is the same file as now`;
  else {
    const dir = path.join(ROOT, 'out/work/hideexit'); fs.mkdirSync(dir, { recursive: true });
    const at = (rel) => pathToFileURL(path.join(ROOT, 'src', rel)).href;
    const text = was.replaceAll("'../core/time.js'", `'${at('core/time.js')}'`).replaceAll("'./input.js'", `'${at('game/input.js')}'`);
    if (/from '\.\.?\//.test(text)) beforeNote = 'the earlier body reads a file this check does not know';
    else { const f = path.join(dir, 'body-before.mjs'); fs.writeFileSync(f, text); makeBefore = (await import(pathToFileURL(f).href + '?' + T0)).makeBody; }
  }
} catch (e) { beforeNote = `the body at ${REF} could not be read: ${String(e.message ?? e).split('\n')[0]}`; }
say(`the body as it was before the change is read from git (${REF}) and is another file than the one now`, !!makeBefore, makeBefore ? {} : { why: beforeNote });

// ---- one way out, with one body
const quiet = (rules) => { const r = structuredClone(rules); r.wakes = r.wakes.map(() => 1e6); return r; };
const bodyOf = (make, rules) => make({ nav, map, rules, sight, free });
const opens = (seed, rules) => sim.openNight(structuredClone(rules), null, seed, { tell: true, wish: false }).hideOpen;
function wayOut(body, rules, h, seed, offset, how) {
  let intent = blankIntent();
  const session = openSession({ sim, nav, map, rules, seed, body, source: { read: () => intent } });
  const n = session.night, s = body.state, rows = [];
  const dx = h.ex - h.x, dz = h.ez - h.z, depth = Math.hypot(dx, dz);
  const node = [nav.x[h.node], nav.y[h.node]], t = Math.min(0.5, depth / 2) / depth, tall = h.posture === 'lie' ? 0.45 : h.posture === 'crouch' ? 0.9 : 1.9;
  const aim = [h.ex - dx * t, h.ez - dz * t, tall * 0.52];
  let prev = null;
  const go = (move, use, pace = 'walk') => {
    intent = { ...blankIntent(), flashlight: false, move, pace, use };
    session.step();
    const v0 = body.view(0, n.t).pos, v1 = body.view(1, n.t).pos;
    const row = { step: s.steps, phase: s.phase, x: s.x, z: s.z, eye: s.eye, yaw: s.yaw, pitch: s.pitch, v0, v1, prompt: s.prompt, focus: s.focus ? s.focus.kind + ':' + s.focus.i : null, hidden: s.hidden,
      gap: prev ? dist([prev.v1[0], prev.v1[2]], [v0[0], v0[2]]) : 0, gapEye: prev ? Math.abs(prev.v1[1] - v0[1]) : 0,
      night: { t: n.t, step: n.step, node: n.P.node, hidden: n.P.hidden, entering: n.P.entering, exiting: n.P.exiting, mode: n.P.mode, over: session.over, awake: n.C.map((c) => c.awake), cx: n.C.map((c) => [c.x, c.y, c.node]) } };
    rows.push(row); prev = row; return row;
  };
  for (let i = 0; i <= offset; i++) go([0, 0], false);       // so that the use falls on each of the 15 steps in turn
  // (the test's own placing is not a step of the view: the step after it is compared with nothing)
  const stood = [node, [h.ex, h.ez]].find((p) => body.put(p[0], p[1], ...aim) && (prev = null, go([0, 0], false), s.focus?.kind === 'hide' && s.focus.i === h.i));
  if (!stood) return { failed: 'the spot could not be looked at from its node or its way out', rows };
  for (let i = 0; i < (BODY_PER_RULE - (rows.length % BODY_PER_RULE)) % BODY_PER_RULE + offset; i++) go([0, 0], false);
  go([0, 0], true);
  for (let k = 0; k < 3 * BODY_HZ && s.phase !== 'hidden'; k++) go([0, 0], false);
  if (s.phase !== 'hidden') return { failed: 'did not get in', rows };
  for (let i = 0; i < BODY_HZ + offset; i++) go([0, 0], false);
  const useAt = go([0, 0], true).step;
  // the stick: straight out of the spot, in the player's own axes, as a key or a stick gives it
  const sin = Math.sin(s.yaw), cos = Math.cos(s.yaw), ox = dx / depth, oz = dz / depth, out = [cos * ox - sin * oz, -sin * ox - cos * oz];
  const move = how === 'still' ? [0, 0] : out, pace = how === 'run' ? 'run' : 'walk';
  for (let k = 0; k < 3 * BODY_HZ && s.phase !== 'free'; k++) go(move, false, pace);
  if (s.phase !== 'free') return { failed: 'did not get out', rows };
  for (let i = 0; i < BODY_HZ; i++) go(move, false, pace);
  return { rows, useAt, depth, stood, inputs: session.inputs.map((i) => ({ ...i })), hideInputs: session.inputs.filter((i) => i.hide >= 0).length, leaveInputs: session.inputs.filter((i) => i.leave).length };
}

// ---- every spot, every step of the quarter second, three ways out; now and before
const rules = quiet(rules0), now = bodyOf(makeBody, rules), before = makeBefore ? bodyOf(makeBefore, rules) : null;
const SEEDS = [8, 16, 12, 1, 2, 3, 4, 5, 6, 7], openOn = SEEDS.map((seed) => ({ seed, open: opens(seed, rules) }));
const N = Math.max(1, (Math.ceil(rules.player.hideExit / RULES_DT) - 1) * BODY_PER_RULE);        // the steps the rules give the way out
const outs = [], failed = [];
for (const h of now.hides) {
  const seed = openOn.find((q) => q.open[h.i])?.seed;
  if (seed === undefined) { failed.push({ spot: h.code, why: 'open on none of the nights tried' }); continue; }
  for (let offset = 0; offset < BODY_PER_RULE; offset++) for (const how of ['still', 'walk', 'run']) {
    const A = wayOut(now, rules, h, seed, offset, how), B = before ? wayOut(before, rules, before.hides[h.i], seed, offset, how) : null;
    if (A.failed || B?.failed) { failed.push({ spot: h.code, seed, offset, how, why: A.failed ?? B.failed }); continue; }
    const R = A.rows, ex = R.filter((r) => r.phase === 'exiting'), i0 = R.indexOf(ex[0]), iFree = R.indexOf(ex[ex.length - 1]) + 1, first = R[iFree], last = ex[ex.length - 1];
    const dx = h.ex - h.x, dz = h.ez - h.z, hops = ex.map((r, k) => dist([r.x, r.z], k ? [ex[k - 1].x, ex[k - 1].z] : [h.x, h.z]));
    const o = { spot: h.code, seed, offset, how, depth: A.depth, stoodAt: A.stood,
      exitSteps: ex.length, hiddenBefore: R[i0 - 1].phase === 'hidden' && dist([R[i0 - 1].x, R[i0 - 1].z], [h.x, h.z]) < EPS,
      gap: Math.max(...R.map((r) => r.gap)), gapAt: R.find((r) => r.gap > EPS)?.phase ?? null, gapEye: Math.max(...R.map((r) => r.gapEye)),
      gapInExit: Math.max(...R.slice(i0, iFree + 1).map((r) => r.gap)),
      lastOnPlace: last.x === h.ex && last.z === h.ez, hopMin: Math.min(...hops), hopMax: Math.max(...hops), hopWant: A.depth / N,
      offLine: Math.max(...ex.map((r) => Math.abs((r.x - h.x) * dz - (r.z - h.z) * dx) / A.depth)),
      firstFree: first.step - A.useAt, firstMove: dist([first.x, first.z], [h.ex, h.ez]), firstOut: ((first.x - h.ex) * dx + (first.z - h.ez) * dz) / A.depth,
      hideInputs: A.hideInputs, leaveInputs: A.leaveInputs, bad: R.some((r) => ![r.x, r.z, r.eye, ...r.v0, ...r.v1].every(Number.isFinite)) };
    // the step of the way out (1 is its first) at which the body is first outside its hiding piece: from there the eye eases up to standing
    const outAt = (X) => { const f = h.piece, k = X.findIndex((r) => !(f && r.x >= f.x0 && r.x <= f.x1 && r.z >= f.y0 && r.z <= f.y1)); return k < 0 ? null : k + 1; };
    o.outOfPieceAt = outAt(ex);
    if (B) {
      o.outOfPieceAtBefore = outAt(B.rows.filter((r) => r.phase === 'exiting'));
      const Q = B.rows, same = (a, b) => JSON.stringify(a) === JSON.stringify(b), exB = Q.filter((r) => r.phase === 'exiting');
      const body = (r) => [r.step, r.phase, r.x, r.z, r.yaw, r.pitch, r.prompt, r.focus, r.hidden];
      o.was = { exitSteps: exB.length, gap: Math.max(...Q.map((r) => r.gap)), gapAtFirstFree: Q[Q.indexOf(exB[exB.length - 1]) + 1].gap, gapsElsewhere: Q.filter((r, i) => r.gap > EPS && i !== Q.indexOf(exB[exB.length - 1]) + 1).length };
      o.same = {
        rows: R.length === Q.length,
        night: R.every((r, i) => same(r.night, Q[i].night)),                                             // the rules, step for step
        phase: R.every((r, i) => r.phase === Q[i].phase && r.step === Q[i].step),                         // and the steps the body is in, getting in, hidden, getting out, free
        outside: R.every((r, i) => r.phase === 'exiting' || same(body(r), body(Q[i]))),                   // the body, but its place while getting out
        turn: R.every((r, i) => r.yaw === Q[i].yaw && r.pitch === Q[i].pitch),
        inputs: A.inputs.length === B.inputs.length && A.inputs.every((a, i) => { const b = B.inputs[i]; return same({ ...a, x: 0, y: 0 }, { ...b, x: 0, y: 0 }); }),
        inputsPlaceDiffer: A.inputs.filter((a, i) => a.x !== B.inputs[i].x || a.y !== B.inputs[i].y).length,
        firstFree: first.x === Q[iFree].x && first.z === Q[iFree].z,
      };
      o.eyeOff = Math.max(...R.map((r, i) => Math.abs(r.eye - Q[i].eye)));                                  // metres: the eye's height against before
      o.eyeOffAfter = Math.max(...R.slice(iFree).map((r, i) => Math.abs(r.eye - Q[iFree + i].eye)));
      o.eyeOffEnd = Math.abs(R[R.length - 1].eye - Q[Q.length - 1].eye);
    }
    outs.push(o);
  }
}
const all = (f) => outs.every(f), worst = (f) => outs.reduce((m, o) => Math.max(m, f(o)), 0), few = (f) => outs.filter((o) => !f(o)).slice(0, 4);
const WANT = now.hides.length * BODY_PER_RULE * 3;
say(`every spot was got into and out of at each of the ${BODY_PER_RULE} steps and three ways: ${WANT} ways out, all 23 spots`, outs.length === WANT && failed.length === 0 && new Set(outs.map((o) => o.spot)).size === 23, { taken: outs.length, failed: failed.slice(0, 6) });
say('no number of any step is not a number', all((o) => !o.bad));
say(`the view does not jump: at every step of every way out what is drawn at the step's start (alpha 0) is what was drawn at the end of the step before (alpha 1), to ${EPS} m, on the ground and in height`,
  all((o) => o.gap < EPS && o.gapEye < EPS), { worstGap: worst((o) => o.gap), worstInHeight: worst((o) => o.gapEye), wrong: few((o) => o.gap < EPS && o.gapEye < EPS) });
say(`the way out takes the steps the rules give it (${N}, from player.hideExit ${rules.player.hideExit} s and the rules' step) and the first free step is ${N + 1} to ${N + BODY_PER_RULE} steps after the use (the use is taken at the rules' next step)`,
  all((o) => o.exitSteps === N && o.hiddenBefore && o.firstFree >= N + 1 && o.firstFree <= N + BODY_PER_RULE) && new Set(outs.map((o) => o.firstFree)).size === BODY_PER_RULE, { steps: [...new Set(outs.map((o) => o.exitSteps))], firstFreeAfterUse: [...new Set(outs.map((o) => o.firstFree))].sort((a, b) => a - b) });
say('the last step of the way out stands on the way-out place itself (the same numbers), every step of it is the same length (the depth over the steps) and all lie on the straight line from the spot to the place',
  all((o) => o.lastOnPlace && Math.abs(o.hopMin - o.hopWant) < EPS && Math.abs(o.hopMax - o.hopWant) < EPS && o.offLine < EPS), { worstOffLine: worst((o) => o.offLine), worstHopOff: worst((o) => Math.max(Math.abs(o.hopMin - o.hopWant), Math.abs(o.hopMax - o.hopWant))), wrong: few((o) => o.lastOnPlace) });
say('the first free step: standing still it is the way-out place; with the stick held it is one step of walking or running on from the place, outward, on that same step',
  all((o) => o.how === 'still' ? o.firstMove === 0 : o.firstOut > EPS && o.firstMove <= rules.player[o.how] * BODY_DT + EPS),
  { walkCm: [...new Set(outs.filter((o) => o.how === 'walk').map((o) => +(o.firstMove * 100).toFixed(3)))], runCm: [...new Set(outs.filter((o) => o.how === 'run').map((o) => +(o.firstMove * 100).toFixed(3)))] });
say('each way out is one use to get in and one to get out in what the rules were given', all((o) => o.hideInputs === 1 && o.leaveInputs === 1));
if (before) {
  say('the body as it was jumps on the first free step of every one of these ways out and nowhere else (so this check sees the fault it is for)',
    all((o) => o.was.gapAtFirstFree > 0.01 && o.was.gapsElsewhere === 0 && o.was.exitSteps === N), { gapCm: [Math.min(...outs.map((o) => o.was.gapAtFirstFree * 100)), Math.max(...outs.map((o) => o.was.gapAtFirstFree * 100))], share: [...new Set(outs.map((o) => +(o.was.gapAtFirstFree / o.depth).toFixed(6)))] });
  say('the night is the same as before at every step of every way out: its time, the player\'s node, hidden, getting in and out and their counters, and the three creatures',
    all((o) => o.same.rows && o.same.night), { wrong: few((o) => o.same.rows && o.same.night).map((o) => ({ spot: o.spot, offset: o.offset, how: o.how })) });
  say('the body is in the same state at the same steps as before (free, getting in, hidden, getting out), and outside the way out every step is the same: place, turn, prompt, what is looked at',
    all((o) => o.same.phase && o.same.outside && o.same.turn && o.same.firstFree), { wrong: few((o) => o.same.phase && o.same.outside && o.same.turn && o.same.firstFree).map((o) => ({ spot: o.spot, offset: o.offset, how: o.how, same: o.same })) });
  say('what the rules were given is the same as before but for the body\'s place on the steps of the way out, which the rules do not read (src/sim/night.js, humanStep returns before the place while getting out)',
    all((o) => o.same.inputs), { stepsOfTheRulesWithAnotherPlace: [...new Set(outs.map((o) => o.same.inputsPlaceDiffer))].sort((a, b) => a - b) });
}

// ---- other times for the way out, in copies of the rules: the guard for a way out of no steps, and times that are whole steps
const others = [];
for (const hideExit of [0.2, 0.25, 0.3, 0.5, 0.75, 0.8, 1.0, 1.3]) {
  const r = quiet(rules0); r.player.hideExit = hideExit;
  const b = bodyOf(makeBody, r), want = Math.max(0, Math.ceil(hideExit / RULES_DT) - 1) * BODY_PER_RULE, row = { hideExit, want, outs: 0, exitSteps: new Set(), gap: 0, bad: 0, failed: 0, lastOff: 0 };
  for (const h of [b.hides[0], b.hides[15], b.hides[18], b.hides[20]]) {
    const seed = SEEDS.find((sd) => opens(sd, r)[h.i]);
    for (const offset of [0, 7, 14]) for (const how of ['still', 'run']) {
      const A = wayOut(b, r, h, seed, offset, how);
      if (A.failed) { row.failed++; continue; }
      const ex = A.rows.filter((q) => q.phase === 'exiting');
      row.outs++; row.exitSteps.add(ex.length); row.gap = Math.max(row.gap, ...A.rows.map((q) => q.gap)); row.bad += A.rows.some((q) => ![q.x, q.z, q.eye, ...q.v0, ...q.v1].every(Number.isFinite)) ? 1 : 0;
      if (ex.length) row.lastOff = Math.max(row.lastOff, dist([ex[ex.length - 1].x, ex[ex.length - 1].z], [h.ex, h.ez]));
    }
  }
  row.exitSteps = [...row.exitSteps]; others.push(row);
}
say('with other times for the way out (copies of the rules; the rules file is not touched): the way out takes the steps the rules give, ends on the place, no number is not a number; where the rules give it one step or more the view does not jump',
  others.every((r) => r.failed === 0 && r.bad === 0 && r.exitSteps.length === 1 && r.exitSteps[0] === r.want && (r.want === 0 || (r.gap < EPS && r.lastOff < EPS))), { others });

const eye = before ? { worstCm: +(worst((o) => o.eyeOff) * 100).toFixed(3), worstAfterTheWayOutCm: +(worst((o) => o.eyeOffAfter) * 100).toFixed(3), worstOneSecondAfterCm: +(worst((o) => o.eyeOffEnd) * 100).toFixed(4), waysOutWithAnyDifference: outs.filter((o) => o.eyeOff > EPS).length,
  spots: [...new Set(outs.filter((o) => o.eyeOff > EPS).map((o) => o.spot))].map((c) => { const o = outs.find((q) => q.spot === c); return { spot: c, outOfItsPieceAtStep: o.outOfPieceAt, before: o.outOfPieceAtBefore, of: N }; }) } : null;
console.log(JSON.stringify({ measured: 'the eye\'s height against before (it eases toward standing from the step the body is out of the piece; not held to a line)', eye }));
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync('out/hideexit.json', JSON.stringify({ before: REF, steps: N, rulesHideExit: rules.player.hideExit, eye, others, failed, checks, pass }, null, 1).replace(/\n}$/, ',\n "outs": [\n' + outs.map((o) => '  ' + JSON.stringify(o)).join(',\n') + '\n ]\n}'));
console.log(`HIDE EXIT ${pass ? 'PASS' : 'FAIL'}: ${checks.filter((c) => c.ok).length} of ${checks.length} checks, ${outs.length} ways out, ${((Date.now() - T0) / 1000).toFixed(1)} s. Record: out/hideexit.json.`);
process.exit(pass ? 0 : 1);
