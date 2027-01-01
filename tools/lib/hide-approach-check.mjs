// QA 2.6 / R414. From the repo root: node tools/lib/hide-approach-check.mjs
// The one placement is OUTSIDE use range. Thereafter the game only receives
// movement and use intents. Tests the flat game view, not XR, graphics or comfort.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { loadWorld } from './world-node.mjs';
import { createSim } from '../../src/sim/night.js';
import { makeBody } from '../../src/game/body.js';
import { openSession } from '../../src/game/session.js';
import { blankIntent, closedCover } from '../../src/game/input.js';
import { BODY_DT, BODY_HZ, BODY_PER_RULE, RULES_DT } from '../../src/core/time.js';

const json = path => JSON.parse(readFileSync(path, 'utf8'));
const map = json('data/map.json'), rules = json('config/rules.json');
const world = loadWorld('data', { losTable: false, keep: 1500 });
const { nav, sight } = world, sim = createSim(world);
const body = makeBody({ nav, map, rules, sight, free: new Uint8Array(readFileSync('data/free.u8')) });
const epsilon = 1e-7;  // metres, numerical equality; not a tolerance for visible jumps
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const range = values => [Math.min(...values), Math.max(...values)];

// These are fixtures, not a search for a path that happens to pass. Distance
// from the threshold in metres and signed offset in degrees on the XZ plane.
const turns = {
  H3: [1.8, 65], H8: [1.4, 35], H9: [1.4, 35], H10: [1.35, 30],
  H11: [1.35, -35], H16: [1.35, 0], H17: [1.35, 45], H20: [1.5, 35],
};
function start(h, room) {
  const dx = h.ex - h.x, dz = h.ez - h.z, depth = Math.hypot(dx, dz);
  const [far, angle] = turns[h.code] ?? [1.8, 0];
  const ray = Math.atan2(dz, dx) + angle * Math.PI / 180;
  const at = [h.ex + far * Math.cos(ray), h.ez + far * Math.sin(ray)];
  const node = [nav.x[h.node], nav.y[h.node]];
  assert(far > rules.hand.use && depth > 0 && body.ok(...at), h.code + ': illegal start');
  assert(body.walkable(...at, ...node) && body.clearLine(...at, ...node), h.code + ': blocked route');
  assert(map.rooms.find(r => r.id === room).rects.some(([x, z, X, Z]) =>
    x <= at[0] && at[0] <= X && z <= at[1] && at[1] <= Z), h.code + ': wrong room');
  // Aim at the marker centre as in things.js. No auto-turn or camera setter.
  const t = Math.min(0.5, depth / 2) / depth;
  const height = h.posture === 'lie' ? 0.45 : h.posture === 'crouch' ? 0.9 : 1.9;
  return { at, aim: [h.ex - dx * t, h.ez - dz * t, height * 0.52] };
}

// Entry waits for the next rules tick to count down. Exit counts its
// first quarter immediately. Neither duration may be changed by a view fix.
const entryTicks = Math.ceil(rules.player.hideEnter / RULES_DT) * BODY_PER_RULE;
const exitTicks = (Math.ceil(rules.player.hideExit / RULES_DT) - 1) * BODY_PER_RULE;
const phases = new Set(), rows = [], errors = [];
const blank = [0, 0];
function check(h, route, seed, action, pace, offset) {
  const open = action !== 'shut', held = action === 'moving';
  let intent;
  const session = openSession({ sim, nav, map, rules, seed, body, source: { read: () => intent } });
  const n = session.night, s = body.state, cues = [];
  session.onStep(list => cues.push(...list.filter(e => e.what === 'in hiding')));
  assert.equal(!!n.hideOpen[h.i], open);
  assert(body.put(...route.at, ...route.aim));
  const pos = () => [s.x, s.z];
  const xz = alpha => { const p = body.view(alpha, n.t).pos; return [p[0], p[2]]; };
  const focused = () => s.focus?.kind === 'hide' && s.focus.i === h.i;
  const threshold = [h.ex, h.ez];
  let gap = 0, gapAt = null, enter, leave, firstFree, firstMove;
  function go(move = blank, use = false) {
    const prev = xz(1), was = s.phase;
    intent = { ...blankIntent(), flashlight: false, move, pace, use };
    session.step();
    assert(!session.over && !n.jobs.length && !n.C.some(c => c.awake), 'not a quiet control');
    const miss = distance(prev, xz(0));
    assert(distance(xz(1), pos()) < epsilon, 'view endpoint differs from body');
    if (miss > gap) { gap = miss; gapAt = s.steps; }
    if (s.phase === was) return;
    if (s.phase === 'entering') enter = s.steps;
    if (s.phase === 'hidden') assert.equal(s.steps - enter, entryTicks, 'entry timing');
    if (s.phase === 'exiting') leave = s.steps;
    if (was === 'exiting' && s.phase === 'free') {
      firstFree = s.steps;
      assert.equal(firstFree - leave, exitTicks, 'exit timing');
      firstMove = distance(pos(), threshold);
    }
  }
  function until(predicate, move = blank) {
    for (let k = 0; k < 2 * BODY_HZ && !predicate(); k++) go(move);
    assert(predicate(), 'timed out: ' + predicate);
  }
  for (let i = 0; i <= offset; i++) go();
  assert(!focused(), 'started in use range');
  until(focused, [0, 1]);
  assert.equal(s.focus.open, open);
  if (open) {
    assert(s.prompt.includes(h.name), 'first prompt');
    assert.equal(s.prompt.endsWith(' · Opens loudly'), nav.hides[h.i].entry === 'noisy', h.code);
  } else assert.equal(s.prompt, closedCover(h, body.hides, n.hideOpen).text);
  phases.add(s.steps % BODY_PER_RULE);
  go(blank, true);
  // The direction back out, in the player's axes, as a key or stick would give it.
  const dx = route.at[0] - h.ex, dz = route.at[1] - h.ez, len = Math.hypot(dx, dz);
  const sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
  const back = [(cos * dx - sin * dz) / len, (-sin * dx - cos * dz) / len];
  if (open) {
    until(() => s.phase === 'hidden');
    for (let i = 0; i < BODY_HZ; i++) {
      assert.equal(s.hidden, h.i, 'body not hidden');
      assert.equal(n.P.hidden, h.i, 'rules not hidden');
      assert(s.prompt.endsWith('Exit: E'), 'missing keyboard exit: ' + s.prompt);
      go();
    }
    go(blank, true);
    until(() => s.phase === 'free', held ? back : blank);
    assert(s.hidden === -1 && n.P.hidden === -1 && body.ok(s.x, s.z), 'invalid exit');
    const outward = ((s.x - h.ex) * dx + (s.z - h.ez) * dz) / len;
    assert(held ? outward > epsilon && firstMove <= rules.player[pace] * BODY_DT + epsilon
      : firstMove < epsilon, 'wrong first free position');
    assert(cues.length === 1 && cues[0].spot === h.code && cues[0].noisy === (nav.hides[h.i].entry === 'noisy'), 'entry cue');
  } else {
    const message = s.said;
    assert.equal(message, s.prompt + '.', 'missing refusal');
    for (let i = 0; i < 2 * BODY_PER_RULE; i++) go();
    assert(!enter && !cues.length && s.phase === 'free' && n.P.hidden < 0 && n.P.entering <= 0, 'entered a shut spot');
    until(() => !focused(), back);
    assert(s.said === message && s.saidUntil > s.steps, 'refusal did not outlast focus');
  }
  assert.equal(session.inputs.filter(i => i.hide >= 0).length, Number(open), 'entry count');
  assert.equal(session.inputs.filter(i => i.leave).length, Number(open), 'exit count');
  const before = pos();
  until(() => distance(before, pos()) > 0.05, back);
  return { firstFree, firstMove, gap, gapAt };
}

// Seeds 8 and 16 open all 23 between them. Seed 12 supplies the missing H9 closure.
const nights = [8, 16, 12].map(seed => ({
  seed, open: sim.openNight(structuredClone(rules), null, seed, { tell: true, wish: false }).hideOpen,
}));
for (const h of body.hides) {
  const m = map.hides.find(m => m.code === h.code), route = start(h, m.room);
  const actions = m.blocked ? ['still', 'moving', 'shut'] : ['still', 'moving'];
  for (const action of actions) {
    const seed = nights.find(q => !!q.open[h.i] === (action !== 'shut'))?.seed;
    assert(seed, 'no fixture for ' + h.code + ' ' + action);
    for (const pace of ['walk', 'run']) for (let offset = 0; offset < BODY_PER_RULE; offset++) {
      const info = { spot: h.code, seed, action, pace, offset };
      try { rows.push({ ...info, ...check(h, route, seed, action, pace, offset) }); }
      catch (e) { errors.push({ ...info, reason: e.message }); }
    }
  }
}
assert.equal(body.hides.length, 23);
assert.equal(map.hides.filter(h => h.blocked).length, 15);
assert.equal(phases.size, BODY_PER_RULE);
if (errors.length) console.error('Other failures:', errors.length, errors.slice(0, 4));
for (const action of ['still', 'moving', 'shut']) {
  const cases = rows.filter(r => r.action === action), skips = cases.filter(r => r.gap > epsilon);
  const worst = skips.sort((a, b) => b.gap - a.gap)[0];
  console.log(JSON.stringify({
    action, completed: cases.length, spots: new Set(cases.map(r => r.spot)).size,
    discontinuities: skips.length, onFirstFree: skips.filter(r => r.firstFree === r.gapAt).length,
    gapCm: skips.length ? range(skips.map(r => 100 * r.gap)) : null, worst,
    firstMoveCm: action !== 'shut' && cases.length ? range(cases.map(r => 100 * r.firstMove)) : null,
  }));
  if (skips.length) process.exitCode = 1;
}
if (errors.length) process.exitCode = 1;
