// R553–554. A fresh game for each list of poses/buttons. Do not inject
// a use action, place a guard after the title, or drive off an observation.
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
import {tape,hands as names,mirrored,gripOffset,seed} from './tree-xr-route.mjs';

const eq=assert.deepEqual,clean=a=>JSON.parse(JSON.stringify(a));
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
// Match the device transform on a fresh visit without changing the legacy
// planning fixture used in the earlier, pitch-only checks. See court-xr-play.
function trackedSpace(m){
  const q=mat4.getRotation(quat.create(),m);
  const orientation=new T.Quaternion(...quat.normalize(q,q));
  return {transform:{position:new T.Vector3(...m.slice(12,15)),orientation}};
}
function trackedPad(handedness,p){
  const ray=mat4.fromRotationTranslation(mat4.create(),p.rot,p.pos);
  const offset=metaQuestTouchPlus.layout[handedness].gripOffsetMatrix;
  const grip=mat4.multiply(mat4.create(),ray,new Float32Array(offset));
  return {handedness,targetRaySpace:trackedSpace(ray),gripSpace:trackedSpace(grip),
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
function controller(handedness,p){
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const center=new T.Vector3(...gripOffset(handedness)).applyQuaternion(orientation).add(position);
  return {handedness,targetRaySpace:{transform:{position,orientation}},gripSpace:{transform:{position:center,orientation}},
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
// Changing the free hand reflects the other controller, including its
// aim. Keep the raw recordings. Compare every property except the three
// beam direction numbers exactly; check those in the guard's basis at
// the callback, before the next step. The opening view is not reflected.
export function compareRoles(left,right,steps,{browser=false}={}){
  eq(left.length,right.length);assert(left.length>1);
  eq(left[0],right[0]);eq(left[0].step,0);
  let maxError=0,turned=0;
  for(let i=1;i<left.length;i++){
    const a=left[i],b=right[i],id='hand roles at '+a.step;
    eq(a.step,i*per,id);
    const {fx:x,fy:y,fup:z,...l}=a.input,{fx:u,fy:v,fup:w,...r}=b.input;
    eq({...a,input:l},{...b,input:r},id);
    const yaw=steps[a.step-1][2],s=Math.sin(yaw),c=Math.cos(yaw);
    assert([x,y,z,u,v,w,yaw].every(Number.isFinite),id);
    const err=Math.max(Math.abs((x-u)*s+(y-v)*c),Math.abs((x+u)*c-(y+v)*s),
      Math.abs(z-w),Math.abs(Math.hypot(x,y)-1),Math.abs(Math.hypot(u,v)-1));
    // The browser is also checked separately against each planned beam.
    assert(err<=(browser?1e-10:2e-15),id+' reflection residual '+err);
    maxError=Math.max(maxError,err);
    if(Math.hypot(x-u,y-v)>.01)turned++;
  }
  eq(turned,left.length-1);
  return {callbacks:left.length,reflected:turned,maxError};
}
// A separate observation from each rules callback, not frame times.
export function run(api,plan,records=rooms){
  const {buildThings,makeHands,makeWay,makeFix,makeHide}=api;
  const {hand,query,rows,timeline}=plan,previous=XR.hands.light;
  try{
    readOptions('?xrlight='+query.xrlight);
    // R651: use the title seed, not a pre-filled or patched night. Old
    // recordings remain locked to 666. Never edit the availability table.
    const rail=plan.watchRail===true;
    const startSeed=rail&&[621,1180].includes(query.seed)?query.seed:seed;
    eq([XR.hands.light,query.seed],[hand==='left'?'right':'left',startSeed]);
    const own=ownThings(records,finished,map,rules.stage.switchAt);eq(own.refused,[]);
    const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
    const body=makeBody({nav,map,rules,sight,free}),b=body.state;
    const things=buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
    scene.add(rig,tablet.group,things.group);
    const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
    const {lookOut}=makeHide({scene,view:()=>assert.fail('not rendering here')});
    const way=makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    const tip=()=>hand==='right'?mirrored(XR.fix.tipGlove):XR.fix.tipGlove;
    const source=makeSource({input,body:r,hands:{...hands,tip},fix,way,
      onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    // R649: the same title recording can take the Lobby instead of H15.
    // Select only which *observed* entry to assert and which ordinary
    // lookout to read on entry. No change to availability or game input.
    const observed=rail?'H21':plan.watchLocker===true?'H22':'H15';
    const h=body.hides.find(h=>h.code===observed);
    // A second visit is an assertion, not a steering cue. Only the
    // recording that continued through the J4 repair may switch spots.
    // R659: at the end of the recorded recorder visit, the continuation
    // may assert a third hiding place. This does not generate any input.
    // R666: after all three repairs, verify only the door of the shrine.
    // Like the earlier locker, this selects an assertion, not a destination.
    const watching=k=>plan.watchShrine===true&&k>41149?'H18':
      plan.afterRecorder===true&&k>21722?'H22':
      plan.watchSheets&&k>7833?'H4':observed;
    const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
    const changes=[],beats=[],frames=[],uses=[],steps=[],events=[],offers=[];
    let title=0,held=false,session;
    for(const [i,row] of rows.entries()){
      const {head,n}=row,dt=n/hz,pitch=2*Math.atan2(head[3],head[6]);
      if(plan.trackedTurn){
        // R645 observation only. As in xr/index, let the ordinary rig read
        // both axes of the tracked headset. Never steer the body directly.
        const q=trackedSpace(mat4.fromRotationTranslation(mat4.create(),head.slice(3),head)).transform.orientation;
        assert(Math.abs(q.length()-1)<1e-6);
        const a=new T.Euler().setFromQuaternion(q,'YXZ');
        r.setHead(...head.slice(0,3),a.y,a.x);
      }else{
        eq(head.slice(4,6),[0,0]);r.setHead(...head.slice(0,3),0,pitch);
      }
      const inputSources=names.map(k=>(plan.trackedTurn?trackedPad:controller)(k,row[k]));
      const wish=input.read({inputSources},{getPose:p=>p},{},dt);rest(wish);
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed:startSeed});
        const night=session.night;
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[rail&&startSeed===666?0:1,0,map.start.x,map.start.y]);
        if(plan.watchSheets)eq([startSeed,observed,...['H3','H4'].map(code=>
          night.hideOpen[body.hides.find(a=>a.code===code).i])],[1180,'H21',0,1]);
        if(plan.afterRecorder===true)eq([plan.watchSheets,startSeed,
          night.hideOpen[body.hides.find(a=>a.code==='H22').i]],[true,1180,1]);
        if(plan.watchShrine===true)eq([plan.watchCase,plan.afterRecorder,startSeed,
          body.hides[17].code,night.hideOpen[17]],[true,true,1180,'H18',1]);
        session.onStep((sounds,told,s)=>{
          const c=night.C[2];eq(c.id,'listener');
          const t=night.t;
          beats.push(clean({step:b.steps,rule:night.step,t,phase:b.phase,guard:[b.x,b.z],
            hidden:night.P.hidden,entering:night.P.entering,mode:c.mode,at:night.posOf(c),dist:c.dP,
            heard:c.heardAt,events:told,sounds,input:s.inputs.at(-1),jobs:night.jobs.map(j=>[j.code,j.fixedAt])}));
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
        else eq(hide.code,watching(b.steps));
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code===watching(b.steps)&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      // R592 happens on the first hidden picture, not during entry.
      const face=plan.trackedTurn?(was==='free'||was==='entering')&&b.phase==='hidden':
        was==='free'&&b.phase!=='free';
      if(face&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));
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
    const music=beats.find(q=>q.sounds.some(e=>e.what==='music'&&e.near.some(c=>c.who==='listener')));
    const {night}=session;
    const summary={hand,slide:plan.slide,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,warning:music?.t,
      body:hash(steps),rules:hash(beats)};
    const state=session.state();
    if(rail){
      summary.hides=state.hides;
      summary.wakes=state.creatures.map(c=>[c.id,c.wakeAt]).sort((a,b)=>a[1]-b[1]);
    }
    return {plan,summary,publicResult:state.result,beats,events,frames,offers,steps};
  }finally{readOptions('?xrlight='+previous);}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  const [hand='left',...at]=process.argv.slice(2);
  for(const h of hand==='both'?names:[hand])for(const k of at.length?at:[2520]){
    const r=run(api,tape(h,+k));console.log('Tree run',JSON.stringify(r.summary));
    if(hand==='both'||at.length>1)continue;
    console.log('Events',JSON.stringify(r.events));
    for(const v of r.frames.filter(t=>t.label)){
      const c=v.cur;
      console.log(v.k,v.t,v.label,v.phase,v.x.toFixed(4),v.z.toFixed(4),v.yaw.toFixed(3),
        v.pace,v.torch?'+':'-',v.tablet?'map':'',v.focus??'',v.near?'near':'',c?.held?'held':'',c?.d?.toFixed(4)??'',v.pulses);
    }
  }
}
