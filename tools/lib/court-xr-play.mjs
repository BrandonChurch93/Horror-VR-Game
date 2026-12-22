// R576. Run a second night from the exact same IWER controller tape,
// through the actual XR source, gesture reader, body and simulation.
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
import {route,seed} from './court-xr-route.mjs';

const eq=assert.deepEqual,clean=a=>JSON.parse(JSON.stringify(a));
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
export function run(api,plan){
  const {buildThings,makeHands,makeWay,makeFix,makeHide}=api;
  const {hand,query,rows,timeline}=plan,previous=XR.hands.light;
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
    const h=body.hides.find(h=>h.code==='H13');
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
        eq(night.hideOpen[13],0);
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[1,0,map.start.x,map.start.y]);
        session.onStep((sounds,told,s)=>{
          const c=night.C[2];eq(c.id,'listener');
          const t=night.t;
          beats.push(clean({step:b.steps,rule:night.step,t,phase:b.phase,guard:[b.x,b.z],
            hidden:night.P.hidden,entering:night.P.entering,mode:c.mode,at:night.posOf(c),dist:c.dP,
            heard:c.heardAt,noise:night.sounds,goal:c.last,node:c.node,by:c.ep?.player??false,
            hide:c.heardHide,direct:c.eP,guardNode:night.P.node,events:told,sounds,input:s.inputs.at(-1),
            bucket:{code:bucket.code,at:[bucket.x,bucket.z],trigger:bucket.knock,node:bucket.node,
              until:night.nmDone[bucket.i],broken:bucket.broken},open:[night.hideOpen[12],night.hideOpen[13]],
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
        else eq(hide.code,'H13');
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code==='H13'&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(h));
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
    const music=beats.find(q=>q.sounds.some(e=>e.what==='music'&&e.near.some(c=>c.who==='listener')));
    const {night}=session;
    const summary={hand,slide:plan.slide,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,warning:music?.t,
      body:hash(steps),rules:hash(beats),footsteps:stepsCue.length,knocks};
    return {plan,summary,publicResult:session.state().result,beats,events,frames,offers,steps};
  }finally{readOptions('?xrlight='+previous);}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {api}=await engine();
  for(const id of process.argv.slice(2)){
    const [mode,slow,hesitate,lag]=id.split(':');
    const plan=mode==='early'?route('dash',{lead:5}):route(mode,{slow:+slow||0,hesitate:+hesitate||0,lag:+lag||0});
    const {summary:s,beats,frames,events}=run(api,plan);
    console.log('Court',id,JSON.stringify(s));
    for(const p of frames.filter(f=>['stop','ready','matched','sound','near','arrive','grasp','short','slide','safe'].includes(f.label)))
      console.log(p.label,p.k,p.t,p.x.toFixed(5),p.z.toFixed(5),p.yaw.toFixed(4),p.phase,p.cur?.code,p.cur?.d,p.pulses);
    console.log(JSON.stringify(events.filter(e=>e.t>=129)));
    console.log(JSON.stringify(beats.filter(q=>q.t>=129.25&&q.t<=135).map(q=>[q.t,q.phase,q.mode,+q.dist.toFixed(2),q.heard,q.hide,q.input?.pace,q.input?.bumps])));
  }
}
