// Lead R425, H19. Scripted poses, real night and Three instance transforms, no pixels or headset.
// node tools/lib/curtain-motion-check.mjs <unused-tag> [--xr=<full-hash>] [--room=<full-hash>] [--stationary|--edges|--offsets|--stroke|--cadence|--take|--clearance]
// --stationary is a negative control: REQUIRE a gap between the moving grip and a fixed hem.
// --edges uses the joint build. Do not replace its live input with a generated trajectory.
// --offsets measures hand travel AFTER the squeeze, separately from movement of the mesh.
// --stroke checks 199, 200 and 201 mm as independent endpoints from a fixed start.
// --cadence separates the squeeze picture from the first body step that consumes it.
// --take checks hand changes and a first stride, then observes a held grip in floor space.
// --clearance separates static room surfaces from the night's open marker at hand height.
// --room reads only a single trial grip line from that commit. No trial file is checked out.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {relative} from 'node:path';
import {parseArgs} from 'node:util';
import {createServer} from 'vite';
import {Box3, Color, DoubleSide, Group, Matrix4, Raycaster, Scene, Triangle, Vector3} from 'three';
import {makeBody} from '../../src/game/body.js';
import {byHandOf, atEdgeOf, wordsOf} from '../../src/game/input.js';
import * as io from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';
import {BODY_DT, BODY_PER_RULE} from '../../src/core/time.js';
import {loadWorld} from './world-node.mjs';

const {values:{xr,room,stationary,edges:edgeRun,offsets,clearance,stroke,cadence,take:takeRun},positionals}=parseArgs({
  options:{xr:{type:'string'},room:{type:'string'},stationary:{type:'boolean',default:false},
    stroke:{type:'boolean',default:false},cadence:{type:'boolean',default:false},
    take:{type:'boolean',default:false},
    edges:{type:'boolean',default:false},offsets:{type:'boolean',default:false},clearance:{type:'boolean',default:false}},allowPositionals:true
});
assert([edgeRun,offsets,clearance,stroke,cadence,takeRun].filter(Boolean).length<=1);
const edges=edgeRun||offsets||clearance||stroke||cadence||takeRun;
assert(!edges||(!xr&&!room&&!stationary),'Run the extra cases on the joined tree only');
if(!stationary)assert.equal(typeof io.pullOf,'function','A moving test needs the night reader');
assert.equal(positionals.length,1);
assert(/^[A-Za-z0-9-]+$/.test(positionals[0]));
for(const rev of [xr,room]) if(rev!==undefined) assert(/^[a-f0-9]{40}$/.test(rev));
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();
const read=f=>readFileSync(f,'utf8'), json=f=>JSON.parse(read(f));
const root=process.cwd(),base=git('rev-parse','HEAD');
assert.equal(git('status','--porcelain','--','src','config','data'),'');
const locations=json('data/rooms.json'), lines=locations.paintings.own_things;
const linesForSpot=xs=>xs.filter(x=>x.code==='H19');
if(room){
  const trial=JSON.parse(git('show',room+':data/rooms/paintings.json'));
  const only=linesForSpot(trial.own_things);
  assert.equal(only.length,1);assert.deepEqual(Object.keys(only[0]).sort(),['code','grip']);
  assert.equal(linesForSpot(lines).length,0,'Do not override an integrated grip');
  lines.push(only[0]);
}
const entry=linesForSpot(lines);
assert.equal(entry.length,1,'No H19 grip on this branch: use --room with the room owner’s trial');
const grip=entry[0].grip;
assert.deepEqual(grip,[47.24,1.05,38.81]);
const index=xr ? git('show',xr+':src/xr/index.js') : read('src/xr/index.js');
assert(index.includes('hands.noThingAt('));
assert(index.indexOf('G.frame(clock.alpha)')>=0&&index.indexOf('G.frame(clock.alpha)')<index.indexOf('way.frame({ presenting:'));
const modules=['numbers','way','hands','input','body','fix'].map(n=>'src/xr/'+n+'.js');
const replaced=new Set();
const server=await createServer({configFile:false,publicDir:false,appType:'custom',
  server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true},
  plugins:[{name:'h19-read-only-trial',enforce:'pre',load(id){
    const p=relative(root,id);
    if(xr&&modules.includes(p)){replaced.add(p);return git('show',xr+':'+p);}
    if(room&&p==='data/rooms.json'){replaced.add(p);return JSON.stringify(locations);}
  }}]});
const report={base,xr:xr??base,room:room??base,stationary,edges:edgeRun,offsets,stroke,cadence,rows:[],findings:[]};
if(takeRun)report.take=true;
const rounded=x=>+x.toFixed(5);
const same=(x,y)=>Math.abs(x-y)<.00002;
const xyz=v=>v.toArray().map(rounded);
const extent=box=>[xyz(box.min),xyz(box.max)];

// Geometric check only. The swept box bounds the controller's reference point
// for straight pulls, not the visible glove, a moving elbow, or player reach.
async function fixedRoom(record,h,W){
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
  assert.equal(record.file,'rooms/paintings.glb');
  const bytes=readFileSync('public/'+record.file);
  const hash=createHash('sha256').update(bytes).digest('hex');
  assert.equal(hash,record.sha256);
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  scene.updateMatrixWorld(true);
  const box=new Box3().setFromCenterAndSize(new Vector3(...grip),new Vector3().setScalar(2*W.grip));
  box.min.x-=W.pull;
  const t=new Triangle(),crossings=[];
  let tested=0;
  scene.traverse(m=>{
    if(!m.isMesh)return;
    assert(!m.isSkinnedMesh&&!m.isInstancedMesh);
    for(const mat of [m.material].flat())mat.side=DoubleSide; // local inspection copy only
    const p=m.geometry.attributes.position,index=m.geometry.index;
    const n=index?.count??p.count;
    assert.equal(n%3,0);
    for(let i=0;i<n;i+=3){
      for(const [j,v] of [t.a,t.b,t.c].entries()){
        v.fromBufferAttribute(p,index?index.getX(i+j):i+j).applyMatrix4(m.matrixWorld);
      }
      if(box.intersectsTriangle(t))crossings.push([m.name,i/3]);
      tested++;
    }
  });
  const origin=new Vector3(h.x,grip[1],grip[2]);
  const ray=new Raycaster(origin,new Vector3(-1,0,0));
  const wall=ray.intersectObject(scene,true)[0];
  assert(tested>0&&wall,'No room or wall found');
  const edge=rounded(wall.point.x);
  return {hash,tested,pointEnvelope:extent(box),crossings,west:xyz(wall.point),mesh:wall.object.name,
    minXGap:rounded(box.min.x-edge),out139X:rounded(grip[0]-(W.grip-.001)-W.pull)};
}
try{
  const [{XR},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix},{buildThings}]=
    await Promise.all([...modules,'src/game/things.js'].map(n=>server.ssrLoadModule('/'+n)));
  report.replaced=[...replaced].sort();
  assert.deepEqual(report.replaced,[...(xr?modules:[]),...(room?['data/rooms.json']:[])].sort());
  const map=json('data/map.json'),rules=json('config/rules.json');
  const world=loadWorld('data',{losTable:false,keep:1500}),{nav,sight}=world;
  const free=new Uint8Array(readFileSync('data/free.u8')),sim=createSim(world);
  const body=makeBody({map,rules,nav,sight,free}), h=body.hides.find(v=>v.code==='H19');
  assert(h.cover==='curtain'&&h.coverGoneWhenShut);
  const W=XR.way;
  const approaches={
    centred:[0,0,0],outward:[W.grip-.001,0,0],inward:[-W.grip+.001,0,0],
    high:[0,.1,0],deep:[0,0,.1],oblique:[.09,.08,.04],
    beyond:[W.grip+.001,0,0],diagonalMiss:[.10,.10,0]
  };
  assert(W.on&&XR.buzz.on&&same(W.pull,.2)&&same(XR.hand.reach,.35));
  const {makeHide}=await server.ssrLoadModule('/src/xr/hide.js');
  const per=BODY_DT*W.pull/W.back;
  assert(same(W.pull/W.back,.5)&&same(W.grip,.14));
  if(clearance){
    report.roomGeometry=await fixedRoom(locations.paintings,h,W);
    console.log('Static room only:',report.roomGeometry);
  }
  // Determine a closed night through the simulator instead of overriding the rule.
  const available=seed=>sim.openNight(structuredClone(rules),null,seed,{tell:true,wish:false}).hideOpen[h.i]===1;
  const openSeed=3,closedSeed=Array.from({length:32},(_,i)=>i+1).find(s=>!available(s));
  assert(available(openSeed)&&closedSeed);
  const zero=new Vector3(-.5,-.5,-.5),one=new Vector3(.5,.5,.5);
  // Find the actual instances once from the cover readback. Then use both the scale
  // and translation as drawn. A centre-only comparison misses stretching in place.
  const ids=[];
  function run(seed,hand,mode,endpoint){
    XR.hands.light = hand === 'right' ? 'left' : 'right';
    const scene = new Scene(), rig = new Group(), tablet = {group: new Group()};
    scene.add(rig, tablet.group);
    const things = buildThings({map,nav,rules,body});
    scene.add(things.group);
    const game = {body, live: rules, tablet, things};
    const r = makeRig({free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye});
    const input = makeInput(), hands = makeHands({rig, game}), fix = makeFix({scene, game});
    const {lookOut}=makeHide({scene});
    const way = makeWay({scene, game, lookOut});
    hands.noThingAt(f => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const source = makeSource({body: r, input, hands, fix, way});
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const reader=stationary ? null : io.pullOf(source);
    if(!stationary)assert.equal(typeof reader,'function');
    const openNight = seed => game.session = openSession({sim, nav, map, rules, seed, body, source});
    let session=openNight(seed);
    const open = session.night.hideOpen[h.i] === 1, gone = !open && h.coverGoneWhenShut;
    const b = body.state, e = way.edgeOf(h, 'in');
    const dx = h.x-h.ex, dz = h.z-h.ez, len = Math.hypot(dx, dz), ux = dx/len, uz = dz/len;
    assert(body.put(h.ex - ux*.4, h.ez - uz*.4, h.x, h.z));
    r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
    const updateRig = () => {
      rig.position.set(r.state.rx, r.state.ry, r.state.rz);
      rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true);
    };
    updateRig();
    assert.equal(open,mode!=='closed');assert.equal(gone,!open);
    assert.deepEqual(e.rest,grip);assert(e.hem&&same(e.need,W.pull)&&same(e.way[0],-1)&&same(e.way[2],0));
    const mesh=things.boxes.all, edge=way.group.getObjectByName('way edge');
    assert(mesh.isInstancedMesh&&edge?.isMesh);
    const M=new Matrix4(),frames=[];
    const inWorld=i=>{mesh.getMatrixAt(i,M);return M.premultiply(mesh.matrixWorld);};
    function bounds(){
      const cover=things.covers().find(c=>c.code===h.code);
      assert.equal(cover.pieces,2);assert.equal(cover.drawn.length,open?2:0);
      if(!ids.length) for(const point of cover.drawn){
        const matches=[];
        for(let i=0;i<mesh.count;i++){
          const centre=new Vector3().setFromMatrixPosition(inWorld(i));
          if(centre.distanceTo(new Vector3(...point))<.0001)matches.push(i);
        }
        assert.equal(matches.length,1,'clashing instance centres');ids.push(matches[0]);
      }
      assert.equal(ids.length,2);
      if(!open){for(const i of ids)assert.equal(inWorld(i).determinant(),0);return null;}
      return ids.map(i=>{
        const box=new Box3(zero.clone(),one.clone()).applyMatrix4(inWorld(i));
        return [box.min.x,box.max.x,box.min.y,box.max.y,box.min.z,box.max.z].map(rounded);
      }).sort((a,b)=>a[0]-b[0]);
    }
    const feedback = [], space = {}, pose = {getPose: id => id};
    const controllers = ['left','right'].map(handedness => {
      const site = {transform: {position:new Vector3(), orientation:{x:0,y:0,z:0,w:1}}};
      return {handedness, targetRaySpace:site, gripSpace:site, gamepad: {
        axes:[0,0,0,0], buttons:Array.from({length:6}, () => ({pressed:false, value:0})),
        hapticActuators:[{pulse: () => {feedback.push(handedness); return Promise.resolve(true);}}]
      }};
    });
    let controller = controllers.find(c => c.handedness === hand);
    function step(dx, pressed, {seen=true,target,steps=1,strafe=0}={}) {
      const rigAt=()=>[r.state.rx,r.state.ry,r.state.rz,r.state.yaw],before=takeRun?rigAt():null;
      if(takeRun)controllers[0].gamepad.axes[2]=strafe;
      const point = target ?? [grip[0]-dx, grip[1], grip[2]];
      controller.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...point)));
      const key = controller.gamepad.buttons[1];
      key.pressed = pressed; key.value = Number(pressed);
      const dt=steps?steps*BODY_DT:BODY_DT/2;
      const witness=seen?pose:{getPose:id=>id===controller.gripSpace?null:id};
      const wish = input.read({inputSources:controllers}, witness, space, dt);
      assert.equal(wish.pads.left, controller.gamepad);
      hands.rest(wish, null);
      const uses=[];
      for(let i=0;i<steps;i++){
        session.step(); if(source.last.use)uses.push(b.steps);
        r.after(b,false); updateRig();
      }
      // The ordering in src/xr/index.js: G.frame (things.show), then hands, fix and way.
      const v = body.view(0, b.steps*BODY_DT);
      // As in game.js, draw the night's own cloth, before the XR marker. The
      // negative control withholds only this argument, leaving the hand intact.
      things.show(session,session.night.t,0,[{id:'player',x:v.pos[0],z:v.pos[2]}],b.steps*BODY_DT,0,reader);
      hands.frame(wish,true,null);
      fix.frame({presenting:true,dt,at:[r.state.hx,r.state.hz]});
      way.frame({presenting:true,dt,head:[r.state.hx,r.state.hz],b});
      assert(!hands.state.canTake && b.holding < 0 && !session.over);
      if(steps&&seen&&b.phase==='free')assert(new Vector3(...source.last.hand).distanceTo(new Vector3(...point)) < 1e-8);
      if(steps&&!seen)assert.equal(source.last.hand,null);
      scene.updateMatrixWorld(true);
      // 'left' is the working hand role, including when the torch is moved to the
      // left controller. Match the role to the physical pad and the visible group.
      assert.equal(hands.shapes.left.visible,seen);
      const tracked=seen?hands.shapes.left.getWorldPosition(new Vector3()).toArray():null;
      // The input is in the rig at the start of the step (asserted above). The
      // rendered hand is in the rig AFTER this step's translation. Check both.
      const shownPoint=strafe?controller.gripSpace.transform.position.clone().applyMatrix4(rig.matrixWorld).toArray():point;
      if(seen&&b.phase==='free'&&b.focus?.o.code===h.code)assert(tracked.every((v,i)=>same(v,shownPoint[i])),'hand transform does not match scripted pose');
      const halves=bounds(),s=way.state(),shown=s.drawn?.code===h.code;
      const bar=shown&&s.drawn.mode==='in'&&edge.visible?edge.getWorldPosition(new Vector3()).toArray().map(rounded):null;
      const pull=source.pull?.(h.code)??null;
      const row={step:b.steps,steps,pressed,phase:b.phase,hand:tracked?.map(rounded)??null,use:uses.length!==0,pull,
        focus:b.focus?.o?.code??null,inner:s.inner,marker:s.drawn?.mode??null,uses,
        pulses:s.pulses,feedback:feedback.length,near:!!hands.state.near,
        distance:rounded(hands.focusFar(b)),held:way.holds(),bar,halves};
      if(takeRun)Object.assign(row,{before,after:rigAt(),pad:controller.handedness,strafe,
        floor:controller.gripSpace.transform.position.toArray(),atStep:steps?[...source.last.hand]:null});
      if(open&&!stationary){
        assert.equal(reader(h.code),pull);
        assert(body.hides.filter(v=>v.i!==h.i).every(v=>reader(v.code)===null));
        assert(pull!==null&&pull>=0&&pull<=W.pull);
        assert(same(halves[0][1],grip[0]-pull),'west edge disagrees with the source');
        if(frames.length){
          assert.deepEqual(halves[1],frames[0].halves[1]);assert.equal(halves[0][0],frames[0].halves[0][0]);
          assert.deepEqual(halves[0].slice(2),frames[0].halves[0].slice(2));
        }
      }
      if(open&&b.phase==='free'&&(!edges||bar)){
        assert(shown&&edge.visible&&way.group.visible&&s.panel===null&&s.drawn.hem);
        assert(bar.every((v,i)=>same(v,s.drawn.handle[i])));
        assert(halves[0][4]<=grip[2]+.00002&&halves[0][5]>=grip[2]);
        row.gap=rounded(halves[0][1]-bar[0]);
        if(!stationary)assert(same(row.gap,0));
      }
      if(!open)assert(!shown&&!s.cur&&!row.held&&!row.use&&!row.pulses&&!row.feedback&&!hands.state.near&&pull===null);
      frames.push(row);return row;
    }
    step(0,false);const ready=step(0,false);
    assert.equal(b.focus?.o.code,'H19');assert.equal(b.focus.open,open);
    assert(same(ready.distance,.36)&&!ready.near&&!ready.feedback);
    if(edges){
      const n=Math.round(.1/per);
      const all=(k,fn)=>Array.from({length:k},(_,i)=>fn(i));
      const save=extra=>{
        const inputs=session.inputs.filter(i=>i.hide>=0||i.leave).map(i=>[i.hide,i.leave]);
        const record={hand,mode,seed,inputs,...extra};
        console.log(JSON.stringify(record));report.rows.push({...record,frames});
      };
      const take=d=>{
        const first=step(0,true);assert(first.held&&first.pull===0);
        const x=step(d,true);assert(x.held&&same(x.pull,d)&&same(x.bar[0],x.hand[0]));
        assert.equal(x.use,d===W.pull);return x;
      };
      if(clearance){
        const samples=[];
        function measure(t){
          assert(t.held&&t.hand&&t.bar&&edge.visible);
          const bb=new Box3().setFromObject(edge,true);
          assert(xyz(bb.getCenter(new Vector3())).every((x,i)=>same(x,t.bar[i])));
          const matches=[];
          for(let k=0;k<mesh.count;k++){
            const mat=inWorld(k);
            if(mat.determinant()===0)continue;
            const box=new Box3(zero.clone(),one.clone()).applyMatrix4(mat);
            if(box.max.x>=h.x||box.min.x<h.x-1||box.min.y>grip[1]||box.max.y<grip[1]||
              box.min.z>grip[2]||box.max.z<grip[2]||ids.includes(k))continue;
            const color=new Color();mesh.getColorAt(k,color);
            if(color.getHexString()==='2f5a3a')matches.push({k,box});
          }
          assert.equal(matches.length,1,'Expected a unique west upright at hand height');
          const {k,box}=matches[0],ab=bb.clone().intersect(box);
          const point=new Vector3(...t.hand);
          const overlap=xyz(ab.getSize(new Vector3()));
          samples.push({step:t.step,pull:rounded(t.pull),use:t.use,slot:k,marker:extent(box),
            handle:extent(bb),overlap,hand:t.hand,pointInside:box.containsPoint(point)});
        }
        measure(step(0,true));
        for(let i=1;i<=20;i++)measure(step(W.pull*i/20,true));
        assert.equal(samples.filter(t=>t.use).length,1);assert(samples.at(-1).use);
        assert(samples.every(t=>t.slot===samples[0].slot));
        const hit=samples.filter(t=>t.overlap.every(x=>x>0));
        if(hit.length)report.findings.push({hand,mode,reason:'green marker and handle overlap',
          strokes:hit.map(t=>t.pull),pointAlsoInside:hit.filter(t=>t.pointInside).map(t=>t.pull)});
        save({samples});return;
      }
      if(stroke){
        // Each endpoint gets a different night session. Never cross the stop at
        // 200 then count the next 201 sample as an independent threshold test.
        const [along,up,deep]=approaches[mode],within=Math.hypot(along,up,deep)<W.grip;
        const at=(d,pressed,steps=1)=>step(0,pressed,{target:[grip[0]-along-d,grip[1]+up,grip[2]+deep],steps});
        const start=at(0,false),closed=at(0,true);
        assert.deepEqual(start.hand,closed.hand);assert.equal(closed.held,within);
        const samples=[],failures=[];
        const record=(r,d)=>{
          const travelled=rounded(closed.hand[0]-r.hand[0]);
          const wanted=within?Math.min(W.pull,Math.max(0,d)):0;
          const gap=rounded(Math.hypot(...r.hand.map((v,i)=>v-r.bar[i])));
          const jump=rounded(start.halves[0][1]-r.halves[0][1]);
          const expectedUse=within&&d>=W.pull;
          assert(same(travelled,d)&&r.hand[1]===closed.hand[1]&&r.hand[2]===closed.hand[2]);
          if(!same(r.pull,wanted)||!same(jump,wanted)||r.use!==expectedUse||r.held!==within)
            failures.push({travelled,wanted,jump,held:r.held,expectedUse,use:r.use});
          samples.push({travelled,cloth:jump,pointToBar:gap,held:r.held,use:r.use});
        };
        record(closed,0);
        // Don't award travel on a stationary frame, a reversal, or a return
        // through the squeeze point. A miss must stay a miss when passing over it.
        for(const [d,ticks] of [[0,0],[0,2],[.075,1],[.035,1],[-.035,1],[0,1],[.110,1],[.198,1],[endpoint,1]])
          record(at(d,true,ticks),d);
        const mustEnter=within&&endpoint>=W.pull;
        const uses=frames.filter(f=>f.use).length;
        if(uses!==Number(mustEnter))failures.push({uses,mustEnter});
        if(uses){
          for(let k=0;k<3*BODY_PER_RULE&&b.phase==='free';k++)assert(!at(endpoint,true).use);
          assert.equal(b.phase,'entering');
          assert.deepEqual(session.inputs.filter(x=>x.hide>=0||x.leave).map(x=>[x.hide,x.leave]),[[h.i,false]]);
        }else{
          const still=at(endpoint,true);assert(!still.use);
          const release=all(Math.ceil(W.back/BODY_DT)+1,()=>at(endpoint,false));
          assert(release.every(f=>!f.held&&!f.use)&&release.at(-1).pull===0);
          assert.deepEqual(release.at(-1).halves,start.halves);
          assert.equal(b.phase,'free');assert(!session.inputs.some(x=>x.hide>=0||x.leave));
        }
        if(failures.length)report.findings.push({hand,mode,endpoint,reason:'stroke or reversal differs from hand travel',failures});
        const inputs=session.inputs.filter(i=>i.hide>=0||i.leave).map(i=>[i.hide,i.leave]);
        report.rows.push({hand,mode,endpoint,seed,along,up,deep,within,uses,inputs,phase:b.phase,samples,frames});
        console.log(hand,mode,endpoint,'in reach',within,'uses',uses,'end',b.phase,'faults',failures.length);return;
      }
      if(takeRun){
        const spare=controllers.find(c=>c!==controller);
        if(mode==='swap'){
          // The second pad is already held before it becomes the working hand.
          // No button on that controller is pressed anew by changing roles.
          spare.gamepad.buttons[1]={pressed:true,value:1};
          spare.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(grip[0]-.05,grip[1]+.08,grip[2])));
        }
        const open=step(0,false),squeeze=step(0,true,{steps:0});
        assert(open.step===squeeze.step&&!squeeze.held&&!squeeze.use);
        assert.deepEqual(open.floor,squeeze.floor);assert.deepEqual(squeeze.before,squeeze.after);
        if(mode==='swap'){
          XR.hands.light=hand;controller=spare;
          const other=(d,on,steps=1)=>step(d,on,{target:[grip[0]-d,grip[1]+.08,grip[2]],steps});
          const changed=other(.05,true,0),read=other(.07,true);
          assert.notEqual(changed.pad,squeeze.pad);assert.equal(changed.pad,read.pad);
          assert.equal(changed.step,squeeze.step);assert.equal(read.step,changed.step+1);
          assert(!changed.use&&!read.use&&!read.pulses);
          assert.deepEqual(read.after,squeeze.before);
          if(!same(read.pull,0))report.findings.push({hand,mode,reason:'old or reassigned squeeze position used',pull:read.pull});
          const release=other(.07,false);
          if(!same(read.pull,0)){save({heldOnChange:read.held,borrowed:read.pull});return;}
          assert(!release.held&&!release.use&&same(release.pull,0));
          const press=other(.07,true,0),fresh=other(.09,true);
          assert(!press.use&&!fresh.use&&fresh.held&&fresh.pulses===0);
          if(!same(fresh.pull,.02))report.findings.push({hand,mode,reason:'new hand lost a fresh squeeze',pull:fresh.pull});
          save({heldOnChange:read.held,borrowed:read.pull,fresh:fresh.pull});return;
        }
        // Both physical pads keep their stick role when the torch changes hands.
        const d=endpoint,read=step(d,true,{strafe:1});
        assert.deepEqual(squeeze.after,read.before);assert(read.held&&!read.use&&!read.pulses);
        const stride=read.before[0]-read.after[0];
        assert(stride>0);assert(same(new Vector3(...read.floor).distanceTo(new Vector3(...squeeze.floor)),d));
        assert(same(grip[0]-read.atStep[0],d));
        if(!same(read.pull,d))report.findings.push({hand,mode,d,reason:'wrong travel on first stride',pull:read.pull});
        if(d){save({d,stride,first:read.pull});return;}
        // A different question from the first step: can a continued walk supply
        // the stroke? Keep the physical controller fixed relative to the player.
        const fixed=new Vector3(...squeeze.floor);
        const budget=Math.ceil(W.pull/stride)+3;
        assert(budget<=60);
        let later=read;
        for(let i=0;i<budget&&!later.use&&later.held;i++){
          const target=fixed.clone().applyMatrix4(rig.matrixWorld).toArray();
          later=step(0,true,{target,strafe:1});
          assert(fixed.distanceTo(new Vector3(...later.floor))<1e-9);
        }
        const used=frames.filter(v=>v.use);
        assert(used.length<=1);
        const moved=read.before[0]-later.before[0];
        if(used.length)report.findings.push({hand,mode,reason:'stick travel alone requested entry after take',moved,step:later.step});
        save({d,stride,first:read.pull,moved,last:later.pull,uses:used.length});return;
      }
      if(cadence){
        // No artificial latch: send a separate tracked pose between body steps.
        // Compare with one otherwise identical run where the squeeze gets a step.
        const noStep=mode.startsWith('between'),d=endpoint;
        const start=step(0,false),pressed=step(0,true,{steps:noStep?0:1});
        assert.deepEqual(start.hand,pressed.hand);
        assert.equal(pressed.step-start.step,noStep?0:1);
        const read=step(d,true);
        const short=step(W.pull-.001,true),end=step(W.pull,true);
        assert(!start.use&&!pressed.use&&!read.use&&!short.use);
        const got=end.use?W.pull:null;
        let extra=null;
        if(!end.use&&d!==0)extra=step(W.pull+d,true);
        if(!end.use||!same(read.pull,d))report.findings.push({hand,mode,d,reason:'onset picture differs from body-step start',
          firstPull:read.pull,atRequired:got,needed:extra?.use?W.pull+d:null});
        save({d,zeroStep:noStep,firstPull:read.pull,short:short.pull,atRequired:got,needed:extra?.use?W.pull+d:got});
        return;
      }
      if(offsets){
        const [along,up,deep]=approaches[mode];
        const allowed=Math.hypot(along,up,deep)<W.grip;
        const target=d=>[grip[0]-along-d,grip[1]+up,grip[2]+deep];
        const at=(d,on)=>step(0,on,{target:target(d)});
        const initial=at(0,false),close=at(0,true);
        assert.deepEqual(initial.hand,close.hand);
        assert(!initial.held&&!initial.use&&initial.pull===0&&!close.use);
        if(!allowed)assert(!close.held&&close.pull===0);
        if(allowed)assert(close.held,'a start inside the existing reach should take');
        for(const still of all(2,()=>at(0,true))){
          assert.deepEqual(still.hand,close.hand);assert(!still.use&&same(still.pull,close.pull));
        }
        // Cover 1 mm below and at both hypotheses: 20 cm of new travel vs
        // 20 cm from the fixed grip. Do not sub in a synthetic use at either.
        const fromRest=W.pull-along;
        const tests=[...new Set([.02,.04,.06,.08,.10,.12,.14,.16,.18,W.pull-.001,W.pull,
          fromRest-.001,fromRest].map(rounded))].sort((a,b)=>a-b);
        let used=null,prior=0;
        for(const d of tests){
          const t=at(d,true),travel=rounded(Math.hypot(...t.hand.map((x,i)=>x-close.hand[i])));
          assert(same(d,travel));
          if(t.use){assert(t.pulses===1&&same(t.pull,W.pull));used=travel;break;}
          prior=travel;
        }
        const sent=frames.filter(f=>f.use).length;
        assert.equal(sent,Number(used!==null));
        if(used!==null){
          for(let k=0;k<3*BODY_PER_RULE&&b.phase==='free';k++)assert(!at(used,true).use);
          assert.equal(b.phase,'entering');
          assert.deepEqual(session.inputs.filter(x=>x.hide>=0||x.leave).map(x=>[x.hide,x.leave]),[[h.i,false]]);
        }else assert.equal(b.phase,'free');
        if(!allowed)assert(used===null&&!frames.some(r=>r.held||r.pulses||r.pull!==0));
        const jump=rounded(initial.halves[0][1]-close.halves[0][1]);
        if(allowed&&(!same(jump,0)||used===null||!same(used,W.pull)))
          report.findings.push({hand,mode,reason:'travel depends on where grip closed',jump,prior,used});
        save({along,up,deep,allowed,held:close.held,jump,prior,used,sent,phase:b.phase});
        return;
      }
      if(mode==='snap'){
        const contacts=[];
        for(const request of [0,W.grip-.001,W.grip-1e-6,W.grip,W.grip+.001]){
          const approach=step(request,false),got=step(request,true);
          assert(approach.pull===0&&!got.use&&got.bar);
          const jump=approach.halves[0][1]-got.halves[0][1];
          contacts.push({request,held:got.held,jump:rounded(jump),actual:got.pull});
          if(request<W.grip)assert(got.held);
          if(request>W.grip)assert(!got.held&&got.pull===0);
          if(!same(jump,0))report.findings.push({hand,mode,reason:'hem moved on still squeeze',request,jump});
          all(Math.ceil(W.grip/per)+1,()=>step(0,false));
        }
        save({contacts});return;
      }
      if(['regrip','wait','early','smaller'].includes(mode)){
        const d=mode==='smaller'?.099999:.1;
        take(d);
        const wait=n+Number(mode==='wait')-Number(mode==='early');
        const fall=all(wait,i=>step(0,false));
        fall.forEach((v,i)=>assert(same(v.pull,Math.max(0,d-(i+1)*per))&&!v.use&&!v.held));
        const last=fall.at(-1),fresh=step(0,true),travels=step(.05,true);
        assert(!fresh.use&&!travels.use&&fresh.bar&&travels.bar&&last.bar);
        if(wait<n)assert(!fresh.held&&!travels.held);
        if(wait>n||d<.1)assert(fresh.held&&travels.held&&same(travels.pull,.05));
        if(wait===n&&!fresh.held)report.findings.push({hand,mode,reason:'fresh close at visual rest missed',remaining:last.pull});
        step(0,false);all(n,()=>step(0,false));
        assert(step(0,true).held&&same(step(.05,true).pull,.05));
        save({requested:d,wait,remaining:last.pull,visible:last.halves[0][1],caught:fresh.held,next:travels.pull,retry:true});return;
      }
      if(mode==='loss'||mode==='turn'||mode==='return'){
        take(.15);
        if(mode==='turn'){
          assert(body.put(b.x,b.z,b.x-ux,b.z-uz));r.place(b.x,b.z,b.yaw);updateRig();
        }
        const back=all(Math.round(.15/per)+3,i=>step(.15,mode!=='return',{seen:mode!=='loss'}));
        const flow=back.findIndex(f=>f.pull<.15-1e-8);
        assert(flow===0||mode==='turn'&&flow===1);
        assert(back.every((v,i)=>!v.use&&same(v.pull,Math.max(0,.15-Math.max(0,i-flow+1)*per))));
        if(mode==='turn')assert(back.some(x=>!x.focus));
        if(mode==='loss')assert(all(3,()=>step(0,true)).every(v=>!v.held&&!v.use));
        save({firstFall:flow+1,last:back.at(-1).pull});return;
      }
      if(mode==='pace'){
        take(.15);const once=step(0,false),hold=step(0,false,{steps:0}),twice=step(0,false,{steps:2});
        assert.equal(once.pull,hold.pull);assert.deepEqual(once.halves,hold.halves);
        assert(same(once.pull-twice.pull,2*per));
        save({once:once.pull,heldFrame:hold.pull,doubleStep:twice.pull});return;
      }
      if(mode==='reset'||mode==='stop'||mode==='disconnect'){
        take(.15);
        if(mode==='reset')session=openNight(openSeed);
        if(mode==='stop')source.stop();
        if(mode==='disconnect')way.hide();
        assert.equal(reader(h.code),null);
        things.show(session,session.night.t,0,[],0,0,reader);scene.updateMatrixWorld(true);
        const copy=bounds();assert.deepEqual(copy,ready.halves);
        if(mode==='reset'){
          assert(body.put(h.ex-ux*.4,h.ez-uz*.4,h.x,h.z));r.place(b.x,b.z,b.yaw);updateRig();
          assert(all(5,()=>step(.1,true)).every(v=>!v.held&&!v.use&&v.pull===0));
        }
        save({hemAfter:copy[0][1]});return;
      }
      if(mode==='leave'){
        take(W.pull);const clamped=step(W.pull+.03,true);assert(!clamped.use&&same(clamped.pull,W.pull));
        const waitUntil=(phase,limit)=>{
          for(let i=0;i<limit&&b.phase!==phase;i++)step(0,false);
          assert.equal(b.phase,phase);
        };
        waitUntil('hidden',Math.ceil(rules.player.hideEnter/BODY_DT)+3*BODY_PER_RULE);
        const exit=way.edgeOf(h,'out'),inner=step(0,false,{target:exit.rest});
        assert(inner.inner&&inner.marker==='out'&&inner.pull===0&&inner.bar===null);
        assert.deepEqual(inner.halves,ready.halves);
        const grab=step(0,true,{target:exit.rest});
        assert(grab.held&&!grab.use);
        const out=exit.rest.map((x,i)=>x+exit.way[i]*(exit.need+.01));
        const pushed=step(0,true,{target:out});assert(pushed.use&&pushed.pull===0);
        waitUntil('free',Math.ceil(rules.player.hideExit/BODY_DT)+3*BODY_PER_RULE);
        assert.equal(b.hidden,-1);assert(same(b.x,h.ex)&&same(b.z,h.ez));
        assert.equal(session.inputs.filter(i=>i.hide===h.i).length,1);
        assert.equal(session.inputs.filter(i=>i.leave).length,1);
        assert.deepEqual(frames.at(-1).halves,ready.halves);
        assert.equal(frames.filter(f=>f.use).length,2);
        save({phases:[...new Set(frames.map(x=>x.phase))],exit:[b.x,b.z],final:b.phase});return;
      }
      assert.fail('Unrecognised case '+mode);
    }
    assert.equal(step(0,true).held,open);
    const stop=mode==='release'?W.pull-.005:W.pull;
    for(let k=1;k<=5;k++){
      const d=stop*k/5,frame=step(d,true);
      if(open){
        assert(frame.held&&frame.bar&&same(frame.bar[0],grip[0]-d));
        assert(frame.bar.every((v,i)=>same(v,frame.hand[i])));
      }
    }
    const pulled=frames.at(-1),enter=mode==='enter';
    assert.equal(pulled.use,enter);
    if(enter){
      const beyond=step(W.pull+.03,true); // clamp at the full pull
      assert(!beyond.use&&same(beyond.bar[0],pulled.bar[0]));
    }
    const tail=Math.ceil(W.back/BODY_DT)+3;
    for(let k=0;k<tail;k++)step(stop,false);
    assert(frames.length>BODY_PER_RULE);
    assert.equal(frames.filter(v=>v.use).length,Number(enter));
    assert.equal(frames.at(-1).pulses,Number(enter));
    assert.deepEqual(session.inputs.filter(i=>i.hide>=0).map(i=>i.hide),enter?[h.i]:[]);
    assert.equal(b.phase,enter?'entering':'free');
    if(mode==='release'){
      const released=frames.slice(frames.indexOf(pulled)+1);
      assert(released[0].bar[0]>pulled.bar[0]&&released[0].bar[0]<ready.bar[0]);
      assert(same(released.at(-1).bar[0],grip[0]));
      assert(released.every((v,i,a)=>i===0||v.bar[0]>=a[i-1].bar[0]));
    }
    if(open){
      assert(same(ready.gap,0));
      for(const frame of frames.filter(v=>v.gap!==undefined)){
        const [west,east]=frame.halves;
        assert.deepEqual(east,ready.halves[1]);assert.equal(west[0],ready.halves[0][0]);
        assert.deepEqual(west.slice(2),ready.halves[0].slice(2));
        if(stationary)assert.deepEqual(west,ready.halves[0]);
      }
    }
    // The hem is 360 mm from the approach line, outside the 350 mm proximity
    // cue even on an available night. Check the same pad *inside* reach too.
    // Use only settled, free hands, never one already entering the alcove.
    if(!enter){
      assert(frames.every(v=>!v.near&&!v.feedback));
      assert(same(h.ex,h.x));
      const centre=grip[0]-h.x;
      for(let i=0;i<2;i++){
        const v=step(centre,false);
        assert.equal(b.focus?.o.code,h.code);assert.equal(b.focus.open,open);
        assert(same(v.distance,0)&&!v.held&&!v.use&&!v.pulses);
        assert.equal(v.near,open);
        assert.deepEqual(feedback,open?[hand]:[]);
        assert.equal(hands.state.buzz.asked,Number(open));
      }
      console.log('Centre cue',hand,mode,'two frames, requests',feedback.length);
    }
    const peak=open?Math.max(...frames.filter(v=>v.gap!==undefined).map(v=>Math.abs(v.gap))):null;
    const summary={hand,mode,seed,from:ready.bar?.[0],to:pulled.bar?.[0],hem:pulled.halves?.[0][1],peak,uses:frames.filter(v=>v.use).length,end:b.phase};
    console.log(summary);
    report.rows.push({...summary,frames});
    if(open)assert(same(peak,stationary?stop:0),stationary?'Stationary fault not reproduced':'Grip separated from curtain');
  }
  for(const hand of ['left','right']){
    if(clearance)run(openSeed,hand,'clearance');
    else if(stroke)for(const mode of Object.keys(approaches))for(const distance of [W.pull-.001,W.pull,W.pull+.001])run(openSeed,hand,mode,distance);
    else if(cadence)for(const at of ['with-step','between-steps'])for(const d of [0,.02,.05])run(openSeed,hand,at,d);
    else if(takeRun){run(openSeed,hand,'swap');for(const d of [0,.02])run(openSeed,hand,'first-stride',d);}
    else if(offsets)for(const mode of Object.keys(approaches))run(openSeed,hand,mode);
    else if(edges)for(const mode of ['snap','early','regrip','smaller','wait','loss','turn','return','pace','reset','stop','disconnect','leave'])run(openSeed,hand,mode);
    else{run(openSeed,hand,'release');run(openSeed,hand,'enter');run(closedSeed,hand,'closed');}
  }
  assert.equal(git('rev-parse','HEAD'),base);
  mkdirSync('out/work',{recursive:true});
  writeFileSync('out/work/curtain-motion-'+positionals[0]+'.json',JSON.stringify(report,null,stroke?0:2)+'\n',{flag:'wx'});
  console.log(stationary?'STATIONARY NEGATIVE CONTROL reproduced. Not a curtain pass.':'H19 moving edge followed the bar.');
  console.log('Scripted hands and mesh matrices. No GPU image or hardware result.');
  if(report.findings.length){console.error('Interaction failures:',report.findings);process.exitCode=1;}
}finally{await server.close();}
