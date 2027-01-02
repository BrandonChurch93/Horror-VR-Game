// node tools/repair-grips.mjs — run each hand contact through the repair
// controller, then check what gets drawn without changing the input pose.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Euler, Group, Quaternion, Ray, Scene, Vector3 } from 'three';
import { RULES_DT } from '../src/core/time.js';
import { makeBody } from '../src/game/body.js';
import { buildCaseKey, buildCasePull, casePull } from '../src/game/case-hardware.js';
import { ampLayout, ampPull } from '../src/game/amp-layout.js';
import { buildAmpHatch, buildAmpPilot } from '../src/game/amp.js';
import { hardware } from '../src/game/repair-hardware.js';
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
  'recorder_restart', 'tap_handle', 'torch',
]));
const body = makeBody({ map, nav, rules, sight: world.sight, free: readFileSync('data/free.u8') });
const session = openSession({ map, nav, rules, sim, body, seed: 1912, source: {} });
const finished = map.rooms.map(r => r.id);
const own = ownThings(JSON.parse(readFileSync('data/rooms.json')), finished, map, rules.stage.switchAt);
const things = api.buildThings({ body, map, nav, rules, own, finished });
const game = { body, session, things, tablet, live: rules, phase: 'night' };
const fix = api.makeFix({ game, scene });
const hands = api.makeHands({ game, rig, holdsRepair: fix.holds, heldPart: fix.heldPart,
  buttonReach: fix.buttonReach, ampReach: fix.ampReach });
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
        const pointing = button && !(job.code === 'J3' && job.prog > 0);
        assert.deepEqual(hands.curls().left, [index, grab ? 1 : pointing ? XR.point.rest : 0], label);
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

// Check the shipped skin, not the fallback fist.
const { left: glove } = await gloves();
await hands.load();
assert.equal(hands.state.gloves, 'on');
const { mesh } = glove, { index, attributes } = mesh.geometry;
const zAxis = new Vector3(0, 0, 1);

// Both panels use one lamp. The repair itself must be complete at
// green, even while the old lamp still lights the withdrawing hand.
function checkPanelFade(job, alarm) {
  const panel = rules.stage.tellLight.panel;
  assert.equal(alarm.code, job.code);
  assert.equal(alarm.colour, panel.color);
  assert.equal(alarm.strength, panel.candela);
  const restored = things.tellLight();
  assert.equal(restored.marks.find(f => f.code === job.code).colour, '#30d060');
  assert.equal(restored.code, job.code);
  assert.equal(restored.colour, panel.restored);
  assert.notEqual(restored.colour, alarm.colour);
  assert.deepEqual(restored.at, alarm.at);
  assert.equal(restored.reach, alarm.reach);
  assert.equal(restored.strength, alarm.strength);
  function lampAfter(dt, alpha) {
    const t = job.fixedAt + dt;
    things.show(session, t, 0, [], t, alpha);
    return things.tellLight();
  }
  assert.equal(lampAfter(RULES_DT).strength, panel.candela);
  const mid = lampAfter(.75, 0);
  assert(mid.strength > 0 && mid.strength < panel.candela);
  assert.equal(mid.colour, restored.colour);
  assert.equal(lampAfter(.75, 0).strength, mid.strength); // Paused picture.
  assert(lampAfter(.75, .5).strength < mid.strength);
  const dark = lampAfter(1.5);
  assert.equal(dark.strength, 0);
  assert.equal(dark.marks.find(f => f.code === job.code).colour, '#30d060');
  const other = job.code === 'J3' ? 'J6' : 'J3';
  jobs.push({ ...job, idx: 1, code: other, prog: 0, fixedAt: -1 });
  const next = lampAfter(.25); // A live panel always takes the shared lamp back.
  assert.equal(next.code, other);
  assert.equal(next.colour, panel.color);
  jobs.pop();
}

// Interpolate the actual skin in a turned, lifted rig. A point changes
// neither the open fingertip used by the controller nor the other hand.
for (const light of ['right', 'left']) {
  XR.hands.light = light;
  hands.reset();
  rig.rotation.y = light === 'right' ? .63 : -.42;
  rig.position.set(1, .08, 23.4);
  rig.updateMatrixWorld(true);
  const o = body.jobs.find(p => p.code === 'J6');
  const job = jobs[0] = { idx: 0, code: o.code, secs: o.secs, prog: 0, fixedAt: -1 };
  b.focus = { kind: 'job', job: 0, o };
  const key = stage(job, 0), face = new Vector3(...key.face), out = new Vector3(...key.looks);
  const wrist = new Quaternion().setFromUnitVectors(zAxis, out);
  const local = rig.quaternion.clone().invert().multiply(wrist);
  const right = { pos: [.23, 1.31, -.34], turn };
  let lamp, error = 0, clearance = Infinity;
  function reach(distance, mix, trigger = 0, gripLost = false, target = face) {
    const tip = target.clone().addScaledVector(out, distance);
    const at = tip.clone().sub(new Vector3(...hands.tip()).applyQuaternion(wrist));
    const left = { grip: rig.worldToLocal(at.clone()).toArray(), turn: local.toArray(), gripLost };
    const wish = { hands: { left, right }, curl: { left: { index: trigger, rest: 0 }, right: { index: .4 } } };
    const use = fix.step(b, { left: { grip: at.toArray(), rot: wrist.toArray(), tip: tip.toArray(), gripLost } }, {});
    const before = structuredClone(wish), state = fix.state().pieces.J6;
    hands.frame(wish, true, null);
    assert.deepEqual(wish, before);
    assert.deepEqual(fix.state().pieces.J6, state);
    assert(at.distanceTo(new Vector3(...hands.state.hand)) < 1e-8);
    const drawn = hands.drawnAt();
    assert(drawn.torchInHand);
    const other = [hands.curls().right, drawn.torchInHand, hands.state.torch];
    lamp ??= structuredClone(other);
    assert.deepEqual(other, lamp);
    const { index, rest, thumb } = glove.state;
    assert(Math.abs(index - trigger * (1 - mix)) < 1e-6);
    assert(Math.abs(rest - XR.point.rest * mix) < 1e-6);
    assert(Math.abs(thumb - XR.point.thumb * mix) < 1e-6);
    if (mix === 1) {
      error = Math.max(error, tip.distanceTo(new Vector3(...drawn.end)));
      assert(error < .0004);
      // Measure the nearest point of each curled digit to the plane
      // of the keys, including the thumb, not just the bone origins.
      const v = new Vector3(), fingers = new Set();
      for (let i = 0; i < attributes.position.count; i++) {
        const bone = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name;
        const finger = bone.match(/^(thumb|middle|ring|little)/)?.[1];
        if (!finger) continue;
        fingers.add(finger);
        mesh.getVertexPosition(i, v).applyMatrix4(mesh.matrixWorld);
        clearance = Math.min(clearance, v.sub(face).dot(out));
      }
      assert.equal(fingers.size, 4);
      assert(clearance > 0, 'a second finger reaches the key plane');
    }
    return use;
  }
  assert(!reach(.25, 0, 1));
  assert(!reach(.18, .5, 1));
  assert(!reach(.028, 1));
  assert(!reach(-.005, 1));
  assert(reach(-.008, 1, 1));
  assert(!reach(-.008, 0, 1, true));
  assert(!reach(.028, 1));
  const next = new Vector3(...fix.state().pieces.J6.parts[1].face);
  job.prog = key.to * job.secs;
  assert(!reach(.028, 1, 0, false, face.clone().lerp(next, .5)));
  job.prog = .75 * job.secs;
  const enter = stage(job, 3, job.prog);
  face.fromArray(enter.face);
  assert(reach(-.008, 1));
  const alarm = things.tellLight();
  job.fixedAt = job.prog = job.secs;
  b.focus = null;
  stage(job, -1, job.prog);
  assert(!reach(-.008, 1));
  assert(!reach(.18, .5));
  assert(!reach(.25, 0));
  assert(!reach(.028, 0)); // A fixed panel should not acquire the hand again.
  checkPanelFade(job, alarm);
  console.log(light, 'flashlight: hover, press, tracking loss, key change, green, release and light fade passed;',
    'largest drawn index error', (1000 * error).toFixed(3), 'mm; other fingers at least',
    (1000 * clearance).toFixed(2), 'mm clear.');
}

// Test the actual triangles, including the reverse face of mirrored cloth.
function checkSightline(vertices, triangles, eye, target, label) {
  const ray = new Ray(eye, target.clone().sub(eye).normalize()), hit = new Vector3();
  const distance = eye.distanceToSquared(target);
  for (let i = 0; i < triangles.count; i += 3) {
    const a = vertices[triangles.getX(i)], b = vertices[triangles.getX(i + 1)], c = vertices[triangles.getX(i + 2)];
    if (ray.intersectTriangle(a, b, c, false, hit)) assert(eye.distanceToSquared(hit) >= distance, label);
  }
}

// A correct controller pose alone doesn't tell us if the glove hides
// the 9 x 31 mm coloured pointer on the front of the dial.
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
  for (const dx of [-.032, .032]) {
    const eye = new Vector3(40.20 + dx, 1.62, 1).sub(centre);
    for (const x of [-.0045, 0, .0045]) for (const y of [.0005, .016, .0315]) {
      const point = new Vector3(x, y, .009).applyAxisAngle(zAxis, dial.value * Math.PI / 180);
      checkSightline(vertices, index, eye, point, 'glove blocks pointer at ' + dial.value);
    }
  }
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  const o = body.jobs.find(p => p.code === 'J3');
  const job = jobs[0] = { idx: 0, code: o.code, secs: o.secs, prog: 0, fixedAt: -1 };
  b.focus = { kind: 'job', job: 0, o };
  rig.position.set(40.20, .08, 1);
  rig.rotation.y = 0;
  rig.updateMatrixWorld(true);
  const reset = stage(job, 0);
  const tip = new Vector3(...reset.face).addScaledVector(new Vector3(...reset.looks), -.008);
  const atReset = tip.clone().sub(new Vector3(...hands.tip()));
  const wish = { hands: { left: { grip: rig.worldToLocal(atReset.clone()).toArray(), turn } },
    curl: { left: { index: 0, rest: 0 } } };
  assert(fix.step(b, { left: { grip: atReset.toArray(), rot: turn, tip: tip.toArray() } }, {}));
  hands.frame(wish, true, null);
  assert.deepEqual(hands.curls().left, [0, XR.point.rest]);
  job.prog = reset.to * job.secs;
  hands.frame(wish, true, null); // A rules tick ahead of the visible ring.
  assert.deepEqual(hands.curls().left, [0, 0]);
  // Advance picture time, too, so the knob can return from standby.
  const { at } = stage(job, 1, job.prog);
  const grip = new Vector3(...at);
  const dial = () => things.grips().find(p => p.body === 'climate_dial@J3');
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
  const alarm = things.tellLight();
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
  checkPanelFade(job, alarm);
  console.log(light, 'flashlight: both fingertips on the rim, both eyes clear at', angles.size,
    'dial angles; regrip, green, release, withdrawal, light fade and alarm priority passed.');
}

// Visually fitting the hand must not steer the controller or advance the
// alarm. Measure the skinned vertices in each moving part's local frame.
const metal = new Group(), pull = buildCasePull(metal), key = buildCaseKey(metal);
assert.deepEqual(metal.children, [pull, key]);
function checkContact(part, mirror) {
  const lock = part.body === 'case_key@J7', fixture = lock ? key : pull;
  fixture.position.fromArray(part.at);
  fixture.rotation.set(0, -Math.PI / 2, 0);
  if (lock) fixture.rotateZ(part.value * Math.PI / 180);
  else fixture.rotateY(part.value * Math.PI / 180);
  fixture.updateMatrixWorld(true);
  scene.updateMatrixWorld(true);
  const local = fixture.matrixWorld.clone().invert().multiply(mesh.matrixWorld);
  const closest = lock ? { index3: Infinity, thumb3: Infinity }
    : { index3: Infinity, middle3: Infinity, ring3: Infinity, little3: Infinity };
  const v = new Vector3();
  for (let i = 0; i < attributes.position.count; i++) {
    const bone = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name;
    const { x, y, z } = mesh.getVertexPosition(i, v).applyMatrix4(local);
    if (lock) {
      assert(z > .002, 'glove inside the lock barrel');
      assert(Math.abs(x) >= .009 || Math.abs(y) >= .024 || z >= .033, 'glove inside the key');
      if (bone in closest && Math.abs(y) < .022 && z < .033) {
        // The wrist approaches from below. The left thumb sits on
        // the negative face, and the right thumb on the positive one.
        const side = bone === 'thumb3' ? -mirror : mirror;
        if (x * side > 0) closest[bone] = Math.min(closest[bone], x * side - .009);
      }
    } else {
      const gap = Math.hypot(x - casePull.x, z - casePull.z) - casePull.radius;
      assert(z > 0 && gap >= 0, 'glove inside the glass or shaft');
      if (bone in closest && Math.abs(y) < .060) closest[bone] = Math.min(closest[bone], gap);
    }
  }
  for (const [finger, gap] of Object.entries(closest))
    assert(gap < .001, finger + ' off ' + part.body + ': ' + gap);
}

// A correct pinch can still fold the sleeve inside out. Check each actual
// triangle from the cuff to the straight forearm in the fitted glove frame.
function checkWrist(label) {
  const sleeve = hands.shapes.left.getObjectByName('uniform sleeve');
  assert(sleeve.visible && sleeve.matrixWorld.equals(glove.group.matrixWorld));
  const { index, attributes: { position } } = sleeve.geometry;
  const sides = 20, stride = sides + 1, cuff = 9, forearm = 17;
  const point = i => new Vector3().fromBufferAttribute(position, i);
  const centres = [];
  for (let j = cuff; j <= forearm; j++) {
    const centre = centres[j] = new Vector3();
    for (let i = 0; i < sides; i++) centre.add(point(j * stride + i));
    centre.divideScalar(sides);
  }
  assert(centres[cuff].distanceTo(new Vector3(0, -.002, .12)) < 1e-6);
  let reversed = 0;
  for (let i = cuff * sides * 6; i < forearm * sides * 6; i += 3) {
    const a = index.getX(i), p = point(a);
    const normal = point(index.getX(i + 1)).sub(p).cross(point(index.getX(i + 2)).sub(p));
    if (!(normal.dot(p.sub(centres[Math.floor(a / stride)])) > 0)) reversed++;
  }
  assert.equal(reversed, 0, label + ': inward triangles behind the cuff');
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  const mirror = light === 'right' ? 1 : -1, o = body.jobs.find(p => p.code === 'J7');
  const job = jobs[0] = { idx: 0, code: o.code, secs: o.secs, prog: 0, fixedAt: -1 };
  b.focus = { kind: 'job', job: 0, o };
  // Seed 9, looking down at the post after lowering Camera 2.
  const rad = Math.PI / 180;
  const head = { x: 0, y: 1.62, z: 0, q: new Quaternion().setFromEuler(new Euler(-33 * rad, -16 * rad, 0, 'YXZ')) };
  rig.position.set(58 + 32 / 60, 0, 23 + 17 / 60);
  rig.rotation.y = -Math.PI / 2;
  rig.updateMatrixWorld(true);
  let down = false;
  function draw(at, grab, gap = false) {
    const wrist = new Quaternion().setFromAxisAngle(new Vector3(-1, 0, 0), job.prog);
    const hand = { grip: rig.worldToLocal(new Vector3(...at)).toArray(),
      turn: rig.quaternion.clone().invert().multiply(wrist).toArray() };
    const wish = { hands: { left: hand }, fresh: { gap }, grab, curl: { left: { index: 0, rest: +grab } } };
    const before = structuredClone(wish);
    fix.step(b, { left: { grip: at, tip: at, rot: wrist.toArray() } }, { closed: grab && !down, grab, gap, full: false });
    down = grab;
    hands.frame(wish, true, head);
    assert.deepEqual(wish, before);
    assert.deepEqual(hands.shapes.left.position.toArray(), hand.grip);
    assert.deepEqual(hands.shapes.left.quaternion.toArray(), hand.turn);
    assert(new Vector3(...hands.state.hand).distanceTo(new Vector3(...at)) < 1e-8);
    return fix.heldPart(b);
  }
  function unfitted() {
    assert.equal(glove.group.position.length(), 0);
    assert.equal(glove.group.quaternion.w, 1);
  }
  const first = stage(job, 0);
  draw(first.handle, false);
  unfitted();
  for (; job.prog < first.to * job.secs; job.prog += RULES_DT) {
    const door = stage(job, 0, job.prog);
    const held = draw(door.handle, true);
    assert.equal(held.body, 'case_door@J7');
    checkContact(held, mirror);
  }
  const { at } = stage(job, 1, job.prog);
  const grip = [at[0] - .0834, at[1], at[2]];
  assert.equal(draw(grip, true), null); // A closed hand can't inherit the key.
  unfitted();
  draw(grip, false);
  let held;
  for (; job.prog < job.secs; job.prog += RULES_DT) {
    stage(job, 1, job.prog);
    held = draw(grip, true);
    assert.equal(held.body, 'case_key@J7');
    checkContact(held, mirror);
    checkWrist(light + ' flashlight at ' + held.value + ' degrees');
    if (job.prog === 2) {
      assert.equal(draw(grip, true, true), null);
      unfitted();
      assert.equal(draw(grip, true), null);
      draw(grip, false);
      checkContact(draw(grip, true), mirror);
    }
  }
  job.fixedAt = job.prog;
  b.focus = null;
  stage(job, -1, job.prog);
  assert.equal(draw(grip, true), null);
  assert.equal(held.value, 90);
  checkContact(held, mirror);
  checkWrist(light + ' flashlight at green');
  draw([at[0] - XR.fix.hold - .01, at[1], at[2]], true);
  unfitted();
  draw(grip, true);
  unfitted();
  draw(grip, false);
  assert.deepEqual(hands.curls().left, [0, 0]);
  console.log(light, 'flashlight: four fingers on the moving case pull, opposite pads on the key within 1 mm;',
    'wrist cloth, fresh grip, tracking gap, green and withdrawal passed.');
}

// Seed 9, facing the PA in the west wall. The controller can lead either
// animated part. Check the glove in the moving door's own frame.
const panel = new Group(), hatch = buildAmpHatch(panel, null);
const mounting = hardware(panel), pilot = buildAmpPilot(panel, mounting);
const bezel = mounting.finish('PA pilot mount');
bezel.geometry.computeBoundingBox();
const { min: back, max: front } = bezel.geometry.boundingBox;
assert(back.x > .237 && front.x < .297, 'pilot overhangs oak stile');
assert(back.z + ampLayout.off <= .28 && front.z > pilot.position.z, 'pilot detached from oak or bezel');
function checkPilot(vertices, shape, eye, local, label) {
  for (const x of [-.012, 0, .012]) {
    const target = new Vector3(x, 0, .008).applyMatrix4(pilot.matrixWorld).applyMatrix4(local);
    checkSightline(vertices, shape.geometry.index, eye, target, label + ': pilot behind ' + shape.name);
  }
}
const [leaf] = ampLayout.parts;
function checkHatch(part, closed, label) {
  hatch.rotation.y = -part.angle * Math.PI / 180;
  panel.updateMatrixWorld(true);
  scene.updateMatrixWorld(true);
  const grip = hatch.localToWorld(new Vector3(leaf.grip, 0, 0));
  assert(grip.distanceTo(new Vector3(...part.handle)) < 1e-8);
  const toHatch = hatch.matrixWorld.clone().invert();
  const closest = { index3: Infinity, middle3: Infinity, ring3: Infinity, little3: Infinity };
  const sleeve = hands.shapes.left.getObjectByName('uniform sleeve');
  for (const shape of [mesh, sleeve, hatch, ...hatch.children]) {
    const local = toHatch.clone().multiply(shape.matrixWorld), vertices = [];
    for (let i = 0; i < shape.geometry.attributes.position.count; i++) {
      const v = shape.getVertexPosition(i, new Vector3()).applyMatrix4(local);
      vertices.push(v);
      if (shape !== mesh) continue;
      const gap = Math.hypot(v.x - leaf.grip, v.z - ampPull.z) - ampPull.radius;
      assert(v.z >= .008 && gap >= 0, label + ': glove inside backplate or shaft');
      const bone = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name;
      if (bone in closest && Math.abs(v.y) < .060) closest[bone] = Math.min(closest[bone], gap);
    }
    // Lower edge of each of the eight lamps on the fixed 81% enamel sign.
    for (const dx of [-.032, .032]) {
      const eye = new Vector3(dx, 1.62, 0).applyMatrix4(rig.matrixWorld).applyMatrix4(toHatch);
      checkPilot(vertices, shape, eye, toHatch, label);
      for (let lamp = 0; lamp < 8; lamp++) {
        const x = .034 + .81 * (lamp - 3.5) * .0515;
        const target = new Vector3(x, .302 - .81 * .071, .283 - ampLayout.off)
          .applyMatrix4(panel.matrixWorld).applyMatrix4(toHatch);
        checkSightline(vertices, shape.geometry.index, eye, target, label + ': lamp ' + lamp + ' behind ' + shape.name);
      }
    }
  }
  if (closed) for (const [bone, gap] of Object.entries(closest)) assert(gap < .001, label + ': ' + bone + ' off shaft by ' + gap);
  checkWrist(label);
}

// Measure the pinch against the slide, not the grip.
function checkPlug(held, slide, label) {
  if (held) {
    assert.equal(held.body, 'amp_plug@J9');
    assert.deepEqual(held.at, slide.handle);
  }
  scene.updateMatrixWorld(true);
  const toPlug = rig.matrixWorld.clone().setPosition(...slide.handle).invert();
  const sleeve = hands.shapes.left.getObjectByName('uniform sleeve');
  const closest = { index3: Infinity, thumb3: Infinity };
  for (const shape of [mesh, sleeve]) {
    const local = toPlug.clone().multiply(shape.matrixWorld), vertices = [];
    for (let i = 0; i < shape.geometry.attributes.position.count; i++) {
      const v = shape.getVertexPosition(i, new Vector3()).applyMatrix4(local);
      vertices.push(v);
      if (shape !== mesh) continue;
      const { x, y, z } = v, gap = Math.hypot(x, y) - .035;
      const depth = z + .12 * slide.local;
      assert(x > -.082 && depth > -.001, 'glove through hatch or cabinet');
      assert((gap >= .027 || depth >= .008) && (gap >= .014 || depth >= .012), 'glove in socket');
      assert(gap >= 0 || z >= .025, 'glove inside red plug');
      assert(Math.abs(x) > .012 || y > -.022 || y < -.108 || z > .020, 'glove through lead');
      const bone = mesh.skeleton.bones[attributes.skinIndex.getX(i)].name;
      if (bone in closest && z >= .012 && z <= .025 && (bone === 'index3' ? y > 0 : y < 0))
        closest[bone] = Math.min(closest[bone], gap);
    }
    // Centre, edges and corners of the 8 x 28 mm stripe on the plug face.
    for (const dx of [-.032, .032]) {
      const eye = new Vector3(dx, 1.62, 0).applyMatrix4(rig.matrixWorld).applyMatrix4(toPlug);
      checkPilot(vertices, shape, eye, toPlug, label);
      for (const x of [-.004, 0, .004]) for (const y of [-.014, 0, .014])
        checkSightline(vertices, shape.geometry.index, eye, new Vector3(x, y, .0325), label + ': blocked plug');
    }
  }
  if (held) for (const [bone, gap] of Object.entries(closest)) assert(gap < .001, label + ': ' + bone + ' off plug by ' + gap);
  checkWrist(label);
}

for (const light of ['right', 'left']) {
  XR.hands.light = light;
  const o = body.jobs.find(p => p.code === 'J9');
  const job = jobs[0] = { idx: 0, code: o.code, secs: o.secs, prog: 0, fixedAt: -1 };
  b.focus = { kind: 'job', job: 0, o };
  rig.position.set(56 / 60, 0, 36 + 56 / 60);
  rig.rotation.y = Math.PI / 2;
  rig.updateMatrixWorld(true);
  const head = { x: 0, y: 1.62, z: 0, q: new Quaternion().setFromEuler(new Euler(-13 * Math.PI / 180, 0, 0)) };
  panel.position.set(o.wx + ampLayout.off, ampLayout.height, o.wz);
  panel.rotation.y = rig.rotation.y;
  const arc = stage(job, 0).way;
  let down = false, held;
  function pose(at, grab, counts, { gap = false, index = 0, rest = +grab, clear = false, door = false } = {}) {
    const hand = { grip: rig.worldToLocal(new Vector3(...at)).toArray(), turn };
    const wish = { hands: { left: hand }, grab, fresh: { gap }, curl: { left: { index, rest } } };
    const before = structuredClone(wish);
    const use = fix.step(b, { left: { grip: at, tip: at, rot: rig.quaternion.toArray() } },
      { closed: grab && !down, grab, gap, full: false });
    down = grab;
    assert.equal(use, counts, light + ' flashlight at ' + at);
    if (job.fixedAt < 0) held = fix.heldPart(b);
    if (use) job.prog += RULES_DT;
    if (job.prog === job.secs) { job.fixedAt = job.prog; b.focus = null; }
    // Draw between counts, including the last swing and the pull at green.
    for (let i = 0; i < 2; i++) {
      const repair = hands.repairGrip(wish, true);
      things.show(session, job.prog, 0, [], job.prog, undefined, repair);
      fix.frame({ presenting: true, dt: RULES_DT / 3, at: [o.x, o.z] });
      hands.frame(wish, true, head, repair);
      assert.deepEqual(wish, before);
      assert.deepEqual(hands.shapes.left.position.toArray(), hand.grip);
      assert.deepEqual(hands.shapes.left.quaternion.toArray(), turn);
      assert(new Vector3(...hands.state.hand).distanceTo(new Vector3(...at)) < 1e-8);
      const [leaf, slide] = fix.state().pieces.J9.parts;
      if (gap || clear) {
        assert.equal(glove.group.position.length(), 0);
        assert.equal(glove.group.quaternion.w, 1);
      } else if (door) {
        assert(!slide.held);
        if (held) assert.equal(held.body, 'amp_hatch@J9');
        assert.deepEqual(hands.curls().left, grab ? XR.way.slide.curl.slice(0, 2) : [index, rest]);
        checkHatch(leaf, grab, light + ' flashlight at ' + leaf.angle + ' degrees ' + (grab ? 'held' : 'open'));
      } else {
        if (grab) assert(held);
        else {
          assert(!slide.held);
          assert.deepEqual(hands.curls().left, [index, rest]);
        }
        checkPlug(grab ? held : null, slide, light + ' flashlight at ' + slide.local);
      }
    }
    return new Vector3(...hands.drawnAt().end);
  }
  const swing = (i, grab, counts, options) => pose(arc[i], grab, counts, { door: true, ...options });
  const reach = swing(0, false, false);
  swing(0, false, false, { index: .21, rest: .22 });
  const take = swing(0, true, false);
  assert(reach.distanceTo(take) < .05, 'hatch jumps on squeeze');
  swing(4, true, true);
  swing(8, true, true);
  swing(8, false, false);
  swing(8, true, false);
  swing(8, true, false, { gap: true });
  swing(8, true, false, { clear: true });
  swing(8, false, false);
  swing(8, true, false);
  swing(12, true, true);
  swing(16, true, true);
  const stop = swing(16, true, false); // Still squeezed after the ring changes.
  assert(!held);
  const letGo = swing(16, false, false);
  assert(stop.distanceTo(letGo) < .05, 'hatch jumps on release');
  assert.equal(job.prog, job.secs / 2);
  const start = stage(job, 1, job.prog).handle;
  const pull = (mm, ...args) => pose([start[0] + mm / 1000, start[1], start[2]], ...args);
  console.log(light, 'flashlight: four fingers within 1 mm of hatch, pilot and eight lamps clear in both eyes;',
    'regrip, lost tracking and separate plug grip passed. Fingertip shift (mm) on squeeze/release:',
    [reach.distanceTo(take), stop.distanceTo(letGo)].map(d => (d * 1000).toFixed(1)));
  const open = pull(0, false, false);
  pull(0, false, false, { index: .21, rest: .22 });
  const close = pull(0, true, false);
  assert(open.distanceTo(close) < .05, 'glove jumps on squeeze');
  pull(30, true, true);
  pull(60, true, true);
  pull(60, false, false);
  pull(60, false, false, { gap: true });
  pull(60, false, false);
  pull(60, true, false);
  pull(90, true, true);
  pull(104, true, false);
  const green = pull(105, true, true);
  assert.equal(job.fixedAt, job.secs);
  assert.equal(fix.state().pieces.J9.parts[1].local, 1);
  const released = pull(105, false, false);
  assert(released.distanceTo(green) < .05, 'glove jumps on release');
  let last = released;
  for (const mm of [120, 140, 160, 180, 200, 220, 240]) {
    const back = pull(mm, false, false);
    assert(back.x > last.x, 'fingertip reversed on withdrawal at ' + mm + ' mm');
    last = back;
  }
  pull(321, false, false, { clear: true });
  pull(120, false, false, { clear: true }); // Don't reclaim a finished repair.
  console.log(light, 'flashlight: PA rim contact within 1 mm, both eyes clear of glove and sleeve;',
    'halfway regrip, 105 mm pull, green, release and withdrawal passed.',
    'Fingertip shift (mm) on squeeze/release:', [open.distanceTo(close), released.distanceTo(green)].map(d => (1000 * d).toFixed(1)));
}
