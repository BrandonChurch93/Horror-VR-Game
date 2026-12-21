// R501. An input replay, not a renderer. Same controller, session and
// keyboard path as case-key-hands; use the actual J1, J12, J3 and J8
// parts instead of the key. Recreate the scene on each independent run.
// No stand(), set-fault, injected command, forced time or enemy movement.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {Texture,TextureLoader,Scene,Group,Euler,Quaternion,Vector3} from 'three';
import {ownThings} from '../../src/game/own.js';
import {map,nav,world,rules,hz,per,hash,sha} from './listener-walk.mjs';
import {offset,parts} from './wrist-route.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {makeKeyboardMouse,wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {openSession} from '../../src/game/session.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,free=new Uint8Array(read('data/free.u8')),sight=world.sight;
const grip=h=>new Vector3(...offset).applyQuaternion(new Quaternion(...h.rot)).add(new Vector3(...h.pos));
let modules;
async function source(){
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  return Promise.all(['world/props','game/things','xr/fix','xr/way','xr/hide','xr/hands']
    .map(k=>import('../../src/'+k+'.js')));
}
async function engine(){
  const libs=await (modules??=source());
  const api=Object.assign({},...libs),all=JSON.parse(read('data/props.json'));
  const only=['shatter','shatter_broken',...Object.values(parts).flat().map(x=>x.split('@')[0])];
  const bag=Object.fromEntries(only.map(k=>[k,all[k]]));
  const rooms=JSON.parse(read('data/rooms.json')),finished=['plant','rest','workshop','paintings'];
  const base='https://fixture.invalid/';
  const pending=new Map(Object.values(bag).map(p=>[base+p.file,p]));
  const proto=TextureLoader.prototype,restore=proto.loadAsync;
  const {fetch,ProgressEvent}=globalThis;
  let props;
  try{
    globalThis.fetch=async request=>{
      const data=pending.get(request.url);assert(data);pending.delete(request.url);
      const x=read('public/'+data.file);eq(sha(x),data.sha256);
      return new Response(x);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new Texture();
    props=await api.loadProps(bag,base);
    eq([pending.size,props.standIns],[0,[]]);
  }finally{
    proto.loadAsync=restore;globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;
  }
  const build=opts=>{
    const own=ownThings(rooms,finished,opts.map,opts.rules.stage.switchAt);
    eq(own.refused,[]);
    for(const [id,names] of Object.entries(parts)){
      eq(own.by.get(id).move.map(m=>m.name),names);
      for(const n of names)assert(api.propBody(n)?.parent);
    }
    return api.buildThings({...opts,own,finished});
  };
  return {props,api:{...api,buildThings:build}};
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
  let seed,code,approach,turn;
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
  let active=vr,last='free',s,frames,paid,fixed,history,pre,events,beats;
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

  function start(plan){
    ({seed,code,approach,turn}=plan);
    if(s){
      eq(active,vr);leave();vr.stop();input.reset();game.session=null;
    }
    const prev=s;s=null;frames=[];paid=[];fixed=[];history=[];events=[];beats=[];pre=null;
    switchTo(vr);
    for(const [j,t] of approach.entries()){
      send(t);
      if(j===2)assert(s&&s!==prev&&s.night!==prev?.night&&s.brain===null);
    }
    const q=state();eq([b.steps,b.focus?.o?.code,q.held,q.torch],[turn,code,false,true]);
    pre={guard:[b.x,b.z],yaw:b.yaw,work:q.work,inputs:hash(s.inputs),ticks:beats.length,
      takes:q.takes,lets:q.lets,paid:structuredClone(paid),fixed:structuredClone(fixed)};
    return pre;
  }
  const target=()=>s.night.jobs.find(j=>j.code===code);
  function state(){
    const f=fix.state(),j=f.pieces[code],p=j.parts.at(-1),job=target();
    assert(job&&j.real&&!j.drawn,code+' not a room mechanism');
    eq(j.parts.map(t=>t.body),parts[code]);eq(p.kind,'knob');
    return {k:b.steps,t:s.night.t,work:job.prog,done:job.fixedAt,torch:b.torch,
      held:p.held,takes:p.takes,lets:p.lets,turned:p.turned,degrees:p.value,
      use:j.use,seen:!!f.hand,hand:f.hand?.grip,part:p.at,far:p.far,focus:b.focus?.o?.code};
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

        s.onStep((sounds,told,v)=>{
          const input=v.inputs.at(-1),t=v.night.t;
          beats.push(structuredClone({t,step:b.steps,input,events:told,sounds}));
          if(input.fix>=0)paid.push([t,v.night.jobs[input.fix].code]);
          for(const ev of told){
            events.push([t,ev.type,ev.job??ev.who??null]);
            if(ev.type==='fixed')fixed.push([b.steps+1,t,ev.job]);
          }
        });
      }
    }
    const before=b.phase;
    for(let a=0;a<n;a++){
      assert(!s.over,JSON.stringify({seed,k:b.steps,result:s.night.result,events:events.slice(-3)}));if(wish)rest(wish);s.step();
      const h=b.phase==='free'?null:body.hides[b.hidden];
      if(wish)r.after(b,wish.crouch,h&&{phase:b.phase,eye:h.eye,roof:h.roof});
      if(b.steps>turn)history.push([b.steps,target().prog,target().fixedAt,b.torch]);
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
      assert(b.phase==='free'&&b.holding===-1&&b.torch,code+' clear, light on');
      eq([b.x,b.z],pre.guard);
      frames.push({...q,keys:nowKeys});return q;
    }
  }
  function report(){
    const q=state();
    eq(history.length,b.steps-turn);eq(s.inputs.length,Math.ceil(b.steps/per));
    const work=paid.slice(pre.paid.length);assert(work.every(([,id])=>id===code));
    eq(pre.work+work.length*rules.dt,q.work);
    return {paid:work.map(([t])=>t),fixed:fixed.slice(pre.fixed.length),step:b.steps,degrees:q.degrees,
      work:q.work,takes:q.takes-pre.takes,lets:q.lets-pre.lets,clock:hash(history),frames:hash(frames),inputs:hash(s.inputs)};
  }
  return {start,send,state,report,details:()=>structuredClone(fix.state().pieces[code]),
    get frames(){return frames;},get events(){return events;},get beats(){return beats;}};
}
