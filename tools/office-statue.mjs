// node tools/office-statue.mjs
// Pass both ways through each Security door, then replay the actual
// oblique chase from the Lobby, once with and once without the beam.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Vector3 } from 'three';
import { buildCreatures } from '../src/creatures/standins.js';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { blank, hz, map, nav, rules, sim, world } from './lib/listener-walk.mjs';

const free = new Uint8Array(readFileSync('data/free.u8'));
const actors = buildCreatures(map, rules), r = actors.rigs[0];
const { mesh, root } = r, { skinIndex } = mesh.geometry.attributes;
const parts = mesh.skeleton.bones.map(b => b.name.split(' ')[0]);
const vertex = new Vector3();
const doors = map.doors.filter(d => [d.a,d.b].includes('office'));
assert.deepEqual(doors.map(d => d.code), ['D20','D21']);
const clearance = { jamb:Infinity, lintel:Infinity, hand:Infinity, sole:Infinity, sight:Infinity };

// Include the projecting trim on the inside, not just the plane of
// the wall. Test the casting itself, including the articulated chin.
function inspect(d, eye) {
  root.updateMatrixWorld(true);
  const inside = Math.sign(map.start.x - d.x);
  const trim = d.code === 'D20' ? .13 : .11;
  let crown = -Infinity, bottom = Infinity;
  for (let j = 0; j < skinIndex.count; j++) {
    const part = parts[skinIndex.getX(j)];
    const p = mesh.getVertexPosition(j, vertex).applyMatrix4(mesh.matrixWorld);
    const depth = inside * (p.x - d.x);
    if (depth >= -map.wall && depth <= map.wall + trim) {
      clearance.lintel = Math.min(clearance.lintel, map.door_h - p.y);
      clearance.jamb = Math.min(clearance.jamb, d.w/2 - Math.abs(p.z - d.y));
    }
    if (part === 'hands') clearance.hand = Math.min(clearance.hand, p.y);
    if (part === 'legs') bottom = Math.min(bottom, p.y);
    if (part !== 'head' && part !== 'chin') continue;
    crown = Math.max(crown, p.y);
    if (!eye) continue;
    // Both eyes must see the mask through both faces of the opening.
    // Do not test the frame behind a mask that has already passed it.
    for (const wall of [-map.wall, map.wall + trim]) {
      if (depth >= wall) continue;
      const t = (d.x + inside * wall - eye[0]) / (p.x - eye[0]);
      for (const z of [eye[2]-.032, eye[2]+.032]) {
        clearance.sight = Math.min(clearance.sight, map.door_h - (eye[1] + t * (p.y - eye[1])),
          d.w/2 - Math.abs(z + t * (p.z - z) - d.y));
      }
    }
  }
  assert(Number.isFinite(crown) && Number.isFinite(bottom));
  // Once the ankle brace takes the weight, the soles should plant
  // against the tile. Outside the fold the normal walking swing applies.
  if (root.rotation.x >= .06) clearance.sole = Math.min(clearance.sole, bottom);
  return crown;
}

const joints = () => {
  root.updateMatrixWorld(true);
  return mesh.skeleton.bones.flatMap(b => b.matrixWorld.toArray());
};
function contact(c, eye) {
  const pose = actors.contactPose(), before = joints();
  assert(pose && pose.brace > 0);
  const yaw = Math.atan2(c.x - eye[0], c.z - eye[2]);
  const flash = k => actors.lunge(0, [c.x,c.z], eye, yaw, k, 0, false, 0, 1, pose);
  flash(0);
  assert(joints().every((v,i) => Math.abs(v - before[i]) < 1e-8), 'jump at first flash');
  flash(1);
  assert(Math.abs(r.head.getWorldPosition(vertex).distanceTo(new Vector3(...eye)) - rules.stage.catch.reach) < 1e-6);
  actors.reset();
  assert.equal(actors.contactPose(), null);
  assert.equal(root.rotation.x, 0);
  assert(r.legs.every(l => l.scale.y === 1 && l.rotation.x === 0));
}

// Stop at the midpoint of Security. Beyond it the other doorway can
// already be influencing a stride in the same direction.
const halfWidth = Math.abs(doors[1].x - doors[0].x) / 2;
const steps = Math.floor(halfWidth * hz / rules.statue.chase);
for (const d of doors) for (const sign of [-1,1]) {
  actors.reset();
  const vx = sign * rules.statue.chase;
  const eye = [d.x + sign * halfWidth, 1.62, d.y];
  for (let n = -steps; n <= steps; n++) {
    const c = { awake:true, mode:'chase', x:d.x + vx*n/hz, z:d.y, vx, vz:0 };
    actors.step([c], null, eye);
    actors.place([c]);
    if (n % 3 && Math.abs(n) !== steps) continue;
    const crown = inspect(d);
    if (Math.abs(n) === steps) assert(crown > 2.8 && !actors.contactPose(), 'full height outside door');
    if (n === 0) {
      assert(crown < map.door_h);
      const restore = actors.keep(0);
      contact(c, eye);
      restore();
    }
  }
}

function approach(beam) {
  actors.reset();
  const body = makeBody({ map, nav, rules, sight:world.sight, free }), b = body.state;
  const source = { read:b => ({ ...blank, flashlight:b.steps < 32*hz || (beam && b.steps >= 697.25*hz),
    turn:[b.steps === 33*hz ? Math.PI : 0, 0] }) };
  const session = openSession({ sim, nav, map, rules, body, source, seed:1912 });
  const path = [];
  let held;
  while (!session.over && b.steps < 699*hz) {
    session.step();
    const c = session.creature(0,1), eye = [b.x,b.eye,b.z];
    actors.step([c], null, eye);
    if (b.steps < 696.5*hz) continue;
    if (b.steps <= 697.25*hz) path.push([c.x,c.z]);
    if (!beam || b.steps <= 697.25*hz) {
      if (!session.over) assert(c.awake && !c.lit && c.mode === 'chase');
      for (const alpha of [0,1]) {
        actors.place([session.creature(0,alpha)]);
        inspect(doors[1], eye);
      }
    }
    actors.place([c], b.statueHold);
    if (beam && b.steps >= 697.5*hz + 1) {
      assert(c.lit && b.statueHold === 'beam');
      held ??= joints();
      assert.deepEqual(joints(), held);
      assert.equal(Math.hypot(c.x-b.x, c.z-b.z).toFixed(2), '1.66');
    }
    if (session.over && !beam) contact(c, eye);
  }
  if (beam) assert(held && !session.over);
  else assert.deepEqual([session.night.result.caughtBy, session.night.t], ['statue',697.5]);
  return path;
}
assert.deepEqual(approach(false), approach(true));
console.log('Minimum sampled clearances (m):', clearance);
for (const [name,dist] of Object.entries(clearance)) {
  assert(Number.isFinite(dist) && dist >= (name === 'sole' ? -.001 : 0), name + ': ' + dist);
}
console.log('SECURITY PASS: both ways under both doors, both eyes on the Lobby chase, beam hold, unlit catch, first flash and reset.');
