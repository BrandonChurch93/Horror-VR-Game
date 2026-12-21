// R499. Button and pose fixture for *one* game instance. Use the same four
// GLBs and title-to-case inputs as R498. Only player input changes. In
// particular no call to a placement, repair, wake, time or finish shortcut.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Scene,Group,Euler,Quaternion,Vector3} from 'three';
import {engine} from './egress-controls.mjs';
import {map,nav,world,rules,hz,per,hash} from './listener-walk.mjs';
import {route} from './egress-route.mjs';
import {turn,prefix} from './case-key-route.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {makeKeyboardMouse,wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

const {seed,offset}=JSON.parse(readFileSync('tools/lib/dock-throw-inputs.json'));
const eq=assert.deepEqual,free=new Uint8Array(readFileSync('data/free.u8')),sight=world.sight;
const p=route('sneak'),i=p.timeline.findIndex(t=>t.label==='lock-take'),rows=p.payload.rows;
const end=p.timeline.findIndex(t=>t.label==='release-key');
eq([seed,p.commands,p.timeline[i-1].k,p.timeline[end].k,XR.fix.behind,XR.hands.light],
  [1,prefix,turn,turn+91,8,'right']);
export const approach=rows.slice(0,i),original=rows.slice(i,end+1);
const q0=new Quaternion(...rows[i].left.rot).normalize(),q1=new Quaternion(...rows[end].left.rot).normalize();
assert(Math.abs(q0.angleTo(q1)-Math.PI/2)<1e-6);
const grip=h=>new Vector3(...offset).applyQuaternion(new Quaternion(...h.rot)).add(new Vector3(...h.pos));
const hub=grip(rows[i].left);
assert(hub.distanceTo(grip(rows[end].left))<1e-6);

// Roll about the same axis as the original motion and adjust the ray so
// that the *grip* stays put (the two spaces have different origins).
export function wrist(n,degrees=0,closed=true,loss=null){
  assert(Number.isInteger(n)&&n>0&&degrees>=-90&&degrees<=90.000001);
  const t=structuredClone(rows[i]),h=t.left;t.n=n;h.buttons[1]=Number(closed);
  const q=q0.clone().slerp(q1,degrees/90);
  h.rot=q.toArray();h.pos=hub.clone().sub(new Vector3(...offset).applyQuaternion(q)).toArray();
  assert(grip(h).distanceTo(hub)<1e-10);
  return {...t,loss};
}
function pad(handedness,h){
  const orientation=new Quaternion(...h.rot),position=new Vector3(...h.pos);
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:grip(h),orientation}},
    gamepad:{axes:h.axes,buttons:h.buttons.map(value=>({value,pressed:value===1}))}};
}

// Exercise the keyboard's real keydown/up handlers. No browser or pointer
// locking in this fixture; never give a made-up repair intent to a body.
function keyboard(){
  const handlers=new Map();
  const canvas={addEventListener(){}};
  assert(!globalThis.document&&!globalThis.addEventListener);
  globalThis.addEventListener=(name,fn)=>handlers.set(name,fn);
  globalThis.document={pointerLockElement:null};
  try{
    const keys=makeKeyboardMouse(canvas);
    return {keys,e:down=>handlers.get(down?'keydown':'keyup')({code:'KeyE',repeat:false})};
  }finally{delete globalThis.addEventListener;delete globalThis.document;}
}
export async function fixture(){
  const {api,props}=await engine(),sim=createSim(world);
  const body=makeBody({map,nav,sight,rules,free}),b=body.state,rig=new Group(),scene=new Scene();
  const things=api.buildThings({body,map,nav,rules}),game={body,things,live:rules,tablet:{group:new Group()}};
  scene.add(things.group,rig,game.tablet.group,props.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=api.makeHands({game,rig}),fix=api.makeFix({game,scene});
  const {lookOut}=api.makeHide({scene,view:()=>assert.fail('No renderer')});
  const way=api.makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const rest=wish=>hands.rest(wish,r.state.hideEye!==null&&r.state.lift<0?XR.hide.handFloor-r.state.ry:null);
  const vr=makeSource({input,body:r,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
    onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
  const {keys,e}=keyboard();
  let active=vr,last='free',s,frames,paid,fixed,history,pre;
  // Like game.js: one permanent source, changing filler; like index.js:
  // the session leaves and the next tracked head places the rig, NOT b.
  const source={start(sd){last='free';active.start(sd);},read(state,night){
    last=state.phase;return active.read(state,night);
  }};
  function switchTo(next){
    if(active!==next){
      active.stop();next.start(seed,{flashlight:b.torch,phase:b.phase,phaseWas:last});active=next;
    }
    body.words(wordsOf(active),byHandOf(active),atEdgeOf(active));
  }
  function leave(){
    fix.hide();way.hide();hands.reset();vr.reset();r.seat(0);
    rig.position.set(0,0,0);rig.rotation.set(0,0,0);
  }
  function start(){
    if(s){
      eq(active,vr);leave();vr.stop();input.reset();
      // Reuse the same prop bodies, controller, source, fixing system,
      // game body and seed. No transplanted job objects or new assets.
      game.session=null;
    }
    const old=s;s=null;frames=[];paid=[];fixed=[];history=[];pre=null;
    switchTo(vr);
    for(const [j,t] of approach.entries()){
      send(t);
      if(j===2)assert(s&&s!==old&&s.night!==old?.night);
    }
    const q=state();
    eq([b.steps,b.focus?.o.code,q.work,q.key,q.held,q.torch],[turn,'J7',1.5,0,false,true]);
    // At alpha zero the moving case shows the last of 90 intervals
    // one body step after the counter. This also holds on the R498 tape.
    assert(Math.abs(q.door+50/90)<1e-8);
    pre={inputs:hash(s.inputs),guard:[b.x,b.z],work:[...paid],takes:q.takes,lets:q.lets};
    eq(pre.work.length,6);
    return pre;
  }
  function state(){
    const job=s.night.jobs.find(j=>j.code==='J7'),f=fix.state(),j=f.pieces.J7,[door,key]=j.parts;
    eq([door.body,key.body],['case_door@J7','case_key@J7']);
    return {k:b.steps,t:s.night.t,work:job.prog,done:job.fixedAt,torch:b.torch,
      door:door.value,key:key.value,held:key.held,takes:key.takes,lets:key.lets,
      turned:key.turned,use:j.use,seen:!!f.hand,hand:f.hand?.grip};
  }
  let title,prior;
  function send(t){
    const {n,head,loss}=t,dt=n/hz,nowKeys=t.e!==undefined;
    let wish;
    if(nowKeys){
      if(active!==keys){leave();switchTo(keys);}
      e(t.e);
    }else{
      const seen=new Euler().setFromQuaternion(new Quaternion(...head.slice(3)),'YXZ');
      r.setHead(...head.slice(0,3),seen.y,seen.x);
      if(active!==vr){
        input.reset();hands.reset();vr.reset();
        globalThis.document={pointerLockElement:null};
        try{switchTo(vr);}finally{delete globalThis.document;}
      }
      const L=pad('left',t.left),R=pad('right',t.right);
      const src={inputSources:loss==='pad'?[R]:[L,R]};
      const missing=x=>loss==='pose'&&(x===L.targetRaySpace||x===L.gripSpace);
      wish=input.read(src,{getPose:x=>missing(x)?null:x},{},dt);
      rest(wish);
      if(!s){
        if(t===approach[0]){title=0;prior=false;}
        if(!wish.trigger||prior||title<XR.words.startAfter*hz){title+=n;prior=wish.trigger;return;}
        eq([t===approach[2],n],[true,0]);
        s=game.session=openSession({sim,map,nav,rules,body,source,seed});
        s.onStep((_sounds,events,v)=>{
          if(v.inputs.at(-1).fix>=0){
            eq(v.inputs.at(-1).fix,0);paid.push(v.night.t);
          }
          for(const ev of events)if(ev.type==='fixed')fixed.push([b.steps+1,v.night.t,ev.job]);
        });
      }
    }
    const before=b.phase;
    for(let a=0;a<n;a++){
      assert(!s.over);if(wish)rest(wish);s.step();
      const h=b.phase==='free'?null:body.hides[b.hidden];
      if(wish)r.after(b,wish.crouch,h&&{phase:b.phase,eye:h.eye,roof:h.roof});
      if(b.steps>turn)history.push([b.steps,s.night.jobs[0].prog,s.night.jobs[0].fixedAt,b.torch]);
    }
    if(wish){
      if(before==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)r.face(lookOut(body.hides[b.hidden]));
      const pose=r.rig(0);rig.position.set(pose.x,pose.y,pose.z);
      rig.rotation.y=pose.yaw;rig.updateMatrixWorld(true);
    }
    things.show(s,s.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
    if(wish){
      const at=[r.state.hx,r.state.hz];
      fix.frame({presenting:true,dt,at});way.frame({presenting:true,dt,head:at,b});
    }
    if(b.steps>turn){
      const q=state();
      assert(b.phase==='free'&&b.holding===-1&&b.torch,'Unobstructed at the case with the torch on');
      eq([b.x,b.z],pre.guard);eq(q.door,0);
      frames.push({...q,keys:nowKeys});return q;
    }
  }
  function report(){
    const q=state();
    eq(history.length,b.steps-turn);eq(s.inputs.length,Math.ceil(b.steps/per));
    return {paid:paid.slice(6),fixed,step:b.steps,degrees:q.key,work:q.work,
      takes:q.takes-pre.takes,lets:q.lets-pre.lets,clock:hash(history),frames:hash(frames),inputs:hash(s.inputs)};
  }
  return {start,send,state,report,get frames(){return frames;},get inputs(){return structuredClone(s.inputs);}};
}
