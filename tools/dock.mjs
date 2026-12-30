// Approach from Security with normal movement. Use one set of game
// objects across sessions, as on a retry after the Listener catches up.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Raycaster, Scene, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { XR } from '../src/xr/numbers.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { hz, per, world, nav, sim, map, rules, pathTo, program, look } from './lib/listener-walk.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { ownThings } from '../src/game/own.js';
import { brushDistance } from '../src/core/display-contact.js';

const { api } = await engine(true);
const finished = ['dock'], own = ownThings(JSON.parse(read('data/rooms.json')),finished,map,rules.stage.switchAt);
const body = makeBody({ nav,map,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8')) });
const things = api.buildThings({ body,map,nav,rules,own,finished });
const { dock } = things, b = body.state;
const [jack,drum,crate] = ['N1','N2','N3'].map(code=>body.makers.find(m=>m.code===code));
const rest = dock.state();
// The player looks along the axle gap, then right into the lane.
// Include the original room and tyres, not just the new trim.
{
  const h = body.hides.find(h => h.code === 'H2');
  const { deliveryVan } = things;
  const van = things.group.getObjectByName('H2 · delivery van');
  assert(things.physicalCover(h.i) && !things.coverDoors.has(h.i));
  const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/dock.glb')).buffer, '');
  const eye = new Vector3(h.x,h.eye,h.z);
  const way = api.makeWay({ scene:new Scene(), game:{ body, things }, lookOut: o => Math.atan2(o.x-o.lx, o.z-o.lz) });
  scene.updateMatrixWorld(true);
  van.updateWorldMatrix(true,true);
  const meshes = [];
  scene.traverseVisible(m => { if (m.isMesh) meshes.push(m); });
  for (const seed of [1,9,1]) {
    const s = openSession({ sim,nav,map,rules,body,seed,source:{read:()=>null} });
    things.show(s,0);
    const shut = seed === 9;
    assert.deepEqual(deliveryVan.state(), { boarded:shut, detour:shut ? 'H1' : null });
    const targets = [...meshes];
    van.traverseVisible(m => { if (m.isMesh) targets.push(m); });
    const hit = (x,z) => {
      const to = new Vector3(x,h.eye,z).sub(eye);
      return new Raycaster(eye,to.clone().normalize(),0,to.length()).intersectObjects(targets,false)[0];
    };
    for (const x of [2.75,3.8,4.75]) assert.equal(!!hit(x,h.ez),shut,'opening at '+x);
    assert(!hit(6.5,h.z),'nose blocks the view along the dock');
    assert(hit(5.55,6.05),'front tyre missing');
    assert(hit(2.1,6.05),'back tyre missing');
  }
  const prior = XR.hands.light;
  for (const light of ['left','right']) for (const inside of [false,true]) {
    XR.hands.light = light;
    way.hide();
    const edge = way.edgeOf(h,inside?'out':'in');
    assert.equal(edge.kind,'take');
    const at = inside ? [4.15,.15,light==='left'?5.1:4.8] : [3.8,.5,6];
    assert(new Vector3(...edge.rest).distanceTo(new Vector3(...at))<1e-6);
    const b = inside ? { phase:'hidden', hidden:h.i } : { phase:'free', focus:{ kind:'hide',o:h,open:true } };
    const squeeze = closed => way.step(b,{left:{grip:at}},{grab:true,closed,at});
    assert(squeeze(true));
    assert(!squeeze(false),'grip left down toggles twice');
  }
  XR.hands.light = prior;
}
assert.deepEqual([jack.canThrow,drum.canThrow,crate.canThrow,crate.gripHeight],[false,false,true,.3]);
assert.equal(crate.support(8,9),.9);
assert.equal(crate.support(10.3,9.5),.9);
assert.equal(crate.support(10.3,9.1),0);
const shards = things.group.getObjectByName('N3 · shards and broken necks');
const bottles = things.group.getObjectByName('N3 · six empties');
assert.equal(bottles.userData.parts.filter(p=>p.piece==='bottle').length,6);
function start(p) {
  const tape = program(p), hits = [];
  const s = openSession({ sim,nav,map,rules,body,seed:1,source:{read:v=>tape[v.steps]} });
  dock.reset();
  things.show(s,0);
  assert.deepEqual(dock.state(),rest);
  assert(!shards.visible && bottles.visible && !crate.broken && !crate.moved);
  assert.deepEqual([crate.x,crate.y,crate.z],[11.3,0,8.5]);
  s.onStep(events=>{
    for (const e of events.filter(a=>['N1','N2','N3'].includes(a.thing))) {
      const loud = s.night.sounds.filter(y=>y.loud && (!y.what || y.what==='thrown'));
      assert.equal(loud.length,1);
      assert.equal(loud[0].byPlayer,e.what==='knocked');
      hits.push(e);
    }
  });
  return { hits, to(k,check) {
    while (!s.over && b.steps<k) {
      s.step();
      dock.step(s.night.nmDone);
      if (b.steps>=p.arrive) {
        things.show(s,b.steps/hz);
        check?.();
      }
    }
    assert.equal(b.steps,k);
    if (k===p.arrive) assert(Math.hypot(b.x-p.at[0],b.z-p.at[1])<1e-6);
    for (const m of [jack,drum,crate]) {
      assert.equal(things.as(m.i),m===crate?'bottles':'dock');
      assert(!api.copyAt(m.code)?.shown && !things.boxes.makers.instanceMatrix.array[16*m.i]);
    }
    assert(!api.copyAt('N3/broken').shown);
  }};
}
for (const [m,at,x,z,d] of [[jack,[9.3,5],0,1,1.68],[drum,[2.8,9.2],-1,0,2.4],[crate,[11.3,5],0,1,3.7]]) {
  for (const pace of ['sneak','walk','run']) {
    const p = pathTo(at), steps = Math.round(d*hz/rules.player[pace]);
    const enter = p.arrive+per, again = enter+2*steps+7*hz;
    for (const t of [enter,again]) p.moves.push([t,t+steps,x,z,pace],[t+steps,t+2*steps,-x,-z,pace]);
    p.end = again+2*steps+hz;
    const { hits,to } = start(p);
    to(p.arrive);
    let tipped = false;
    const monitor = () => {
      const part = dock.byCode[m.code];
      if (!part) return;
      const f = part.state();
      if (m===drum ? f.angle>0 && f.angle<Math.PI/2 : f.tiller<0 && f.tiller>-1.7) {
        assert(new Box3().setFromObject(part.mesh,true).min.y>-.0001);
        tipped = true;
      }
    };
    to(enter+steps,monitor);
    if (pace==='sneak') {
      const distance = brushDistance(m,b.x,b.z);
      assert(distance>0 && distance<m.knock);
    }
    to(p.end,monitor);
    if (pace==='sneak') {
      assert.deepEqual(hits,[]);
      assert.deepEqual(dock.state(),rest);
    } else {
      assert.deepEqual(hits.map(e=>[e.thing,e.what,e.kind]),[[m.code,'knocked',m.kind]]);
      if (m===crate) {
        assert(shards.visible && !bottles.visible && crate.broken);
        assert.equal(things.pieces(m.i).count,42);
      } else {
        assert(tipped && things.drawn(m.i)==='fallen');
        assert(new Box3().setFromObject(dock.byCode[m.code].mesh,true).min.y>-.0001);
      }
    }
  }
}

// A throw into the bench ends on its upper face; the necks past
// the edge reach the floor. Throw north instead and miss the bench.
for (const aim of [[11.3,10],[11.3,3]]) {
  const p = pathTo([11.3,5]), grab = p.arrive+Math.round(2.7*hz/rules.player.sneak);
  p.moves.push([p.arrive,grab,0,1,'sneak']);
  p.actions.push([grab,'grab'],[grab+hz,'throw']);
  look(p,grab+1,[11.3,7.7],aim);
  p.end = grab+3*hz;
  const { hits,to } = start(p);
  to(p.arrive);
  to(grab);
  assert.equal(b.prompt, 'Click: take bottles');
  to(grab+hz);
  assert.equal(b.holding,crate.i);
  assert.equal(b.prompt, 'Click: throw to distract');
  to(grab+hz+1);
  assert(crate.air && b.holding<0 && !crate.broken);
  to(p.end);
  assert(crate.broken && !bottles.visible && shards.visible && !crate.air);
  assert.deepEqual(hits.map(e=>[e.thing,e.what,e.kind,e.x,e.z]),
    [['N3','landed','shatter',+crate.x.toFixed(2),+crate.z.toFixed(2)]]);
  assert.equal(crate.y,aim[1]===10?.9:0);
  assert.deepEqual(things.pieces(crate.i).at,[crate.x,crate.y,crate.z]);
  const box = new Box3().setFromObject(shards,true);
  assert(box.min.y>-.0001 && box.min.y<.01);
  assert(box.max.y>crate.y && box.max.y<crate.y+.04);
}
console.log('Dock: van openings, both grips, boards, quiet contact, jack and drum, bottle pickup, falling glass and retry reset passed.');
