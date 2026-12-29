// Walk in from Security with the same game inputs on both visits.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Box3 } from 'three';
import { blank, hz, map, nav, pathTo, rules, sim, world } from './lib/listener-walk.mjs';
import { engine } from './lib/dock-throw-replay.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { GUIDE_STAND } from '../src/core/guide-stand.js';

const { api } = await engine(true);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(readFileSync('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules });
const b = body.state, stand = body.makers.find(m => m.code === 'N28'), rack = things.guideRack;
const mesh = things.group.getObjectByName('N28 Lobby guide rack');
const { moves } = pathTo([35.6, 34]);
const near = (a, b) => assert(Math.abs(a - b) < .00001, a + ' != ' + b);
const knocks = [];
let session, intent;
function move(count, x = 0, z = 0, pace = 'walk') {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  intent = { ...blank, move:[c*x - s*z, -s*x - c*z], pace };
  for (let i = 0; i < count && !session.over; i++) {
    session.step();
    rack.step(b, session.night.nmDone);
  }
  things.show(session, b.steps / hz);
  assert.equal(api.copyAt(stand.code).shown, false);
  assert.equal(things.boxes.makers.instanceMatrix.array[16 * stand.i], 0);
  return rack.state();
}
function start() {
  session = openSession({ sim, nav, map, rules, body, seed:1912, source:{ read:() => intent } });
  knocks.length = 0;
  session.onStep(sounds => knocks.push(...sounds.filter(s => s.thing === stand.code)));
  rack.reset();
  const at = move(0);
  assert.equal(things.drawn(stand.i), 'standing');
  assert.equal(things.as(stand.i), 'guides');
  assert.deepEqual([at.x, at.y, at.z, at.tilt, at.travelMm], [stand.x, 0, stand.z, 0, 0]);
  for (const [from, to, x, z] of moves) move(to-from, x, z);
  near(b.x, 35.6); near(b.z, 34);
  move(4, 0, 1, 'sneak');
}
assert(mesh?.isMesh && mesh.geometry.index && !stand.canThrow);
const parts = mesh.userData.parts;
assert.equal(new Set(parts.filter(p => p.piece.startsWith('guide ')).map(p => p.piece)).size, 9);
assert.equal(parts.filter(p => p.piece === 'map door').length, map.doors.length);
assert(map.rooms.every(r => parts.some(p => p.piece === 'room ' + r.id)));
near(mesh.geometry.boundingBox.min.z, -GUIDE_STAND.lip);
near(mesh.geometry.boundingBox.max.x, GUIDE_STAND.foot);

// The footsteps alone have not started pursuit. The collision should
// point the Listener at the stand rather than at the guard's next step.
start();
move(68*hz-b.steps);
const ear = session.night.C.find(c => c.id === 'listener');
move(25, -1);
assert.equal(ear.mode, 'patrol');
move(17, -1);
assert.deepEqual(knocks.map(h => [h.what, h.kind, h.x, h.z]), [['knocked', 'clatter', stand.x, stand.z]]);
assert.equal(ear.mode, 'hunt');
assert(ear.ep.player);
assert.equal(ear.last, stand.node);
const tipping = rack.state().tilt;
assert(tipping > 0 && tipping < Math.PI/2);
rack.show(.5);
assert(rack.state().tilt < tipping);
near(move(hz).tilt, Math.PI/2);
near(new Box3().setFromObject(mesh, true).min.y, 0);
assert.equal(things.drawn(stand.i), 'fallen');
move(2 * hz);
assert.equal(session.night.result.caughtBy, 'listener');

// Cross the same point at half speed. The last fold compresses and
// springs back, but the body cannot ghost through the solid case.
start();
move(68*hz-b.steps);
const brush = move(63, -1, 0, 'sneak');
assert(brush.travelMm > 0 && brush.travelMm <= GUIDE_STAND.give * 1000);
near(move(21, -1, 0, 'sneak').travelMm, 0);
near(b.x, 34.2);
move(3 * hz);
assert.equal(knocks.length, 0);
assert.equal(session.night.C.find(c => c.id === 'listener').mode, 'patrol');
assert.equal(things.drawn(stand.i), 'standing');

// Approach head on before the first patrol. Knock it down, cross the
// empty spot again after a normal clatter would have rearmed, then reset.
start();
move(63, -1, 0, 'sneak');
move(hz, 0, 1, 'sneak');
assert(stand.z - b.z >= GUIDE_STAND.lip - GUIDE_STAND.give + rules.hand.body - .00001);
assert.equal(knocks.length, 0);
move(26, 0, 1, 'run');
assert(b.z > stand.z);
move(7 * hz);
move(26, 0, -1, 'run');
assert(b.z < stand.z);
assert.equal(knocks.length, 1);
start();
console.log('GUIDES PASS: single rack, room map, quiet brush, knock, one clatter, Listener hunt, catch and reset.');
