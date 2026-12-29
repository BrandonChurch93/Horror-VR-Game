// Ordinary intent from the Security office, the actual chair mesh, mug
// instances, sound events and locker. No placement or forced knock.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, world, map, nav, rules, sim, pathTo, look, program } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';

const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/staff.glb')).buffer, '');
const staff = scene.getObjectByName('staff_metal').geometry;
const finished = ['staff'], own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ map, nav, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ map, nav, rules, body, own, finished, coverMeshes: { staff } });
const b = body.state, seat = body.makers.find(m => m.code === 'N9'), mugs = body.makers.find(m => m.code === 'N10');
const chair = things.staffChair, mesh = things.group.getObjectByName('N9 staff chair');
const near = (a, b) => assert(Math.abs(a-b) < 1e-5, a + ' != ' + b);
assert(things.physicalCover(body.hides.find(h => h.code === 'H6').i));
assert(!seat.canThrow && mugs.canThrow);
assert.equal(things.group.getObjectsByProperty('name', mesh.name).length, 1);
const box = () => new Box3().setFromObject(mesh, true);
function run(p, alter, observe) {
  const sequence = program(p), impacts = [];
  alter(sequence);
  const session = openSession({ map, nav, rules, sim, body, seed: 7, source: { read: v => sequence[v.steps] } });
  session.onStep(events => impacts.push(...events.filter(e => e.thing === seat.code || e.thing === mugs.code)));
  chair.reset();
  near(chair.state().tilt, 0);
  near(box().min.y, 0);
  assert(!mugs.moved && !mugs.broken);
  near(mugs.y, .75);
  while (!session.over && b.steps < p.end) {
    session.step();
    chair.step(session.night.nmDone);
    if (b.steps < p.arrive) continue;
    things.show(session, b.steps / hz);
    assert.equal(things.as(seat.i), 'staffChair');
    assert.equal(things.as(mugs.i), 'copy');
    assert(!api.copyAt('N9').shown);
    for (const m of [seat, mugs]) assert.equal(things.boxes.makers.instanceMatrix.array[16*m.i], 0);
    assert.equal(api.copyAt('N10/broken').shown, mugs.broken);
    assert.equal(api.copyAt('N10').shown, !mugs.broken);
    assert(api.copyAt('N31').shown && !api.copyAt('N31/broken').shown);
    observe(impacts);
  }
  assert.equal(p.end, b.steps);
  return impacts;
}

for (const pace of ['walk', 'sneak']) {
  const p = pathTo([43.2, 5]), start = p.arrive + 2*per, duration = hz / rules.player[pace];
  look(p, p.arrive, p.at, [seat.x, seat.z], per, -.5);
  // Return after the cooldown and walk through the original target again.
  for (const [begin, dir] of [[start, 1], [start+duration, -1], [start+8*hz, 1]]) {
    p.moves.push([begin, begin+duration, dir, 0, pace]);
  }
  p.end = start + 8*hz + duration + per;
  let falling = false;
  const hits = run(p, () => {}, impacts => {
    const { tilt } = chair.state();
    if (tilt > 0 && tilt < 1.5) {
      assert.equal(impacts.length, 1);
      falling = true;
    }
    assert(box().min.y >= -.00001);
    if (b.steps === start + duration) near(b.x, seat.x);
  });
  const noisy = pace === 'walk';
  assert.equal(falling, noisy);
  near(chair.state().tilt, noisy ? Math.PI/2 : 0);
  near(box().min.y, 0);
  assert.deepEqual(hits.map(e => [e.what, e.thing, e.kind]), noisy ? [['knocked','N9','clatter']] : []);
}

for (const [z, y] of [[5.4, .75], [6.1, 0]]) {
  const p = pathTo([46, 6.5]), take = p.arrive + 2*per, release = take + per;
  look(p, p.arrive, p.at, [46, 5], per, -.5);
  p.end = release + hz;
  const hits = run(p, seq => {
    for (let i = take; i <= release; i++) {
      seq[i].hand = [46, 1.1, z];
      seq[i].grab = i === take;
      if (i === release) seq[i].throw = { dir: [0, 0, -1], speed: 0 };
    }
  }, () => {
    if (b.steps === take) {
      assert.equal(body.takeable(), mugs.i);
      assert.match(b.prompt, /take mugs/);
      assert.deepEqual(api.copyAt('N10').at, [46, .75, 5]);
    }
    if (b.steps === release) {
      assert.equal(b.holding, mugs.i);
      assert.equal(things.hand().carries, 'N10');
      assert.match(b.prompt, /throw mugs/);
    }
  });
  assert(mugs.broken && !mugs.air && !things.hand());
  assert.equal(body.takeable(), -1);
  near(mugs.y, y);
  assert.deepEqual(api.copyAt('N10/broken').at, [46, y, z]);
  assert.deepEqual(hits.map(e => e.thing), ['N10']);
}
console.log('Staff room: one chair crash, quiet pass, reset, mug pickup and breaks on table and floor passed.');
