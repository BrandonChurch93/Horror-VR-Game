// R573. No browser, preplaced player, hand-written game intents,
// prop placement, changed night rules or saved simulator states.
// Replay from the first title with the GLBs, game, VR source and rig.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {execFileSync as exec} from 'node:child_process';
import * as T from 'three';
import {engine} from './dock-throw-replay.mjs';
import {map,nav,world,hz,rules,hash} from './listener-walk.mjs';
import {createSim} from '../../src/sim/night.js';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {wordsOf,byHandOf,atEdgeOf} from '../../src/game/input.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeSource,makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';
import {tape,plan,prefix} from './carry-loss-input.mjs';

const eq=assert.deepEqual,plain=o=>JSON.parse(JSON.stringify(o)),point=o=>[o.x,o.y,o.z];
export const gap=(a,b)=>Math.hypot(...a.map((x,k)=>x-b[k]));
export const close=(a,b,tol=2e-6)=>assert(a?.length===3&&b?.length===3&&gap(a,b)<tol,JSON.stringify({a,b}));
export function predict(rig,grip,h){
  const c=Math.cos(rig.yaw),s=Math.sin(rig.yaw),[x,y,z]=grip;
  return [rig.x+c*x+s*z,Math.max(0,rig.y+y-h),rig.z-s*x+c*z];
}
const sides=['left','right'],other=side=>sides[Number(side==='left')];
function controller(side,p,loss){
  if(loss==='pad')return null;
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const center=new T.Vector3(...tape.offset).applyQuaternion(orientation).add(position);
  return {handedness:side,targetRaySpace:{tag:'ray',transform:{position,orientation}},
    gripSpace:{tag:'grip',transform:{position:center,orientation}},loss,
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
const free=new Uint8Array(read('data/free.u8'));
export function run({api,props},side='left',code='N3'){
  XR.hands.light=other(side);
  const {buildThings,makeHands,makeWay,makeFix,makeHide,copyAt}=api;
  const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()},sight=world.sight;
  const body=makeBody({map,nav,rules,sight,free}),b=body.state;
  const m=body.makers.find(q=>q.code===code),id=m.i;
  const things=buildThings({body,map,nav,rules}),game={body,live:rules,things,tablet};
  scene.add(rig,tablet.group,things.group,props.group);
  const r=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),hands=makeHands({game,rig}),fix=makeFix({game,scene});
  const {lookOut}=makeHide({scene,view:()=>assert.fail('unexpected hide')});
  const way=makeWay({game,scene,lookOut});
  hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
  const source=makeSource({input,body:r,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
    onStart:()=>r.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
  body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
  const steps=[],beats=[],takes=[],releases=[],log=[];
  let session=null,title=0,previous=false;
  function start(seed){
    session=game.session=openSession({sim:createSim(world),map,nav,rules,body,source,seed});
    session.onStep((sounds,told,s)=>beats.push(plain([b.steps,s.night.t,b.holding,point(m),sounds,told])));
  }
  function frame(a){
    const {head,n}=a,dt=n/hz;
    const q=new T.Quaternion(...head.slice(3)),o=new T.Euler().setFromQuaternion(q,'YXZ');
    const [x,y,z]=head;
    r.setHead(x,y,z,o.y,o.x);
    const src=sides.map(k=>controller(k,a[k],a.loss?.side===k?a.loss.kind:null)).filter(Boolean);
    const getPose=p=>{
      const device=src.find(d=>d.targetRaySpace===p||d.gripSpace===p);
      return device.loss==='both'||device.loss===p.tag?null:p;
    };
    const wish=input.read({inputSources:src},{getPose},{},dt);
    hands.rest(wish,null);
    if(!session){
      if(!wish.trigger||previous||title<XR.words.startAfter*hz){
        title+=n;previous=wish.trigger;return;
      }
      eq([title,n],[60,0]);start(tape.seed);
    }
    for(let j=0;j<n;j++){
      const held=b.holding;
      hands.rest(wish,null);session.step();r.after(b,wish.crouch,null);
      assert(!session.over&&b.phase==='free'&&body.ok(b.x,b.z)&&!b.tablet);
      if(held!==b.holding){
        if(held<0){eq([b.holding,source.last.want],[id,id]);takes.push(b.steps);}
        else{eq([held,b.holding],[id,-1]);assert(source.last.throw);releases.push([b.steps,plain(source.thrown),point(m)]);}
      }
      steps.push([b.steps,b.x,b.z,b.yaw,b.holding,m.air,m.broken,...point(m),b.pace,b.torch,
        b.hand?.slice(),b.held?.slice(),source.last.throw,source.last.grab,source.last.use]);
    }
    const p=r.rig(0),hs=r.state;
    rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
    things.show(session,session.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
    fix.frame({presenting:true,dt,at:[hs.hx,hs.hz]});
    way.frame({presenting:true,dt,head:[hs.hx,hs.hz],b});
    hands.frame(wish,true,{x,y,z,q});scene.updateMatrixWorld(true);
    const holder=things.hand(),copy=copyAt(code),h=hands.state;
    const drawn=holder?[holder.at[0],holder.at[1]-m.tall/2,holder.at[2]]:null;
    if(b.holding===id){
      eq([things.as(id),holder.carries,copy.shown],['copy',code,true]);close(copy.at,drawn);
      if(h.heldKept)close(h.heldKept,drawn);
    }else eq(holder,null);
    const row=plain({step:b.steps,holding:b.holding,hand:b.hand,held:b.held,position:point(m),
      air:m.air,broken:m.broken,height:m.tall,pace:b.pace,rig:p,feet:[b.x,b.z],drawn,copy:copy.at,
      grip:wish.hands.left?.grip??null,gripLost:wish.hands.left?.gripLost??null,
      swing:wish.swing.speed,throw:source.last?.throw??null,kept:h.heldKept??null,
      offered:h.canTake,near:h.near,buzz:h.buzz.asked,shown:hands.shapes.left.visible,
      top:h.heldAt,foot:h.heldFootAt,actualLeft:XR.hands.light==='right'});
    log.push(row);return row;
  }
  function begin(rows=prefix(side)){
    for(const a of rows)frame(a);
    eq([takes,b.holding],[code==='N3'?[1071]:[1021],id]);
    return log.at(-1);
  }
  const again=()=>{hands.reset();source.reset();input.reset();hands.reset();source.reset();
    source.start(tape.seed,{phase:b.phase,flashlight:b.torch});};
  const dispose=()=>{source.stop();scene.remove(props.group);};
  // Compare poses, intents, the body and the rules independently of the
  // model. The hand's optional drawing anchors are not controller data.
  const history=()=>hash({steps,beats,takes,releases,reads:log.map(({drawn,copy,kept,top,foot,...p})=>p)});
  return {start,begin,frame,again,dispose,history,takes,releases,log,steps,beats};
}

export function dock(lab){
  const r=run(lab),p=plan();
  try{
    const frames=p.rows.map(a=>r.frame(a));
    eq(r.takes,[1071]);eq(r.releases.length,1);
    return {history:r.history(),takes:r.takes,releases:r.releases,frames,beats:r.beats,steps:r.steps};
  }finally{r.dispose();}
}

const handsId=()=>exec('git',['hash-object','src/xr/hands.js'],{encoding:'utf8'}).trim();
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...rest]=process.argv.slice(2);eq(rest,[]);
  const saved=XR.hands.light;
  try{
    const lab=await engine(true);
    if(mode==='dock'){
      const d=dock(lab);
      console.log('Hands',handsId(),d.history,d.takes,d.releases, d.beats.length);
      for(const [i,name] of Object.entries(plan().labels))console.log(name,JSON.stringify(d.frames[+i]));
    }else assert.fail('unknown case');
  }finally{XR.hands.light=saved;}
}
