// From the Security office, approach both objects, then cross the
// same spot after the general clatter cooldown. No forced positions.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, active, world, nav, sim, map, rules, pathTo, program } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';

const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/storage.glb')).buffer, '');
const wood = scene.getObjectByName('storage_wood').geometry, initial = wood.index.count;
const sheets = scene.getObjectByName('storage_plaster').geometry, plaster = sheets.index.count;
const finished = ['storage'], own = ownThings(JSON.parse(read('data/rooms.json')),finished,map,rules.stage.switchAt);
const body = makeBody({ nav,map,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body,map,nav,rules,own,finished,coverMeshes:{ storage:wood, sheets } });
const { storage } = things, b = body.state;
const door = things.coverDoors.get(body.hides.find(h=>h.code==='H3').i);
assert(door && things.physicalCover(door.i));
assert.equal(initial-wood.index.count,64*3);
const drape = things.coverDoors.get(body.hides.find(h=>h.code==='H4').i);
assert(drape && things.physicalCover(drape.i));
assert.equal(plaster-sheets.index.count,72*3);
assert.equal(things.coverDoors.size,2);
for (const f of map.furn.filter(f=>f.room==='storage' && f.kind==='sheet')) {
  // Every triangle on every figure survives removal of the fixed swag.
  const p = sheets.attributes.position;
  const near = i => Math.hypot(p.getX(i)-f.cx,p.getZ(i)-f.cy) < f.r+.01 && p.getY(i) < f.h+.01;
  let kept = 0;
  for (let i=0; i<sheets.index.count; i+=3)
    if ([0,1,2].every(k=>near(sheets.index.getX(i+k)))) kept++;
  assert.equal(kept,192,f.id);
}
const atRest = storage.state();
assert(atRest.N5.angles.every(a=>a<0) && !atRest.N4.pieces);

for (const [code,at] of [['N4',[22.1,5.5]],['N5',[18.8,7.8]]]) {
  const m = body.makers.find(o=>o.code===code), display = storage.byCode[code];
  const chest = code==='N4', q = nav.noise[m.i];
  assert(!m.canThrow && m.tall===display.tall);
  for (const pace of ['sneak','run','walk','awake']) {
    const p = pathTo(at), live = pace==='awake';
    const start = live ? active : p.arrive+per, mode = live ? 'walk' : pace;
    const step = Math.round(1.8*hz/rules.player[mode]);
    const again = start+2*step+7*hz;
    for (const t of live ? [start] : [start,again])
      p.moves.push([t,t+step,0,-1,mode],[t+step,t+2*step,0,1,mode]);
    p.end = live ? start+3*hz : again+2*step+hz;
    const tape = program(p), hits = [];
    const s = openSession({ sim,nav,map,rules,body,seed:1,source:{read:v=>tape[v.steps]} });
    storage.reset();
    assert.deepEqual(storage.state(),atRest);
    assert(!m.broken);
    s.onStep(events => {
      for (const e of events.filter(a=>a.thing===code)) {
        assert.deepEqual([e.what,e.kind,e.x,e.z],['knocked',q.kind,q.x,q.y]);
        const sounds = s.night.sounds.filter(y=>y.loud && y.byPlayer && !y.what);
        assert.deepEqual(sounds.map(y=>[y.node,y.r]),[[q.node,rules.noise[q.reach]]]);
        if (live) assert.equal(s.night.C.find(c=>c.id==='listener').last,q.node);
        hits.push(e.what);
      }
    });
    let tipped = false;
    while (!s.over && b.steps<p.end) {
      s.step();
      storage.step(s.night.nmDone);
      if (b.steps<start || (b.steps>start+step+60 && b.steps<p.end)) continue;
      things.show(s,b.steps/hz);
      assert(!door.state().locked);
      assert.equal(things.as(m.i),'storage');
      assert(!api.copyAt(code).shown && !things.boxes.makers.instanceMatrix.array[16*m.i]);
      if (chest) assert(!api.copyAt(code+'/broken').shown);
      if (b.steps===start) assert(Math.hypot(b.x-at[0],b.z-at[1])<1e-6);
      if (b.steps===start+step && mode==='sneak') assert(b.z>m.z+.25 && b.z<m.z+.56);
      const state = display.state();
      if (state.angles.some(a=>a>0 && a<Math.PI/2)) {
        tipped = true;
        assert(new Box3().setFromObject(display.mesh,true).min.y>-.0001);
      }
    }
    const quiet = mode==='sneak';
    assert.deepEqual(hits,quiet ? [] : ['knocked']);
    if (live) {
      assert.equal(s.night.result.caughtBy,'listener');
      continue;
    }
    assert.equal(b.steps,p.end);
    assert.equal(m.broken,chest && !quiet);
    assert.equal(tipped,!quiet);
    if (quiet) assert.deepEqual(storage.state(),atRest);
    else {
      assert(display.state().angles.every(a=>Math.abs(a-Math.PI/2)<1e-7));
      assert.equal(things.drawn(m.i),chest ? 'broken' : 'fallen');
      if (chest) assert.equal(things.pieces(m.i).count,33);
      assert(new Box3().setFromObject(display.mesh,true).min.y>-.0001);
    }
  }
}
console.log('Storage: five figures, both covers, quiet contact, single impact, shatter, clatter, Listener targets, two catches and retry reset passed.');
