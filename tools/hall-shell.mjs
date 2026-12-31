// From the Lobby to the Service doors, and left to the hollow tree.
// Check the model actually drawn, not just the walkable floor plan.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { labels, sight } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { HALL_RUNNER, WOOL_HEIGHT } from '../src/core/hall-runner.js';

const { api, room } = await prepare('N29', true);
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const wood = room.group.getObjectByName('hall_wood').geometry;
const things = api.buildThings({ body, map, nav, rules, own, finished, wood });
const find = name => things.group.getObjectByName(name);
const trim = find('Great Hall trim'), cloth = find('Hollow tree · split velvet'), signs = labels();
const cart = find('Great Hall · reception trolley'), load = find('N21 · bottles and stemware');
const home = map.noise.find(n => n.code === 'N21');
assert(home.on > 0);
load.position.set(home.x,home.on,home.y);
const walls = ['hall_plaster','hall_wood','hall_case','hall_floor','lobby_plaster']
  .map(name => room.group.getObjectByName(name));
const solid = [trim, signs, find('Lobby trim'), cloth, find('Hollow tree · lining and cornice'), cart, load, ...walls];
for (const m of solid) m.updateWorldMatrix(true, true);
assert.equal(trim.userData.room, 'hall');
assert.equal(things.tree.i, body.hides.find(h => h.code === 'H15').i);
const door = nav.doors.find(d => d.code === 'D11');
assert.deepEqual([door.x,door.y,door.w,map.door_h], [30,13,1.4,2.1]);

const box = (a,b) => new Box3(new Vector3(...a),new Vector3(...b));
const service = box([29.301,.01,12.7],[30.699,2.099,13.5]);
const { west,east,north,south } = HALL_RUNNER;
const rug = box([west,0,north],[east,WOOL_HEIGHT,south]);
const footprints = map.furn.filter(f => f.room === 'hall' && /^(pier\d|dais)$/.test(f.id))
  .map(f => box([f.x0,0,f.y0],[f.x1,f.tall ?? f.h,f.y1]));
const { position,normal } = trim.geometry.attributes;
const parts = trim.userData.parts, p = new Vector3();
assert.equal(footprints.length,9);
assert.equal(parts.filter(t => t.piece === 'ivory tusk').length,2);
assert.equal(parts.filter(t => t.piece === 'aisle inlay').length,12);
for (const { piece,start,end } of parts) {
  const bounds = new Box3();
  for (let i=start; i<end; i++) {
    bounds.expandByPoint(p.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld));
    if (piece === 'ivory tusk') assert(normal.getZ(i) > .99);
    if (piece !== 'aisle inlay') continue;
    assert(normal.getY(i) > .99 && p.y > 0 && p.y < WOOL_HEIGHT);
    if ((i-start)%2) {
      // Each consecutive pair is a cross-section. Check the strip
      // between samples as well: the left bend must miss the runner.
      const strip = new Box3();
      for (let j=Math.max(start,i-3); j<=i; j++)
        strip.expandByPoint(p.fromBufferAttribute(position,j).applyMatrix4(trim.matrixWorld));
      assert(!strip.intersectsBox(rug) && !footprints.some(b => b.intersectsBox(strip)));
    }
  }
  assert(!service.intersectsBox(bounds), piece + ' narrows the Service doorway');
  if (piece !== 'aisle inlay' && bounds.max.z > 13.5)
    assert(footprints.some(b => b.containsBox(bounds)), piece + ' projects into the aisle');
}

let rays = 0;
function visible([x,z], target, expected, name) {
  const dx = target[0]-x, dz = target[2]-z;
  for (const offset of [-.032,.032]) {
    const e = offset/Math.hypot(dx,dz);
    const hit = sight([x-dz*e,1.62,z+dx*e],target,solid);
    assert(hit === expected, name + ' from ' + [x,z] + ' to ' + target + ' hit ' + (hit?.name || 'nothing'));
    rays++;
  }
}
for (const at of [[26.42,19.09],[27.67,16.93],[30,14.55],[32.33,16.93],[33.58,19.09]]) {
  for (const x of [29.22,30,30.78]) for (const y of [2.31,2.44,2.575])
    visible(at,[x,y,13.307],signs,'Service corridor');
  visible(at,[30,4.12,13.16],trim,'Service crown');
}
for (const at of [[30,29],[29.24,29.2],[27.85,28.4],[24.52,28.4],[22.79,28.4]]) {
  visible(at,[20,1.55,28.4],cloth,'curtains');
  visible(at,[20.47,2.1,28.4],undefined,'cover plate position');
}
for (const at of [[30,28.8],[30,26.8]]) {
  visible(at,[30,.25,23.36],trim,'mammoth plaque');
  visible(at,[25.39,3.4,26],trim,'red pennant facing the aisle');
}
visible([30,28.8],[25,3.4,26.39],trim,'red pennant facing the arch');
// Head and chest along the approach, the sprint and the return pass.
function listener(at, x, z) {
  for (const y of [1.2,1.4,1.65]) visible(at,[x,y,z],undefined,'Listener');
}
listener([29.15,30.88],31.2,28.9);
listener([29.48,29.52],34.7,27.2);
listener([28.65,28.4],32.3,27.9);
listener([27.85,28.4],31.2,28.5);
// On this run N21 shatters at 69.25 s. The cart rolls toward the wall.
solid.splice(solid.indexOf(load),1);
listener([26.32,28.4],29.8,28);
cart.position.z = home.y + .22;
cart.updateWorldMatrix(true,true);
listener([24.52,28.4],27.4,28.5);
things.tree.show({ hidden:things.tree.i, phase:'hidden' },1);
const tree = body.hides[things.tree.i];
for (const [x,z] of [[27.8,28.6],[26.5,28],[25.1,27.3]]) listener([tree.x,tree.z],x,z);
console.log('Great Hall:',parts.length,'parts,',trim.geometry.index.count/3,'triangles,',rays,
  'stereo sight rays; carpet, aisles and Service entrance clear');
