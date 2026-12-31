// From the Lobby to the Service doors, and left to the hollow tree.
// Check the model actually drawn, not just the walkable floor plan.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Raycaster, Vector3 } from 'three';
import { map, nav, rules, world } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { labels, sight } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { HALL_RUNNER, WOOL_HEIGHT } from '../src/core/hall-runner.js';
import { hallCases } from '../src/game/hall-cases.js';
import { deerCase } from '../src/game/hall-deer.js';
import { wolfCase } from '../src/game/hall-wolves.js';

const { api, room } = await prepare('N29', true);
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const wood = room.group.getObjectByName('hall_wood').geometry;
const plaster = room.group.getObjectByName('hall_plaster').geometry;
const glass = room.group.getObjectByName('hall_case'), panes = glass.geometry.index;
const cases = map.furn.filter(f => f.room === 'hall' && /^case_h[0-3]$/.test(f.id));
assert.equal(cases.length,4);
// On an unfamiliar wood batch, keep the original plaster as well.
const original = plaster.index, empty = wood.clone().setIndex([]);
hallCases({},cases,empty,plaster);
assert.equal(plaster.index,original);
const westCase = map.furn.find(f => f.id==='diorama_w');
const eastCase = map.furn.find(f => f.id==='diorama_e');
assert.equal(deerCase(cases,plaster),null);
assert.equal(deerCase([{...westCase,x1:26}],plaster),null);
assert.equal(wolfCase(cases,plaster),null);
assert.equal(wolfCase([{...eastCase,x1:35}],plaster),null);
assert.equal(plaster.index,original);
const things = api.buildThings({ body, map, nav, rules, own, finished, wood,
  coverMeshes:{ hall:wood, specimens:plaster } });
assert.equal(plaster.index.count, (5232-402-410-414-398-880-476)*3);
assert.equal(wood.index.count, (4384-216-16-70-50-60-60)*3); // tree, keeper door, four trays
assert(glass.material.transparent && Math.abs(glass.material.opacity-.22)<.001);
assert.equal(glass.geometry.index,panes);
assert.equal(panes.count,46*3);
const find = name => things.group.getObjectByName(name);
const trim = find('Great Hall trim'), cloth = find('Hollow tree · split velvet'), signs = labels();
const cart = find('Great Hall · reception trolley'), load = find('N21 · bottles and stemware');
const home = map.noise.find(n => n.code === 'N21');
assert(home.on > 0);
load.position.set(home.x,home.on,home.y);
const walls = ['hall_plaster','hall_wood','hall_case','hall_floor','lobby_plaster']
  .map(name => room.group.getObjectByName(name));
const deer = find('Great Hall · deer diorama');
const wolves = find('Great Hall · wolf diorama');
const solid = [trim, deer, wolves, signs, find('Lobby trim'), cloth, find('Hollow tree · lining and cornice'), cart, load, ...walls];
for (const m of solid) m.updateWorldMatrix(true, true);
assert.equal(trim.userData.room, 'hall');
assert.equal(things.tree.i, body.hides.find(h => h.code === 'H15').i);
const door = nav.doors.find(d => d.code === 'D11');
assert.deepEqual([door.x,door.y,door.w,map.door_h], [30,13,1.4,2.1]);

const box = (a,b) => new Box3(new Vector3(...a),new Vector3(...b));
const service = box([29.301,.01,12.7],[30.699,2.099,13.5]);
const { west,east,north,south } = HALL_RUNNER;
const rug = box([west,0,north],[east,WOOL_HEIGHT,south]);
const footprints = map.furn.filter(f => f.room === 'hall' && /^(pier\d|dais|case_h[0-3])$/.test(f.id))
  .map(f => box([f.x0,0,f.y0],[f.x1,f.tall ?? f.h,f.y1]));
const { position,normal } = trim.geometry.attributes;
const parts = trim.userData.parts, p = new Vector3();
assert.equal(footprints.length,13);
for (const a of Object.values(trim.geometry.attributes)) assert(a.array.every(Number.isFinite));
assert(trim.geometry.index.array instanceof Uint16Array);
const interiors = cases.map(f => box([f.x0+.015,.4,f.y0+.015],[f.x1-.015,.985,f.y1-.015]));
const exhibits = [];
for (const piece of ['specimen bed','specimen foot','specimen rest','specimen stalk'])
  assert.equal(parts.filter(t => t.piece === piece).length,piece === 'specimen bed' ? 4 : 28);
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
  if (/^(specimen |catalogue plate|mineral cup)/.test(piece))
    assert(interiors.some(b => b.containsBox(bounds)), piece + ' outside glass');
  if (piece === 'specimen foot') exhibits.push({ foot:bounds.getCenter(new Vector3()), shape:new Box3() });
  if (/^specimen (skull|bone|horn|shell|quartz|egg)$/.test(piece)) {
    const item = exhibits.at(-1);
    item.shape.union(bounds);
    item.piece = piece;
  }
}

let rays = 0;
const keeper = body.hides.find(h => h.code==='H16');
const passage = box([38.08,0,13.65],[40.548,2,14.35]);
function checkDiorama(mesh, f, poses) {
  assert.equal(mesh.userData.room,'hall');
  assert.equal(mesh.material,trim.material);
  const end=f===eastCase ? 40.5 : f.x1-.04;
  const gallery=box([f.x0+.04,.9,f.y0+.04],[end,f.h-.03,f.y1-.04]);
  const animals=mesh.userData.parts, vertices=mesh.geometry.attributes.position;
  assert(mesh.geometry.index.array instanceof Uint16Array);
  for (const a of Object.values(mesh.geometry.attributes)) assert(a.array.every(Number.isFinite));
  const startRays=rays;
  for (const {piece,start,end} of animals) {
    const shape = new Box3();
    for (let i=start;i<end;i++)
      shape.expandByPoint(p.fromBufferAttribute(vertices,i).applyMatrix4(mesh.matrixWorld));
    assert(gallery.containsBox(shape),piece+' outside the case: '+JSON.stringify(shape));
    assert(!shape.intersectsBox(passage),piece+' obstructs keeper passage');
    if (!poses.some(pose=>piece.startsWith(pose+' '))) continue;
    assert(shape.max.y<f.h-.18,piece+' obscured by head rail');
    if (!piece.endsWith(' head') && !piece.endsWith(' body')) continue;
    const target = shape.getCenter(new Vector3());
    for (const dx of [-.032,.032]) {
      const eye = new Vector3(target.x+dx,1.62,15.82);
      const ray = new Raycaster(eye,target.clone().sub(eye).normalize(),0,3);
      const hits = ray.intersectObjects(solid,false);
      assert(hits[0]?.object===glass,piece+' missing front pane');
      const hit = hits.find(h => h.object!==glass);
      assert(hit?.object===mesh,piece+' blocked by '+hit?.object.name);
      const face = hit.faceIndex*3;
      const part = animals.find(t => t.first<=face && t.first+t.count>face);
      // The two wolves facing the glass present a brow or a nose
      // before the skull. It must still be the same animal's face.
      if (mesh===wolves && piece.endsWith(' head'))
        assert.equal(part.piece.replace(/ (brow|nose)$/,' head'),piece);
      else assert.equal(part.piece,piece);
      rays++;
    }
  }
  assert.equal(rays-startRays,12);
  for (const pose of poses) {
    const count = name => animals.filter(t=>t.piece===pose+' '+name).length;
    assert.equal(count('leg'),4);
    assert.equal(count('eye'),2);
    assert.equal(count('ear'),2);
    assert.equal(count('antler'),pose.endsWith('stag') ? 2 : 0);
    if (mesh===wolves) {
      assert.equal(count('brush'),1);
      assert.equal(count('paw'),4);
    }
  }
  console.log(mesh.name+':',mesh.geometry.index.count/3,'triangles,',vertices.count,'vertices;',rays-startRays,'rays through glass');
}
checkDiorama(deer,westCase,['high stag','level stag','grazing hind']);
checkDiorama(wolves,eastCase,['howling','stalking','watching']);
// The keeper door has its own motion check. Include the room, remounted
// animals and framing here: nothing opaque between the guard and the
// Statue as it crosses the case on the way out and the way back.
const before=rays;
for (const offset of [-.032,.032]) for (const lean of [0,.18]) {
  const eye = new Vector3(keeper.x+offset,keeper.eye,keeper.z+lean);
  for (const [x,z] of [[38.55,16.92],[39.25,15.45],[38.75,15.45],[37.55,15.45],[36.35,15.45]]) {
    for (const y of [1.48,1.85,2.12]) {
      const dir = new Vector3(x,y,z).sub(eye);
      const ray = new Raycaster(eye,dir.clone().normalize(),0,dir.length());
      const hit=ray.intersectObjects(solid,false).find(h=>h.object!==glass);
      assert(!hit,'Statue behind '+hit?.object.name+' at '+[offset,lean,x,y,z]);
      rays++;
    }
  }
}
console.log('H16:',rays-before,'clear Statue views, upright and leaning');
// At the offset of the walk past the south case, both eyes must see
// the specimen itself through the glass, not a rail, stalk or card.
for (const b of interiors) assert.equal(exhibits.filter(e => b.containsPoint(e.foot)).length,7);
for (const { foot,shape,piece } of exhibits) {
  assert(!shape.isEmpty(), 'empty specimen mount at '+foot.toArray());
  const target = shape.getCenter(new Vector3());
  // The bone shaft runs diagonally through dead centre. On the
  // taller samples sight above the stalk and into the curved horn.
  if (piece !== 'specimen bone') target.y += .035;
  if (piece === 'specimen horn') target.x = foot.x-.035;
  for (const offset of [-.032,.032]) {
    const eye = new Vector3(foot.x+offset,1.62,foot.z+1.139);
    const ray = new Raycaster(eye,target.clone().sub(eye).normalize(),0,1.8);
    const hits = ray.intersectObjects(solid,false);
    const hit = hits.find(h => h.object!==glass);
    const label = piece+' at '+foot.toArray();
    assert(hits[0]?.object===glass, label+' not behind glass');
    assert(hit?.object===trim, label+' first opaque hit: '+(hit?.object.name || 'none'));
    const face = hit.faceIndex*3;
    const first = parts.find(t => t.first<=face && t.first+t.count>face);
    assert.equal(first.piece,piece,label+' behind '+first.piece);
    assert(shape.containsPoint(hit.point),label+' wrong mount');
    rays++;
  }
}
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
// From Armour hall: first sight at the arch, then holding the beam
// beside the shells. The existing pier occludes D16 mid-stride.
const height = map.creatures.find(c => c.id==='statue').tall;
for (const y of [height*.75,height-.2]) {
  visible([17.118,21.25],[30.05,y,15.95],undefined,'Statue by pillar');
  for (const x of [21.007,23.007,24.257])
    visible([x,25.139],[34.66,y,23.51],undefined,'Statue in beam');
}
for (const at of [[19.946,24.078],[21.007,25.139],[28.128,29.26]])
  for (const x of [28.96,30,31.04]) visible(at,[x,map.arch_h+.46,30-map.wall-.082],signs,'Lobby');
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
console.log('Great Hall:',parts.length,'parts,',trim.geometry.index.count/3,'triangles,',position.count,
  'vertices,',exhibits.length,'specimens,',rays,'stereo sight rays; carpet, aisles and Service entrance clear');
