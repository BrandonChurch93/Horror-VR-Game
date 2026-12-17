// QA 2.8. From the repo root: node tools/lib/noise-answer-check.mjs
// Focused follow-up: append N16:throw:65 N18:knock N25:knock:65
// (optional last number = first seed to inspect, never a forced spawn).
// One legal starting placement per scene. Everything thereafter is a body
// intent. No edits to the night, RNG, wake order, hearing, jobs or distances.
// Measures sound EVENTS and behaviour, never the mix, XR release or rendering.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { loadWorld } from './world-node.mjs';
import { createSim } from '../../src/sim/night.js';
import { makeBody } from '../../src/game/body.js';
import { openSession } from '../../src/game/session.js';
import { blankIntent } from '../../src/game/input.js';
import { BODY_DT, BODY_PER_RULE, BODY_HZ, RULES_DT } from '../../src/core/time.js';

const json = file => JSON.parse(readFileSync(file, 'utf8'));
const map = json('data/map.json'), rules = json('config/rules.json');
const world = loadWorld('data', { losTable: false, keep: 1500 });
const { nav, sight } = world, sim = createSim(world);
const body = makeBody({ nav, map, rules, sight, free: new Uint8Array(readFileSync('data/free.u8')) });
const makers = structuredClone(body.makers);
const quiet = { ...blankIntent(), flashlight: false };
const point = i => [nav.x[i], nav.y[i]];
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const azimuth = (a, b) => Math.atan2(a[0] - b[0], a[1] - b[1]);
const wrap = t => Math.atan2(Math.sin(t), Math.cos(t));
const bearing = (p, t, r) => [p[0] + r * Math.cos(t), p[1] + r * Math.sin(t)];
const angles = Array.from({ length: 48 }, (_, i) => i * Math.PI / 24);
const walkSteps = 6, stride = rules.player.walk * BODY_DT;
const turnSteps = BODY_HZ / 2;
const li = rules.listener;
const cue = { knock: 'knocked', throw: 'landed', lure: 'lure starts' };
const action = { knock: 'bump', throw: 'thrown', lure: 'lure' };
assert.equal(rules.dt, RULES_DT);
assert.equal(makers.length, 33);
assert.equal(makers.filter(m => m.canThrow).length, 9);

function setup(m, how) {
  const target = [m.x, m.z], node = point(m.node);
  const radii = how === 'knock' ? [m.knock + (walkSteps - 0.5) * stride]
    : [1, 0.8, 1.2, 0.6, 0.4, 0.3, m.take - 0.01];
  for (const radius of radii) for (const a of angles) {
    const at = bearing(target, a, radius);
    if (!body.ok(...at) || !body.clearLine(...at, ...node)) continue;
    if (!map.rooms.find(r => r.id === nav.noise[m.i].room).rects.some(([x, z, X, Z]) =>
      x <= at[0] && at[0] <= X && z <= at[1] && at[1] <= Z)) continue;
    if (how === 'knock') {
      const end = bearing(target, a, radius - walkSteps * stride);
      if (!body.walkable(...at, ...end)) continue;
      if (makers.some(o => o.i !== m.i && o.kind !== 'lure' &&
        gap(at, [o.x, o.z]) <= o.knock + walkSteps * stride)) continue;
    } else if (how === 'lure') {
      if (radius > rules.hand.use) continue;
    } else {
      if (radius > m.take || (radius >= 0.4 && !body.clearLine(...at, ...target))) continue;
      if (makers.some(o => o.i !== m.i && o.canThrow && gap(at, [o.x, o.z]) <= radius)) continue;
    }
    // Pick an open lane by geometry alone, never by whether the Listener reacts.
    let lane = at, length = 0;
    if (how === 'throw') {
      for (const t of angles) for (let r = 0.5; r <= rules.hand.throw; r += 0.5) {
        const p = bearing(at, t, r);
        if (!body.walkable(...at, ...p) || !body.clearLine(...at, ...p)) break;
        if (r > length) { lane = p; length = r; }
      }
      if (length < 2) continue;
    }
    return { m, how, at, target, turn: wrap(azimuth(at, lane) - azimuth(at, target)) / turnSteps };
  }
  assert.fail('no unblocked start');
}

function begin(f, seed) {
  let intent = quiet;
  const q = openSession({ sim, nav, map, rules, seed, body, source: { read: () => intent } });
  const n = q.night, c = n.C.find(o => o.id === 'listener');
  assert(body.put(...f.at, ...f.target));
  q.step(); // start at t = 0 immediately after the first rules step
  assert.equal(n.t, 0);
  function tick(from = -1) {
    for (let j = 0; j < BODY_PER_RULE; j++) {
      const k = from < 0 ? -1 : from + j;
      intent = quiet;
      if (k >= 0) {
        if (f.how === 'knock' && k < walkSteps) intent = { ...quiet, move: [0, 1], pace: 'walk' };
        if (f.how === 'lure' && k === 0) intent = { ...quiet, use: true };
        if (f.how === 'throw') {
          if (k === 0) intent = { ...quiet, grab: true };
          if (k > 0 && k <= turnSteps) intent = { ...quiet, turn: [f.turn, 0] };
          if (k === turnSteps + 1) intent = { ...quiet, throw: true };
        }
      }
      q.step();
      if (k === 0 && f.how === 'throw') assert.equal(body.state.holding, f.m.i, 'pickup');
      if (k === turnSteps + 1 && f.how === 'throw') assert.equal(body.state.holding, -1, 'release');
      if (q.over) break;
    }
  }
  return { n, c, q, tick };
}

// Calibrate just the action delay and sound origin before anything wakes.
// If the sound is missing or duplicated this is a failure, not a new fixture.
function signal(f, play) {
  const { n, q } = play;
  const sounds = q.sounds.filter(s => s.thing);
  const events = n.sounds.filter(e => e.loud);
  assert.deepEqual(sounds.map(s => [s.what, s.thing]), [[cue[f.how], f.m.code]], 'game cue');
  assert.equal(events.length, 1, 'simultaneous loud sounds');
  assert(n.told.some(e => e.type === action[f.how] && e.what === f.m.code));
  const e = events[0];
  assert.equal(e.r, rules.noise[nav.noise[f.m.i].reach]);
  assert.equal(e.byPlayer, f.how === 'knock');
  if (f.how !== 'throw') assert.equal(e.node, f.m.node);
  else {
    const o = body.makers[f.m.i], land = [o.x, o.z];
    assert(gap(land, [sounds[0].x, sounds[0].z]) < 0.01, 'landing differs from cue');
    assert(gap(land, point(e.node)) <= rules.hand.reach, 'sound remote from landing');
    assert(gap(land, f.at) >= 2 && gap(point(e.node), f.at) >= 2, 'not a distinct throw');
  }
  return e;
}
function calibrate(f) {
  const p = begin(f, 1);
  for (let k = 0; k < 3 / RULES_DT; k++) {
    p.tick(k * BODY_PER_RULE);
    if (p.q.sounds.some(s => s.thing)) {
      const e = signal(f, p);
      return { delay: p.n.t, goal: e.node, radius: e.r };
    }
  }
  assert.fail('no sound cue before wake');
}

const stamp = c => [c.node, c.budget, c.mode, c.awake, c.heardAt, c.station, c.dP];
// The first eligible patrol, selected without making the sound. No forced
// spawns. Keep knocks outside footstep range and all cues inside audible range.
const lastSeed = 384;
function baseline(f, cal, firstSeed) {
  const { delay, goal, radius } = cal;
  let closest = Infinity;
  for (let seed = firstSeed; seed <= lastSeed; seed++) {
    const { c, q, n, tick } = begin(f, seed);
    if (c.wakeAt !== rules.wakes[0]) continue;
    while (!q.over && n.t < rules.wakes[1] - 15) {
      if (c.awake && c.mode === 'patrol' && n.t > c.graceUntil + delay &&
          !n.F.mask && !n.F.pa && !n.F.water && c.dP > li.hearWalk + 0.5) {
        const d = sim.dist(c.node, goal);
        closest = Math.min(closest, d);
        if (d > li.hearWalk && d <= Math.min(radius, li.hearWalk + 5)) {
          const time = n.t + RULES_DT, before = stamp(c);
          const path = [];
          while (n.t < time + d / li.investigate + 2) {
            tick();
            assert(!q.over && !q.sounds.some(s => s.thing) && !n.sounds.some(s => s.loud));
            assert(c.mode === 'patrol', 'quiet night left patrol');
            path.push([c.node, c.budget, n.posOf(c)]);
          }
          return { time, seed, d, before, path };
        }
      }
      tick();
    }
  }
  assert.fail(`no eligible patrol in seeds ${firstSeed}–${lastSeed}, closest ${closest} m, radius ${radius} m`);
}

function compare(m, how, firstSeed) {
  const f = setup(m, how), cal = calibrate(f), control = baseline(f, cal, firstSeed);
  const { time, seed, d, before, path } = control, { delay, goal } = cal;
  const p = begin(f, seed), { q, n, c, tick } = p;
  while (n.t < time) {
    assert(!q.over);
    if (n.t === time - RULES_DT) assert.deepEqual(stamp(c), before, 'different patrol');
    const since = n.t - (time - delay);
    tick(since < 0 ? -1 : since * BODY_HZ);
    if (n.t < time) assert(!q.sounds.some(s => s.thing), 'premature noise');
  }
  assert.equal(n.t, time);
  const e = signal(f, p);
  assert.equal(e.node, goal);
  assert(!n.F.mask && !n.F.pa);
  assert(d <= e.r && c.awake && n.t >= c.graceUntil);
  if (how === 'knock') {
    const steps = n.sounds.filter(s => s.self);
    assert.equal(steps.length, 1);
    assert.equal(steps[0].what, 'walk');
    assert.deepEqual(q.inputs.at(-1).bumps, [m.i]);
    assert(before[6] - walkSteps * stride > steps[0].r, 'walk within hearing');
  }
  assert.equal(c.mode, 'hunt', 'no hunt');
  assert.equal(c.last, goal, 'wrong target');
  assert.equal(c.heardAt, how === 'knock' ? time : before[4], 'player attribution');
  // A decoy sends it to the sound but does not start a chase of the player.
  assert.equal(c.ep.player, how === 'knock');
  assert.equal(q.sounds.some(s => s.what === 'hunt starts' && s.who === 'listener'), how === 'knock');
  const cueAt = q.sounds.find(s => s.thing);
  const source = [cueAt.x, cueAt.z];
  let split = false, nearest = d, count = 1, near = null;
  for (const [i, [node, budget, quietAt]] of path.entries()) {
    if (i) {
      tick();
      count += q.sounds.filter(s => s.thing).length;
    }
    if (c.node !== node || c.budget !== budget) split = true;
    nearest = Math.min(nearest, sim.dist(c.node, goal));
    const pos = n.posOf(c), physical = gap(source, pos);
    if (!near || physical < near.physical) near = { physical, pos, source, toGoal: gap(pos, point(goal)),
      quietAt, quietDistance: gap(source, quietAt), after: n.t - time };
    if (q.over || c.mode === 'search') break;
  }
  const detail = { code: m.code, how, seed, at: time, from: d, goal, split, nearest, near, count,
    mode: c.mode, after: n.t - time, caught: q.over, by: n.result.caughtBy };
  assert(split, 'route did not diverge: ' + JSON.stringify(detail));
  assert(nearest <= 2, 'more than 2 m by graph: ' + JSON.stringify(detail));
  assert.equal(count, 1, 'repeat cue');
  if (q.over) assert(how === 'knock' && n.result.caughtBy === 'listener' && n.t - time <= li.memory);
  else assert(c.mode === 'search' && c.node === goal, 'no arrival at sound');
  const thrown = body.makers[m.i];
  return { ...detail, distanceThrown: how === 'throw' ? gap(f.at, [thrown.x, thrown.z]) : undefined };
}

const rows = [], errors = [];
const focus = new Map();
for (const arg of process.argv.slice(2)) {
  const [code, how, start = '1', ...extra] = arg.split(':');
  const key = code + ':' + how;
  assert(!extra.length && !focus.has(key) && Number.isInteger(+start) && +start > 0 && +start <= lastSeed, arg);
  focus.set(key, +start);
}
for (const m of makers) for (const how of m.kind === 'lure' ? ['lure'] : m.canThrow ? ['knock', 'throw'] : ['knock']) {
  const key = m.code + ':' + how;
  if (focus.size && !focus.has(key)) continue;
  try { rows.push(compare(m, how, focus.get(key) ?? 1)); }
  catch (err) { errors.push({ code: m.code, how, message: err.message, line: err.stack.split('\n').find(s => s.includes('at ')) }); }
}
for (const entry of [...rows, ...errors]) console.log(JSON.stringify(entry));
console.log(JSON.stringify({ pairs: rows.length, makers: new Set(rows.map(r => r.code)).size,
  thrown: rows.filter(r => r.how === 'throw').length, caught: rows.filter(r => r.caught).length, errors: errors.length }));
if (errors.length || rows.length !== (focus.size || makers.length + 9)) process.exitCode = 1;
