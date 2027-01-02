// node tools/armour-statue.mjs — sample the actual mask, not the foot node.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { ARMOUR_STOP } from '../src/core/armour-patrol.js';
import { DAWN_CUE_MINUTE } from '../src/core/time.js';
import { buildCreatures } from '../src/creatures/standins.js';
import { map, rules, hz } from './lib/listener-walk.mjs';

const actors = buildCreatures(map, rules), r = actors.rigs[0];
const box = map.hides.find(h => h.obj === 'sentry');
const stop = { ...ARMOUR_STOP, mode: 'patrol', vx: 0, vz: 0, awake: true, lit: false };
const p = new Vector3(), all = () => r.mesh.skeleton.bones.flatMap(b => b.matrixWorld.toArray());
function frame(c, eye, minute) {
  actors.step([c], null, eye, minute);
  actors.place([c]);
  r.root.updateMatrixWorld(true);
  return r.head.getWorldPosition(p);
}

// A stopped patrol does not track eyes. Test both with the normal hidden
// input (no eyes) and with eyes supplied at the box.
function visit(eye) {
  actors.reset();
  const poses = [];
  for (let i = 1; i <= 6 * hz; ++i) {
    frame(stop, eye);
    if (i % 6) continue;
    poses.push(p.toArray());
    if (i >= hz * 1.5 && i <= hz * 4) {
      assert(actors.contactPose());
      for (const side of [-1, 1]) {
        // Inside the clear rectangle at the outer edge of the door trim.
        const t = .56 / (p.z - box.y), x = side * .032;
        assert(Math.abs(x + t * (p.x - box.x - x)) < .31);
        const y = rules.hand.eye + t * (p.y - rules.hand.eye);
        assert(y > 1.41 && y < 1.82);
      }
    }
    if (i === 2 * hz) {
      const before = all();
      for (let j = 0; j < hz; j++) frame({ ...stop, lit: true }, eye);
      assert.deepEqual(all(), before, 'Moved under the flashlight');
    }
  }
  assert.equal(actors.contactPose(), null, 'Still folded at departure');
  return poses;
}
const empty = visit(null);
assert.deepEqual(visit([box.x, rules.hand.eye, box.y]), empty);
actors.reset();
for (let i = 0; i < 2 * hz; i++) frame(stop);
assert(actors.contactPose());
// A new night must start with a straight back even if reset mid-stop.
actors.reset();
assert.equal(actors.contactPose(), null);
for (let i = 0; i < 2 * hz; i++) frame(stop);
assert.deepEqual(p.toArray(), empty[19]);
const alert = { ...stop, mode: 'chase', vz: -rules.statue.chase };
for (let i = 0; i < hz / 4; i++) frame(alert, [box.ex, rules.hand.eye, box.ey]);
assert.equal(actors.contactPose(), null, 'Still inspecting during pursuit');
console.log('Armour patrol: %d matched poses, two eye lines, light hold, reset and chase passed.', empty.length);

// Walk the Restrooms aisle both ways. Time is the museum minute, not
// seconds spent moving: a freeze can last across the start of the cue.
const stall = map.hides.find(h => h.obj === 'stalls');
const aisle = map.doors.find(d => d.a === stall.room && d.x > stall.x);
const guard = [stall.x, rules.hand.eye, stall.y];
const patrol = (n, east = true) => ({ ...stop, x: stall.x + n * rules.statue.patrol / hz,
  z: aisle.y + .05, vx: east ? rules.statue.patrol : -rules.statue.patrol });
const { mesh } = r, { skinIndex } = mesh.geometry.attributes;
const parts = mesh.skeleton.bones.map(b => b.name.split(' ')[0]);
const vertex = new Vector3(), up = new Vector3(), facing = new Vector3();
const gaps = { trim: Infinity, hand: Infinity, sole: Infinity, partition: Infinity };
function checkCast(inView) {
  // Project the skinned mask and moving jaw through the outside edge
  // of the closed H23 door (0.604 m centre plus the stile thickness).
  for (let j = 0; j < skinIndex.count; j++) {
    const v = mesh.getVertexPosition(j, vertex).applyMatrix4(mesh.matrixWorld);
    const part = parts[skinIndex.getX(j)];
    gaps.partition = Math.min(gaps.partition, stall.y - .7 - v.z);
    if (part === 'hands') gaps.hand = Math.min(gaps.hand, v.y);
    if (part === 'legs' && r.root.rotation.x >= .06) gaps.sole = Math.min(gaps.sole, v.y);
    if (!inView || (part !== 'head' && part !== 'chin')) continue;
    const t = .625 / (stall.y - v.z), y = rules.hand.eye + t * (v.y - rules.hand.eye);
    for (const eye of [-.032, .032]) {
      const x = eye + t * (v.x - stall.x - eye);
      gaps.trim = Math.min(gaps.trim, .324 - Math.abs(x), y - 1.395, 1.83 - y);
    }
  }
}
function pass(minute, east, eye = null, check = false) {
  actors.reset();
  const poses = [];
  for (let i = -120; i <= 120; i++) {
    const c = patrol(east ? i : -i, east);
    frame(c, eye, minute);
    assert.deepEqual(r.root.position.toArray(), [c.x, 0, c.z]);
    poses.push(all());
    if (!east || minute < DAWN_CUE_MINUTE) {
      assert.equal(r.root.rotation.x, 0);
      if (east && !i) assert(p.y > 2.6, 'early walk should be upright');
      if (!east && i === -55) assert(p.y < 1.83 && Math.abs(p.x - stall.x) < .15, 'return bend');
      continue;
    }
    const inView = i >= -30 && i <= 15;
    if (inView) {
      up.set(0, 1, 0).transformDirection(r.head.matrixWorld);
      facing.set(0, 0, -1).transformDirection(r.head.matrixWorld);
      assert(facing.z > .94 && Math.abs(p.y - rules.hand.eye) < .06);
      if (i === -25) assert(up.y > .95);
      if (!i) assert(up.x < -.8 && Math.abs(p.x - stall.x) < .04);
    }
    if (check && actors.contactPose()) checkCast(inView);
  }
  assert.equal(actors.contactPose(), null);
  return poses;
}
assert.equal(DAWN_CUE_MINUTE, 5 * 60 + 55);
pass(DAWN_CUE_MINUTE - 1, true);
assert.deepEqual(pass(358, false), pass(330, false), 'return from Paintings changed');
const late = pass(358, true, null, true);
assert.deepEqual(pass(DAWN_CUE_MINUTE, true, guard), late, 'patrol followed the guard');
for (const [key, gap] of Object.entries(gaps)) assert(Number.isFinite(gap) && gap >= -1e-6, key + ': ' + gap);

const crossing = patrol(0);
function midTurn() {
  actors.reset();
  for (let i = -120; i <= 0; ++i) frame(patrol(i), null, 358);
  assert.deepEqual(all(), late[120]);
  const pose = actors.contactPose();
  assert(pose?.brace > .6);
  return pose;
}
midTurn();
for (let i = 0; i < hz; i++) frame({ ...crossing, lit: true }, guard, 359);
assert.deepEqual(all(), late[120], 'moved while lit');
const chase = { ...crossing, mode: 'chase', vx: rules.statue.chase };
for (let i = 0; i <= hz / 4; ++i) frame(chase, guard, 359);
assert.equal(actors.contactPose(), null, 'still peering during chase');
const pose = midTurn();
actors.lunge(0, [crossing.x, crossing.z], guard, Math.PI, 0, 0, false, 0, 1, pose);
r.root.updateMatrixWorld(true);
assert(all().every((v,i) => Math.abs(v - late[120][i]) < 1e-8), 'jump on contact');
actors.reset();
assert.equal(actors.contactPose(), null);
assert.equal(r.root.rotation.x, 0);
assert(r.arms.every(a => a.rotation.z === 0) && r.legs.every(l => l.scale.y === 1));
console.log('Stall patrol:', late.length, 'matched poses, both directions, hold, chase, catch and reset. Minimum gaps (m):', gaps);
