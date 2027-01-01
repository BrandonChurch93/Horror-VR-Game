// node tools/service-statue.mjs
// Check the moving cast, not just the navigation capsule. Cross the new
// sign both ways, and turn to and from both ends of the case route.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { buildCreatures } from '../src/creatures/standins.js';
import { CASE_SIGN } from '../src/core/service-sign.js';
import { hz, map, nav, rules } from './lib/listener-walk.mjs';

const actors = buildCreatures(map, rules);
const { root, mesh } = actors.rigs[0], p = new Vector3();
const bones = () => mesh.skeleton.bones.flatMap(b => b.matrixWorld.toArray());
const speed = rules.statue.chase, stride = speed / hz;
const board = CASE_SIGN;
const clearance = { sign:Infinity, lintel:Infinity, jamb:Infinity };
let poses = 0, routes = 0, holds = 0;
function check(c,d) {
  poses++;
  let top = -Infinity;
  for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
    mesh.getVertexPosition(i,p).applyMatrix4(mesh.matrixWorld);
    top = Math.max(top,p.y);
    // Include the brass rim at both ends and the full depth of the frame.
    if (Math.abs(p.x-board.x) <= .053 && Math.abs(p.z-board.z) <= board.halfWidth+.028)
      clearance.sign = Math.min(clearance.sign,board.y-.185-p.y);
    const x = Math.abs(p.x-d.x), z = Math.abs(p.z-d.y);
    if (z <= map.wall) clearance.jamb = Math.min(clearance.jamb,d.w/2-x);
    if (z <= map.wall+.15 && x <= .93)
      clearance.lintel = Math.min(clearance.lintel,map.door_h-p.y);
  }
  for (const [part,gap] of Object.entries(clearance))
    assert(gap >= 0, part+' overlap on '+d.code+' at '+[c.x,c.z]+': '+gap);
  return top;
}
function cross(d,points) {
  actors.reset();
  routes++;
  const [ex,ez] = points.at(-1), eye = [ex,1.62,ez];
  let sampled = false, top;
  for (let i = 1; i < points.length; i++) {
    const [x,z] = points[i-1], dx = points[i][0]-x, dz = points[i][1]-z;
    const length = Math.hypot(dx,dz), vx = speed*dx/length, vz = speed*dz/length;
    for (let n = 1; n <= Math.ceil(length/stride); n++) {
      const t = Math.min(1,n*stride/length);
      const c = { awake:true, lit:false, mode:'chase', x:x+t*dx, z:z+t*dz, vx, vz };
      actors.step([c],null,eye);
      actors.place([c]);
      if (Math.abs(c.x-d.x)>2 && t<1) continue;
      root.updateMatrixWorld(true);
      top = check(c,d);
      // Test one freeze per crossing, exactly while bowed at the obstacle.
      const atDoor = Math.abs(c.z-d.y)<stride;
      const atSign = Math.abs(c.x-board.x)<stride && Math.abs(c.z-board.z)<board.halfWidth;
      if (d.code==='D12' && Math.abs(c.x-board.x)<stride && c.z>=board.z && c.z<=d.y)
        assert(top<map.door_h && actors.contactPose()?.brace>0,'rose between sign and doorway');
      if (!(atDoor || atSign)) continue;
      assert(top < (atDoor ? map.door_h : board.y-.185) && actors.contactPose());
      if (sampled) continue;
      sampled = true;
      holds++;
      const before = bones(), frozen = { ...c, lit:true, vx:0, vz:0 };
      actors.step([frozen],null,eye);
      actors.place([frozen],'beam');
      root.updateMatrixWorld(true);
      assert.deepEqual(bones(),before,'beam moved the bowed Statue');
    }
  }
  // The independent tomb stoop starts just inside the gallery. Test
  // the actual height and release of the door brace, not all poses.
  assert(sampled && top>2.8 && root.rotation.x===0,'stand tall again after '+JSON.stringify(points));
}
const east = nav.doors.find(d=>d.code==='D12'), west = nav.doors.find(d=>d.code==='D1');
for (const sign of [-1,1]) {
  cross(east,[[board.x-sign*3.2,11.53],[board.x+sign*3.2,11.53]]);
  for (const d of [east,west]) {
    const x = nav.x[d.node], z = d===east ? 11.65 : 11.55;
    const path = [[x-sign*3.2,z],[x,z],[x,d.y+(d===east ? 3.2 : -3.2)]];
    cross(d,path);
    cross(d,path.toReversed());
  }
}
assert(Object.values(clearance).every(Number.isFinite));
console.log('Service Statue:',routes,'crossings,',poses,'skinned poses,',holds,'beam holds; minimum sampled gaps (m)',clearance);
