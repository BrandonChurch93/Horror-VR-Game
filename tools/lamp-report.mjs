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
}
assert.match(advice(null), /flashlight and tablet were off/);
assert.equal(retryTip({ ...loss, win:true, atCatch:{ cover:'tablet' } }), '');
console.log('PASS: interrupted and seen entry, first light despite later changes, dark cover, exit, re-entry and retry controls');
