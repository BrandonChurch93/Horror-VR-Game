// Walk from Security without placing the guard or forcing a break.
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
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/antiq.glb')).buffer, '');
const antiq = scene.getObjectByName('antiq_metal').geometry;
const finished = ['antiq'], own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ map, nav, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ map, nav, rules, body, own, finished, coverMeshes: { antiq } });
const b = body.state, pottery = things.pottery;
assert(things.physicalCover(body.hides.find(h => h.code === 'H17').i));
const near = (a,b) => assert(Math.abs(a-b)<.00001, a+' != '+b);

for (const code of ['N22','N23']) {
  const m = body.makers.find(m => m.code === code), table = code === 'N23';
  const piece = pottery.byCode[code], mesh = piece.mesh;
  const bounds = () => new Box3().setFromObject(mesh, true);
  assert(!m.canThrow && !body.ok(m.x, m.z));
  assert(!body.ok(m.x + (table ? .49 : .17), m.z));
  assert(body.ok(m.x, m.z - (table ? .4 : .3)));
  for (const pace of ['walk', 'sneak', 'run']) {
    const p = pathTo(table ? [50.2,28.5] : [44.5,20.4]), start = p.arrive + per;
    const duration = Math.round(2.4*hz / rules.player[pace]);
    look(p, p.arrive, p.at, [m.x, m.z], per, -.5);
    const [dx,dz] = table ? [-1,0] : [0,-1];
    p.moves.push([start,start+duration,dx,dz,pace], [start+duration,start+2*duration,-dx,-dz,pace]);
    p.end = start + 2*duration + hz;
    const sequence = program(p), hits = [];
    const s = openSession({ map, nav, rules, sim, body, seed: 7, source: { read: v => sequence[v.steps] } });
    s.onStep(events => hits.push(...events.filter(e => e.thing === code)));
    pottery.reset();
    near(bounds().min.y, table ? .75 : .9);
    assert(!m.broken && piece.state().intact);
    let moved = false;
    while (!s.over && b.steps < p.end) {
      s.step();
      pottery.step(b.steps);
      if (b.steps < p.arrive) continue;
      things.show(s,b.steps/hz);
      assert.equal(things.as(m.i),'pottery');
      assert(!api.copyAt(code).shown && !api.copyAt(code+'/broken').shown);
      assert.equal(things.boxes.makers.instanceMatrix.array[16*m.i],0);
      assert.equal(!!things.pieces(m.i),m.broken);
      assert.equal(piece.state().intact,!m.broken);
      if (piece.state().moving) moved = true;
      if (b.steps === start+duration) assert((table ? b.x < 48 : b.z < 18.2), 'route stopped short');
    }
    assert.equal(b.steps,p.end);
    assert.equal(moved,pace !== 'sneak');
    assert(!piece.state().moving);
    assert.deepEqual(hits.map(e => [e.what,e.thing,e.kind]), moved ? [['knocked',code,'shatter']] : []);
    near(b.x,p.at[0]); near(b.z,p.at[1]);
    const box = bounds();
    near(box.min.y, (moved ? .001 : 0) + (table ? .75 : moved ? 0 : .9));
    if (moved) {
      assert.equal(piece.state().pieces,table ? 24 : 12);
      if (table) assert(box.min.x >= 48.5 && box.max.x <= 49.5 && box.min.z >= 28.6 && box.max.z <= 29.2);
      else assert(box.max.y < .1);
    }
  }
}
console.log('Antiquities: both supports, walk/run shatters, quiet passes, returns, 12 floor and 24 table pieces, reset and full lid installed.');
