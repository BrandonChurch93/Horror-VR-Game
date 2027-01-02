// First walk from Security. Use the shipped walls, furniture and sign
// faces, including the projecting bits that don't affect navigation.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { labels, sight } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { brushDistance } from '../src/core/display-contact.js';
import { ownThings } from '../src/game/own.js';

const { api, room } = await prepare('N29', true);
// The court floor trim is built from the map and the live PA stand.
// The Lobby sightline fixture alone stops at the arch.
const finished = [...room.ids, 'sculpture'];
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const trim = things.group.getObjectByName('Lobby trim'), signs = labels();
const solid = [trim, things.group.getObjectByName('Security trim'),
  ...['lobby_plaster','lobby_wood','office_plaster','office_wood','office_metal','hall_plaster']
    .map(name => room.group.getObjectByName(name))];
for (const m of [...solid, signs]) m.updateWorldMatrix(true, true);
assert.equal(trim.userData.room, 'lobby');
const door = nav.doors.find(d => d.code === 'D16');
const bell = nav.noise.find(n => n.code === 'N27');
assert.deepEqual([door.x, door.y, door.w, map.arch_h], [30,30,3,3.5]);
assert.deepEqual([bell.x, bell.y], [24.5,31.4]);
const p = new Vector3(), parts = trim.userData.parts;
const opening = new Box3(new Vector3(28.501,0,29.5), new Vector3(31.499,3.499,30.5));
const desk = new Box3(new Vector3(22.6,0,31), new Vector3(26.4,1.35,31.8));
for (const part of parts) {
  const bounds = new Box3();
  for (let i=part.start; i<part.end; i++)
    bounds.expandByPoint(p.fromBufferAttribute(trim.geometry.attributes.position,i).applyMatrix4(trim.matrixWorld));
  assert(!opening.intersectsBox(bounds), part.piece + ' blocks the arch');
  if (bounds.max.z > 31) assert(desk.containsBox(bounds), part.piece + ' extends past the desk');
}
assert.equal(parts.filter(o => o.piece === 'diamond').length, 5);
assert.equal(parts.filter(o => o.piece === 'bell surround').length, 3);
// Test both edges of every band of the actual floor mesh. Sample
// along each edge too, including the long spans between the casts.
function checkInlay(name, roomId, noises, sample) {
  const inlay = things.group.getObjectByName(name);
  assert(inlay && !inlay.castShadow && inlay.userData.room === roomId);
  const { position, normal } = inlay.geometry.attributes;
  const obstacles = body.makers.filter(m => noises.includes(m.code));
  assert.equal(obstacles.length, 2);
  const point = i => new Vector3().fromBufferAttribute(position, i).add(inlay.position);
  let edges = 0;
  for (const { start, end } of inlay.userData.parts) {
    for (let i = start; i < end; i++) {
      const v = point(i);
      assert(Math.abs(v.y - .004) < 1e-6 && normal.getY(i) > .999);
      if (i < start + 2) continue;
      const a = point(i - 2), n = Math.ceil(a.distanceTo(v) / nav.res);
      assert(n && body.walkable(a.x, a.z, v.x, v.z), name + ' blocked edge ' + i);
      edges++;
      for (let j = 0; j <= n; j++) {
        const { x, z } = p.lerpVectors(a, v, j / n);
        for (const m of obstacles) assert(brushDistance(m, x, z) > m.knock + nav.res, m.name + ' on stripe');
        sample(x, z);
      }
    }
  }
  return edges;
}
const lanes = new Set();
const edges = checkInlay('Lobby · court inlay', 'lobby', ['N28','N29'], (x,z) => {
  if (Math.abs(x - 30) < nav.res) lanes.add(z < 32.6 ? 'north' : 'south');
  if (x < 20.2 || x > 39.8) {
    assert(Math.abs(z - 32.5) < .13);
    lanes.add(x < 30 ? 'D18' : 'D19');
  }
});
assert.deepEqual(lanes, new Set(['north', 'south', 'D18', 'D19']));
const court = new Set();
const paEdges = checkInlay('Sculpture court · PA inlay', 'sculpture', ['N18','N19'], (x,z) => {
  if (x > 19.8) {
    assert(Math.abs(z - 32.5) < .13);
    court.add('D18');
  }
  if (Math.abs(z - 34.5) < nav.res && Math.abs(x - 14.5) < .13) court.add('angel');
  if (Math.abs(x - 9.6) < nav.res && Math.abs(z - 36.4) < .13) court.add('pedestals');
  if (Math.hypot(x - .9, z - 36.9) < .13) court.add('PA');
});
assert.deepEqual(court, new Set(['D18', 'angel', 'pedestals', 'PA']));
console.log('Sculpture court:', paEdges, 'walkable stripe edges from the arch to the PA');
const office = [23,37.4], entry = [27.3,37.5], aisle = [28.3,34.25];
const corner = [28.55,32.34], arch = [29.15,30.88], front = [24.5,32.15];
let rays=0;
function visible(from, target, expect, what) {
  const [x,z] = from, dx = target[0]-x, dz = target[2]-z;
  for (const offset of [-.032,.032]) {
    const e = offset / Math.hypot(dx,dz);
    const hit = sight([x-dz*e,1.62,z+dx*e],target,[signs,...solid]);
    assert(hit === expect, what + ' from ' + from + ' to ' + target + ' hit ' + (hit?.name || 'nothing'));
    rays++;
  }
}
for (const at of [entry,aisle,corner,arch]) {
  for (const x of [28.78,30,31.22]) for (const y of [3.74,3.96,4.18])
    visible(at,[x,y,30.33],signs,'Great Hall');
  for (const x of [26.49,27.24,27.99]) visible(at,[x,1.63,30.29],signs,'red curtains');
  for (const y of [1.2,1.4,1.65]) visible(at,[31.2,y,28.9],undefined,'Listener');
}
for (const at of [office,aisle,corner,arch,front])
  visible(at,[bell.x,1.167,bell.y],undefined,'bell');
for (const [i,letter] of [...'TICKETS'].entries()) {
  assert(parts.some(o => o.piece === 'letter ' + letter));
  visible(office,[24.5+(i-3)*.25,2.32,30.24],trim,letter);
}
console.log('Lobby:', parts.length, 'parts,', trim.geometry.index.count/3, 'triangles,', rays,
  'stereo sight rays,', edges, 'walkable stripe edges, arch and ticket desk clear');
