// Walk from Security, using the actual room and prop slots. No changes
// to the player's pose, the patrol, the doors or the night clock.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { blank, hz, map, nav, rules, sim, world, per, pathTo } from './lib/listener-walk.mjs';
import { prepare } from './lib/tins-route.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';

const { api, room } = await prepare('N29', true, { workshop:true });
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const b = body.state, cart = things.toolTrolley;
const tool = body.makers.find(m => m.code === 'N6'), paint = body.makers.find(m => m.code === 'N7');
const trolley = things.group.getObjectByName('N6 Workshop tool trolley');
const tins = things.group.getObjectByName('N7 paint tins');
const held = things.group.getObjectByName('held thing');
const eq = assert.deepStrictEqual;
const near = (a, expected) => assert(Math.abs(a - expected) < .00001, a + ' != ' + expected);
const bottom = mesh => new Box3().setFromObject(mesh, true).min.y;
const sounds = [];
let intent, session;

function step(n, input = {}) {
  intent = { ...blank, ...input };
  for (let i = 0; i < n; i++) {
    assert(!session.over);
    session.step();
    cart.step(session.night.nmDone);
  }
  things.show(session, b.steps / hz);
  for (const m of [tool, paint]) {
    assert(!api.copyAt(m.code).shown);
    const j = m.i * 16, a = things.boxes.makers.instanceMatrix.array;
    eq([a[j], a[j+5], a[j+10]], [0,0,0]);
  }
  if (b.holding === paint.i) {
    assert.equal(tins.parent, held);
    assert.equal(held.instanceMatrix.array[0], 0);
    const p = tins.getWorldPosition(new Vector3());
    near(p.x, paint.x); near(p.y, paint.y); near(p.z, paint.z);
  } else assert.equal(tins.parent, things.group);
  return cart.state();
}
function move(n, x, z, pace = 'walk') {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  step(n, { move:[x*c - z*s, -x*s - z*c], pace });
}
function start() {
  session = openSession({ sim, nav, map, rules, body, seed:1912, source:{ read:() => intent } });
  sounds.length = 0;
  session.onStep(s => sounds.push(...s.filter(e => e.thing === tool.code || e.thing === paint.code)));
  cart.reset();
  const home = step(0);
  eq([things.as(tool.i), things.as(paint.i)], ['tools','tins']);
  eq([tool.canThrow, paint.canThrow, paint.moved, paint.broken, paint.air], [false,true,false,false,false]);
  eq([home.tilt, home.pivot, things.hand()], [0,'tyre',null]);
  eq(home.at, [tool.x,0,tool.z]);
  near(bottom(trolley), 0);
  near(paint.tall, .3377);
  eq(tins.position.toArray(), [paint.x,0,paint.z]);
  near(tins.rotation.z, 0);
  for (const [a,end,x,z] of pathTo([36,8]).moves) move(end-a,x,z);
  near(b.x, 36); near(b.z, 8);
  eq(sounds, []);
}

// One bump releases the castors. The same interpolation must be safe
// to sample again for the other eye, even after the transfer to the stops.
start();
move(24, 0,-1);
move(72,-1, 0);
assert.equal(b.offer, -1);
assert.equal(body.takeable(), -1);
const tipped = step(per);
assert(tipped.tilt > 0 && tipped.tilt < Math.PI / 2);
cart.show(.5);
assert(cart.state().tilt < tipped.tilt);
cart.show(1);
eq(cart.state(), tipped);
near(bottom(trolley), 0);
const flat = step(30);
near(flat.tilt, Math.PI / 2);
eq([flat.pivot, things.drawn(tool.i)], ['stop','fallen']);
near(bottom(trolley), 0);
step(7 * hz);
move(18,1,0);
move(18,-1,0);
eq(step(per), flat);
eq(sounds.map(s => [s.what,s.thing,s.kind]), [['knocked','N6','clang']]);

// A quiet step doesn't knock anything. Drop the tins, reach again
// after they settle, then throw across the open workshop door.
start();
move(24,0,-1);
move(180,-1,0,'sneak');
assert(b.x > tool.x + .3 && b.x < tool.x + tool.knock);
assert(!tool.touches(b.x,b.z,rules.hand.body));
move(Math.round((36 - b.x) * hz),1,0,'sneak');
move(9,0,1,'sneak');
move(132,1,0,'sneak');
step(per);
eq(sounds, []);
eq([cart.state().tilt, b.prompt], [0,'Click: take paint tins']);
const foot = [paint.x,.18,paint.z];
const grip = { held:foot, hand:[foot[0],foot[1]+paint.tall,foot[2]] };
step(1, { ...grip, grab:true, want:b.offer });
eq([things.hand().carries, b.prompt], ['N7','Click: throw paint tins']);
step(1, { ...grip, throw:{ dir:[0,0,-1], speed:0 } });
assert(paint.air && body.takeable() !== paint.i);
step(9);
assert.equal(tins.rotation.z, 0);
step(3); // First drawn contact sets the start of the rocking motion.
step(4);
assert(!paint.air && !paint.broken && tins.rotation.z !== 0);
step(hz);
near(tins.rotation.z, 0);
near(bottom(tins), 0);
eq(body.takeable(),paint.i);
eq(sounds.map(e => [e.what,e.kind]), [['landed','clatter']]);
// Wait until the patrol is close enough to hear the clatter beyond D3.
step(hz * 64 - b.steps);
step(1, { grab:true, want:b.offer });
const angle = Math.atan2(b.x - 36, b.z - 10);
step(1, { turn:[angle - b.yaw, -.24] });
step(1, { throw:true });
assert(paint.air && !things.hand());
const yaw = tins.rotation.y;
step(10);
assert(paint.air && tins.rotation.y !== yaw);
step(hz);
eq(sounds.map(s => [s.what,s.thing,s.kind]), [['landed','N7','clatter'],['landed','N7','clatter']]);
assert(!paint.air && !paint.broken && paint.z > 10);
// The night records thrown sound coordinates to the nearest centimetre.
eq([sounds[1].x, sounds[1].z], [+paint.x.toFixed(2), +paint.z.toFixed(2)]);
near(tins.position.x,paint.x); near(tins.position.z,paint.z);
near(bottom(tins),0);
const listener = session.night.C.find(c => c.id === 'listener');
const target = session.night.posOf({ node:listener.last });
assert.equal(listener.ep?.player, false);
assert(Math.hypot(target[0]-paint.x, target[1]-paint.z) < .5);
start();
console.log('WORKSHOP PASS: single clang, two pivots, quiet pass, drop, second grip, door throw, Listener target and retry.');
