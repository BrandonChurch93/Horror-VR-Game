// node tools/repair-grips.mjs — run each hand contact through the repair
// controller, then check what gets drawn without changing the input pose.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Scene } from 'three';
import { RULES_DT } from '../src/core/time.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { mount } from './lib/tree-xr-armour.mjs';
import { map, nav, rules, sim, world } from './lib/listener-walk.mjs';

const { api } = await engine();
const scene = new Scene(), rig = new Group(), tablet = { group: new Group() };
scene.add(rig, tablet.group, await mount(api, [
  'breaker_lever', 'phone_handset', 'climate_reset', 'climate_dial', 'hoist_button',
  'case_door', 'case_key', 'window_leaf', 'window_latch', 'fire_silence', 'fire_reset',
  'recorder_restart', 'tap_handle',
]));
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const session = openSession({ map, nav, rules, sim, body, seed: 1912, source: {} });
const finished = map.rooms.map(r => r.id);
const own = ownThings(JSON.parse(readFileSync('data/rooms.json')), finished, map, rules.stage.switchAt);
const things = api.buildThings({ body, map, nav, rules, own, finished });
const game = { body, session, things, tablet, live: rules, phase: 'night' };
const fix = api.makeFix({ game, scene }), hands = api.makeHands({ game, rig, holdsRepair: fix.holds });
const b = body.state, jobs = session.night.jobs, turn = [0, 0, 0, 1];

// Advance only the repair clock between stages. The room supplies the
// moving contact points and the controller decides whether the hand held.
function stage(job, index) {
  things.show(session, 0, 0, [], 0);
  fix.frame({ presenting: true, dt: job.secs, at: [b.x, b.z] });
  const p = fix.state().pieces[job.code];
  assert.equal(p.real, job.code !== 'J9'); // PA uses the interactive hatch and plug.
  assert.equal(p.turn, index, job.code);
  return p.parts[index];
}

// Run the Staff receiver through the real quarter-second repair ticks.
// Draw the room before the glove, as in the headset. Never use the
// displayed finger pose to decide whether a tick counts.
function checkPhone() {
  const o = body.jobs.find(p => p.code === 'J2'), night = session.night;
  const job = jobs[0] = { ...nav.jobs.find(p => p.code === 'J2'), idx: 0, brokeAt: night.t, prog: 0, fixedAt: -1 };
  b.focus = { kind: 'job', job: job.idx, o };
  const { way, sweep } = stage(job, 0);
  const full = rules.stage.tellLight.phone.candela, trip = rules.stage.move.trip;
  const receiver = () => things.grips().find(p => p.code === 'J2');
  let pressing = false;
  function draw(t, grip, grab) {
    const left = { grip, tip: grip, rot: turn, turn };
    const wish = { hands: { left }, curl: { left: { index: 0, rest: Number(grab) } }, grab };
    const repair = hands.repairGrip(wish, true);
    things.show(session, t, 0, [], t, undefined, repair);
    hands.frame(wish, true, null, repair);
    fix.frame({ presenting: true, dt: RULES_DT, at: [o.x, o.z] });
    assert.equal(hands.curls().left[0], Number(!!repair));
    return receiver().value;
  }
  function tick(i, grab = true) {
    const grip = way[i], left = { grip, tip: grip, rot: turn, turn };
    const use = fix.step(b, { left }, { grab, closed: grab && !pressing, full: false });
    pressing = grab;
    night.tick({ ...body.human(), x: o.x, y: o.z, fix: use ? job.idx : -1 });
    if (job.fixedAt >= 0) b.focus = null;
    return draw(night.t, grip, grab);
  }
  for (let i = 0; i < 8; i++) tick(i);
  assert.equal(job.prog, 2);
  assert(receiver().value > 0 && receiver().value < sweep);
  assert.equal(tick(8, false), 0);
  assert.equal(tick(0), 0); // Take it again on the hook, not halfway up.
  assert.equal(job.prog, 2);
  for (let i = 9; i <= 15; i++) tick(i);
  assert.equal(job.prog, job.secs - RULES_DT);
  assert.equal(receiver().value, sweep);
  assert.equal(tick(16), sweep);
  assert.equal(job.fixedAt, night.t);
  assert.equal(things.tellLight().strength, full);
  assert.equal(tick(16), sweep);
  assert.deepEqual(hands.curls().left, [1, 1]);
  assert(Math.hypot(...receiver().at.map((x, i) => x - way[16][i])) < 1e-6);
  // Opening the grip between samples starts the spring immediately.
  assert.equal(draw(night.t + trip / 2, way[16], false), sweep / 2);
  assert.deepEqual(hands.curls().left, [0, 0]);
  assert.equal(tick(16, false), 0);
  const fading = things.tellLight().strength;
  assert(fading > 0 && fading < full);
  draw(night.t, way[16], false); // Same game time while paused.
  assert.equal(things.tellLight().strength, fading);
  assert.equal(tick(0), 0); // A fresh squeeze cannot lift a fixed phone.
  assert.deepEqual(hands.curls().left, [0, 1]);
  draw(job.fixedAt + 1.5, way[0], false);
  assert.equal(things.tellLight().strength, 0);
  // Without a tracked grip the desktop handset returns on its own.
  things.show(session, 0, 0, [], 0);
  assert.equal(receiver().value, 0);
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  let grabs = 0, presses = 0;
  for (const o of body.jobs) {
    // The same fault slot is reused from one night to the next.
    const job = { idx: 0, code: o.code, secs: o.secs, prog: 0, fixedAt: -1 };
    jobs[0] = job;
    b.focus = { kind: 'job', job: job.idx, o };
    for (let i = 0; job.fixedAt < 0; i++) {
      const part = stage(job, i), button = part.kind === 'button';
      const label = [light, job.code, part.body ?? part.name].join(' ');
      const grip = part.kind === 'wheel' ? [part.centre[0], part.centre[1] + part.r, part.centre[2]]
        : part.handle ?? part.at ?? part.face;
      const tip = button ? part.face.map((x, j) => x - part.looks[j] * .008) : grip;
      function pose(at, grab, closed, index, gap = false) {
        const left = { grip: at, rot: turn, turn, tip };
        const use = fix.step(b, { left }, { grab, closed, gap, full: false });
        const curl = { index: 0, rest: Number(grab) };
        hands.frame({ hands: { left }, curl: { left: curl }, grab, fresh: { gap } }, true, null);
        assert.deepEqual(hands.curls().left, [index, Number(grab)], label);
        assert.deepEqual(hands.state.hand, at, label);
        assert.equal(hands.shapes.left.scale.x, light === 'right' ? 1 : -1);
        assert.equal(curl.index, 0);
        return use;
      }
      if (button) {
        // A real press counts even though the finger stays extended.
        assert(pose(grip, false, false, 0), label);
        assert(pose(grip, true, true, 0), label);
        assert(!fix.holds(b), label);
        presses++;
      } else {
        const away = [grip[0], grip[1] + 1, grip[2]];
        if (part.kind === 'wheel') {
          // Touching the rim with the flashlight cannot curl the other hand.
          fix.step(b, { right: { grip } }, { closedR: true, grabR: true });
          assert(fix.state().pieces.J4.right.held);
          assert(!fix.holds(b));
        }
        pose(away, true, true, 0);
        pose(grip, true, false, 0);
        assert(!fix.holds(b), label);
        pose(grip, false, false, 0);
        pose(grip, true, true, 1);
        assert(fix.holds(b), label);
        pose(grip, true, false, 0, true);
        pose(grip, true, false, 0);
        assert(!fix.holds(b), label);
        pose(grip, false, false, 0);
        pose(grip, true, true, 1);
        pose(grip, true, false, 1);
        grabs++;
      }
      job.prog = part.to * job.secs;
      if (part.to === 1) {
        job.fixedAt = job.secs;
        b.focus = null;
        pose(grip, true, false, button ? 0 : 1);
        assert(!fix.holds(b));
      }
      pose(grip, false, false, 0);
    }
  }
  assert.deepEqual([grabs, presses], [11, 9]);
  checkPhone();
  console.log(light, 'flashlight:', body.jobs.length, 'repairs,', grabs, 'grips and', presses, 'finger presses; phone regrip, green, spring and light fade passed.');
}
