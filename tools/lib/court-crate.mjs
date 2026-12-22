// R600 offline gesture rehearsal using the existing R576 Touch Plus reader.
// It drives the XR source and gesture reader, body and night, not the renderer.
// node tools/lib/court-crate.mjs   (no recordings or old checkout needed)
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {mat4,quat} from 'gl-matrix';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {engine} from './dock-throw-replay.mjs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {ownThings} from '../../src/game/own.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR,readOptions} from '../../src/xr/numbers.js';
import {hands as names} from './tree-xr-route.mjs';
import {shift} from './tree-xr-device.mjs';
const f=Math.fround,d=Math.PI/180;

const eq=assert.deepEqual,clean=a=>JSON.parse(JSON.stringify(a));
export const seed=29,eye=640;
const {way:W}=XR,H=map.hides.find(h=>h.code==='H14');
const turn=(pitch,yaw=0)=>new T.Quaternion().setFromEuler(new T.Euler(pitch*d,yaw*d,0,'YXZ'));
const floats=a=>a.map(x=>f(x)||0);
function pad(hand,grip,q){
  const sh=new T.Vector3(...shift(hand)).applyQuaternion(q);
  return {pos:floats(grip.map((v,i)=>v-sh.getComponent(i))),rot:floats(q.toArray()),
    axes:[null,null,0,0],buttons:[0,0,0,0,0,0,0]};
}
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);

// Common title, left-hand reach, short pull, full pull and release.
// Both the hinged crate and the sliding sheet are driven in rig space;
// neither reads the player's position back to correct the next packet.
export function tape(seed){
  const hand='left',light='right',mode='walk';
  eq([hz,per,XR.stick.dead,XR.stick.walkAt,XR.turn.smooth,rules.player.walk,rules.player.run,rules.player.sneak,rules.hand.eye],
    [60,15,.15,.7,90,2,4,1,1.62]);
  const rows=[],timeline=[],labels={},query={mode:'live',tier:'quest',seed,sound:0,xrlight:light};
  const rest=[-.2,1.21,-.24],lamp=[.24,1.31,-.30],lampQ=turn(-7,6);
  const headset=(p,y)=>[0,f(rules.hand.eye),0,...floats(turn(p,y).toArray())];
  let k=0;
  function send(n,label='',{axes=[0,0],stick=0,click=false,tablet=false,trigger=false,
    grab=false,grip=rest,pitch=0,glance=0,beam=lampQ}={}){
    assert(Number.isSafeInteger(n)&&n>=0&&(!label||!Object.hasOwn(labels,label)),label);
    do{
      const m=Math.min(n,hz),q={n:m,head:headset(pitch,glance),[hand]:pad(hand,grip,turn(0)),[light]:pad(light,lamp,beam)};
      q.left.axes.splice(2,2,...floats(axes));q.right.axes[2]=f(stick);
      q.right.buttons[0]=+trigger;q.left.buttons[3]=+click;
      q[hand].buttons[4]=+tablet;q[hand].buttons[1]=+grab;
      const i=rows.length;
      if(i>2){assert(m>0);k+=m;}
      rows.push(q);timeline.push({i,k,label:n<=hz?label:''});
      n-=m;
    }while(n>0);
    if(label)labels[label]=k;
  }
  const to=(end,label,ctrl)=>send(end-k,label,ctrl);
  send(0,'enter');send(hz,'title');send(0,'start',{trigger:true});
  send(1,'ready');send(1,'dark',{trigger:true});
  function pull(grip){
    for(let j=1;j<=6;j++)send(3,j===6?'reach':'',{grip:blend(rest,grip(0),j/6),pitch:-7*j});
    for(const mm of [0,20,40,60,80,100,120,140,160,180,199,201]){
      send(1,({0:'take',100:'half',199:'under',201:'pull'})[mm],{grip:grip(mm),grab:true,pitch:-42});
    }
    const slide=k;
    send(1,'let',{grip:grip(201),pitch:-42});
    for(let j=1;j<=6;j++)send(4,'',{grip:blend(grip(201),rest,j/6),pitch:-42+7*j});
    send(60,'inside');
    return slide;
  }
  return {hand,seed,mode,eye,query,rows,timeline,labels,send,to,pull};
}

export function route(){
  const {send,to,pull,...p}=tape(seed);
  eq([map.start.x,map.start.y,H.kind,H.ex,H.ey,W.in,W.aside,W.high,W.pull,W.inside.push],
    [23,37.4,'shut',16.2,37.65,.45,.18,1.05,.2,.15]);
  const door=map.doors.find(p=>p.code==='D20');
  const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y);
  const rate=d*XR.turn.smooth/hz;
  // Predict where the fixed level walk ends; never feed back position
  // from the simulation. The left grip follows the edge's hinge arc.
  const stand=[map.start.x-204*rules.player.walk/hz*Math.sin(yaw),map.start.y-204*rules.player.walk/hz*Math.cos(yaw)];
  send(204,'west',{axes:[0,-1]});
  const stick=(yaw-Math.PI)/(60*rate);
  assert(stick>=-1&&stick<-XR.stick.dead);
  send(60,'align',{stick});
  const grip=mm=>{
    const r=2*W.aside,dist=mm/1000,arc=r-Math.sqrt(r*r-dist*dist);
    return [stand[0]-(H.ex+W.aside-arc),W.high,stand[1]-(H.ey+W.in-dist)];
  };
  const slide=pull(grip);
  to(10455,'east');to(10800,'approach');to(10815,'pass');to(11190,'westEnd');to(11205,'shelter');
  return {...p,slide,commands:hash(p.rows)};
}

const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
// As in XRFrame.getPose and XRRigidTransform: convert through the
// Float32 transform BEFORE extracting a normalized quaternion. This
// matters for the combined pitch and yaw of the over-shoulder glance.
function space(m){
  const q=mat4.getRotation(quat.create(),m);
  const orientation=new T.Quaternion(...quat.normalize(q,q));
  return {transform:{position:new T.Vector3(...m.slice(12,15)),orientation}};
}
function controller(handedness,p){
  const ray=mat4.fromRotationTranslation(mat4.create(),p.rot,p.pos);
  const offset=metaQuestTouchPlus.layout[handedness].gripOffsetMatrix;
  const grip=mat4.multiply(mat4.create(),ray,new Float32Array(offset));
  return {handedness,targetRaySpace:space(ray),gripSpace:space(grip),
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// A separate observation from each rules callback, not frame times.
export function run(api,plan,{legacyTurn=false}={}){
  const {buildThings,makeHands,makeWay,makeFix,makeHide}=api;
  const {hand,query,rows,timeline,seed,cover='H14'}=plan,previous=XR.hands.light;
  const sheet=cover==='H13';
  assert(sheet?[24,21].includes(seed):cover==='H14'&&seed===29);
  if(legacyTurn)assert(!sheet);
  try{
    readOptions('?xrlight='+query.xrlight);
    eq([XR.hands.light,query.seed],[hand==='left'?'right':'left',seed]);
    const own=ownThings(rooms,finished,map,rules.stage.switchAt);eq(own.refused,[]);
    const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
    const body=makeBody({nav,map,rules,sight,free}),b=body.state;
    const things=buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
    scene.add(rig,tablet.group,things.group);
    const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
    const {lookOut}=makeHide({scene,view:()=>assert.fail('not rendering here')});
    const way=makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    const tip=()=>XR.fix.tipGlove;
    const source=makeSource({input,body:r,hands:{...hands,tip},fix,way,
      onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const bucket=body.makers[17];
    eq([bucket.code,bucket.x,bucket.z,bucket.knock,bucket.node],['N18',10.9,31.1,.45,6184]);
    const h=body.hides.find(h=>h.code===cover);
    const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    const changes=[],beats=[],frames=[],uses=[],steps=[],events=[],offers=[];
    let title=0,held=false,session;
    for(const [i,row] of rows.entries()){
      const {head,n}=row,dt=n/hz;
      const viewer=space(mat4.fromRotationTranslation(mat4.create(),head.slice(3),head));
      const rot=new T.Euler().setFromQuaternion(viewer.transform.orientation,'YXZ');
      r.setHead(...head.slice(0,3),rot.y,rot.x);
      const inputSources=names.map(k=>controller(k,row[k]));
      const wish=input.read({inputSources},{getPose:p=>p},{},dt);rest(wish);
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed});
        const night=session.night;
        eq(h.i,sheet?12:13);
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[1,0,map.start.x,map.start.y]);
        session.onStep((sounds,told,s)=>{
          const c=night.C[0];eq(c.id,'statue');
          const t=night.t;
          beats.push(clean({step:b.steps,rule:night.step,t,phase:b.phase,guard:[b.x,b.z],
            hidden:night.P.hidden,entering:night.P.entering,...(sheet?{awake:c.awake}:{}),mode:c.mode,at:night.posOf(c),dist:c.dP,
            heard:c.heardAt,noise:night.sounds,goal:c.last,node:c.node,by:c.ep?.player??false,
            hide:c.heardHide,...(sheet?{knows:c.knowsHide}:{}),direct:c.eP,guardNode:night.P.node,events:told,sounds,input:s.inputs.at(-1),
            ...(sheet?{others:night.C.slice(1).map(q=>[q.id,q.awake])}:
              {bucket:{code:bucket.code,at:[bucket.x,bucket.z],trigger:bucket.knock,node:bucket.node,
                until:night.nmDone[bucket.i],broken:bucket.broken}}),open:[night.hideOpen[12],night.hideOpen[13]],
            jobs:night.jobs.map(j=>[j.code,j.fixedAt])}));
          for(const e of told)events.push({step:b.steps,t,...e});
        });
      }
      const was=b.phase;
      for(let j=0;j<n&&!session.over;j++){
        rest(wish);
        const phase=b.phase;
        session.step();
        const hide=b.phase==='free'?null:body.hides[b.hidden];
        r.after(b,wish.crouch,hide&&{phase:b.phase,eye:hide.eye,roof:hide.roof});
        if(b.phase==='free')assert(body.ok(b.x,b.z));
        else eq(hide.code,cover);
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code===cover&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      // index.js R592 turns after the first packet that finds the player
      // hidden, not as soon as the hand opens the entrance. Retain the
      // earlier rehearsal only to reproduce the recorded R599 digest.
      const turnNow=legacyTurn?was==='free'&&b.phase!=='free':
        (was==='entering'||was==='free')&&b.phase==='hidden';
      if(turnNow&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(h));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
      const {cur,pulses,last,near,bar,inner,panel}=way.state();
      frames.push(clean({i,label:timeline[i].label,k:b.steps,t:session.night.t,phase:b.phase,x:b.x,z:b.z,
        yaw:b.yaw,pitch:b.pitch,pace:b.pace,torch:b.torch,tablet:b.tablet,focus:b.focus?.o?.code,
        prompt:b.prompt,cur,pulses,last,near,bar,inner,panel}));
      if(!session.over)eq(b.steps,timeline[i].k);
      if(session.over)break;
    }
    const cue=(what)=>beats.flatMap(q=>q.sounds.filter(e=>e.what===what).map(e=>[q.t,e]));
    const stepsCue=cue('steps'),knocks=cue('knocked');
    const music=beats.find(q=>q.sounds.some(e=>e.what==='music'&&e.near.some(c=>c.who==='statue')));
    const {night}=session;
    const summary={hand,slide:plan.slide,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,warning:music?.t,
      body:hash(steps),rules:hash(beats),footsteps:stepsCue.length,knocks};
    return {plan,summary,publicResult:session.state().result,beats,events,frames,offers,steps};
  }finally{readOptions('?xrlight='+previous);}
}

// A pressed grip, a short-of-threshold sample and a use one step later.
// Compare the actual body and the Statue's rule events, not just a pose.
export async function check(){
  const plan=route(),{api}=await engine(),v=run(api,plan,{legacyTurn:true});
  const {frames,summary:s,beats}=v;
  const at=label=>frames.find(r=>r.label===label);
  const samples=beats.filter(q=>[174,179.75,180,186.25].includes(q.t))
    .map(q=>[q.step,q.t,q.phase,q.mode,q.at.map(x=>Math.round(1000*x))]);
  eq([plan.commands,s.steps,s.t,s.result],['7fef0dd0c4f589c35247c0f63a7adf4af57f9840b19407fa3bd0f1132b4e1659',11205,186.5,null]);
  eq(s.uses,[[296,'free']]);eq(plan.slide,296);
  eq(s.changes,[[301,5,'entering'],[376,6.25,'hidden']]);
  eq([at('take').cur.code,at('take').cur.held,at('take').cur.rest],['H14',true,[16.38,1.05,38.1]]);
  eq([at('under').cur.held,Math.round(1e3*at('under').cur.d),at('under').pulses],[true,199,0]);
  eq([at('pull').pulses,at('pull').last.code,at('pull').cur.d],[1,'H14',.2]);
  eq([at('shelter').phase,at('shelter').pulses],['hidden',1]);
  assert(frames.filter(t=>t.k>=2).every(t=>!t.torch&&!t.tablet));
  eq(samples.map(q=>[q[1],q[2],q[3]]),[174,179.75,180,186.25].map(t=>[t,'hidden','patrol']));
  eq(samples.map(q=>q[4]),[[23860,37450],[17162,36450],[16869,36416],[9774,34550]]);
  const digest=hash({s,samples,steps:v.steps,beats:v.beats});
  eq(digest,'c20b1d83618c9bdd0311fc5805d950cf3c33511619f06787928669bb68d39459');
  return {s,samples,digest};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {s,samples,digest}=await check();
  console.log('Controller visit',JSON.stringify(s));
  console.log('Statue on patrol',JSON.stringify(samples));
  console.log('Crate controller verified',digest);
}
