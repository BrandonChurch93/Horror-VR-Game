// From the spray booth to D2. Use the loaded Storage mesh and the
// same two batches of signs the player sees, not navigation proxies.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { sight, signFixture } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';

const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/storage.glb')).buffer, '');
const finished = ['storage'];
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const coverMeshes = { storage:scene.getObjectByName('storage_wood').geometry,
  sheets:scene.getObjectByName('storage_plaster').geometry };

// Exercise atlas placement without requiring a browser for texture pixels.
const old = globalThis.document, words = [];
const gradient = () => ({ addColorStop() {} });
const pen = new Proxy({
  fillText(text){ words.push(text); },
  getImageData(x,y,w,h){ return { data:new Uint8ClampedArray(w*h*4) }; },
  createLinearGradient:gradient, createRadialGradient:gradient,
}, { get:(target,name) => name in target ? target[name] : () => {} });
globalThis.document = { createElement:() => ({ getContext:() => pen }) };
let things;
try { things = api.buildThings({ body, map, nav, rules, own, finished, coverMeshes }); }
finally { if (old) globalThis.document = old; else delete globalThis.document; }
assert.deepEqual(words.filter(w => ['HIDE','CLOSED','NO HIDING'].includes(w)), ['HIDE','CLOSED','NO HIDING']);
const find = name => things.group.getObjectByName(name);
const trim = find('Storage aisle'), covers = find('Hiding place signs'), rocker = find('Room light rockers');
assert.equal(trim.userData.room,'storage');
const { mesh:signs, show } = signFixture();
const solid = [trim, signs, covers, rocker, find('Room light bezels'), things.boxes.all];
scene.traverse(m => { if (m.isMesh) solid.push(m); });
things.group.traverse(m => { if (m.isMesh && /^(Storage ·|N[45] ·)/.test(m.name)) solid.push(m); });
const h = body.hides.find(o => o.code === 'H4'), wardrobe = body.hides.find(o => o.code === 'H3');
const { position, normal } = trim.geometry.attributes, p = new Vector3();
trim.updateWorldMatrix(true, true);
const racks = map.furn.filter(f => /^rack_s[234]$/.test(f.id))
  .map(f => new Box3(new Vector3(f.x0,0,f.y0), new Vector3(f.x1,f.h,f.y1)));
assert.equal(racks.length,3);
assert.equal(trim.userData.parts.filter(t => t.piece === 'floor paint').length,5);
for (const {piece,start,end} of trim.userData.parts) {
  const bounds = new Box3();
  for (let i=start; i<end; i++) {
    p.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld);
    bounds.expandByPoint(p);
    if (piece !== 'floor paint') continue;
    assert(normal.getY(i) > .99 && p.y > 0 && p.y < .005);
    assert(p.x <= 30-map.wall && p.z <= 10-map.wall);
    for (const rack of racks) assert(rack.distanceToPoint(p) > .25, 'stripe crowds a rack');
  }
  // Only shallow metal facings may project beyond a collision box.
  if (piece !== 'floor paint') assert(racks.some(r => r.clone().expandByScalar(.025).containsBox(bounds)),piece);
}

const { position:pos, uv } = signs.geometry.attributes;
function face(x,z) {
  for (let i=0; i<pos.count; i+=24)
    if (Math.abs((pos.getX(i)+pos.getX(i+2))/2-x)<.001 &&
        Math.abs((pos.getZ(i)+pos.getZ(i+2))/2-z)<.001) return i;
  assert.fail('missing face at '+[x,z]);
}
const faces = [face(21.443,5),face(21,9.721),face(20.5,5.84),face(30.279,5)];
function route(code,room,door,expected) {
  show(code ? {code,room,door} : null);
  assert.deepEqual(faces.map(i => uv.getX(i)*2),expected);
}
route('J6','workshop','D7',[0,0,0,1]);
route('J6','storage','D2',[1,1,0,0]);
route('J6','corridor','D10',[0,0,0,0]);
route('J4','storage',null,[0,0,1,0]);
route('J6','storage','D2',[1,1,0,0]);
route(null,null,null,[0,0,0,0]);

let rays = 0;
function visible([x,z], target, expected, label) {
  const dx = target[0]-x, dz = target[2]-z;
  for (const offset of [-.032,.032]) {
    const e = offset/Math.hypot(dx,dz);
    const hit = sight([x-dz*e,1.62,z+dx*e], target, solid);
    assert(hit === expected, label + ' from ' + [x,z] + ' to ' + target + ' hit ' + (hit?.name || 'nothing'));
    rays++;
  }
}
const plate = covers.geometry, column = spot => Math.round(3*plate.attributes.uv.getX(spot.i*4));
const occupied = () => new Set(plate.index.array.slice(h.i*6,h.i*6+6)).size === 1;
for (const [seed, open] of [[1912,false],[1180,true],[1912,false]]) {
  const s = openSession({ nav, map, rules, sim, body, seed, source:{} });
  assert.equal(s.night.hideOpen[h.i],Number(open));
  things.show(s,0);
  for (const m of solid) m.updateWorldMatrix(true,true);
  assert.equal(column(h),open ? 0 : 2);
  assert.equal(column(wardrobe),open ? 1 : 0);
  assert(!occupied());
  for (const at of [[31.3,7.4],[29.78,5.05],[28.4,2.75]]) {
    for (const dx of [-.24,0,.24]) {
      const y = open ? 1.949 : 1.52-dx*Math.tan(.12);
      visible(at,[28.4+dx,y,open ? 2.321 : 2.283],covers,open ? 'HIDE' : 'NO HIDING');
    }
  }
  if (open) {
    Object.assign(body.state,{phase:'hidden',hidden:h.i});
    things.show(s,0);
    assert(occupied(), 'sign obstructs the view from inside');
    Object.assign(body.state,{phase:'free',hidden:-1});
    things.show(s,0);
    assert(!occupied() && column(h)===0);
  }
}
for (const at of [[29.78,5.05],[28.03,5.05],[25.45,5.91]])
  for (const z of [4.34,5,5.66]) for (const y of [1.43,1.53,1.63])
    visible(at,[21.442,y,z],signs,'Service left');
for (const at of [[23.33,9.12],[22.57,9.4],[21.63,9.4]])
  for (const x of [20.22,21,21.78]) for (const y of [2.31,2.44,2.575])
    visible(at,[x,y,9.722],signs,'Service lintel');
for (const at of [[28.03,5.05],[25.45,5.91]])
  for (const z of [4.22,5,5.78]) for (const y of [2.31,2.44,2.575])
    visible(at,[29.722,y,z],signs,'Workshop lintel');
visible([21.9,9],[21.9,1.25,9.8],rocker,'switch');
for (const [at,goal] of [[[29.78,5.05],[22.75,5]],[[24.76,6.88],[24.1,8.95]],
  [[24.09,8.49],[25,6.15]],[[23.33,9.12],[21,9.45]],[[21.04,9.25],[21,10.75]]])
  for (const y of [.85,1.2,1.65,2]) visible(at,[goal[0],y,goal[1]],undefined,'approaching hunter');
console.log('Storage:',trim.geometry.index.count/3,'triangles,',rays,
  'stereo sight rays; signs, cover changes, switch, aisle and hunter approaches clear');
