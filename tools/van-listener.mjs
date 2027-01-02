// node tools/van-listener.mjs — search past H2, turn away and return to a crawl.
import assert from 'node:assert/strict';
import { Box3, Vector3 } from 'three';
import { buildCreatures } from '../src/creatures/standins.js';
import { map, rules, hz } from './lib/listener-walk.mjs';

const van = map.hides.find(h => h.obj === 'van');
const actors = buildCreatures(map, rules), r = actors.rigs[2];
const tongue = r.head.getObjectByName('Listener tongue').children[0];
const bounds = new Box3();
const down = mesh => bounds.setFromObject(mesh, true).min.y;
const neutral = () => [r.head, r.neck, ...r.ears].map(j => j.quaternion.toArray());
const rest = neutral();

function pass(eye, vanOpen, end = hz) {
  actors.reset({ vanOpen });
  assert.deepEqual(neutral(), rest);
  const samples = [];
  // Approach diagonally from the west, then turn southeast across the lane.
  for (let i = -hz; i <= end; i++) {
    const dir = i <= 0 ? new Vector3(3.5, 0, -1) : new Vector3(1, 0, 1);
    dir.setLength(1.5);
    const c = Object.freeze({ awake:true, mode:'search', vx:dir.x, vz:dir.z,
      x:van.ex - .05 + dir.x * i/hz, z:van.ey + dir.z * i/hz });
    const at = [];
    at[2] = c;
    actors.step(at, null, eye);
    actors.place(at);
    r.root.updateMatrixWorld(true);
    assert.deepEqual(r.root.position.toArray(), [c.x, 0, c.z]);
    const head = r.head.getWorldPosition(new Vector3());
    const forward = new Vector3(0, 0, -1).transformDirection(r.head.matrixWorld);
    const tip = down(tongue);
    assert(tip > 0, 'tongue hits the concrete');
    const last = samples.at(-1);
    if (last) assert(last.forward.angleTo(forward) < .24, 'head snaps on withdrawal');
    samples.push({ head, forward, tip, joints:neutral() });
    if (vanOpen && i >= -hz/4 && i <= 0) {
      assert(Math.abs(head.y - van.eye) < .04 && Math.abs(head.x - van.x) < .29);
      assert(forward.z < -.9 && Math.abs(forward.y) < .15);
      assert(down(r.ears[0]) + .06 < down(r.ears[1]));
      assert(bounds.setFromObject(r.head, true).max.y < van.roof, 'head above sill');
    }
  }
  return samples;
}

const hidden = pass(null, true);
assert.deepEqual(pass([10, 1.6, 8], true), hidden, 'search tracked the guard');
const boarded = pass(null, false);
assert(boarded.every(s => s.head.y > van.roof));
// The ear sweep eases back to its idle phase; the tilt must be gone.
const after = hidden.at(-1), normal = boarded.at(-1);
assert.deepEqual(after.joints[0], rest[0]);
assert(after.head.distanceTo(normal.head) < 1e-5 && after.forward.angleTo(normal.forward) < 1e-5);
assert(after.joints.flat().every((v, i) => Math.abs(v - normal.joints.flat()[i]) < 1e-5));
pass(null, true, 0);
actors.reset();
assert.deepEqual(neutral(), rest, 'pose leaked into retry');
console.log('H2 search at the turn (m):', { open:hidden[hz].head.y, boarded:boarded[hz].head.y,
  minTongue:Math.min(...hidden.map(s => s.tip)), after:hidden.at(-1).head.y });
