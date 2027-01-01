// node tools/armour-statue.mjs — sample the actual mask, not the foot node.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { ARMOUR_STOP } from '../src/core/armour-patrol.js';
import { buildCreatures } from '../src/creatures/standins.js';
import { map, rules, hz } from './lib/listener-walk.mjs';

const actors = buildCreatures(map, rules), r = actors.rigs[0];
const box = map.hides.find(h => h.obj === 'sentry');
const stop = { ...ARMOUR_STOP, mode: 'patrol', vx: 0, vz: 0, awake: true, lit: false };
const p = new Vector3(), all = () => r.mesh.skeleton.bones.flatMap(b => b.matrixWorld.toArray());
function frame(c, eye) {
  actors.step([c], null, eye);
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
