// node tools/repair-grips.mjs — run each hand contact through the repair
// controller, then check what gets drawn without changing the input pose.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Group, Quaternion, Ray, Scene, Vector3 } from 'three';
import { RULES_DT } from '../src/core/time.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { gloves } from './lib/pintle-hands.mjs';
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
function stage(job, index, now = 0) {
  things.show(session, now, 0, [], now);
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

// Check the shipped skin, not the fallback fist. In particular, a
// correct controller pose alone doesn't tell us if the glove hides
// the 9 x 31 mm coloured pointer on the front of the dial.
const { left: glove } = await gloves();
await hands.load();
assert.equal(hands.state.gloves, 'on');
const { mesh } = glove, { index, attributes } = mesh.geometry;
const zAxis = new Vector3(0, 0, 1);
function checkRim(dial) {
  scene.updateMatrixWorld(true);
  const centre = new Vector3(...dial.at), vertices = [];
  const nearest = { index3: Infinity, thumb3: Infinity };
  for (let i = 0; i < attributes.position.count; i++) {
    const v = mesh.getVertexPosition(i, new Vector3()).applyMatrix4(mesh.matrixWorld).sub(centre);
    vertices.push(v);
    const gap = Math.hypot(v.x, v.y) - .035;
    assert(v.z >= -.030 && (v.z >= 0 || gap >= 0), 'glove inside panel or knob');
    const bone = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name;
    // Count contact on the side wall, not a fingertip over the face.
    if (bone in nearest && v.z <= -.002 && v.z >= -.028) nearest[bone] = Math.min(nearest[bone], gap);
  }
  for (const finger in nearest) assert(nearest[finger] < .001, finger + ' off rim');
  const ray = new Ray(), hit = new Vector3();
  for (const dx of [-.032, .032]) {
    ray.origin.set(40.20 + dx, 1.62, 1).sub(centre);
    for (const x of [-.0045, 0, .0045]) for (const y of [.0005, .016, .0315]) {
      const point = new Vector3(x, y, .009).applyAxisAngle(zAxis, dial.value * Math.PI / 180);
      ray.direction.subVectors(point, ray.origin).normalize();
      const distance = ray.origin.distanceToSquared(point);
      for (let i = 0; i < index.count; i += 3) {
        const a = vertices[index.getX(i)], b = vertices[index.getX(i + 1)], c = vertices[index.getX(i + 2)];
        if (ray.intersectTriangle(a, b, c, false, hit))
          assert(ray.origin.distanceToSquared(hit) >= distance, 'glove blocks pointer at ' + dial.value);
      }
    }
  }
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  const o = body.jobs.find(p => p.code === 'J3');
  const job = jobs[0] = { idx: 0, code: o.code, secs: o.secs, prog: 3, fixedAt: -1 };
  b.focus = { kind: 'job', job: 0, o };
  // Advance picture time, too, so the knob can return from standby.
  const { at } = stage(job, 1, job.prog);
  const grip = new Vector3(...at);
  const dial = () => things.grips().find(p => p.body === 'climate_dial@J3');
  rig.position.set(40.20, .08, 1);
  function draw(where, grab, closed = false) {
    rig.rotation.y = (light === 'right' ? 1 : -1) * job.prog / 9;
    rig.updateMatrixWorld(true);
    const angle = (90 + dial().value) * Math.PI / 180;
    const wrist = new Quaternion().setFromAxisAngle(zAxis, angle);
    const world = { grip: where.toArray(), tip: where.toArray(), rot: wrist.toArray() };
    const local = { grip: rig.worldToLocal(where.clone()).toArray(),
      turn: rig.quaternion.clone().invert().multiply(wrist).toArray() };
    const wish = { hands: { left: local }, grab, curl: { left: { index: 0, rest: Number(grab) } } };
    const before = structuredClone(wish);
    fix.step(b, { left: world }, { closed, grab, full: false });
    hands.frame(wish, true, null);
    assert.deepEqual(wish, before);
    assert.deepEqual(hands.shapes.left.position.toArray(), before.hands.left.grip);
    assert.deepEqual(hands.shapes.left.quaternion.toArray(), before.hands.left.turn);
    assert(where.distanceTo(new Vector3(...hands.state.hand)) < 1e-8);
  }
  function ordinary() {
    assert.equal(glove.group.position.length(), 0);
    assert.equal(glove.group.quaternion.w, 1);
  }
  draw(grip, false);
  ordinary();
  const angles = new Set();
  for (job.prog = 3; job.prog < job.secs; job.prog += RULES_DT) {
    stage(job, 1, job.prog);
    draw(grip, true, job.prog === 3);
    assert(fix.holds(b));
    assert.deepEqual([glove.state.index, glove.state.rest, glove.state.thumb], XR.dial.curl);
    checkRim(dial());
    angles.add(dial().value);
    if (job.prog === 4) {
      draw(grip, false);
      ordinary();
      draw(grip, true, true);
      checkRim(dial());
    }
  }
  assert.equal(angles.size, 8);
  assert(angles.has(-90) && angles.has(0));
  job.fixedAt = job.secs;
  b.focus = null;
  stage(job, -1, job.prog);
  draw(grip, true);
  checkRim(dial());
  draw(grip.clone().addScaledVector(zAxis, XR.fix.hold + .01), true);
  ordinary();
  draw(grip, false);
  ordinary();
  assert.deepEqual(hands.curls().left, [0, 0]);
  console.log(light, 'flashlight: both fingertips on the rim, both eyes clear at', angles.size,
    'dial angles, regrip and green; tracked pose, release and withdrawal passed.');
}
