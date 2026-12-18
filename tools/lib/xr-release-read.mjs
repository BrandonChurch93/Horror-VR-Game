// Lead QA only. Read, never regrade, the R26 and R83 observations of xrtest part 1.
// From the lead root: node tools/lib/xr-release-read.mjs <tested checkout> <part1.json>
// Or --self-test, --hands (placed grips), --decoy (continuous stick walk and
// quiet control), --exit (stick movement), --cover (paired H8 pulls),
// --window (same motion with and without a grip), --escape (push out of
// H8, then stop, sneak or run west) or --reuse
// (compare seed 1 after other sessions, not a UI replay).
// No browser, writes to the game, changes to the page or changes to test tolerances.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync as read } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { loadWorld } from './world-node.mjs';
import { makeBody, BOX_TALL } from '../../src/game/body.js';
import { blankIntent } from '../../src/game/input.js';
import { openSession } from '../../src/game/session.js';
import { createSim } from '../../src/sim/night.js';
import { BODY_DT as dt, BODY_HZ, BODY_PER_RULE } from '../../src/core/time.js';
import { XR } from '../../src/xr/numbers.js';

const sha = b => createHash('sha256').update(b).digest('hex');
const json = p => JSON.parse(read(p));
const map = json('data/map.json'), props = json('data/props.json'), rules = json('config/rules.json');
const { gravity, throwMax } = rules.hand, limit = 0.15; // xrtest.mjs, strict miss < 15 cm
const grid = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = grid;
const sim = createSim(grid), free = new Uint8Array(read('data/free.u8'));
const body = makeBody({ map, nav, sight, free, rules });
const gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const close = (x, y) => assert(Math.abs(x - y) < 1e-8, x + ' differs from ' + y);
const vec = a => assert(Array.isArray(a) && a.length === 3 && a.every(Number.isFinite));
assert.equal(BODY_HZ, 60);
assert.equal(sight.length, nav.NX * nav.NY);
function blocked(x, z) {
  const i = Math.floor(x / nav.res), j = Math.floor(z / nav.res);
  return i < 0 || i >= nav.NX || j < 0 || j >= nav.NY || sight[j * nav.NX + i] !== 0;
}

// Independent of the body's loop: sum the arithmetic series of downward impulses.
// Test the preceding and crossing steps. A blocked step stops both horizontal axes
// at the PREVIOUS point; it does not end the fall. This is not a continuous arc.
function path(origin, t, wall = blocked) {
  vec(origin); vec(t.dir);
  const [x, y, z] = origin, norm = Math.hypot(...t.dir);
  assert(y > 0 && norm > 1e-6 && Number.isFinite(t.speed) && t.speed >= 0);
  const [dx, dy, dz] = t.dir.map(v => v * Math.min(t.speed, throwMax) / norm * dt);
  const height = k => y + k * dy - gravity * dt * dt * k * (k + 1) / 2;
  const plane = k => [x + k * dx, z + k * dz];
  let n = 1, stop = null;
  for (; n <= 6000; n++) {
    if (stop === null && wall(...plane(n))) stop = n;
    if (height(n) <= 0) break;
  }
  assert(n <= 6000 && height(n - 1) > 0);
  return { steps: n, stop, free: plane(n), floor: plane(stop === null ? n : stop - 1),
    first: [...plane(stop === 1 ? 0 : 1), Math.max(0, height(1))] }; // x, z, y
}

// Separate, short body sessions, not new runs of the recorded headset night.
// Take the same maker legally at its map node, then feed only the reported release
// intent. As things.fit does in the browser, set the height for the recorded shape.
// Keep a no-anchor control to see what the old hand-only expectation would predict.
function replay(seed, i, tall, t, anchor) {
  let intent = blankIntent();
  const s = openSession({ sim, nav, map, rules, seed, body, source: { read: () => intent } });
  const m = body.makers[i];
  m.tall = tall;
  assert(body.put(nav.x[m.node], nav.y[m.node], m.x, m.z));
  assert.equal(body.takeable(), i);
  intent = { ...blankIntent(), hand: t.from, held: t.foot, grab: true, want: i };
  s.step();
  assert.equal(body.state.holding, i);
  intent = { ...blankIntent(), hand: t.from, throw: { dir: t.dir, speed: t.speed } };
  if (anchor !== undefined) intent.held = anchor;
  s.step();
  assert.equal(body.state.holding, -1);
  const first = [m.x, m.z, m.y], used = body.state.held;
  let steps = 1;
  intent = blankIntent();
  while (m.air && steps < 6000) { s.step(); steps++; }
  assert(!m.air && m.y === 0 && !s.over);
  const floor = [m.x, m.z], broken = m.broken;
  for (let k = 0; k < BODY_PER_RULE; k++) s.step();
  const events = s.inputs.flatMap(a => a.throws ?? []);
  assert.equal(events.length, 1);
  assert.equal(events[0].i, i);
  close(gap([events[0].x, events[0].y], floor), 0);
  return { first, floor, steps, broken, used, events: events.length };
}

function compare(seed, i, tall, t, anchor) {
  const trace = replay(seed, i, tall, t, anchor);
  const expected = anchor === t.foot ? t.foot : null;
  assert.deepEqual(trace.used, expected);
  const arc = path(expected ?? t.from, t);
  assert.equal(trace.steps, arc.steps);
  arc.first.forEach((v, j) => close(v, trace.first[j]));
  close(gap(arc.floor, trace.floor), 0);
  return { ...arc, broken: trace.broken, events: trace.events };
}

const labels = {
  throw: 'the left grip takes a thing within reach, and letting go throws it',
  drop: 'a thing let go with a still hand falls where the hand is',
  late: 'a hand that moved between two pictures far apart throws nothing (R83)'
};
function explain(run, key) {
  const hits = run.checks.filter(x => x.check === labels[key]);
  assert(hits.length === 1 && hits[0].judged);
  const row = run[key], { thrown: t, landed: m, i } = row;
  assert(t && m && Number.isInteger(i) && m.i === i && m.canThrow);
  assert(m.code === nav.noise[i].code && m.name === row.name && m.name === nav.noise[i].name);
  vec(t.from); vec(t.foot); vec(t.dir);
  const shape = Object.values(props).find(p => p.copies && p.place.some(q => q.code === m.code));
  const tall = m.as === 'copy' ? shape.box[1][1] : BOX_TALL;
  close(tall, m.tall);
  const below = [t.from[0], Math.max(0, t.from[1] - tall), t.from[2]];
  below.forEach((v, k) => close(v, t.foot[k]));
  const hand = compare(run.seed, i, tall, t, undefined);
  const foot = compare(run.seed, i, tall, t, t.foot);
  const observed = [m.x, m.z];
  const handError = gap(observed, hand.free), footError = gap(observed, foot.floor);
  const checks = { held: row.held === i, released: row.after === -1, recorded: !!t };
  if (key === 'throw') {
    vec(row.want);
    close(gap(row.want, hand.free), 0); assert.equal(row.want[2], hand.steps);
    close(row.cut, Math.min(throwMax, t.speed));
    close(row.flew, gap(observed, [t.from[0], t.from[2]])); close(row.miss, handError);
    Object.assign(checks, {
      farRefused: !row.farCan, farEmpty: row.notHeld === -1, near: row.nearCan,
      heldAt: row.handFar < 0.01, sameThing: t.thing === i, length: Math.abs(t.far - row.swung) < 0.002,
      elapsed: t.over > 0, speed: Math.abs(t.speed - row.swung / t.over * XR.swing.gain) < 0.01,
      direction: row.dirOff < 0.5, landing: row.miss < limit, travel: row.flew > 0.1
    });
  } else {
    vec(row.hand);
    close(row.off, gap(observed, [row.hand[0], row.hand[2]]));
    Object.assign(checks, { still: t.speed === 0, level: row.off < 0.05 });
    if (key === 'late') Object.assign(checks, { sameThing: t.thing === i, late: row.apart > XR.swing.late });
  }
  const failed = Object.keys(checks).filter(k => !checks[k]);
  assert.equal(hits[0].pass, !failed.length);
  // restOf samples two equal x/z positions. A stationary falling object can
  // satisfy that before it hits the floor. Never turn it into a measured impact.
  const grounded = m.air === false && m.y === 0;
  const result = { code: m.code, shape: m.as, tall, passedAsRecorded: hits[0].pass, failed,
    controller: t.from, bottom: t.foot, speed: t.speed, direction: t.dir,
    sample: { x: m.x, y: m.y, z: m.z, air: m.air, grounded, drawn: m.drawn },
    fromController: hand, fromBottom: foot, handFreeError: handError, bottomGridError: footError };
  if (key === 'throw') {
    Object.assign(result, { prediction: row.want, limit, handFar: row.handFar, travel: row.flew,
      swung: row.swung, elapsed: t.over, dirOff: row.dirOff, stepsApart: hand.steps - foot.steps,
      onlyOriginExplainsMiss: failed.length === 1 && failed[0] === 'landing' && grounded &&
        hand.stop === null && foot.stop === null && footError < 1e-8 && handError >= limit });
  } else Object.assign(result, { off: row.off, betweenPictures: row.apart ?? null });
  return result;
}

function selfTest() {
  const i = nav.noise.findIndex(q => q.code === 'N3');
  const t = { from: [11, 1.4, 8.5], foot: [11, 1.1, 8.5], dir: [-1, 0, 0], speed: 4 };
  const open = () => false, flat = path(t.from, t, open);
  assert(path(t.foot, t, open).steps < flat.steps);
  assert.deepEqual(path(t.from, t, () => true).floor, [11, 8.5]);
  assert.deepEqual(path(t.from, { ...t, speed: 0 }, open).floor, [11, 8.5]);
  assert.deepEqual(path(t.from, { ...t, speed: throwMax * 2 }, open), path(t.from, { ...t, speed: throwMax }, open));
  assert.throws(() => path(t.from, { ...t, dir: [0, 0, 0] }));
  const old = compare(1, i, BOX_TALL, t, undefined);
  assert.deepEqual(compare(1, i, BOX_TALL, t, [11, 0, 8.5]), old);
  assert(compare(1, i, BOX_TALL, t, t.foot).steps < old.steps);
  console.log('Release reader controls: free, blocked, stationary, capped, bad direction, absent, invalid and valid anchor. Synthetic only.');
}

const [game, report] = process.argv.slice(2);
if (game === '--self-test') selfTest();
else if (['--hands','--decoy','--reuse','--exit','--cover','--window','--escape'].includes(game)) {
  const { controllerChecks } = await import('./xr-release-hands.mjs');
  await controllerChecks({ grid, sim, body, free, map, rules, props, path, close, gap }, game);
}
else {
  assert(game && report, 'Supply tested checkout and part 1 report');
  const raw = read(report), run = JSON.parse(raw);
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  const head = git('-C', game, 'rev-parse', 'HEAD');
  assert(/^[a-f0-9]{7,40}$/.test(run.commit) && head.startsWith(run.commit) && run.part.part === 1 && run.part.of === 3);
  const inputs = ['src', 'data', 'config/rules.json', 'tools/xrtest.mjs', 'tools/lib/world-node.mjs'];
  git('-C', game, 'diff', '--quiet', 'HEAD', '--', ...inputs);
  git('diff', '--quiet', head, '--', ...inputs);
  const test = sha(read('tools/xrtest.mjs'));
  assert.equal(test, 'e073fc7e464de7d05518700d85ec8532967d6615015baa7b7a66403e8c480daf', 'Recheck the predicates for this revision');
  const cases = Object.fromEntries(Object.keys(labels).map(k => [k, explain(run, k)]));
  console.log(JSON.stringify({ head, test, report: sha(raw), originalVerdict: run.verdict, cases }, null, 2));
}
