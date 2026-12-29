// Walk to each display from Security. Check the foot contact, rule sound,
// playback cue and moving geometry from the same night, then retry it.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Texture, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, world, nav, sim, map, rules, pathTo, program, look } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';
import { takeCanvases } from '../src/world/gallery-hang.js';

const near = (a,b) => assert(Math.abs(a-b)<1e-5, a+' != '+b);
const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/paintings.glb')).buffer, '');
const metal = scene.getObjectByName('paintings_metal').geometry;
const plaster = scene.getObjectByName('paintings_plaster').geometry;
// loadRooms restores the builder's upward V before splitting the mesh.
for (const a of [plaster.attributes.uv, plaster.attributes.uv1])
  for (let k=0; k<a.count; k++) a.setY(k, 1-a.getY(k));
const count = plaster.index.count, cast = metal.index.count;
const pictures = takeCanvases(plaster);
assert(pictures, 'gallery panels missing from the installed room');
assert.equal(pictures.index.count, 25*6);
assert.equal(count-plaster.index.count, pictures.index.count);
assert.equal(pictures.attributes.uv1.count, 100);
const { normal, uv, position } = pictures.attributes;
const cells = new Set();
for (let i=0; i<100; i+=4) {
  const cell = k => Math.floor(uv.getX(k)*5)+5*Math.floor(uv.getY(k)*5);
  cells.add(cell(i));
  for (let k=i+1; k<i+4; k++) {
    assert.equal(cell(k), cell(i));
    const up = position.getY(k)-position.getY(i);
    const right = (position.getX(k)-position.getX(i))*normal.getZ(i) -
      (position.getZ(k)-position.getZ(i))*normal.getX(i);
    if (up) assert(up*(uv.getY(k)-uv.getY(i)) > 0);
    if (right) assert(right*(uv.getX(k)-uv.getX(i)) > 0);
  }
}
assert.equal(cells.size, 25);
assert.equal(takeCanvases(plaster), null);
assert.equal(count-plaster.index.count, pictures.index.count);

const finished = ['paintings'], own = ownThings(JSON.parse(read('data/rooms.json')),finished,map,rules.stage.switchAt);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body, map, nav, rules, own, finished, portrait:new Texture(), coverMeshes:{ paintings:metal } });
const b = body.state, gallery = things.gallery, curtain = things.coverDoors.get(body.hides.find(h => h.code === 'H19').i);
assert(curtain && things.physicalCover(curtain.i));
assert.equal(cast-metal.index.count,320*3);
assert.equal(things.covers().find(h=>h.code==='H19').pieces,0);
const stand = gallery.byCode.N24.mesh, canvas = stand.getObjectByName('The Night Keeper');
assert(canvas && gallery.byCode.N24.state().painted);
const seen = new Set();
for (const [code, at, x] of [['N24',[43.8,32.5],43.8],['N25',[49.4,32.3],49.5],
  ['N25',[51.3,32.3],51.3],['N25',[53.2,32.2],53]]) {
  const m = body.makers.find(q => q.code === code), easel = code === 'N24';
  const dz = easel ? -1 : 1;
  assert(!m.canThrow);
  for (const pace of ['run','sneak','walk']) {
    const p = pathTo(at), start = p.arrive+per;
    const duration = Math.round(1.8*hz/rules.player[pace]);
    look(p,p.arrive,at,[x,m.z],per,-.34);
    // Return to the same patch after the general clatter cooldown.
    const second = start+2*duration+hz*7;
    for (const t of [start,second])
      p.moves.push([t,t+duration,0,dz,pace],[t+duration,t+2*duration,0,-dz,pace]);
    p.end = second+2*duration+hz;
    const tape = program(p), hits = [];
    const s = openSession({ sim, nav, map, rules, body, seed:9, source:{ read:v=>tape[v.steps] } });
    s.onStep(events => {
      for (const e of events.filter(e => e.thing === code)) {
        near(e.x,x); near(e.z,m.z);
        assert.equal(e.kind,'clatter');
        const [noise] = s.night.sounds.filter(q => q.loud && q.byPlayer && !q.what);
        assert(noise && Math.hypot(nav.x[noise.node]-x,nav.y[noise.node]-m.z)<.65);
        if (!easel) seen.add(noise.node);
        hits.push(e.what);
      }
    });
    gallery.reset();
    const initial = gallery.state();
    assert(!initial.N24.tip && !initial.N24.roll && !initial.N25.angles.some(Boolean) && !initial.N25.cords.some(Boolean));
    let moving = false;
    while (!s.over && b.steps < p.end) {
      s.step();
      gallery.step(s.night.nmDone);
      if (b.steps < p.arrive || (b.steps > start+duration+75 && b.steps < p.end)) continue;
      things.show(s,b.steps/hz);
      assert.equal(things.as(m.i),'gallery');
      assert(!api.copyAt(code).shown && !things.boxes.makers.instanceMatrix.array[16*m.i]);
      assert(curtain.state().hung);
      if (b.steps === p.arrive) { near(b.x,at[0]); near(b.z,at[1]); }
      if (b.steps === start+duration) {
        if (easel && pace === 'sneak') assert(b.z > m.z+.2);
        else if (!easel) assert(b.z < m.z-.3);
        assert(Math.abs(b.z-m.z)<.55);
      }
      const state = gallery.state(), angle = easel ? state.N24.tip : Math.abs(state.N25.angles[0]);
      if (angle > 0 && angle < Math.PI/2) moving = true;
      if (easel && state.N24.tip > 0)
        assert(new Box3().setFromObject(stand,true).min.y > -.0001, 'easel through floor');
    }
    assert.equal(b.steps,p.end);
    assert.deepEqual(hits, pace==='sneak' ? [] : ['knocked']);
    assert.equal(moving,pace !== 'sneak');
    const end = gallery.state();
    if (!hits.length) assert.deepEqual(end,initial);
    else if (easel) {
      near(end.N24.tip,Math.PI/2); near(end.N24.roll,Math.PI/2);
      near(canvas.getWorldDirection(new Vector3()).y,1);
      assert.deepEqual(end.N25,initial.N25);
    } else {
      for (const angle of end.N25.angles) near(Math.abs(angle),Math.PI/2);
      assert.deepEqual(end.N25.cords,[1,1]);
      assert.deepEqual(end.N24,initial.N24);
    }
  }
}
assert.equal(seen.size,3);
console.log('Paintings: 25 unique pictures, face-up landing, three rope contacts, distinct hunter targets, walk/run clatters, quiet passes and reset passed.');
