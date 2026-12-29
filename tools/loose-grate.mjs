// Walk from Security to the live N11 plate. Exercise the rendered bars
// through the night's own noise stamps and check the actual sound events.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, world, map, nav, rules, sim, pathTo, look, program } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';
import { makeDirections, dispatch } from '../src/game/directions.js';
import { buildLooseGrate } from '../src/game/loose-grate.js';

const { api } = await engine();
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/plant.glb')).buffer, '');
const plant = scene.getObjectByName('plant_metal').geometry, indices = plant.index.count;
const finished = ['plant'], own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const body = makeBody({ map, nav, rules, sight: world.sight, free: new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ map, nav, rules, body, own, finished, coverMeshes: { plant } });
const b = body.state, m = body.makers.find(x => x.code === 'N11'), grating = map.furn.find(f => f.id === 'grating');
const grate = things.looseGrate, bars = things.group.getObjectByName('N11 loose grating');
const distance = () => Math.hypot(b.x - m.x, b.z - m.z);
const near = (x,y) => assert(Math.abs(x-y) < 1e-5, x + ' != ' + y);
assert.equal(indices - plant.index.count, 18 * 3);
assert.equal(buildLooseGrate(things.group, plant, m, grating), null);
assert(things.physicalCover(body.hides.find(h => h.code === 'H7').i));
assert.equal(bars.userData.parts.filter(p => p.piece === 'tread').length, 9);
things.group.updateMatrixWorld(true);
const home = new Box3().setFromObject(bars, true);
near((home.min.x+home.max.x)/2, m.x); near((home.min.z+home.max.z)/2, m.z);
assert(home.min.x >= grating.x0 && home.max.x <= grating.x1 && home.min.z >= grating.y0 && home.max.z <= grating.y1);
near(grate.state().radius, rules.hand.auto);
assert.equal(m.canThrow, false);

function crossing(pace, crouch = false) {
  const quiet = crouch || pace === 'sneak', speed = rules.player[quiet ? 'sneak' : pace];
  const p = pathTo([55,8.5]), start = Math.ceil(p.arrive/per)*per + 2*per;
  const stride = Math.round(2.6 * hz / speed);
  const dx = (m.x-p.at[0])/2.6, dz = (m.z-p.at[1])/2.6;
  look(p, p.arrive, p.at, [m.x,m.z], per, -.6);
  // Cross the stamped area twice in less than six seconds. Return for
  // a fresh pass after the cooldown. Only the first and third can ring.
  for (const [at, sign] of [[start,1], [start+stride,-1], [start+8*hz,1]]) {
    p.moves.push([at, at+stride, dx*sign, dz*sign, pace]);
  }
  p.end = start+8*hz+stride+hz;
  const sequence = program(p);
  if (crouch) for (const a of sequence.slice(start)) a.crouch = true;
  const s = openSession({ map, nav, rules, sim, body, seed: 32, source: { read: v => sequence[v.steps] } });
  const n = s.night, directions = makeDirections(nav, sim, body), impacts = [], shakes = [];
  s.onStep(sounds => {
    for (const e of sounds) if (e.thing === m.code) {
      assert.deepEqual([e.what,e.kind,e.x,e.z], ['knocked','auto',m.x,m.z]);
      impacts.push(n.t);
    }
  });
  grate.reset();
  near(grate.state().lift, 0);
  let first = null, previous = 0, peak = 0;
  while (!s.over && b.steps < p.end) {
    s.step();
    grate.step(n.nmDone);
    if (b.steps < start) continue;
    if (b.steps === start) {
      near(distance(), 2.6);
      assert.match(dispatch(s,b,directions(b,n),'X').text, /Loose grate ahead.*Half tilt/);
    }
    if (b.steps === start+1 && quiet) assert(!directions(b,n).grateAhead);
    if (distance() <= m.knock && first === null) first = b.steps;
    if (b.steps === start+stride || b.steps === start+8*hz+stride) near(distance(), 0);
    if (b.steps === start+2*stride) near(distance(), 2.6);
    if (n.nmDone[m.i] > n.t) assert(!directions(b,n).grateAhead);
    assert.notEqual(body.takeable(), m.i);
    things.show(s, b.steps/hz);
    const lift = grate.state().lift;
    assert(lift >= 0 && lift < .082);
    if (lift && !previous) shakes.push(b.steps);
    if (lift) {
      assert(impacts.length > 0);
      const pose = new Box3().setFromObject(bars, true);
      assert(pose.min.y >= 0 && pose.max.y > home.max.y);
      grate.show(1);
      near(grate.state().lift, lift);
    }
    previous = lift;
    peak = Math.max(lift, peak);
  }
  assert.equal(b.steps, p.end);
  near(grate.state().lift, 0);
  assert(first > start);
  if (quiet) assert.deepEqual([impacts,shakes,peak], [[],[],0]);
  else {
    assert.equal(shakes.length, 2);
    assert.equal(impacts.length, 2);
    near(impacts[1] - impacts[0], 8);
    assert(shakes[0] >= first && shakes[0] < first + per);
    assert(peak > .05);
  }
  return { pace, crouch, impacts, peak };
}
for (const [pace,crouch] of [['walk'],['sneak'],['run'],['run',true]]) console.log('N11',crossing(pace,crouch));
