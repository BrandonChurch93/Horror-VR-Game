// node tools/listener-report.mjs
// Use the museum's actual sound events and catch rule. Start the Listener
// close enough to hear each example, with the other two hunters asleep.
import assert from 'node:assert/strict';
import { nav, sim, rules } from './lib/listener-walk.mjs';
import { retryTip } from '../src/game/screens.js';
import { WORDS } from '../src/game/input.js';

const at = node => ({ x: nav.x[node], y: nav.y[node] });
const maker = code => sim.noises.find(m => m.code === code);
function open(node, alarm) {
  const jobs = { ...rules.jobs, jitter: 0, times: alarm ? [0] : [] };
  const n = sim.openNight({ ...rules, wakeClear: 0, jobs }, null, 1912,
    { only: ['listener'], wakeAll: true, tell: true, retryJobs: alarm ? [alarm] : [] });
  const c = n.C[2];
  assert.equal(c.heardSound, null);
  c.node = node;
  return { n, c, step: (p = node, input) => n.tick({ ...at(p), ...input }) };
}
const guard = nav.start.node;
for (const pace of ['run', 'walk', 'sneak']) {
  const { n, c, step } = open(guard);
  step(guard, { pace });
  assert.equal(n.result.caughtBy, 'listener');
  assert.equal(c.heardSound, pace);
}
for (const pace of ['walk', 'run']) {
  // The stacked chairs carry farther than running. The last event is
  // not necessarily the one the Listener actually follows.
  const m = maker('N13'), { n, c, step } = open(m.node);
  step(m.node, { bumps: [m.i], pace });
  assert.equal(n.result.caughtBy, 'listener');
  assert.equal(c.heardSound, m.code);
  assert.deepEqual(n.sounds[0], { node: m.node, r: rules.noise.next, loud: true, byPlayer: true, hide: -1 });
  assert.equal(n.sounds[1].what, pace);
}
{
  // The reverse: the chair makes a shorter-range noise than the sprint.
  const m = maker('N9'), { n, c, step } = open(m.node);
  step(m.node, { bumps: [m.i], pace: 'run' });
  assert.equal(n.sounds.length, 2);
  assert.equal(c.heardSound, 'run');
}
for (const code of ['N8', 'N27']) {
  const { n, c, step } = open(guard);
  const far = nav.jobs.find(j => sim.dist(guard, j.node) > rules.listener.hearWalk).node;
  step(far, { pace: 'walk' });
  assert.equal(c.heardSound, null);
  const lure = maker(code);
  c.node = lure.node;
  step(lure.node, { lures: [lure.i], pace: 'walk' });
  assert.equal(c.heardSound, null);
  // It is already at the sound, searching for the decoy, not the guard.
  assert.deepEqual([c.last, c.mode, c.ep.player], [lure.node, 'search', false]);
  assert.deepEqual(n.sounds.map(e => e.what), ['lure', 'walk']);
  assert(!n.done);
}
{
  // A later, quieter step replaces the sprint when heard, but a decoy
  // does not replace the guard's sound or restart the memory timer.
  const { n, c, step } = open(guard);
  const near = nav.x.findIndex((_, p) => sim.dist(guard, p) > 4 && sim.dist(guard, p) < 8);
  assert(near >= 0);
  step(near, { pace: 'run' });
  assert.equal(c.heardSound, 'run');
  step(near, { pace: 'walk' });
  assert.equal(c.heardSound, 'walk');
  const when = c.heardAt;
  step(near, { throws: [{ i: maker('N3').i, ...at(c.node) }] });
  assert(n.sounds.some(e => e.what === 'thrown'));
  assert.deepEqual([c.heardSound, c.heardAt], ['walk', when]);
  step(c.node);
  assert.equal(n.result.caughtBy, 'listener');
  assert.equal(c.heardSound, 'walk');
  assert.equal(n.sounds.length, 0);
}
for (const code of ['J4', 'J5']) {
  const { node } = nav.jobs.find(j => j.code === code);
  const { n, c, step } = open(node, code);
  step(node, { fix: 0 });
  assert.equal(n.sounds[0].what, 'loud job');
  assert.equal(c.heardSound, code);
}
{
  const { na, nb } = nav.doors.find(d => d.a === 'corridor');
  const { c, step } = open(na, 'J10');
  step(na);
  step(nb);
  assert.equal(c.heardSound, 'door');
}
{
  const { node } = nav.switches[0], { c, step } = open(node);
  step(node, { sw: 0 });
  assert.equal(c.heardSound, 'switch');
}
{
  const { n, c, step } = open(guard);
  const hide = n.hideOpen.indexOf(1), { node } = nav.hides[hide];
  step(node, { hide });
  while (n.P.entering > 0 && !n.done) { c.node = node; step(node); }
  assert.equal(n.result.caughtBy, 'listener');
  assert.deepEqual([c.heardSound, c.heardHide], ['hide', hide]);
}
const loss = { reason: 'caught', caughtBy: 'listener', win: false };
const cases = [
  ['run', 'running'], ['walk', 'walking'], ['sneak', 'quiet steps'], ['hide', 'hiding'],
  ['switch', 'switch click'], ['door', 'fire doors'], ['J4', 'pipe valve'], ['J5', 'roller door'],
  ['N11', 'loose floor grating'], ['N13', 'stacked chairs'], ['N32', 'hand dryer'],
];
for (const w of [WORDS.keys, WORDS['keys, drag'], WORDS.headset, WORDS['headset, flashlight left']]) {
  const tip = atCatch => retryTip({ ...loss, atCatch }, w.tabletKey);
  const keys = w.tabletKey === 'Tab';
  for (const [heard, expected] of cases) {
    const object = nav.noise.find(m => m.code === heard)?.name;
    const text = tip({ heard, object });
    assert(text.split('\n')[0].includes(expected), text);
    if (heard === 'run' || heard === 'walk') assert(text.includes(keys ? 'Z + S' : 'halfway back'), text);
    if (object) assert(text.includes(keys ? 'Hold Z to sneak past' : 'halfway to sneak past'), text);
    if (heard === 'sneak') assert(text.includes('Stand still'), text);
    assert(!text.includes(keys ? 'stick' : 'Shift'), text);
  }
  for (const heard of [null, 'thrown', 'lure', 'unknown']) assert.equal(tip({ heard }), tip());
  assert.equal(retryTip({ ...loss, atCatch: { heard: 'run' }, win: true }, w.tabletKey), '');
}
assert.equal(retryTip(), '');
console.log('PASS: Listener selection, decoys, quiet contact, fresh attempts, controls and loss advice');
