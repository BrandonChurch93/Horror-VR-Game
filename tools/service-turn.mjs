// Follow the two floor lines: D11 past H9 to D3, D2 past H8 to D10.
// From the Loading dock turn left for D10, or pass H10 and turn right into D12.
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
const coverMeshes = { corridor:room.group.getObjectByName('corridor_wood').geometry,
  riser:room.group.getObjectByName('corridor_metal').geometry };
const things = api.buildThings({ body, map, nav, rules, own, finished, coverMeshes });
const find = name => things.group.getObjectByName(name);
const trim = find('Service turn'), lift = find('H9 · canvas lift'), cloth = find('H9 · gathered dust sheet');
const rocker = find('Room light rockers'), h = body.hides.find(o => o.code === 'H9');
const lettering = [], tips = [];
let start;
const { mesh:signs, show } = signFixture({
  fillText:(text,x,y) => lettering.push({text,x,y}),
  beginPath:() => { start = true; },
  lineTo:(x,y) => { if (start) tips.push({x,y}); start = false; },
});
assert.equal(things.sheetedTrolley.i, h.i);
assert.equal(trim.userData.room, 'corridor');
const leaf = props.copies.getObjectByName('copies: leaf metal');
const solid = [trim, signs, leaf, lift, cloth, find('Great Hall trim'), rocker, find('Room light bezels')];
const cleaner = body.hides.find(o => o.code === 'H8');
const cupboard = find(cleaner.name), pull = find(cleaner.name + ' · pull grip');
const riser = body.hides.find(o => o.code === 'H10');
const cabinet = find(riser.name), riserPull = find(riser.name + ' · pull grip');
const cart = find('N12 cleaning cart');
for (const hide of [cupboard,cabinet]) hide.traverse(m => { if (m.isMesh) solid.push(m); });
solid.push(cart, things.cleaningCart.bottles.load);
room.group.traverse(m => {
  if (m.isMesh && /^(hall|corridor|workshop)_(plaster|floor|wood|metal)$/.test(m.name)) solid.push(m);
});
const doors = nav.doors.filter(d => ['D11','D3','D2','D10','D1','D12'].includes(d.code));
assert.equal(doors.length, 6);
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
const westLight = area([7.1,1.12,12.69],[7.3,1.38,12.85]);
const westLane = area([7.8,.01,11.02],[21.7,2.1,12.57]);
const eastLight = area([52.5,1.12,12.69],[52.7,1.38,12.85]);
const eastLane = area([42.3,.01,10.35],[54,2.1,12.57]);
const obstacles = [sheet, light, lane, westLight, westLane, eastLight, eastLane,
  ...[cupboard,cart,cabinet].map(m => new Box3().setFromObject(m,true))];
const { position, normal } = trim.geometry.attributes, p = new Vector3();
const parts = trim.userData.parts;
const strips = parts.filter(t => t.piece === 'floor paint');
assert.equal(strips.length,10);
// The centre stroke runs from the Storage exit to the middle of the
// Armour opening. Follow it with the same foot clearance as the player.
const west = strips[7];
let previous;
for (let i=west.start; i<west.end; i+=2) {
  const mid = new Vector3().fromBufferAttribute(position,i).lerp(p.fromBufferAttribute(position,i+1),.5)
    .applyMatrix4(trim.matrixWorld);
  if (previous) assert(body.walkable(previous.x,previous.z,mid.x,mid.z), 'stripe cuts through an obstacle');
  if (i===west.start) assert(Math.abs(mid.x-21)<.001 && mid.z<11.1);
  if (i===west.end-2) assert(Math.abs(mid.x-8.5)<.001 && mid.z>12.8);
  previous = mid;
}
for (const { piece, start, end } of parts) {
  const paint = piece === 'floor paint';
  // Test the strip between every pair of cross-sections separately.
  for (let j=start; j<end; j+=paint ? 2 : end-start) {
    const box = new Box3();
    for (let i=paint ? Math.max(j-2,start) : j; i<(paint ? j+2 : end); i++) {
      box.expandByPoint(p.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld));
      if (paint) assert(normal.getY(i) > .99 && p.y > 0 && p.y < .005);
    }
    assert(box.min.z >= 10.14999 && box.max.z <= 12.85001 && box.max.y <= 3, piece);
    for (const obstacle of obstacles) assert(!box.intersectsBox(obstacle), piece);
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
    if (Math.abs((pos.getX(i)+pos.getX(i+2))/2-x)<.001 &&
        Math.abs((pos.getZ(i)+pos.getZ(i+2))/2-z)<.001) return i;
  assert.fail('Missing sign at ' + [x,z]);
};
const faces = [faceAt(30,13.308),faceAt(30,10.222),faceAt(36,10.299),faceAt(30,12.701)];
function route(code, room, door, expected, guardX) {
  show(code ? {code,room,door} : null, guardX);
  assert.deepEqual(faces.map(i => uv.getX(i)*2), expected);
}
route('J3','hall','D11',[1,1,0,0],32.3);
route('J3','corridor','D3',[0,1,1,0],30.01);
// Same destination, now looking back from the trolley. Dim only the
// arrow across from Great Hall, and restore it on a return to the arch.
route('J3','corridor','D3',[0,0,1,0],32.3);
route('J3','corridor','D3',[0,0,1,0],35.9);
route('J3','corridor','D3',[0,1,1,0],30.5);
route('J3','workshop',null,[0,0,0,0]);
route('J4','hall','D11',[1,0,0,0]);
route('J6','corridor','D11',[0,0,0,1]);
route('J3','hall','D11',[1,1,0,0]);
route(null,null,null,[0,0,0,0]);

const arm = faceAt(20.7,12.72);
assert(pos.getX(arm)>pos.getX(arm+1) && uv.getX(arm)<uv.getX(arm+1), 'west must read as right');
const westFaces = [faceAt(21,9.721),arm,faceAt(8.5,12.701),faceAt(21,10.299),faceAt(30,10.222)];
function westRoute(code,room,door,expected) {
  show(code ? {code,room,door} : null);
  assert.deepEqual(westFaces.map(i => uv.getX(i)*2),expected);
}
westRoute('J6','storage','D2',[1,1,0,0,0]);
westRoute('J6','corridor','D10',[0,1,1,0,0]);
westRoute('J6','armour',null,[0,0,0,0,0]);
westRoute('J4','corridor','D2',[0,0,0,1,0]);
westRoute('J6','corridor','D10',[0,1,1,0,0]);
westRoute('J3','corridor','D3',[0,0,0,0,1]);
westRoute(null,null,null,[0,0,0,0,0]);

const dock = faceAt(6,12.78), front = faceAt(51.456,11.2), rear = front+4;
const eastFaces = [faceAt(6,9.767),dock,front,rear,faceAt(51.5,12.701)];
// Read the actual arrow tip from each face's atlas cell, including the
// reverse. A mirrored word could otherwise make a wrong arrow look right.
const atlas = signs.material.map.image;
function checkArrow(i,axis,sign,left,name='ANTIQUITIES') {
  const a = new Vector3().fromBufferAttribute(pos,i);
  const b = new Vector3().fromBufferAttribute(pos,i+1);
  assert((b[axis]-a[axis])*sign>0 && b.y===a.y && pos.getY(i+2)>a.y);
  assert(uv.getX(i)<uv.getX(i+1) && uv.getY(i)<uv.getY(i+2));
  const inside = ({x,y}) => x>uv.getX(i)*atlas.width && x<uv.getX(i+1)*atlas.width &&
    y>(1-uv.getY(i+2))*atlas.height && y<(1-uv.getY(i))*atlas.height;
  const words = lettering.filter(inside), points = tips.filter(inside);
  assert.deepEqual(words.map(w=>w.text),[name]);
  assert.equal(points.length,1);
  assert.equal(points[0].x<words[0].x,left);
}
// From the Workshop, the trolley lies to the right. The inactive face
// mustn't offer a closed trolley, even as another route takes over.
const trolley = faceAt(36,12.78);
for (const cue of [{room:'workshop',cover:{code:'H9'}},null,
  {room:'corridor',cover:{code:'H9'}},{room:'workshop',cover:{code:'H5'}}]) {
  show(cue);
  const active = cue?.cover.code === 'H9';
  assert.equal(uv.getX(trolley)*2,Number(active));
  assert(faces.every(i => !uv.getX(i)));
  if (active) checkArrow(trolley,'x',-1,false,'TROLLEY 09');
  else {
    const onPlate = ({x,y}) => x<atlas.width/2 &&
      y>(1-uv.getY(trolley+2))*atlas.height && y<(1-uv.getY(trolley))*atlas.height;
    assert.deepEqual(lettering.filter(onPlate).map(w=>w.text),['SERVICE CORRIDOR']);
    assert(!tips.some(onPlate));
  }
}
function caseRoute(code,room,door,expected) {
  show(code ? {code,room,door} : null);
  assert.deepEqual(eastFaces.map(i => uv.getX(i)*2),expected);
  checkArrow(dock,'x',-1,true);
  checkArrow(front,'z',1,false);
  checkArrow(rear,'z',-1,true);
}
caseRoute('J7','dock','D1',[1,1,0,0,0]);
caseRoute('J7','corridor','D12',[0,1,1,1,1]);
caseRoute(null,null,null,[0,0,0,0,0]);
caseRoute('J7','corridor','D12',[0,1,1,1,1]);
caseRoute('J7','antiq',null,[0,0,0,0,0]);
caseRoute('J4','dock','D1',[1,0,0,0,0]);

// Both alerts use D1. A change of destination alone must update the
// lettering, and a cleared route must restore the unlit museum sign.
const dockSensor = () => {
  show({code:'J6',room:'dock',door:'D1'});
  assert.deepEqual(eastFaces.map(i=>uv.getX(i)*2),[1,1,0,0,0]);
  assert.deepEqual(westFaces.map(i=>uv.getX(i)*2),[0,0,0,0,0]);
  checkArrow(dock,'x',-1,true,'ARMOUR HALL');
};
caseRoute('J7','dock','D1',[1,1,0,0,0]);
dockSensor();
const version = uv.version;
dockSensor();
assert.equal(uv.version,version);
westRoute('J6','corridor','D10',[0,1,1,0,0]);
assert.deepEqual(eastFaces.map(i=>uv.getX(i)*2),[0,1,0,0,0]);
checkArrow(dock,'x',-1,true,'ARMOUR HALL');
checkArrow(arm,'x',-1,false,'ARMOUR HALL');
caseRoute('J6','armour',null,[0,0,0,0,0]);
westRoute('J6','storage','D2',[1,1,0,0,0]);
assert.equal(uv.getX(dock),0);
checkArrow(dock,'x',-1,true);
dockSensor();
caseRoute('J7','dock','D1',[1,1,0,0,0]);
dockSensor();
caseRoute(null,null,null,[0,0,0,0,0]);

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
for (const at of [[36,6.6],[36,9.2],[36,9.77],[36,10.02],[36,11.4]]) {
  for (const x of [35.3,36,36.7]) for (const y of [1.29,1.4,1.51])
    visible(at,[x,y,12.781],signs,'Trolley arrow');
}
for (const at of [[30,16.9],[30,14.53],[30,13.3],[30,12.35]]) {
  for (const x of [29.18,30,30.82]) for (const y of [1.55,1.69,1.83])
    visible(at,[x,y,10.221],signs,'Workshop arrow');
}
for (const at of [[21,8.85],[21,9.6],[21.035,10.139],[20.86,10.32],[20.17,10.60]]) {
  for (const x of [20.08,20.7,21.32]) for (const y of [1.58,1.68,1.78])
    visible(at,[x,y,12.721],signs,'Armour arrow');
}
for (const at of [[5.57,8.95],[5.8,9.50],[5.88,10.10],[6.15,10.24],[5.95,11.6]]) {
  for (const x of [5.25,6,6.75]) for (const y of [1.56,1.68,1.8])
    visible(at,[x,y,12.781],signs,'dock arrow');
}
for (const at of [[43.16,11.79],[47.06,11.77],[48.86,11.76],[49.46,11.75],[54,11.5],[57,11.5]]) {
  for (const z of [10.38,11.2,12.02]) for (const y of [2.35,2.48,2.61])
    visible(at,[51.5,y,z],signs,'hanging arrow');
  for (const y of [.85,1.2,1.65,2.1])
    visible(at,[at[0]<51.5 ? 56 : 45,y,11.5],undefined,'hunter under the sign');
}
for (const [x,z,side] of [[30,12.702,-1],[36,10.298,1],[21,10.298,1],[8.5,12.702,-1],[51.5,12.702,-1]]) {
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
visible([7.3,12.1],[7.2,1.25,12.8],rocker,'Armour side switch');
visible([52.5,12.1],[52.6,1.25,12.8],rocker,'Antiquities side switch');
for (const at of [[48.26,11.76],[48.86,11.76],[49.46,11.75]])
  visible(at,riserPull.getWorldPosition(new Vector3()).toArray(),riserPull,'riser pull');
for (const at of [[11.2,12.04],[10.45,12.04],[10.45,11.4],[9.53,12.42]])
  visible(at,pull.getWorldPosition(new Vector3()).toArray(),pull,'cupboard pull');
for (const at of [[20.17,10.60],[16.7,12.04],[13.95,12.04],[10.45,12.04],[8.85,12.60]]) {
  for (const x of [6,24]) for (const y of [.85,1.2,1.65,2])
    visible(at,[x,y,11.5],undefined,'hunter in west lane');
}
for (const at of [[30,11.78],[32.3,11.4],[35.9,11.65]]) {
  for (const x of [27,39]) for (const y of [.85,1.2,1.65,2])
    visible(at,[x,y,11.5],undefined,'approaching hunter');
}
console.log('Service corridor:',parts.length,'parts,',trim.geometry.index.count/3,'triangles,',rays,
  'stereo sight rays; door swings, trolley, cart, cupboards, switches and all four routes clear');
