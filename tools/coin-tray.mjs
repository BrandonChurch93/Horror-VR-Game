// Run from the repo root. No browser, saved run or test-only reposition.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Vector3 } from 'three';
import { blank, hz, map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { engine } from './lib/dock-throw-replay.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { WOOL_HEIGHT } from '../src/core/hall-runner.js';

const { api } = await engine(true);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(readFileSync('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules });
const stand = map.noise.find(n => n.code === 'N29');
const tray = body.makers.find(n => n.code === stand.code);
const b = body.state, held = things.group.getObjectByName('held thing');
const mesh = things.group.getObjectByName('N29 donation tray');
const near = (a, b) => assert(Math.abs(a - b) < .00001, a + ' != ' + b);
let session, intent;
const hits = [];
function reset() {
  hits.length = 0;
  session = openSession({ sim, nav, map, rules, body, seed:1912, source:{ read:() => intent } });
  session.onStep(sounds => hits.push(...sounds.filter(s => s.thing === stand.code)));
  step(1);
  assert.equal(things.drawn(tray.i), 'standing');
  assert.deepEqual(mesh.position.toArray(), [stand.x, stand.on, stand.y]);
  assert.equal(mesh.parent, things.group);
  assert.equal(things.hand(), null);
  assert(!tray.air && !tray.moved && !tray.broken);
}
function step(count, command = {}) {
  intent = { ...blank, ...command };
  for (let i = 0; i < count; i++) session.step();
  things.show(session, b.steps / hz);
  assert.equal(things.as(tray.i), 'tray');
  assert.equal(api.copyAt('N29').shown, false);
  assert.equal(things.group.getObjectsByProperty('name', mesh.name).length, 1);
  const blocks = things.boxes.makers.instanceMatrix.array;
  assert.equal(blocks[16 * tray.i], 0);
  if (b.holding === tray.i) {
    assert.equal(mesh.parent, held);
    assert.equal(held.instanceMatrix.array[0], 0);
    const p = mesh.getWorldPosition(new Vector3());
    near(p.x, tray.x); near(p.y, tray.y); near(p.z, tray.z);
  }
}
function walkTo(x, z) {
  const dx = x - b.x, dz = z - b.z, a = b.yaw;
  const n = Math.round(Math.hypot(dx, dz) * hz / rules.player.sneak);
  step(n, { pace:'sneak', move:[Math.cos(a)*dx - Math.sin(a)*dz, -Math.sin(a)*dx - Math.cos(a)*dz].map(v => v * hz / n) });
  near(b.x, x); near(b.z, z);
}
reset();
assert(!body.ok(stand.x, stand.y));
near(tray.support(25, 28.5), WOOL_HEIGHT);
walkTo(26.5, 37.4);
walkTo(26.5, 34.5);
walkTo(26.2, 34.5);
assert.equal(b.prompt, 'Click: take coin tray');
const foot = [stand.x, stand.on + .14, stand.y];
const grip = { held:foot, hand:[foot[0], foot[1] + tray.tall, foot[2]] };
step(1, { ...grip, grab:true });
assert.equal(b.holding, tray.i);
step(1, { ...grip, throw:{ dir:[0, 0, -1], speed:0 } });
assert(tray.air && body.takeable() !== tray.i);
step(hz);
assert(!tray.air && !tray.broken);
near(tray.y, stand.on);
assert.equal(body.takeable(), tray.i);
assert.deepEqual(hits.map(h => [h.what, h.x, h.z]), [['landed', stand.x, stand.y]]);

// A second click throws at the far wall, not in the direction of the
// first reach. The Listener should search there rather than at the hand.
step(hz * 60 - b.steps);
step(1, { grab:true, want:b.offer });
assert.equal(b.prompt, 'Click: throw coin tray');
step(1, { turn:[-Math.PI/12 - b.yaw, -.52] });
step(1, { throw:true });
assert(tray.air && !things.hand());
step(6);
const yaw = mesh.rotation.y;
step(6);
assert(tray.air && mesh.rotation.y !== yaw);
step(hz);
assert(!tray.air && !tray.broken);
assert.equal(hits.length, 2);
assert.equal(hits[1].what, 'landed');
assert.equal(hits[1].kind, 'clatter');
assert(Math.hypot(hits[1].x - tray.x, hits[1].z - tray.z) < .01);
assert(Math.hypot(tray.x - b.x, tray.z - b.z) > 2);
const listener = session.night.C.find(c => c.id === 'listener');
assert.equal(listener.ep?.player, false);
const target = session.night.posOf({ node:listener.last });
assert(Math.hypot(target[0] - tray.x, target[1] - tray.z) < .5);
step(hz);
near(mesh.position.y, 0);
near(mesh.rotation.z, 0);
assert.equal(hits.length, 2);
reset();
console.log('TRAY PASS: clear approach, one model, still drop, re-grip, throw, clatter, Listener target and reset.');
