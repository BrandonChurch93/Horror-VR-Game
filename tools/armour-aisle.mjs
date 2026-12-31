// Service threshold to J6. Exercise the real baked batch and the
// player's walking grid, not just a bounding box around the new art.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Group, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { sight } from './lib/room-trim.mjs';
import { buildArmourAisle } from '../src/game/armour-aisle.js';
import { clearIsland } from '../src/game/pressed-metal.js';

const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/armour.glb')).buffer,'');
const metal = scene.getObjectByName('armour_metal').geometry;
const room = map.rooms.find(o=>o.id==='armour'), group = new Group();
const horse = map.furn.find(f=>f.id==='horse');
const original = metal.index;
assert.equal(original.count,4710*3);
assert(!clearIsland(metal,horse,0,327));
assert(!clearIsland(metal,{...horse,x1:8.5},0,328));
assert.equal(metal.index,original);
const trim = buildArmourAisle(group,metal,room,map.furn);
assert.equal(metal.index.count,4382*3);
const mount = group.getObjectByName(horse.name), base = group.getObjectByName('Sun pedestal');
assert(mount && base);
for (const m of group.children) {
  assert.equal(m.userData.room,room.id);
  m.updateWorldMatrix(true,true);
  for (const a of Object.values(m.geometry.attributes)) assert(a.array.every(Number.isFinite));
}
const box = f => new Box3(new Vector3(f.x0,0,f.y0),new Vector3(f.x1,f.h,f.y1));
const foot = box(horse);
foot.max.y = room.ceil-.6; // strobe above the sculpture
assert(foot.containsBox(new Box3().setFromObject(mount,true)));
foot.max.y = 1.75;
assert(foot.expandByScalar(.025).containsBox(new Box3().setFromObject(base,true)));
const grid = read('data/free.u8'), at = (x,z) => Math.floor(z/nav.res)*nav.NX + Math.floor(x/nav.res);
const { position, normal } = trim.geometry.attributes;
const exhibits = map.furn.filter(f=>f.room==='armour').map(box);
const cases = map.furn.filter(f=>f.id.startsWith('case_a')||f.id==='cannon').map(f=>box(f).expandByScalar(.025));
const paths = trim.userData.parts.filter(o=>o.piece==='floor paint');
assert.equal(paths.length,5);
let samples = 0, clearance = Infinity;
const p = new Vector3(), from = new Vector3(), to = new Vector3();
const vertex = (i,v) => v.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld);
const radius = rules.hand.body;
for (const {piece,start,end} of trim.userData.parts) {
  if (piece !== 'floor paint') {
    const bounds = new Box3();
    for (let i=start;i<end;i++) bounds.expandByPoint(vertex(i,p));
    assert(cases.some(b=>b.containsBox(bounds)),piece);
    continue;
  }
  for (let i=start; i<end; i++) {
    assert(normal.getY(i)>.999);
    vertex(i,to);
    assert(to.y>0 && to.y<.005);
    if (i<start+2) continue;
    vertex(i-2,from);
    const steps = Math.ceil(from.distanceTo(to)/.025);
    for (let j=0;j<=steps;j++) {
      p.lerpVectors(from,to,j/steps);
      for (const dx of [-radius,radius]) for (const dz of [-radius,radius])
        assert.equal(grid[at(p.x+dx,p.z+dz)],1,'blocked at '+p.toArray());
      for (const e of exhibits) clearance = Math.min(clearance,e.distanceToPoint(p));
      samples++;
    }
  }
}
assert(clearance>.25);
const sensor = map.jobs.find(j=>j.code==='J6'), stripe = paths[2];
const centre = i => vertex(i,from).lerp(vertex(i+1,to),.5).clone();
assert(centre(stripe.start).distanceTo(new Vector3(8.5,0,13.33))<.01);
assert(centre(stripe.end-2).distanceTo(new Vector3(sensor.x,0,sensor.y))<.01);

const solid = [...group.children];
scene.traverse(m=>{ if (m.isMesh) solid.push(m); });
scene.updateMatrixWorld(true);
let rays = 0;
function check([x,z], target, expected, label, height=1.62) {
  const dx = target[0]-x, dz = target[2]-z;
  for (const offset of [-.032,.032]) {
    const k = offset/Math.hypot(dx,dz);
    const hit = sight([x-k*dz,height,z+k*dx],target,solid);
    assert(hit===expected,label+' from '+[x,z]+' to '+target+' hit '+(hit?.name||'nothing'));
    rays++;
  }
}
for (const view of [[8.66,13.06],[8.18,14.21],[7.41,16.06],[6.69,17.05],[5.63,18.37]]) {
  check(view,[8.5,.93,21.5],base,'pedestal');
  for (const pt of [[8.47,4.15,21.5],[9.45,3.68,21.5],[8.9,3,21.5]]) check(view,pt,mount,'rider and horse');
}
for (const pt of [[8.47,4.15,21.5],[9.45,3.68,21.5],[8.9,3,21.5]])
  check([.5,27.5],pt,mount,'Camera 3',5);
for (const height of [.42,.92,1.62,1.745]) {
  for (const x of [7.08,7.76,8.5,9.24,9.92]) {
    assert(world.sight[at(x,21.5)]!==0);
    for (const z of [19,24]) check([x,z],[x,height,21.5],base,'solid cover',height);
  }
  for (const z of [20.48,21.5,22.52])
    for (const x of [6,11]) check([x,z],[8.5,height,z],base,'solid cover',height);
}
for (const [a,b] of [[[8.5,13.33],[7.41,16.06]],[[7.41,16.06],[6.34,17.66]],
  [[6.34,17.66],[4,19.45]],[[4,19.45],[2.32,20.46]],[[2.32,20.46],[1.18,22.95]],
  [[1.18,22.95],[1.68,19.9]],[[6.34,17.66],[6.01,22.89]],[[4,19.45],[4,22.7]]]) {
  for (const h of [1.1,1.4,1.65,2]) {
    check(a,[b[0],h,b[1]],undefined,'hunter ahead');
    check(b,[a[0],h,a[1]],undefined,'hunter behind');
  }
}
const props = JSON.parse(read('data/props.json'));
for (const name of ['1','5','9','enter']) {
  const {x,y,z} = props['reset_key_'+name].place.find(p=>p.code==='J6');
  for (const a of [[2.32,20.46],[1.84,21.62],[1.18,22.95],[sensor.x,sensor.y]])
    check(a,[x+.034,y,z],undefined,'key '+name);
}
console.log('Armour hall:',samples,'walking samples, minimum gap',clearance.toFixed(3),'m,',rays,
  'stereo sight rays; cover, mount, Camera 3, hunters and reset clear.',
  group.children.map(m=>[m.name,m.geometry.index.count/3]));
