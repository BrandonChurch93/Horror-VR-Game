// node tools/cleaning-cart.mjs — walk from Security on the default night.
// Load the actual corridor, including both of the old cart shapes.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Vector3 } from 'three';
import { blank, hz, map, nav, rules, sim, world, per, pathTo } from './lib/listener-walk.mjs';
import { prepare } from './lib/caddy-route.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';

const { api, room, up, down } = await prepare();
const finished = room.ids;
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished });
const b = body.state, cart = things.cleaningCart;
const sprays = body.makers.find(m => m.code === 'N12'), slot = sprays.i;
const load = cart.bottles.load, held = things.group.getObjectByName('held thing');
const chassis = things.group.getObjectByName('N12 cleaning cart');
const bounds = mesh => new Box3().setFromObject(mesh, true);
const eq = assert.deepStrictEqual;
const near = (a, expected) => assert(Math.abs(a - expected) < .00001, a + ' != ' + expected);
const impacts = [];
let intent, session;

function step(n, input = {}) {
  intent = { ...blank, ...input };
  for (let i = 0; i < n; i++) {
    assert(!session.over);
    session.step();
    cart.step(session.night.nmDone);
  }
  things.show(session, b.steps / hz);
  // The cart and carrier replace a room shape, fallen prop, generic
  // prop copy and box, in either load order and across a retry.
  eq([up.userData.shown, down.visible, api.copyAt('N12').shown], [false, false, false]);
  const j = slot * 16, a = things.boxes.makers.instanceMatrix.array;
  eq([a[j], a[j+5], a[j+10]], [0, 0, 0]);
  if (b.holding === slot) {
    assert.equal(load.parent, held);
    assert.equal(held.instanceMatrix.array[0], 0);
    const p = load.getWorldPosition(new Vector3());
    near(p.x, sprays.x); near(p.y, sprays.y); near(p.z, sprays.z);
  } else assert.equal(load.parent, things.group);
  return cart.state();
}
function move(n, dx, dz, pace = 'walk') {
  const c = Math.cos(b.yaw), s = Math.sin(b.yaw);
  step(n, { move: [dx*c - dz*s, -dx*s - dz*c], pace });
}
function start() {
  session = openSession({ sim, nav, map, rules, body, seed: 1912, source: { read: () => intent } });
  impacts.length = 0;
  session.onStep(s => impacts.push(...s.filter(e => e.thing === 'N12')));
  cart.reset();
  const home = step(0);
  eq([things.as(slot), things.drawn(slot), things.hand()], ['sprays', 'standing', null]);
  eq([sprays.canThrow, sprays.moved, sprays.broken, sprays.air], [true, false, false, false]);
  eq([home.tilt, home.pivot, home.peak], [0, 'wheel', 1]);
  assert(!b.loadMoving);
  eq(home.at, [15.6, 0, 10.55]);
  eq(load.position.toArray(), [15.6, 1, 10.55]);
  near(sprays.tall, .359); near(sprays.gripHeight, .3);
  near(bounds(chassis).min.y, 0);
  near(bounds(load).min.y, 1);
  step(1, { turn: [-b.yaw, 0] });
  for (const [a, end, x, z] of pathTo([15.6, 11.5]).moves) move(end-a, x, z);
  near(b.x, 15.6); near(b.z, 11.5);
  eq(impacts, []);
  eq([b.offer, b.prompt], [slot, 'Click: take spray bottles']);
}

start();
move(14, 0, -1);
let prev = step(1).tilt;
assert(prev > 0);
while (prev < Math.PI / 2) {
  eq([b.loadMoving, b.offer, body.takeable(), b.prompt], [true, -1, -1, '']);
  const next = step(1);
  cart.show(.5, b.steps / hz);
  assert(cart.state().tilt > prev && cart.state().tilt < next.tilt);
  cart.show(1, b.steps / hz);
  eq(cart.state(), next);
  near(bounds(chassis).min.y, 0);
  prev = next.tilt;
}
eq([b.loadMoving, b.offer, body.takeable()], [false, slot, slot]);
step(1, { turn: [-Math.PI / 2, 0] });
eq([b.prompt, b.offer, body.takeable()], ['', -1, slot]);
step(1, { turn: [Math.PI / 2, 0] });
eq([b.offer, b.prompt], [slot, 'Click: take spray bottles']);
const flat = step(hz);
eq([flat.pivot, things.drawn(slot)], ['bumper', 'fallen']);
const edge = bounds(chassis);
near(edge.min.z, 10.2); near(edge.max.z, 11.2);
near(edge.max.y, .7); near(bounds(load).min.y, edge.max.y);
near(sprays.y, edge.max.y); near(load.position.z, sprays.z);
step(7 * hz);
move(8, 0, 1); move(8, 0, -1);
eq(step(per), flat);
eq(impacts.map(s => [s.what, s.kind]), [['knocked', 'clatter']]);
step(1, { grab: true, want: slot });
eq(things.hand().carries, 'N12');

// Sneak close enough to reach. A still release lands on the top mat,
// not the floor inside the cart. A second grip can throw down the hall.
start();
move(15, 0, -1, 'sneak');
assert(b.z > 10.9 && b.z - sprays.z < sprays.knock);
eq(step(per).tilt, 0);
const grip = { hand: [15.6, 1.50, 10.66], held: [15.6, 1.20, 10.66] };
step(1, { ...grip, grab: true, want: b.offer });
eq([things.hand().carries, b.prompt], ['N12', 'Click: throw spray bottles']);
step(1, { ...grip, throw: { dir: [0, 0, -1], speed: 0 } });
assert(sprays.air && body.takeable() !== slot);
step(per); step(hz);
near(bounds(load).min.y, 1); near(sprays.y, 1);
eq([body.takeable(), sprays.air, cart.state().tilt], [slot, false, 0]);
eq(impacts.map(e => e.what), ['landed']);
step(58 * hz - b.steps);
step(1, { grab: true, want: b.offer });
step(1, { turn: [-Math.PI / 2, 0] });
step(1, { throw: true });
assert(sprays.air && b.loadMoving && !things.hand());
const yaw = load.rotation.y;
step(10);
assert(sprays.air && load.rotation.y !== yaw);
step(hz);
eq(impacts.map(s => [s.what, s.kind]), [['landed', 'clatter'], ['landed', 'clatter']]);
assert(!sprays.air && !b.loadMoving && !sprays.broken && sprays.x > 20);
eq([impacts[1].x, impacts[1].z], [+sprays.x.toFixed(2), +sprays.z.toFixed(2)]);
near(bounds(load).min.y, 0);
eq([cart.state().tilt, session.night.nmDone[slot]], [0, 0]);
const listener = session.night.C.find(c => c.id === 'listener');
const target = session.night.posOf({ node: listener.last });
assert.equal(listener.ep?.player, false);
assert(Math.hypot(target[0] - sprays.x, target[1] - sprays.z) < .5);
start();
console.log('CART PASS: one tip, caster and bumper contact, fallen pickup, quiet reach, deck drop, re-grip, throw, Listener target, retry.');
