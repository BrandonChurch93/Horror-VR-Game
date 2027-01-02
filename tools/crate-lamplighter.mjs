// node tools/crate-lamplighter.mjs — a patrol, not a second detection rule.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { buildCreatures } from '../src/creatures/standins.js';
import { map, rules, hz } from './lib/listener-walk.mjs';

const crate = map.hides.find(h => h.code === 'H1');
const actors = buildCreatures(map, rules), lamp = actors.rigs[1];
const seam = new Vector3(crate.x, 1.62, crate.y + .60);
const aim = new Vector3(0, 0, -rules.stage.lantern.ahead);
const pose = () => [lamp.body, lamp.neck, lamp.n2, lamp.n3, lamp.stalk].map(j => j.quaternion.toArray());

function pass(crateOpen, eye = null, finish = 2 * hz) {
  actors.reset({ vanOpen: !crateOpen, crateOpen });
  const samples = new Map();
  // Approximate the eastbound lane near the 2:30 AM crossing on seed 9.
  for (let i = -4 * hz; i <= finish; i++) {
    const c = Object.freeze({ awake: true, mode: 'patrol', vx: 1.35, vz: .11,
      x: crate.x - .11 + 1.35 * i / hz, z: crate.y + 3.47 + .11 * i / hz });
    const at = [];
    at[1] = c;
    actors.step(at, null, eye);
    actors.place(at);
    lamp.root.updateMatrixWorld(true);
    assert.deepEqual(lamp.root.position.toArray(), [c.x, 0, c.z]);
    const head = lamp.head.getWorldPosition(new Vector3());
    const forward = new Vector3(0, 0, -1).transformDirection(lamp.head.matrixWorld);
    const sweep = lamp.crateSweep.clone();
    const amber = lamp.spill.strength.value;
    assert.equal(lamp.spill.frame.value, lamp.glow.parent.matrixWorld, 'spill must follow the visible bulb');
    const target = lamp.glow.target.getWorldPosition(new Vector3());
    const facing = forward.dot(seam.clone().sub(head).normalize());
    const prev = samples.get(i - 1);
    if (prev) assert(prev.forward.angleTo(forward) < .15, 'abrupt turn');
    samples.set(i, { forward, facing, head, sweep, amber, target, pose: pose() });
  }
  return samples;
}

const open = pass(true), closed = pass(false);
assert.deepEqual(pass(true, [6, 1.1, 3]), open, 'patrol tracked the player');
const first = open.get(-2 * hz), middle = open.get(-hz), face = open.get(0);
assert(first.sweep.z > 0 && first.sweep.x < middle.sweep.x && middle.sweep.x < face.sweep.x);
assert(first.sweep.x < seam.x && face.sweep.x > seam.x && first.facing < .9);
assert(Math.abs(middle.target.x - middle.sweep.x) < .001 && Math.abs(middle.target.z - seam.z) < .001);
assert(face.facing > .97 && face.head.y > 1.30 && face.head.y < 1.91);
assert(first.amber > 0 && face.amber > first.amber && open.get(hz).amber < face.amber);
assert(closed.get(0).facing < .9 && [...closed.values()].every(v => v.sweep.z === 0 && v.amber === 0));
assert.deepEqual(open.get(2 * hz), closed.get(2 * hz), 'did not resume the stride');
pass(true, null, 0);
actors.reset();
assert.equal(lamp.crateSweep.length(), 0);
assert.equal(lamp.spill.strength.value, 0);
assert(lamp.glow.target.position.equals(aim));
assert(pose().flat().every((v, i) => v === (i % 4 === 3 ? 1 : 0)), 'pose leaked into retry');
console.log('H1, sweep X (m) and face toward gap:', first.sweep.x, middle.sweep.x, face.sweep.x, face.facing);
