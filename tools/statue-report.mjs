// node tools/statue-report.mjs
// Put the Statue near a guard, then use the real sight, light, entry,
// search and contact rules. No trace log is required for the report.
import assert from 'node:assert/strict';
import { nav, sim, rules } from './lib/listener-walk.mjs';
import { retryTip } from '../src/game/screens.js';

function approach(guard, distance) {
  const night = sim.openNight({ ...rules, wakeClear:0 }, null, 1912,
    { only:['statue'], wakeAll:true, allHides:true });
  const statue = night.C[0];
  assert.equal(statue.foundHideBy, null);
  const q = nav.x.findIndex((_, p) => sim.eu(guard, p) > distance &&
    sim.eu(guard, p) < distance + .6 && sim.dist(guard, p) < distance + 1 && sim.los(guard, p));
  assert(q >= 0);
  statue.node = q;
  const x = nav.x[guard], y = nav.y[guard], fx = nav.x[q] - x, fy = nav.y[q] - y;
  const step = input => night.tick({ x, y, fx, fy, ...input });
  return { night, statue, step };
}

for (const flash of [true, false]) {
  const { night, statue, step } = approach(nav.start.node, .1);
  step({ flash:true });
  assert(!night.done && statue.lit && night.P.statueHold === 'beam');
  step({ flash, fx:-night.P.fx, fy:-night.P.fy });
  assert.equal(night.result.caughtBy, 'statue');
  assert.deepEqual([night.P.flash, statue.lit, night.P.statueHold, statue.foundHideBy], [flash, false, null, null]);
}

const scaffold = sim.hides.find(h => h.code === 'H13');
const locker = sim.hides.find(h => h.code === 'H22');
{
  const { night, statue, step } = approach(scaffold.node, .1);
  step({ hide:scaffold.i });
  assert.equal(night.result.caughtBy, 'statue');
  assert.equal(night.result.catchWhile, 'getting in');
  assert(statue.sees && !statue.lit && night.P.hidden < 0);
}

function hide(spot, distance) {
  const run = approach(spot.node, distance);
  const { night, step } = run;
  step({ hide:spot.i, flash:true });
  // Freeze it on the approach, then switch off for the last step into
  // hiding. Outside its dark sight range, it must search at the last sighting.
  while (!night.done && night.P.entering > rules.dt) step({ flash:true });
  assert.equal(night.P.statueHold, 'beam');
  step();
  assert.equal(night.P.hidden, spot.i);
  return run;
}
const near = rules.statue.seeDark - 2, far = rules.statue.seeDark + .1;
for (const [distance, cause] of [[near, 'sight'], [far, 'search']]) {
  const { night, statue, step } = hide(scaffold, distance);
  const entry = night.t;
  assert.equal(statue.foundHideBy, cause === 'sight' ? cause : null);
  for (let i = 0; !night.done && i < 80; i++) step({ flash:true });
  assert.equal(night.result.caughtBy, 'statue');
  assert.equal(night.result.catchWhile, 'hidden');
  assert.equal(statue.knowsHide, scaffold.i);
  assert.equal(statue.foundHideBy, cause);
  assert(!statue.sees && !statue.lit && night.P.flash && !night.beamOn(statue));
  if (cause === 'search') assert(night.t - entry >= rules.statue.softFind);
}
{
  const { night, statue, step } = hide(locker, far);
  for (let i = 0; i < 80; i++) step();
  assert(!night.done && statue.foundHideBy === null && statue.knowsHide === -1);
}
{
  const { night, statue, step } = hide(scaffold, near);
  assert.equal(statue.foundHideBy, 'sight');
  step({ leave:true });
  while (night.P.exiting > 0 && !night.done) step();
  assert(!night.done && night.P.hidden < 0 && statue.foundHideBy === null);
  step({ x:nav.x[locker.node], y:nav.y[locker.node], hide:locker.i });
  while (night.P.entering > 0 && !night.done) step();
  assert.equal(night.P.hidden, locker.i);
  assert.equal(statue.foundHideBy, null);
}

for (const cover of ['entering', 'sight', 'search']) {
  for (const flashlight of [false, true]) {
    const tip = retryTip({ reason:'caught', caughtBy:'statue', atCatch:{ flashlight, cover } });
    assert(!/beam|flashlight|chest/.test(tip), tip);
    assert.equal(tip.includes('saw you'), cover !== 'search', tip);
    assert(tip.includes(cover === 'search' ? 'try a locker' : 'Turn a corner'), tip);
  }
}
console.log('PASS: held beam, beam off and on, interrupted entry, witnessed entry, later discovery, locker and re-entry');
