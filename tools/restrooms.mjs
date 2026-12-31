// Cross the Lobby from Security on the actual floor, with the room
// and the original pail loaded. Only player inputs cause a noise.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Matrix4, Raycaster, Vector3 } from 'three';
import { blank, hz, map, nav, rules, sim, world, per } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { buildDoorSigns } from '../src/game/door-signs.js';
import { openSession } from '../src/game/session.js';

const { api, room } = await prepare('N29', true, { rest:true });
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const b = body.state, model = things.restrooms;
const bin = body.makers.find(m => m.code === 'N33'), dryer = body.makers.find(m => m.code === 'N32');
const drum = things.group.getObjectByName('N33 drum');
const grille = things.group.getObjectByName('N33 grille');
const fan = things.group.getObjectByName('N32 shuttered hand dryer');
const leaves = fan.getObjectByName('N32 shutters'), matrix = new Matrix4();
const eq = assert.deepStrictEqual;
const near = (a, n) => assert(Math.abs(a - n) < .00001, a + ' != ' + n);
function extent(o) {
  o.updateWorldMatrix(true, true);
  return new Box3().setFromObject(o, true);
}
// Check the actual projecting cornice and sign faces, not just the
// navigation rectangles. The node fixture needs no pixels in its atlas.
function labels() {
  const old = globalThis.document, noop = () => {};
  const ctx = { fillRect:noop, fillText:noop, beginPath:noop, lineTo:noop, fill:noop };
  globalThis.document = { createElement:() => ({ getContext:() => ctx }) };
  try { return buildDoorSigns(map, nav).mesh; }
  finally { if (old) globalThis.document = old; else delete globalThis.document; }
}
const trim = things.group.getObjectByName('Restrooms trim'), plaster = room.group.getObjectByName('rest_plaster');
const casing = extent(trim), signs = labels();
assert.equal(trim.userData.room, 'rest');
near(casing.min.x, 34.15); near(casing.max.x, 39.85);
near(casing.min.z, 35.15); near(casing.max.z, 39.85);
assert(casing.min.y >= 0 && casing.max.y <= 3);
function sight(a, b, meshes) {
  const start = new Vector3(...a), delta = new Vector3(...b).sub(start);
  const ray = new Raycaster(start, delta.clone().normalize(), 0, delta.length());
  return ray.intersectObjects(meshes, false)[0]?.object;
}
const doors = map.doors.filter(d => d.a === 'rest' || d.b === 'rest');
eq(doors.map(d => d.code), ['D22', 'D23']);
for (const door of doors) {
  for (const dz of [-.69, 0, .69]) for (const y of [.1, 1.62, 2.09]) {
    eq(sight([37, y, door.y+dz], [door.x, y, door.y+dz], [trim, plaster]), undefined);
  }
  for (const eye of [-.032, .032]) for (const dz of [-.78, 0, .78]) for (const y of [2.31, 2.44, 2.575]) {
    const face = door.x + Math.sign(37-door.x)*(map.wall+.128);
    const hit = sight([36.5, 1.62, 37.45+eye], [face, y, door.y+dz], [signs, trim, plaster]);
    assert(hit === signs, door.code + ': obscured sign at ' + [eye, dz, y]);
  }
}
for (const eye of [-.032, .032]) {
  const at = [36.5+eye, 1.62, 37.45];
  for (const target of [[37.93, .82, 35.195], [36.705, 1.015, 38.407], [34.25, rules.stage.switchAt, 38.5]]) {
    eq(sight(at, target, [trim]), undefined);
  }
  for (const x of [34.3, 36.5, 39.7]) eq(sight([36.5+eye, 1.62, 39.1], [x, 1.60, 37.5], [trim]), undefined);
}
for (const x of [36.56, 37, 37.44]) for (const z of [37.38, 37.5, 37.62]) {
  eq(sight([x, 1.62, z], [x, 2.92, z], [trim]), undefined);
}
assert(drum.isMesh && grille.isMesh && !bin.canThrow && !dryer.canThrow);
eq([things.as(bin.i), things.as(dryer.i)], ['bin', 'room']);
eq([bin.knock, dryer.knock, leaves.count], [.45, .9, 5]);
near(fan.position.x, 39.69);
near(fan.position.z, dryer.z);
near(extent(grille).min.y, 0);
near(extent(grille).max.x, bin.x + bin.knock - rules.hand.body - .001);
const knocks = [];
let session, intent;
function move(count, x = 0, z = 0, pace = 'walk') {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  intent = { ...blank, move:[c*x - s*z, -s*x - c*z], pace };
  for (let i = 0; i < count; i++) {
    assert(!session.over);
    session.step();
    model.step(session.night.nmDone);
  }
  things.show(session, b.steps / hz);
  assert.equal(api.copyAt(bin.code).shown, false);
  for (const m of [bin, dryer]) {
    const at = 16 * m.i, a = things.boxes.makers.instanceMatrix.array;
    eq([a[at], a[at + 5], a[at + 10]], [0, 0, 0]);
  }
  return model.state();
}
function start() {
  session = openSession({ sim, nav, map, rules, body, seed:1912, source:{ read:() => intent } });
  knocks.length = 0;
  session.onStep(sounds => {
    for (const s of sounds) if (s.thing === bin.code || s.thing === dryer.code) {
      eq(s.what, 'knocked');
      knocks.push([s.thing, s.kind]);
    }
  });
  model.reset();
  const { bin:p, dryer:q } = move(0);
  eq([things.drawn(bin.i), p.tilt, p.lid, p.compression, q.running], ['standing', 0, 0, 0, false]);
  near(extent(drum).max.y, bin.tall);
  move(345, 1);
  near(b.x, bin.x);
  near(b.z, 37.4);
}

// The first rules decision after contact releases the tread. Rendering
// a different subframe or both eyes must not trigger it a second time.
start();
move(30, 0, -1);
const opening = move(5).bin;
eq(knocks, [['N33', 'clang']]);
assert(opening.lid > 0 && opening.pedal > 0 && opening.compression > 0);
model.show(.5);
assert(model.state().bin.tilt < opening.tilt);
model.show(1);
eq(model.state().bin, opening);
near(move(25).bin.tilt, Math.PI/2);
assert(move(5).bin.tilt < Math.PI/2);
const settled = move(13).bin;
near(settled.tilt, Math.PI/2);
eq([settled.lid, settled.pedal, settled.compression], [0, 0, 0]);
near(extent(drum).min.y, 0);
assert(extent(drum).max.x < b.x - rules.hand.body);
eq(things.drawn(bin.i), 'fallen');
move(7 * hz);
move(12, 0, 1, 'run');
move(12, 0, -1, 'run');
eq(move(per).bin, settled);
eq(knocks, [['N33', 'clang']]);

// Follow the same steps silently, then cross the sensor at half tilt.
start();
move(60, 0, -1, 'sneak');
move(6, 0, -1, 'sneak');
move(282, 1, 0, 'sneak');
near(b.x, 39.2); near(b.z, 36.3);
eq(move(per).dryer.running, false);
eq(knocks, []);
eq(things.drawn(bin.i), 'standing');

// Back away and run into the sensor. It goes quiet before the next
// activation is possible. Confirm that a second visit can set it off.
move(48, -1, 0, 'sneak');
// Start on a rule boundary, so the next tick is the first one that
// can see these 12 running steps.
move((per - b.steps % per) % per);
move(12, 1, 0, 'run');
move(per - 12);
eq(knocks.length, 0);
const openingFan = move(9).dryer;
eq(knocks, [['N32', 'auto']]);
const full = move(9).dryer;
assert(openingFan.running && openingFan.vent > 0 && openingFan.vent < full.vent);
near(full.vent, 68 * Math.PI / 180);
for (let i = 0; i < leaves.count; i++) {
  leaves.getMatrixAt(i, matrix);
  near(matrix.elements[6], -Math.sin(full.vent));
}
const tail = move(3 * hz - 18).dryer;
assert(tail.rotor > full.rotor && tail.vent < full.vent && tail.running);
eq(move(24).dryer.running, false);
move(24, -1); move(24, 1); move(per);
eq(knocks.length, 1);
move(2 * hz); move(24, -1); move(24, 1);
assert(move(per).dryer.running);
eq(knocks, [['N32', 'auto'], ['N32', 'auto']]);
start();
move(15, 0, -1, 'run'); move(per);
eq(knocks, [['N33', 'clang']]);
start();
console.log('RESTROOMS PASS: both signs and doorways, stall and tap sightlines, switch, lamp, quiet crossing, pedal and lid, one clang, fall, five shutters, fan tail, cooldown, restart and retry.');
