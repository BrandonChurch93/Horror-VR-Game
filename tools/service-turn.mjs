// Follow the floor line through D11, past H9 and back into D3.
// Use the production room meshes, leaf dimensions and label atlas.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { sight, signFixture } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';

const { api, room, props } = await prepare('N29', true, { workshop:true });
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const find = name => things.group.getObjectByName(name);
const trim = find('Service turn'), lift = find('H9 · canvas lift'), cloth = find('H9 · gathered dust sheet');
const rocker = find('Room light rockers'), h = body.hides.find(o => o.code === 'H9');
const { mesh:signs, show } = signFixture();
assert.equal(things.sheetedTrolley.i, h.i);
assert.equal(trim.userData.room, 'corridor');
const leaf = props.copies.getObjectByName('copies: leaf metal');
const solid = [trim, signs, leaf, lift, cloth, find('Great Hall trim'), rocker, find('Room light bezels')];
room.group.traverse(m => {
  if (m.isMesh && /^(hall|corridor|workshop)_(plaster|floor|wood|metal)$/.test(m.name)) solid.push(m);
});
const doors = nav.doors.filter(d => ['D11','D3'].includes(d.code));
assert.equal(doors.length, 2);
assert.deepEqual(map.switches.find(s => s.room === 'corridor' && s.x === 31), {room:'corridor', x:31, y:12.8});
for (const d of doors) {
  api.showCopy(d.code);
  rules.stage.leaf.stands[d.code].forEach((deg,n) => api.swingCopy(d.code, deg*Math.PI/180, n));
}
for (const m of solid) m.updateWorldMatrix(true, true);

// A cylinder enclosing each leaf throughout its travel checks every
// angle, including when a fire alarm sends it toward the other room.
leaf.geometry.computeBoundingBox();
const { min, max } = leaf.geometry.boundingBox;
const reach = Math.hypot(Math.max(-min.x,max.x),Math.max(-min.z,max.z));
const hinges = doors.flatMap(d => [0,1].map(n => api.copyAt(d.code,n).home));
const area = (a,b) => new Box3(new Vector3(...a),new Vector3(...b));
const sheet = area([h.piece.x0,0,h.piece.y0],[h.piece.x1,h.piece.h,h.piece.y1]);
const light = area([30.9,1.12,12.69],[31.1,1.38,12.85]);
const lane = area([29.3,.01,11.02],[36.7,2.1,12.57]);
const { position, normal } = trim.geometry.attributes, p = new Vector3();
const parts = trim.userData.parts;
assert.equal(parts.filter(t => t.piece === 'floor paint').length,5);
for (const { piece, start, end } of parts) {
  const paint = piece === 'floor paint';
  // Test the strip between every pair of cross-sections separately.
  for (let j=start; j<end; j+=paint ? 2 : end-start) {
    const box = new Box3();
    for (let i=paint ? Math.max(j-2,start) : j; i<(paint ? j+2 : end); i++) {
      box.expandByPoint(p.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld));
      if (paint) assert(normal.getY(i) > .99 && p.y > 0 && p.y < .005);
    }
    assert(box.min.z >= 10.14999 && box.max.z <= 12.85001 && box.max.y < 3, piece);
    for (const obstacle of [sheet, light, lane]) assert(!box.intersectsBox(obstacle), piece);
    for (const h of hinges) {
      if (box.min.y > max.y+h.y) continue;
      assert(box.distanceToPoint(p.set(h.x,box.min.y,h.z)) > reach, piece + ' in a door swing');
    }
  }
}

// The right turn is a second face, not a replacement for the amber exit.
const { position:pos, uv } = signs.geometry.attributes;
const faceAt = (x,z) => {
  for (let i=0; i<pos.count; i+=24)
    if (Math.abs((pos.getX(i)+pos.getX(i+2))/2-x)<.001 && Math.abs(pos.getZ(i)-z)<.001) return i;
  assert.fail('Missing sign at ' + [x,z]);
};
const faces = [faceAt(30,13.308),faceAt(30,10.222),faceAt(36,10.299),faceAt(30,12.701)];
function route(code, room, door, expected) {
  show(code ? {code,room,door} : null);
  assert.deepEqual(faces.map(i => uv.getX(i)*2), expected);
}
route('J3','hall','D11',[1,1,0,0]);
route('J3','corridor','D3',[0,1,1,0]);
route('J3','workshop',null,[0,0,0,0]);
route('J4','hall','D11',[1,0,0,0]);
route('J6','corridor','D11',[0,0,0,1]);
route('J3','hall','D11',[1,1,0,0]);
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
for (const at of [[30,16.9],[30,14.53],[30,13.3],[30,12.35]]) {
  for (const x of [29.18,30,30.82]) for (const y of [1.55,1.69,1.83])
    visible(at,[x,y,10.221],signs,'Workshop arrow');
}
for (const [x,z,side] of [[30,12.702,-1],[36,10.298,1]]) {
  for (const at of [[x,11.55],[x-1.7,11.55],[x+1.7,11.55]]) {
    for (const u of [-.78,0,.78]) for (const y of [2.31,2.44,2.575])
      visible(at,[x+u,y,z],signs,'lintel');
  }
  for (const u of [-.59,0,.59]) for (const y of [.2,1.62,2.075])
    visible([x+u,11.55],[x+u,y,z-side*.7],undefined,'doorway');
}
for (const at of [[30,12.35],[31,11.76],[32.3,11.4],[33.5,11.76]]) {
  visible(at,[32.3,.8,10.95],lift,'trolley pull');
  visible(at,[32.3,1.08,10.75],cloth,'striped sheet');
}
visible([30.9,12.1],[31,1.25,12.8],rocker,'corridor switch');
for (const at of [[30,11.78],[32.3,11.4],[35.9,11.65]]) {
  for (const x of [27,39]) for (const y of [.85,1.2,1.65,2])
    visible(at,[x,y,11.5],undefined,'approaching hunter');
}
console.log('Service corridor:',parts.length,'parts,',trim.geometry.index.count/3,'triangles,',rays,
  'stereo sight rays; both fire doors, trolley, light and route transitions clear');
