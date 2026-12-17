// Lead R425, H19. Scripted poses, real night and Three instance transforms, no pixels or headset.
// node tools/lib/curtain-motion-check.mjs <unused-tag> [--xr=<full-hash>] [--room=<full-hash>] [--stationary]
// --stationary is a negative control: REQUIRE a gap between the moving grip and a fixed hem.
// --room reads only a single trial grip line from that commit. No trial file is checked out.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, mkdirSync, writeFileSync} from 'node:fs';
import {relative} from 'node:path';
import {parseArgs} from 'node:util';
import {createServer} from 'vite';
import {Box3, Group, Matrix4, Scene, Vector3} from 'three';
import {makeBody} from '../../src/game/body.js';
import {byHandOf, atEdgeOf, wordsOf} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {createSim} from '../../src/sim/night.js';
import {BODY_DT, BODY_PER_RULE} from '../../src/core/time.js';
import {loadWorld} from './world-node.mjs';

const {values:{xr,room,stationary},positionals}=parseArgs({
  options:{xr:{type:'string'},room:{type:'string'},stationary:{type:'boolean',default:false}},allowPositionals:true
});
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
const report={base,xr:xr??base,room:room??base,stationary,rows:[]};
const rounded=x=>+x.toFixed(5);
const same=(x,y)=>Math.abs(x-y)<.00002;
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
  assert(W.on&&XR.buzz.on&&same(W.pull,.2)&&same(XR.hand.reach,.35));
  // Determine a closed night through the simulator instead of overriding the rule.
  const available=seed=>sim.openNight(structuredClone(rules),null,seed,{tell:true,wish:false}).hideOpen[h.i]===1;
  const openSeed=3,closedSeed=Array.from({length:32},(_,i)=>i+1).find(s=>!available(s));
  assert(available(openSeed)&&closedSeed);
  const zero=new Vector3(-.5,-.5,-.5),one=new Vector3(.5,.5,.5);
  // Find the actual instances once from the cover readback. Then use both the scale
  // and translation as drawn. A centre-only comparison misses stretching in place.
  const ids=[];
  function run(seed,hand,mode){
    XR.hands.light = hand === 'right' ? 'left' : 'right';
    const scene = new Scene(), rig = new Group(), tablet = {group: new Group()};
    scene.add(rig, tablet.group);
    const things = buildThings({map,nav,rules,body});
    scene.add(things.group);
    const game = {body, live: rules, tablet, things};
    const r = makeRig({free, sight, grid: nav, speeds: rules.player, share: rules.hand.crouch / rules.hand.eye});
    const input = makeInput(), hands = makeHands({rig, game}), fix = makeFix({scene, game});
    const way = makeWay({scene, game, lookOut: () => {throw Error('entry test used exit');}});
    hands.noThingAt(f => f.kind === 'hide' && way.absent(f.o, !!f.open));
    const source = makeSource({body: r, input, hands, fix, way});
    body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
    const session = game.session = openSession({sim, nav, map, rules, seed, body, source});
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
    const controller = controllers.find(c => c.handedness === hand);
    function step(dx, pressed) {
      const point = [grip[0]-dx, grip[1], grip[2]];
      controller.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...point)));
      const key = controller.gamepad.buttons[1];
      key.pressed = pressed; key.value = Number(pressed);
      const wish = input.read({inputSources:controllers}, pose, space, BODY_DT);
      assert.equal(wish.pads.left, controller.gamepad);
      hands.rest(wish, null);
      session.step();
      r.after(b, false); updateRig();
      // The ordering in src/xr/index.js: G.frame (things.show), then hands, fix and way.
      const v = body.view(0, b.steps*BODY_DT);
      things.show(session,session.night.t,0,[{id:'player',x:v.pos[0],z:v.pos[2]}],b.steps*BODY_DT,0);
      hands.frame(wish,true,null);
      fix.frame({presenting:true,dt:BODY_DT,at:[r.state.hx,r.state.hz]});
      way.frame({presenting:true, dt:BODY_DT, head:[r.state.hx, r.state.hz], b});
      assert(!hands.state.canTake && b.holding < 0 && !session.over);
      assert(new Vector3(...source.last.hand).distanceTo(new Vector3(...point)) < 1e-8);
      scene.updateMatrixWorld(true);
      // 'left' is the working hand role, including when the torch is moved to the
      // left controller. Match the role to the physical pad and the visible group.
      assert(hands.shapes.left.visible);
      const tracked=hands.shapes.left.getWorldPosition(new Vector3()).toArray();
      if(b.phase==='free')assert(tracked.every((v,i)=>same(v,point[i])),'hand transform does not match scripted pose');
      const halves=bounds(),s=way.state(),shown=s.drawn?.code===h.code;
      const bar=shown?edge.getWorldPosition(new Vector3()).toArray().map(rounded):null;
      const row={step:b.steps,pressed,phase:b.phase,hand:tracked.map(rounded),use:!!source.last.use,
        pulses:s.pulses,feedback:feedback.length,near:!!hands.state.near,
        distance:rounded(hands.focusFar(b)),held:way.holds(),bar,halves};
      if(open&&b.phase==='free'){
        assert(shown&&edge.visible&&way.group.visible&&s.panel===null&&s.drawn.hem);
        assert(bar.every((v,i)=>same(v,s.drawn.handle[i])));
        assert(halves[0][4]<=grip[2]+.00002&&halves[0][5]>=grip[2]);
        row.gap=rounded(halves[0][1]-bar[0]);
      }
      if(!open)assert(!shown&&!s.cur&&!row.held&&!row.use&&!row.pulses&&!row.feedback&&!hands.state.near);
      frames.push(row);return row;
    }
    step(0,false);const ready=step(0,false);
    assert.equal(b.focus?.o.code,'H19');assert.equal(b.focus.open,open);
    assert(same(ready.distance,.36)&&!ready.near&&!ready.feedback);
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
    run(openSeed,hand,'release');run(openSeed,hand,'enter');run(closedSeed,hand,'closed');
  }
  assert.equal(git('rev-parse','HEAD'),base);
  mkdirSync('out/work',{recursive:true});
  writeFileSync('out/work/curtain-motion-'+positionals[0]+'.json',JSON.stringify(report,null,2)+'\n',{flag:'wx'});
  console.log(stationary?'STATIONARY NEGATIVE CONTROL reproduced. Not a curtain pass.':'H19 moving edge followed the bar.');
  console.log('Scripted hands and mesh matrices. No GPU image or hardware result.');
}finally{await server.close();}
