// R719. Seed 7, H2 followed by H6. Use the same live XR controller
// conversion and per-tick observations as trolley-pass-play. Do not
// relax that observer's one-hide guarantee or change its sealed source.
// Both paths must first replay the completed PA and phone visits.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {mat4,quat} from 'gl-matrix';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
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
const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a));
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
import {mount} from './tree-xr-armour.mjs';
export async function playCover(api,plan){
  const {buildThings,makeHands,makeWay,makeHide}=api,coverCode='H2';
  const {hand,query,rows,timeline,seed}=plan,previous=XR.hands.light;
  eq([plan.cover,plan.next,seed,hand,hz,per],['H2','H6',7,'left',60,15]);
  // R722 may use a third shelter only AFTER the complete R721 visit.
  // This selects the expected observation, not an input to the game.
  if(plan.third!==undefined)eq([plan.third,timeline[957].k,hash(rows.slice(0,958))],
    ['H17',38089,'7b344ea7f463a368c0a6ca030af67c06d59b57080c11cc4951e271fc26d074eb']);
  eq([plan.labels.afterCall,timeline[552].k,hash(rows.slice(0,553)),hash(rows)],
    [21707,21707,'050001e663614f89b29ad80f92d970e2e88d896fb90c848014f5dc2df53137d3',plan.commands]);
  const props=await mount(api,['phone_handset']);
  const makeFix=o=>{o.scene.add(props);return api.makeFix(o);};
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
    const h=body.hides.find(o=>o.code===coverCode);
    const gap=body.hides.find(o=>o.code===plan.next);
    eq([gap.i,gap.kind,gap.x,gap.z,gap.ex,gap.ez,gap.node],[5,'shut',49.2,.55,49.2,1.45,170]);
    eq([h.i,h.kind,h.eye,h.x,h.z,h.node],[1,'under',.3,3.8,4.95,1051]);
    const lid=plan.third&&body.hides.find(o=>o.code===plan.third);
    if(lid)eq([lid.i,lid.kind,lid.ex,lid.ez],[16,'shut',46.8,28.3]);
    const expectedDoor=()=>lid&&b.steps>38089?lid:b.steps>plan.labels.afterCall?gap:h;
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
        eq([night.hideOpen[h.i],b.steps,b.x,b.z],[1,0,map.start.x,map.start.y]);
        eq([night.order[0],night.hideOpen[0],h.ex,h.ez,h.roof],[1,0,3.8,6.45,.5]);
        eq(night.hideOpen[gap.i],1);
        eq(night.C.map(c=>c.id),['statue','lamp','listener']);
        session.onStep((sounds,told,s)=>{
          const {t,P}=night,actors=night.C.map(c=>{
            const at=night.posOf(c);
            return {id:c.id,awake:c.awake,mode:c.mode,at,node:c.node,sees:c.sees,
              knows:c.knowsHide,heard:c.heardAt,heardHide:c.heardHide,
              fromCover:Math.hypot(at[0]-h.x,at[1]-h.z),path:c.dP,direct:c.eP};
          });
          beats.push(clean({step:b.steps,rule:night.step,t,phase:b.phase,guard:[b.x,b.z],
            hidden:P.hidden,entering:P.entering,actors,events:told,sounds,input:s.inputs.at(-1),
            open:night.hideOpen[h.i],noise:night.sounds,guardNode:P.node,
            flash:P.flash,tablet:P.tablet,own:P.own,dockLight:night.roomLitEff(s.R.dock),
              grace:night.C[1].graceUntil,ray:[night.C[1].px,night.C[1].py,P.px,P.py]}));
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
        else eq(hide.code,expectedDoor().code);
        if(source.last.use)uses.push([b.steps,phase]);
        if(b.phase!==phase)changes.push([b.steps,session.night.t,b.phase]);
        if(b.focus?.o.code===expectedDoor().code&&b.focus.open&&b.phase==='free')offers.push(b.steps);
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      // As in the installed rig, only turn on the first hidden frame.
      if((was==='entering'||was==='free')&&b.phase==='hidden'&&XR.hide.turn&&rules.stage.hide.turn!==false)
        r.face(lookOut(expectedDoor()));
      const p=r.rig(0),hs=r.state;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
      if(b.steps===plan.labels.takePhone){
        const q=fix.state().pieces.J2;
        eq([q.real,q.adopted,q.told,q.drawn,q.held],[true,true,true,false,true]);
        assert(api.propBody('phone_handset@J2').parent===props);
      }
      way.frame({presenting:!session.over,dt,head:[hs.hx,hs.hz],b});
      const {cur,pulses,last,near,bar,inner,panel}=way.state();
      frames.push(clean({i,label:timeline[i].label,k:b.steps,t:session.night.t,phase:b.phase,x:b.x,z:b.z,
        yaw:b.yaw,pitch:b.pitch,pace:b.pace,torch:b.torch,tablet:b.tablet,focus:b.focus?.o?.code,
        prompt:b.prompt,cur,pulses,last,near,bar,inner,panel}));
      if(!session.over)eq(b.steps,timeline[i].k);
      if(session.over)break;
    }
    const {night}=session;
    const summary={wait:plan.opts.leave,tape:plan.commands,steps:b.steps,t:night.t,
      result:night.done?night.result:null,offer:offers[0],uses,changes,calls:beats.length,
      body:hash(steps),rules:hash(beats)};
    return {plan,summary,beats,events,frames,offers,steps};
  }finally{readOptions('?xrlight='+previous);}
}
