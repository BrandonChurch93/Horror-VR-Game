// node tools/lamp-report.mjs
// Put the Lamplighter near the scaffold, then let the ordinary rules
// decide if and when it finds the guard. No event log or forced catch.
import assert from 'node:assert/strict';
import { nav, sim, rules } from './lib/listener-walk.mjs';
import { retryTip } from '../src/game/screens.js';

const spot = sim.hides.find(h => h.code === 'H13');
const locker = sim.hides.find(h => h.code === 'H22');
const loss = { reason:'caught', caughtBy:'lamp' };
const advice = (cover, key) => retryTip({ ...loss, atCatch:{ flashlight:false, tablet:false, cover } }, key);

function approach(distance = 10) {
  const night = sim.openNight({ ...rules, wakeClear:0 }, null, 1912,
    { only:['lamp'], wakeAll:true, allHides:true });
  const lamp = night.C.find(c => c.id === 'lamp'), g = spot.node;
  assert.equal(lamp.foundHideBy, null);
  lamp.node = nav.x.findIndex((_, p) => sim.eu(g, p) > distance && sim.eu(g, p) < distance + .6
    && sim.dist(g, p) < distance + 1 && sim.los(g, p));
  assert(lamp.node >= 0);
  const step = input => night.tick({ x:nav.x[g], y:nav.y[g], ...input });
  step({ hide:spot.i });
  return { night, lamp, step };
}

function hide(seen = false) {
  const run = approach();
  const { night, lamp, step } = run;
  // A beam on the last approach step gives it a sighting. Close the
  // hiding place with the beam off, then check what it actually knows.
  while (!night.done && night.P.entering > rules.dt) step({ flash:seen });
  assert.equal(lamp.sees, seen);
  step();
  assert.equal(night.P.hidden, spot.i);
  assert.equal(lamp.foundHideBy, seen ? 'sight' : null);
  return run;
}

{
  const { night, lamp } = approach(.1);
  assert.equal(night.result.caughtBy, 'lamp');
  assert.equal(night.result.catchWhile, 'getting in');
  assert(lamp.sees && night.P.hidden < 0);
  assert.equal(advice('entering'), advice('sight'));
  assert.match(advice('entering'), /saw you getting in.*\nTurn a corner/);
}

for (const cause of ['tablet', 'flashlight', 'both', 'sight']) {
  const { night, lamp, step } = hide(cause === 'sight');
  step({ flash:cause === 'flashlight' || cause === 'both', tablet:cause !== 'flashlight' });
  assert.equal(lamp.foundHideBy, cause);
  assert(!night.done && lamp.knowsHide === spot.i);
  // Try another light after discovery, then turn everything off.
  step({ flash:cause === 'tablet', tablet:cause === 'flashlight' });
  for (let k = 0; !night.done && k < 40; k++) step();
  assert.equal(night.result.caughtBy, 'lamp');
  assert.equal(night.result.catchWhile, 'hidden');
  assert(!night.P.flash && !night.P.tablet && !lamp.sees);
  assert.equal(lamp.foundHideBy, cause);
  if (cause === 'sight') continue;
  for (const [key, beam] of [['Tab', 'F'], ['X', 'Right trigger'], ['A', 'Left trigger']]) {
    const [clue, action, controls] = advice(lamp.foundHideBy, key).split('\n');
    assert.equal(clue, cause === 'both' ? 'Your flashlight and tablet gave you away.'
      : 'Your ' + cause + ' gave away your hiding spot.');
    assert.equal(action, 'Keep the beam off and the tablet closed.');
    assert.equal(controls, 'In play: ' + key + ' for tablet · ' + beam + ' for beam');
  }
}
{
  const { night, lamp, step } = hide();
  for (let i = 0; i < 40; i++) step();
  assert(!night.done && lamp.knowsHide === -1 && lamp.foundHideBy === null);
}
// Leave immediately but stop outside. The hunter can now catch the
// guard by sight, without either light and without knowing the hide.
for (const leftCover of ['tablet', 'flashlight', 'both', 'sight']) {
  const { night, lamp, step } = hide(leftCover === 'sight');
  step({ flash:leftCover === 'flashlight' || leftCover === 'both', tablet:leftCover !== 'flashlight' });
  step({ leave:true });
  for (let i = 0; i < 40 && !night.done; i++) step();
  assert.equal(night.result.caughtBy, 'lamp');
  assert(night.P.hidden < 0 && !night.P.flash && !night.P.tablet && lamp.sees);
  assert.equal(lamp.knowsHide, -1);
  assert.equal(lamp.foundHideBy, null);
  assert.equal(lamp.ep.leftCover, leftCover);
  for (const key of ['X', 'A', 'Tab']) {
    const [what, how] = retryTip({ ...loss, atCatch:{ leftCover:lamp.ep.leftCover } }, key).split('\n');
    assert.equal(what, advice(leftCover, key).split('\n')[0]);
    assert.equal(how, key === 'Tab' ? 'Hold Shift as you run around the corner.'
      : 'Keep the left stick tilted through the turn.');
  }
}
{
  const { night, lamp, step } = hide();
  step({ tablet:true });
  step({ leave:true });
  while (night.P.exiting > 0 && !night.done) step();
  assert.equal(lamp.ep.leftCover, 'tablet');
  // Let this pursuit run out without entering a new hiding place.
  const far = { x:nav.x[locker.node], y:nav.y[locker.node] };
  for (let i = 0; i < 100 && lamp.ep && !night.done; i++) step(far);
  assert(!night.done && !lamp.ep);
  step({ x:nav.x[lamp.node], y:nav.y[lamp.node] });
  assert.equal(night.result.caughtBy, 'lamp');
  assert(!lamp.ep.leftCover);
}
{
  const { night, lamp, step } = hide();
  step({ tablet:true });
  assert.equal(lamp.foundHideBy, 'tablet');
  step({ leave:true });
  while (night.P.exiting > 0 && !night.done) step();
  assert(!night.done && night.P.hidden < 0 && lamp.foundHideBy === null);
  step({ x:nav.x[locker.node], y:nav.y[locker.node], hide:locker.i });
  while (night.P.entering > 0 && !night.done) step();
  assert.equal(night.P.hidden, locker.i);
  assert.equal(lamp.foundHideBy, null);
  assert(!lamp.ep?.leftCover);
}
assert.match(advice(null), /flashlight and tablet were off/);
assert.equal(retryTip({ ...loss, win:true, atCatch:{ cover:'tablet' } }), '');

// The switch is in reach; the hunter has an unobstructed view of it.
// Trigger the ordinary switch, sight, search and contact rules.
const sw = nav.switches.findIndex(s => s.room === 'sculpture');
function inCourt(distance = 8) {
  const night = sim.openNight({ ...rules, wakeClear:0 }, null, 1912,
    { only:['lamp'], wakeAll:true });
  const lamp = night.C.find(c => c.id === 'lamp'), g = nav.switches[sw].node;
  lamp.node = sim.roomNodes[sim.R.sculpture].find(p => sim.eu(g, p) >= distance
    && sim.dist(g, p) < distance + 1 && sim.los(g, p));
  assert(lamp.node >= 0);
  const step = input => night.tick({ x:nav.x[g], y:nav.y[g], ...input });
  return { night, lamp, step };
}
for (const [distance, input, first] of [
  [8, {}, 'room'], [8, { flash:true }, 'flashlight'], [8, { tablet:true }, 'tablet'],
  [8, { flash:true, tablet:true }, 'flashlight'], [3, {}, 'glow'],
]) {
  const { night, lamp, step } = inCourt(distance);
  step({ sw, ...input });
  assert(night.roomLit[sim.R.sculpture]);
  assert.equal(lamp.sees, true);
  assert.equal(lamp.ep.firstLight, first);
  step({ sw }); // lights out before it arrives
  assert.equal(lamp.sees, first === 'glow');
  step({ tablet:true }); // a closer sighting must not replace the first
  for (let i = 0; i < 25 && !night.done; i++) step();
  assert.equal(night.result.caughtBy, 'lamp');
  assert(!night.roomLit[sim.R.sculpture] && !night.P.flash && !night.P.tablet);
  assert.equal(lamp.ep.firstLight, first);
  assert.equal(night.result.chases[lamp.i], 1);
}
{
  const { night, lamp, step } = inCourt();
  step({ sw });
  assert.equal(lamp.ep.firstLight, 'room');
  step({ sw });
  const far = { x:nav.x[locker.node], y:nav.y[locker.node] };
  for (let i = 0; i < 100 && lamp.ep && !night.done; i++) step(far);
  assert(!night.done && !lamp.ep);
  step({ x:nav.x[lamp.node], y:nav.y[lamp.node] });
  assert.equal(night.result.caughtBy, 'lamp');
  assert.equal(lamp.ep.firstLight, 'glow');
}
for (const key of ['Tab', 'X', 'A']) {
  const tip = more => retryTip({ ...loss, atCatch:{ roomLights:true, ...more } }, key);
  assert.match(tip({ flashlight:true }), /^The room lights gave you away\.\nThey hold the Statue, not the Lamplighter\.\nRun around a corner before you hide\.$/);
  assert.equal(tip({ cover:'sight' }), advice('sight', key));
  assert.equal(tip({ cover:'entering' }), advice('entering', key));
  assert.equal(tip({ cover:'flashlight' }), advice('flashlight', key));
  assert.match(tip({ leftCover:'tablet' }), /^Your tablet gave away your hiding spot\./);
}
console.log('PASS: cover entry and exit, re-entry, room vs devices and bulb, blackout, fresh pursuit and retry controls');
