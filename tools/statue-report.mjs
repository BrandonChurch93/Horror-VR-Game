// node tools/statue-report.mjs
// Put the Statue near a guard, then use the real sight, light, entry,
// search and contact rules. No trace log is required for the report.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { blank, map, nav, per, sim, rules, world } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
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

// Use actual queued presses and the warning the player had before
// requesting the exit. Place a patrol on either side of dark sight range.
const free = new Uint8Array(readFileSync('data/free.u8'));
function sentry({ spotted = false, warned = true, seen = true } = {}) {
  const body = makeBody({ nav, map, rules, sight:world.sight, free });
  const intent = { ...blank, flashlight:false };
  const s = openSession({ sim, nav, map, rules, seed:1, body, source:{ read:() => intent } });
  assert.equal(s.statueSawExit, false);
  const h = body.hides.find(h => h.code === 'H11');
  Object.assign(body.state, { x:h.ex, z:h.ez, yaw:0 });
  const tick = (use = false) => {
    intent.use = use;
    for (let i = 0; i < per && !s.over; i++) s.step();
  };
  function until(test) {
    for (let i = 0; i < 80 && !s.over && !test(); i++) tick();
    assert(test());
  }
  const statue = s.night.C[0];
  function patrol(inSight) {
    const d = rules.statue.seeDark + (inSight ? -.5 : 2);
    const node = nav.x.findIndex((_, p) => sim.eu(h.node, p) > d &&
      sim.eu(h.node, p) < d + .4 && sim.dist(h.node, p) < d + 1 && sim.los(h.node, p));
    assert(node >= 0);
    Object.assign(statue, { awake:true, mode:'patrol', node, station:node, lingerUntil:30 });
  }
  const P = s.night.P;
  tick(true);
  until(() => P.entering > 0 && P.entering <= rules.dt);
  if (spotted) patrol(true);
  tick();
  assert.equal(P.hidden, h.i);
  if (warned && !spotted) patrol(seen);
  tick();
  assert.equal(s.coverWait, spotted ? 'Spotted · Get out' : warned ? 'Danger · Stay hidden' : '');
  tick(true);
  if (!warned) patrol(true); // approached after the press
  tick();
  assert(P.exiting > 0 && !s.statueSawExit);
  until(() => P.hidden < 0);
  assert(s.told.some(e => e.type === 'unhide'));
  assert.equal(statue.sees, seen);
  assert.equal(s.statueSawExit, warned && !spotted && seen);
  return { s, tick, until, patrol, statue };
}
for (const scenario of [{}, { spotted:true }, { warned:false }, { seen:false }]) {
  const { s, until, patrol } = sentry(scenario);
  const sawExit = s.statueSawExit;
  if (scenario.seen === false) patrol(true); // later sight, not on exit
  until(() => s.over);
  assert.equal(s.night.result.caughtBy, 'statue');
  assert.equal(s.statueSawExit, sawExit);
}
{
  const { s, tick, until } = sentry();
  tick(true);
  until(() => s.night.P.hidden >= 0);
  assert(!s.statueSawExit && s.coverWait === 'Spotted · Get out');
}
{
  const { s, until, statue } = sentry();
  Object.assign(s.body.state, { x:map.start.x, z:map.start.y });
  until(() => !statue.ep);
  assert(!s.statueSawExit && s.told.some(e => e.type === 'giveup'));
}
for (const flashlight of [false, true]) {
  const report = { reason:'caught', caughtBy:'statue', atCatch:{ flashlight, sawExit:true } };
  for (const key of ['Tab', 'X', 'A'])
    assert.equal(retryTip(report, key), 'It saw you leave cover.\nWait until “Stay hidden” clears.');
  assert.equal(retryTip({ ...report, win:true }), '');
  assert(!retryTip({ ...report, caughtBy:'lamp' }).includes('leave cover'));
}
for (const cover of ['entering', 'sight', 'search']) {
  for (const flashlight of [false, true]) {
    const tip = retryTip({ reason:'caught', caughtBy:'statue', atCatch:{ flashlight, cover } });
    assert.equal(retryTip({ reason:'caught', caughtBy:'statue', atCatch:{ flashlight, cover, sawExit:true } }), tip);
    assert(!/beam|flashlight|chest/.test(tip), tip);
    assert.equal(tip.includes('saw you'), cover !== 'search', tip);
    assert(tip.includes(cover === 'search' ? 'try a locker' : 'Turn a corner'), tip);
  }
}
console.log('PASS: held beam, beam off and on, entry, search, locker, warned exit, later sight, re-entry and pursuit reset');
