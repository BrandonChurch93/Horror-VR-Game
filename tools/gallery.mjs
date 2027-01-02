// Walk to each display from Security. Check the foot contact, rule sound,
// playback cue and moving geometry from the same night, then retry it.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Matrix4, Texture, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, active, world, nav, sim, map, rules, pathTo, program, look } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { ownThings } from '../src/game/own.js';
import { openSession } from '../src/game/session.js';
import { takeCanvases } from '../src/world/gallery-hang.js';
import { brushDistance } from '../src/core/display-contact.js';

const near = (a,b) => assert(Math.abs(a-b)<1e-5, a+' != '+b);
const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/paintings.glb')).buffer, '');
const metal = scene.getObjectByName('paintings_metal').geometry;
const wood = scene.getObjectByName('paintings_wood').geometry, boards = wood.index.count;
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
const things = api.buildThings({ body, map, nav, rules, own, finished, portrait:new Texture(),
  coverMeshes:{ paintings:metal, confessional:wood } });
const b = body.state, gallery = things.gallery, curtain = things.coverDoors.get(body.hides.find(h => h.code === 'H19').i);
const booth = things.coverDoors.get(body.hides.find(h => h.code === 'H20').i);
assert(booth && things.physicalCover(booth.i));
assert.equal(boards-wood.index.count,70*3);
assert(curtain && things.physicalCover(curtain.i));
assert.equal(cast-metal.index.count,320*3);
assert.equal(things.covers().find(h=>h.code==='H19').pieces,0);
const stand = gallery.byCode.N24.mesh, canvas = stand.getObjectByName('The Night Keeper');
assert(canvas && gallery.byCode.N24.state().painted);
// Sample the actual strip edges, not an ideal line between door centres.
// The wall, portrait feet and the full rope span must all clear the player.
const stripe = things.group.getObjectByName('Paintings · arch inlay');
assert(stripe && !stripe.castShadow);
const paint = stripe.geometry.attributes, spans = stripe.userData.parts;
assert.equal(spans.length, 5);
const displays = body.makers.filter(m => ['N24', 'N25'].includes(m.code));
for (const { start, end } of spans) {
  for (let j = start; j < end; j++) {
    const point = i => new Vector3().fromBufferAttribute(paint.position, i).add(stripe.position);
    const v = point(j);
    near(v.y, .004);
    near(paint.normal.getY(j), 1);
    if (j < start+2) { near(v.z, 30.18); continue; }
    if (j >= end-2) near(v.x, 40.18);
    const a = point(j-2), length = a.distanceTo(v);
    assert(length > 0 && body.walkable(a.x, a.z, v.x, v.z));
    const steps = Math.ceil(length / nav.res);
    for (let t = 0; t <= steps; t++) {
      const { x, z } = a.clone().lerp(v, t / steps);
      for (const m of displays) assert(brushDistance(m, x, z) > m.knock + nav.res, m.code + ' intersects stripe');
    }
  }
}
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
      assert(booth.state().locked);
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

// A quiet approach and a bump end up on the same side of the table.
// Leave the Listener's patrol alone. Compare the same pickup and turn
// with and without the second click after the hunter has woken.
const glasses = body.makers.find(q => q.code==='N26');
const load = things.group.getObjectByName('N26 · reception salver');
const bowls = load.getObjectByName('N26 · cut glass').parent;
const chips = things.group.getObjectByName('N26 · shattered coupes');
const held = things.group.getObjectByName('held thing');
const eq = assert.deepStrictEqual, toss = active+3*hz;
function standing() {
  assert(bowls.visible && !chips.visible && load.parent===things.group);
  assert(!glasses.broken && !glasses.air && !glasses.moved && !things.hand());
  eq(things.pieces(glasses.i),null);
  eq(load.position.toArray(),[43.4,.9,39.25]);
  near(new Box3().setFromObject(load,true).min.y,.9);
  near(glasses.gripHeight,.286);
  near(glasses.support(43.4,38.89),0);
  near(glasses.support(43.4,38.91),.9);
}
function settled(y) {
  assert(chips.visible && !bowls.visible && !glasses.air && glasses.broken);
  assert.equal(body.takeable(),-1);
  eq([things.pieces(glasses.i).as,chips.count],['stemware',36]);
  near(chips.position.y,y);
  near(load.position.y,y);
  const matrix = new Matrix4(), position = new Vector3();
  let floor=0;
  for(let i=0; i<chips.count; i++) {
    chips.getMatrixAt(i,matrix);
    position.setFromMatrixPosition(matrix).add(chips.position);
    const h = glasses.support(position.x,position.z);
    assert(position.y>h && position.y<h+.04,'floating or buried glass');
    if (!h) floor++;
  }
  if (y) assert(floor>0 && floor<chips.count,'chips should spill over the edge');
  else eq(floor,chips.count);
}
for (const mode of ['bump','drop','throw','hold','quiet']) {
  const p = pathTo([43.4,38]), events = [], start=p.arrive+per;
  const cross = mode==='throw' || mode==='hold';
  look(p,p.arrive,p.at,[43.4,39.25],per,-.35);
  p.moves.push([start,start+33,0,1,mode==='bump'?'walk':'sneak']);
  p.end = cross ? toss+17*hz : start+3*hz;
  p.off = 15*hz;
  const grip=start+50;
  if (cross || mode==='drop') p.actions.push([grip,'grab']);
  if (cross) look(p,active-hz,[43.4,38.55],[56,37.2],hz,.16);
  if (mode==='throw') p.actions.push([toss,'throw']);
  const tape = program(p);
  if(mode==='drop') {
    const hand = [43.4,1.35,39.25], held = [hand[0],hand[1]-glasses.gripHeight,hand[2]];
    Object.assign(tape[grip],{hand,held,want:glasses.i});
    Object.assign(tape[grip+1],{hand,held,throw:{dir:[0,-1,0],speed:0}});
  }
  const s = openSession({sim,nav,map,rules,body,seed:mode==='quiet'?1912:1,source:{read:q=>tape[q.steps]}});
  const n=s.night, listener=n.C.find(c => c.id==='listener');
  let searched=false, airborne=false;
  s.onStep(cues => {
    for(const e of cues.filter(e=>e.thing==='N26')) {
      events.push([e.what,e.kind]);
      eq([e.x,e.z],[+glasses.x.toFixed(2),+glasses.z.toFixed(2)]);
      if (cross) {
        const [x,z]=n.posOf({node:listener.last});
        eq([listener.mode,listener.ep?.player],['hunt',false]);
        assert(Math.hypot(x-glasses.x,z-glasses.z)<1);
        assert(Math.hypot(x-b.x,z-b.z)>7);
      }
    }
    if (cross && listener.mode==='search' && listener.ep?.player===false) searched=true;
  });
  gallery.reset();
  while (!s.over && b.steps<p.end) {
    s.step();
    gallery.step(n.nmDone);
    if (b.steps<start || (b.steps>grip+1 && b.steps<toss && cross) || b.steps>toss+100 && b.steps<p.end) continue;
    things.show(s,b.steps/hz);
    assert(!booth.state().locked && !curtain.state().hung);
    assert.equal(things.as(glasses.i),'glasses');
    assert(!api.copyAt('N26').shown && !api.copyAt('N26/broken').shown);
    assert(!things.boxes.makers.instanceMatrix.array[16*glasses.i]);
    if (b.steps===start) standing();
    if (b.steps===grip && mode!=='bump') eq([b.offer,b.prompt],[glasses.i,'Click: take glasses']);
    if (b.holding===glasses.i) {
      eq([things.hand().carries,b.prompt],['N26','Click: throw glasses']);
      assert(load.parent===held && bowls.visible && !held.instanceMatrix.array[0]);
      const at=load.getWorldPosition(new Vector3());
      near(at.x,glasses.x); near(at.y,glasses.y); near(at.z,glasses.z);
      if (mode==='drop') near(at.y+glasses.gripHeight,1.35);
    }
    if (glasses.air) {
      airborne=true;
      assert(bowls.visible && !chips.visible && !things.hand() && load.parent===things.group);
    }
  }
  eq(b.steps,p.end);
  eq(airborne,mode==='throw' || mode==='drop');
  eq(searched,mode==='throw');
  if (cross) eq(listener.mode,'patrol');
  if (mode==='hold' || mode==='quiet') {
    eq(events,[]);
    if(mode==='quiet') standing();
    else eq(b.holding,glasses.i);
  } else {
    eq(events,[[mode==='bump'?'knocked':'landed','shatter']]);
    settled(mode==='throw'?0:.9);
  }
}
console.log('Paintings: 25 pictures, easel, rope contacts, curtain and confessional availability, glass pickup, bump, drop, throw, Listener search, quiet pass and reset passed.');
