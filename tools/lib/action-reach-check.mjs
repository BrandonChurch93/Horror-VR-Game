// R419. Real hand input, body and night, simulated controller frames only.
// node tools/lib/action-reach-check.mjs <unused-name> [--previous] [--tracking]
// Default: require the current pose. --previous must reproduce the old fault.
// --tracking: replace the crossings with temporary loss and return of poses
// while the gamepad remains connected. No duplicate or delayed press allowed.
// --tracking --between --previous: measure a press halfway to the next
// body step on the old game. On the correction omit --previous. A tap counts at
// press time, a grip additionally requires a hand at consumption. Releasing an
// ignored grip must not throw anything. A fresh valid grip must work once.
// --between without --tracking tests moving across reach between the two reads.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {createServer} from 'vite';
import {Group, Scene, Vector3} from 'three';
import {makeBody} from '../../src/game/body.js';
import {byHandOf, atEdgeOf, wordsOf} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';
import {Clock, BODY_DT, BODY_PER_RULE} from '../../src/core/time.js';
import {loadWorld} from './world-node.mjs';

const {values:{previous,tracking,between},positionals} = parseArgs({
  options:{previous:{type:'boolean',default:false},tracking:{type:'boolean',default:false},
    between:{type:'boolean',default:false}},
  allowPositionals:true
});
assert(positionals.length === 1 && /^[a-zA-Z0-9-]+$/.test(positionals[0]));
const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trimEnd();
assert(!git('status','--porcelain','--','src','config','data'), 'Use clean game inputs');
const report = {build:git('rev-parse','HEAD'), seed:1, previous, tracking, rows:[]};
const actions = tracking ? ['dropNear','dropFar','absent','backNear','backFar'] :
  ['inside','outside','enter','leave'];
if (between) { report.between = true; if (tracking) actions.push('inside','outside'); }
const within = (reading,radius) => reading.distance !== null && reading.distance <= radius;
const read = p => JSON.parse(readFileSync(p,'utf8'));
const map = read('data/map.json'), rules = read('config/rules.json');
const world = loadWorld('data',{losTable:false,keep:1500}), {nav,sight} = world;
const free = new Uint8Array(readFileSync('data/free.u8')), sim = createSim(world);
const body = makeBody({map,rules,nav,sight,free});
// Copy the original coordinates: after a successful pickup the maker moves.
const targets = [
  ...body.switches.map(s => ({...s,kind:'switch',code:'switch-' + (s.i+1)})),
  ...body.makers.filter(m => m.kind === 'lure' || m.canThrow)
    .map(m => ({...m,kind:m.canThrow ? 'pickup' : 'lure'}))
];
const counts = {switch:16,lure:2,pickup:9};
for (const [kind,n] of Object.entries(counts)) assert.equal(targets.filter(o => o.kind === kind).length,n);
const server = await createServer({configFile:false,publicDir:false,appType:'custom',
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
try {
  const [{XR,handReach},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix}] =
    await Promise.all(['numbers','way','hands','input','body','fix'].map(n => server.ssrLoadModule('/src/xr/'+n+'.js')));
  const hook = readFileSync('src/xr/index.js','utf8').includes('hands.noThingAt(');
  assert.equal(XR.hand.reach,.35);
  function run(o,hand,action) {
    const pickup = o.kind === 'pickup', radius = pickup ? handReach(o.take,rules.hand.use) : XR.hand.reach;
    XR.hands.light = hand === 'left' ? 'right' : 'left';
    const rig = new Group(), scene = new Scene();
    const game = {body,live:rules,tablet:{group:new Group()},things:{group:new Group()}};
    scene.add(rig,game.tablet.group);
    const r = makeRig({free,sight,grid:nav,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input = makeInput(), hands = makeHands({rig,game}), fix = makeFix({scene,game});
    const way = makeWay({scene,game,lookOut:()=>{throw Error('unexpected hiding exit');}});
    if (hook) hands.noThingAt(f => f.kind === 'hide' && way.absent(f.o,!!f.open));
    const source = makeSource({body:r,input,hands,fix,way});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const session = game.session = openSession({sim,nav,map,rules,seed:report.seed,body,source});
    const b = body.state;
    // Arrange the test at a walkable navigation node. No scripted focus or action.
    assert(body.put(nav.x[o.node],nav.y[o.node],o.x,o.z));
    const dx = b.x-o.x, dz = b.z-o.z, size = Math.hypot(dx,dz);
    const at = dist => [o.x+(size ? dx/size : 1)*dist,1.05,o.z+(size ? dz/size : 0)*dist];
    const inside = at(radius-.001), outside = at(radius+.001);
    const far = action === 'outside' || action.endsWith('Far');
    const start = action === 'enter' || far ? outside : inside;
    const end = action === 'leave' || far ? outside : inside;
    const absent = action === 'absent';
    const wasTracked = !absent && !action.startsWith('back');
    const isTracked = !absent && !action.startsWith('drop');
    r.setHead(0,rules.hand.eye,0,0,0); r.place(b.x,b.z,b.yaw);
    function updateRig() {
      rig.position.set(r.state.rx,r.state.ry,r.state.rz);
      rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true);
    }
    updateRig();
    const controllers = ['left','right'].map(handedness => {
      const pose = {transform:{position:new Vector3(),orientation:{x:0,y:0,z:0,w:1}}};
      return {handedness,targetRaySpace:pose,gripSpace:pose,gamepad:{
        axes:[0,0,0,0],buttons:Array.from({length:6},()=>({pressed:false,value:0}))
      }};
    });
    const c = controllers.find(x => x.handedness === hand);
    const clock = new Clock();
    function frame(point,down,tracked=true,half=0) {
      const dt = half ? BODY_DT/2 : BODY_DT;
      c.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...point)));
      Object.assign(c.gamepad.buttons[pickup ? 1 : 0],{pressed:down,value:Number(down)});
      const getPose = p => !tracked && (p===c.targetRaySpace || p===c.gripSpace) ? null : p;
      const wish = input.read({inputSources:controllers},{getPose},{},dt);
      assert.equal(wish.pads.left,c.gamepad);
      assert.equal(!!wish.hands.left,tracked); assert(wish.hands.right);
      assert.equal(pickup ? wish.grab : wish.use,down);
      hands.rest(wish,null);
      const before = source.asked, n = clock.feed(dt,()=>{ session.step(); r.after(b,false); updateRig(); });
      assert.equal(n,half === 1 ? 0 : 1);
      assert.equal(source.asked-before,n);
      hands.frame(wish,true,null);
      way.frame({presenting:true,dt,head:[r.state.hx,r.state.hz],b});
      assert.equal(b.phase,'free'); assert(!session.over && !way.holds());
      if (half === 1) {
        const p = hands.state.hand;
        if (tracked) assert(new Vector3(...p).distanceTo(new Vector3(...point)) < 1e-8);
        else assert.equal(p,null);
        assert(down && b.holding < 0);
        return {tracked,distance:p ? Math.hypot(p[0]-o.x,p[2]-o.z) : null,
          pending:pickup ? wish.fresh.closed : wish.fresh.use,steps:n};
      }
      assert(!source.last.throw && !source.thrown, 'Unexpected throw during reach test');
      const pos = source.last.hand;
      for (const p of [pos,hands.state.hand]) {
        if (tracked) assert(new Vector3(...p).distanceTo(new Vector3(...point)) < 1e-8);
        else assert.equal(p,null);
      }
      if (!pickup) { assert.equal(b.focus?.kind,o.kind); assert.equal(b.focus.i,o.i); }
      return {distance:pos ? Math.hypot(pos[0]-o.x,pos[2]-o.z) : null,grab:!!source.last.grab,
        use:!!source.last.use,holding:b.holding};
    }
    frame(start,false,!absent);
    const ready = frame(start,false,wasTracked);
    assert(!ready.use && !ready.grab && ready.holding < 0);
    // At a pickup ensure no OTHER object's reach can enable the grip by mistake.
    if (pickup) for (const m of body.makers) if (m.canThrow && m.i !== o.i) {
      for (const p of [start,end]) assert(Math.hypot(m.x-p[0],m.z-p[2]) > handReach(m.take,rules.hand.use));
    }
    assert.equal(pickup ? hands.nearThrowable() : hands.nearFocus(b),within(ready,radius));
    // One extra controller read with no body step: the edge is captured then.
    // The trigger is up again at consumption; the grip stays closed.
    const edge = between ? frame(start,true,wasTracked,1) : null;
    if (between) {
      assert.equal(edge.pending,true);
      assert.equal(edge.distance===null,ready.distance===null);
      if (edge.tracked) assert(Math.abs(edge.distance-ready.distance)<1e-8);
      assert.equal(within(edge,radius),within(ready,radius));
    }
    const press = between ? frame(end,pickup,isTracked,2) : frame(end,true,isTracked);
    const accepted = pickup ? press.grab : press.use;
    assert(!(pickup ? press.use : press.grab));
    assert.equal(press.holding,pickup && accepted ? o.i : -1);
    // Trigger: tap for one frame. Grip: close once and keep closed; no throw.
    // session.step consumes the opening state BEFORE the first body step.
    // The next rules update consumes this press before step BODY_PER_RULE+1.
    while (b.steps <= BODY_PER_RULE) {
      const next = frame(end,pickup);
      assert(!next.use && !next.grab); assert.equal(next.holding,press.holding);
    }
    assert.equal(session.inputs.length,2);
    const [opening,intent] = session.inputs;
    assert.equal(opening.sw,-1); assert.deepEqual(opening.lures,[]);
    assert.equal(intent.sw,accepted && o.kind === 'switch' ? o.i : -1);
    assert.deepEqual(intent.lures,accepted && o.kind === 'lure' ? [o.i] : []);
    assert.deepEqual(intent.throws,[]); assert.equal(intent.hide,-1);
    const lit = session.roomIds.filter((id,i) => session.night.roomLit[i]);
    assert.deepEqual(lit,accepted && o.kind === 'switch' ? [o.room] : []);
    const sounds = session.sounds.filter(e => ['light on','lure starts'].includes(e.what))
      .map(e => e.thing ?? e.room);
    assert.deepEqual(sounds,!accepted || pickup ? [] : [o.kind === 'lure' ? o.code : o.room]);
    for (const x of [ready,press]) {
      if (x.distance !== null) assert(Math.abs(Math.abs(x.distance-radius)-.001) < 1e-8);
    }
    const result={sw:intent.sw,lures:intent.lures,lit,sounds,holding:b.holding};
    const was=within(ready,radius),now=within(press,radius);
    const wanted=between ? within(edge,radius) && (!pickup || isTracked) : now;
    const after={};
    if (between && pickup) {
      if (!accepted) {
        // The held return above did not grab. Release empty-handed. The next
        // deliberate close, with the hand in reach on both reads, must work.
        const release=frame(inside,false);
        assert(!release.use && !release.grab && release.holding<0);
        after.retry=frame(inside,true);
        assert(after.retry.grab && !after.retry.use && after.retry.holding===o.i);
      }
      // A lost pose must not drop an already held object or manufacture a throw.
      after.lost=frame(inside,true,false);
      after.back=frame(inside,true);
      for (const x of [after.lost,after.back]) {
        assert(!x.use && !x.grab);assert.equal(x.holding,o.i);
      }
      assert.equal(after.lost.distance,null);assert(within(after.back,radius));
      assert(session.inputs.every(s=>!s.throws.length));
    }
    return {code:o.code,kind:o.kind,hand,action,radius,ready,press,accepted,
      ...(between ? {edge,after} : {}),was,now,wanted,result};
  }
  for (const o of targets) for (const hand of ['left','right']) {
    for (const action of actions) {
      try { report.rows.push(run(o,hand,action)); }
      catch (error) { console.error({code:o.code,hand,action}); throw error; }
    }
  }
  for (const [kind,n] of Object.entries(counts)) for (const action of actions) {
    const rows = report.rows.filter(r => r.kind === kind && r.action === action);
    assert.equal(rows.length,n*2);
    console.log(kind,action,rows.filter(r => r.accepted).length,'accepted of',rows.length);
  }
  const misses = report.rows.filter(r => r.now !== r.accepted);
  const crossed = report.rows.filter(r => r.was !== r.now);
  console.log(between ? 'Buffered press and consumption pose differ:' : 'Current pose mismatches:',misses.length,'of',crossed.length,
    tracking ? 'reach changes from tracking;' : 'crossings;',report.rows.length-crossed.length,
    'unchanged-reach controls. No headset, graphics or audio output tested.');
  if (between) {
    const n=report.rows.filter(r=>r.wanted!==r.accepted).length;
    const pickups=report.rows.filter(r=>r.kind==='pickup');
    assert.equal(pickups.filter(r=>r.after.retry).length,pickups.filter(r=>!r.accepted).length);
    console.log('Press-time rule mismatches:',n,'of',report.rows.length,
      'rows. Fresh pickups:',pickups.filter(r=>r.after.retry).length,
      'holds across loss and return:',pickups.length);
    if (tracking && previous) {
      const mismatches=report.rows.filter(r=>r.wanted!==r.accepted);
      assert.equal(mismatches.length,counts.pickup*2);
      assert(mismatches.every(r=>r.kind==='pickup' && r.action==='dropNear' && r.accepted));
    }
  }
  mkdirSync('out/work',{recursive:true});
  writeFileSync('out/work/action-reach-'+positionals[0]+'.json',JSON.stringify(report)+'\n',{flag:'wx'});
  assert.equal(crossed.length,targets.length*4);
  assert.equal(report.rows.filter(r => r.accepted !== (previous ? r.was : r.wanted)).length,0,
    previous ? 'Did not reproduce the original pose behaviour' : 'An action disagrees with its press or lacks a pickup hand');
} finally { await server.close(); }
