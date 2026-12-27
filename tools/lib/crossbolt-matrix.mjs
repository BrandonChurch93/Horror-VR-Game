// R762. Run from the root: node tools/lib/crossbolt-matrix.mjs
// A focused interaction bench, NOT a walk from the office. put() sets the
// initial feet once; the layout, focus, controller source, reach, input
// latches, warnings, action and rule ticks all belong to the game.
import assert from 'node:assert/strict';
import {fileURLToPath,pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,nav,world,rules,sim,hz,per,hash,sha} from './listener-walk.mjs';
import {free} from './crosshand-game.mjs';
import {gloves} from './pintle-hands.mjs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {sameNotice} from '../../src/game/screens.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';
import {trial,source,plugin,success,refusal} from './crossbolt-cue.mjs';

const eq=assert.deepStrictEqual,W=XR.way,sight=world.sight,dt=1/hz;
const layouts=[1,2,3,12],sides=['left','right'];
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const v=(...a)=>new T.Vector3(...a);
const along=(e,d)=>e.rest.map((a,i)=>a+d*(e.way?.[i]??0));
const closeTime=Math.ceil(W.back*hz)+1;
const spawn=()=>makeBody({map,rules,nav,sight,free});
const space=()=>({transform:{position:v(),orientation:new T.Quaternion()}});
function controllers(hand){
  const pulses=[];
  const pads=sides.map(handedness=>({handedness,targetRaySpace:space(),gripSpace:space(),
    gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>({pressed:false,value:0})),
      hapticActuators:[{pulse:(strength,time)=>{pulses.push([handedness,strength,time]);return true;}}]}}));
  const active=pads.find(p=>p.handedness===hand);
  function sample(input,rig,point,down,gap){
    const at=rig.worldToLocal(v(...point));
    for(const p of [active.gripSpace,active.targetRaySpace])p.transform.position.copy(at);
    for(const i of [0,1]){
      const b=active.gamepad.buttons[i];b.pressed=i===0?down==='trigger':down===true;b.value=+b.pressed;
    }
    const inputSources=gap==='pad'?pads.filter(p=>p!==active):pads;
    const frame={getPose:p=>gap==='pose'&&p===active.gripSpace?null:p};
    const wish=input.read({inputSources},frame,{},dt);
    if(!gap)eq(wish.pads.left,active.gamepad);
    if(gap==='pose')assert(wish.hands.left.gripLost);
    if(gap==='pad')assert(!wish.hands.left);
    return wish;
  }
  return {pulses,sample};
}

// Inspect the submitted skin from each side. The new shape must fit in
// the reach sphere. No signal may float above the surface in screen space.
function silhouette(mesh,e){
  const g=mesh.geometry,p=g.attributes.position,n=g.attributes.normal;
  assert(!g.index&&p.count%3===0);
  const world=i=>mesh.localToWorld(v().fromBufferAttribute(p,i));
  const u=v(e.left2[0],0,e.left2[1]),out=v(e.out2[0],0,e.out2[1]);
  const horizontal=e.kind==='take'&&!e.upright;
  let reach=0,x=0,y=0,z=0;
  for(let i=0;i<p.count;i++){
    const a=world(i).sub(v(...e.rest));
    reach=Math.max(reach,a.length());x=Math.max(x,Math.abs(a.dot(u)));
    y=Math.max(y,Math.abs(a.y));z=Math.max(z,Math.abs(a.dot(out)));
    if(!(i%3)){
      const t=new T.Triangle(...[i,i+1,i+2].map(j=>v().fromBufferAttribute(p,j)));
      assert(t.getArea()>0&&t.getNormal(v()).dot(v().fromBufferAttribute(n,i))>.99999);
    }
  }
  assert(reach<W.grip);near(z,W.bar.thick/2);
  near(horizontal?x:y,W.bar.long/2);near(horizontal?y:x,1.5*W.bar.thick);
  return [horizontal?'across':'up',p.count/3,Math.round(reach*1e6)/1000];
}

function exercise(api,seed,i,hand,alt){
  XR.hands.light=hand==='left'?'right':'left';
  const body=spawn(),b=body.state,h=body.hides[i],code=h.code;
  const rig=new T.Group(),scene=new T.Scene(),tablet={group:new T.Group()};
  scene.add(rig,tablet.group);
  const game={body,live:rules,tablet,things:{group:new T.Group()}};
  const r=makeRig({free,sight,grid:nav,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=api.makeHands({rig,game}),fix=api.makeFix({game,scene});
  const {lookOut}=api.makeHide({scene,view:()=>assert.fail('no display')});
  const way=api.makeWay({scene,game,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const controller=controllers(hand),pad=makeSource({input,body:r,hands,fix,way});
  body.words(wordsOf(pad),byHandOf(pad),atEdgeOf(pad));
  const s=game.session=openSession({sim,map,rules,nav,seed,source:pad,body});
  const layout=[...s.night.hideOpen],open=!!layout[i],gone=!open&&h.coverGoneWhenShut;
  const warning=h.name+': '+h.shut;
  const dx=h.x-h.ex,dz=h.z-h.ez,d=Math.hypot(dx,dz);
  assert(body.put(h.ex-.4*dx/d,h.ez-.4*dz/d,h.x,h.z));
  r.setHead(0,rules.hand.eye,0,0,0);r.place(b.x,b.z,b.yaw);
  function fit(){
    rig.position.set(r.state.rx,r.state.ry,r.state.rz);
    rig.rotation.y=r.state.yaw;rig.updateMatrixWorld(true);
  }
  fit();
  const e=way.edgeOf(h,'in'),a=e.rest,bar=way.group.getObjectByName('way edge');
  const normal=bar.geometry,inner=way.group.getObjectByName('way edge inside');
  const material=bar.material,log=[],ink=[],asked=[],story=[],ended=[];
  let firstTie=null,geo=null,active=0,stale=0;
  s.onStep((sounds,told)=>story.push(structuredClone([b.steps,sounds,told])));
  function step(point=a,down=false,gap){
    const prior=b.phase,wish=controller.sample(input,rig,point,down,gap);
    hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    s.step();
    const cover=b.phase==='free'?null:body.hides[b.hidden];
    r.after(b,wish.crouch,cover&&{phase:b.phase,eye:cover.eye,roof:cover.roof});
    if(prior!==b.phase){
      ended.push([b.steps,b.phase]);
      if(b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(cover));
    }
    fit();hands.frame(wish,true,null);
    way.frame({presenting:true,b,dt,head:[r.state.hx,r.state.hz]});
    way.group.updateMatrixWorld(true);
    const w=way.state(),c=w.cur,m=w.drawn,use=!!pad.last.use;
    if(use)asked.push(b.steps);
    const denied=!!(m&&!m.open&&m.spent&&m.held),latched=!!(m&&!m.open&&m.spent&&!m.held);
    const crossed=alt&&denied;
    eq([bar.visible,inner.visible,!!w.panel,way.group.children.length],
      [!!w.bar,!!w.inner,!!(m&&m.mode==='in'&&m.kind!=='take'),3]);
    eq(bar.geometry!==normal,crossed);assert(bar.material===material);
    if(bar.visible){
      const hex=material.color.getHexString();
      eq([material.emissive.getHexString(),material.depthTest,material.depthWrite,material.transparent,bar.renderOrder],
        [hex,true,true,false,0]);
      if(denied){
        eq([hex,b.phase,w.bar,b.prompt,material.emissiveIntensity],[alt?refusal:success,'free',a,warning,.7]);
        active++;
        if(alt){
          if(!firstTie){firstTie=bar.geometry;geo=silhouette(bar,e);}
          assert(bar.geometry===firstTie);
        }
      }
      if(latched)stale++;
      eq(hex===refusal,crossed);
      eq(hex===success,m.spent&&(!alt||m.open));
      if(alt&&latched)eq([hex,material.emissiveIntensity],w.near?['e6a23c',.55]:['8a8f96',.3]);
      if(!denied&&!latched)ink.push([b.steps,hex,material.emissiveIntensity,bar.matrixWorld.toArray()]);
    }
    if(inner.visible)ink.push([b.steps,inner.material.color.getHexString(),inner.matrixWorld.toArray()]);
    if(!open){
      eq([b.phase,b.hidden,w.inner],['free',-1,null]);
      if(b.focus?.o===h)eq(b.prompt,warning);
      if(gone){
        assert(!c&&!way.holds()&&m?.code!==code&&!hands.state.near);
        eq([controller.pulses.length,w.pulses],[0,0]);
      }
    }
    eq([s.over,b.holding],[false,-1]);
    log.push([b.steps,b.phase,b.hidden,b.x,b.z,b.yaw,b.pitch,b.hand?.slice(),b.prompt,b.said,b.saidUntil,
      b.saidAbout,b.torch,!!hands.state.near,use,w.pulses,w.near,c,m,w.panel,w.inner,w.bar]);
    return {use,c,w};
  }
  const repeat=(n,...args)=>{for(let j=0;j<n;j++)step(...args);};
  const until=(phase,limit)=>{for(let j=0;j<limit&&b.phase!==phase;j++)step();eq(b.phase,phase);};
  function justShort(edge){
    // A grab-only edge has no travel. Test a miss 1 mm past the grip
    // radius, followed by a closed-hand return, at ALL types of edge.
    const p=edge.rest,q=p.slice();q[1]+=W.grip+.001;
    for(const t of [q,p]){
      const {use,c}=step(t,true);eq([use,c?.held??false],[false,false]);
    }
    step(p);
    if(gone||!open||!edge.way)return;
    eq(step(p,true).use,false);
    const short=step(along(edge,edge.need-.001),true);
    eq([short.c.held,short.c.spent,short.use],[true,false,false]);
    near(short.c.d,edge.need-.001);
    repeat(closeTime,p);eq(way.state().cur.d,0);
  }
  function gaps(edge){
    for(const gap of ['pose','pad']){
      const p=edge.rest;
      // Break a real hold on a travelling edge. For a one-press
      // entry, omit tracking ON the first squeeze instead.
      if(edge.way&&open)eq(step(p,true).c.held,true);
      const miss=step(p,true,gap),back=step(along(edge,edge.need+.001),true);
      for(const t of [miss,back])assert(!t.use&&!t.c?.held);
      step(p);
    }
  }
  function take(edge){
    const press=step(edge.rest,true);
    eq([press.c.held,press.c.spent,press.use],[true,!edge.way,!edge.way]);
    if(edge.way){
      const pull=step(along(edge,edge.need+.001),true);
      eq([pull.c.d,pull.c.spent,pull.use],[edge.need,true,true]);
    }
    const late=step(edge.rest,true);assert(!late.use);
    step(edge.rest);
  }
  repeat(2);
  eq([b.focus?.o.code,b.focus?.open,way.absent(h),way.state().drawn?.code===code],
    [code,open,gone,!gone]);
  justShort(e);gaps(e);
  eq(asked,[]);
  if(open){
    take(e);until('hidden',2*hz);step();
    const out=way.edgeOf(h,'out');
    eq([b.hidden,way.state().inner,way.state().cur.mode],[i,out.rest,'out']);
    justShort(out);gaps(out);
    eq(asked.length,1);take(out);until('free',2*hz);
    eq(ended.map(x=>x[1]),['entering','hidden','exiting','free']);
    eq([asked.length,way.state().pulses],[2,2]);
    eq(s.inputs.filter(q=>q.hide>=0).map(q=>q.hide),[i]);
    eq(s.inputs.filter(q=>q.leave).length,1);
  }else{
    const centre=[h.ex+dx*.51,a[1],h.ez+dz*.51];
    const verify=()=>{
      eq([b.said,b.saidUntil,b.saidAbout],[warning+'.',b.steps+150,'shut spot']);
      assert(sameNotice(b.said,b.prompt));
    };
    for(const gap of ['pose','pad']){
      const p=gone?centre:a;
      const press=step(p,gone?'trigger':true);assert(press.use);verify();
      if(!gone){
        eq([press.c.held,press.c.spent,press.c.open],[true,true,false]);
        const pull=step(along(e,e.need+.001),true);
        eq([pull.c.d,pull.use],[0,false]);
        const lost=step(a,true,gap),back=step(a,true);
        for(const t of [lost,back])assert(!t.c.held&&!t.use);
      }
      step(p);
    }
    eq([asked.length,way.state().pulses],[2,gone?0:2]);
    r.setHead(0,rules.hand.eye,0,Math.PI,0);step();
    assert(!b.focus&&b.steps<b.saidUntil&&!sameNotice(b.said,b.prompt));
    repeat(b.saidUntil-b.steps);assert(b.steps>=b.saidUntil);
    eq([ended,s.inputs.filter(q=>q.hide>=0||q.leave)],[[],[]]);
  }
  eq(layout,[...s.night.hideOpen]);eq(active,!open&&!gone?4:0);
  assert(controller.pulses.every(([side])=>side===hand));
  const events=hash([s.inputs,log,story,ended,controller.pulses,s.state(),ink]);
  way.hide();eq([way.state().shown,way.state().cur,way.holds()],[false,null,false]);
  return {seed,hand,code,open,gone,kind:e.kind,steps:b.steps,events,asked,active,stale,geo};
}

export async function matrix(){
  await gloves();
  const id=fileURLToPath(new URL('../../src/xr/way.js',import.meta.url)),vite=plugin();
  eq([vite.load(id+'?other'),vite.load('way.js'),vite.load(id)],[null,null,source()]);
  const api=Object.assign({},...await Promise.all(['way','hide','hands','fix'].map(p=>import('../../src/xr/'+p+'.js'))));
  const alt=await trial({api}),before=XR.hands.light,rows=[],places=spawn().hides;
  eq([hz,per,W.on,W.grip,W.pull,W.inside.push,places.length],[60,15,true,.14,.2,.15,23]);
  try{
    for(const seed of layouts)for(const h of places)for(const hand of sides){
      try{
        const original=exercise(api,seed,h.i,hand,false);
        const next=exercise(alt.api,seed,h.i,hand,true);
        eq({...next,geo:null},original);rows.push(next);
      }catch(err){console.error('At',seed,h.code,hand);throw err;}
    }
  }finally{XR.hands.light=before;}
  const group=code=>map.hides.find(h=>h.code===code).group;
  const codes=f=>places.map(h=>h.code).filter(code=>rows.some(r=>r.code===code&&f(r)));
  const kept=codes(r=>group(r.code)==='keep'),blocked=codes(r=>!!r.geo),away=codes(r=>r.gone);
  eq([kept.length,blocked.length,away],[8,13,['H19','H21']]);
  eq(codes(r=>r.open).length,23);
  for(const r of rows)eq(!!r.geo,!r.open&&!r.gone);
  const count=f=>rows.filter(f).length,sum=f=>rows.reduce((a,r)=>a+f(r),0);
  const data={pairs:rows.length,open:count(r=>r.open),blocked:count(r=>r.geo),absent:count(r=>r.gone),
    shortEachWay:count(r=>r.open&&r.kind!=='take'),steps:sum(r=>r.steps),crossed:sum(r=>r.active),
    stale:sum(r=>r.stale),shapes:[...new Set(rows.filter(r=>r.geo).map(r=>r.geo.join(' ')))],
    kept,physical:blocked,away,layouts,code:sha(source()),proof:hash(rows)};
  console.log('Matrix',JSON.stringify(data));return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await matrix();
