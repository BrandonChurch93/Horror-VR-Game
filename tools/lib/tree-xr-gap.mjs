// R568. Interrupted recorder repair. Same body, XR input and night objects
// as tree-xr-replay, but a pose really can be null. Never fake a lost
// source by releasing its buttons. The entire schedule precedes the run.
// node tools/lib/tree-xr-gap.mjs [mode...]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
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
import {hands as names,seed} from './tree-xr-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {mount} from './tree-xr-armour.mjs';
import {faceStatue} from './tree-xr-face.mjs';

const eq=assert.deepEqual,r=x=>+x.toFixed(6),d=Math.PI/180;
const rooms=JSON.parse(read('data/rooms.json')),finished=map.rooms.map(r=>r.id);
const free=new Uint8Array(read('data/free.u8')),sight=world.sight;
export const cases={
  clear:[],finger:['left','ray',980],grip:['left','grip',980],lost:['left','absent',980],
  resume:['left','ray',980,true],light:['right','ray',980],handle:['right','grip',980],
  early:['right','ray',1007],turn:['right','ray',1008],late:['right','ray',1009],
  pad:['right','absent',1008],both:['right','pose',1008],
  hover:[null,null,980,false,32,962],shallow:[null,null,980,false,32,963],
  drift:['left','grip',980,false,1,962],jump:['left','grip',980,false,1,963],
  free:['left','grip',964,false,32,962],edge:['left','grip',964,false,32,963],
  single:['left','grip',980,false,1,980],away:['left','ray',964,false,32,962],
  rayOnly:['left','rayOnly',964,false,32,962],
  repair:['left','grip',980,true],lift:[null,null,980,false,1,980]
};
export function tape(mode){
  assert(Object.hasOwn(cases,mode));
  const p=faceStatue(true),[side,kind,i,extra,count=1,position]=cases[mode],{rows,timeline}=p;
  eq([p.commands,p.hand,p.query.seed,hz,per,rules.dt],[
    'f05aac80412d8f641bb8d942d69aa02f5887f4797b427183be22cf9ed5d0d209','left',seed,60,15,.25]);
  eq([timeline[979].label,timeline[980].label,timeline[995].label,timeline[996].label],
    ['restart-16','restart-17','restart-32','release-restart']);
  const source=hash(rows);
  if(mode==='repair'){
    eq(timeline[963].label,'short-restart');
    rows[963].left.pos=rows[962].left.pos.slice();
    rows[963].loss={side,kind};
    eq({...rows[962],n:per,loss:rows[963].loss},rows[963]);
  }
  const pressed=rows[979].left.pos.slice();
  for(let j=964;j<=995;j++)eq(rows[j],rows[979]);
  if(position){
    // At the same body pose. 962 is 30 mm clear and 963 only 5 mm
    // inside; 980 is the real 8 mm press except for one lift.
    const where=rows[position===980?962:position].left.pos.slice();
    for(let j=964;j<=995;j++)if(position!==980||j===980)rows[j].left.pos=where.slice();
  }
  if(side)for(let j=i;j<i+count;j++)rows[j].loss={side,kind};
  if(extra){
    eq(rows[995].n,rows[996].n);
    rows[996].left.pos=rows[995].left.pos.slice();
    eq(rows[996],rows[995]);
  }
  const back=structuredClone(rows);
  if(mode==='repair'){
    delete back[963].loss;
    back[963].left.pos=faceStatue(true).rows[963].left.pos;
  }
  if(side)for(let j=i;j<i+count;j++)delete back[j].loss;
  if(position)for(let j=964;j<=995;j++)back[j].left.pos=pressed.slice();
  if(extra)back[996].left.pos=rows[962].left.pos.slice();
  eq(hash(back),source,'only the gap and optional longer fingertip press');
  return {...p,mode,commands:hash(rows)};
}

// Touch Plus left grip offset at the input layer. Do NOT add the offset
// to a missing grip: the unmodified game falls back to the ray origin.
function controller(handedness,p){
  const orientation=new T.Quaternion(...p.rot),position=new T.Vector3(...p.pos);
  const center=new T.Vector3(...shift(handedness)).applyQuaternion(orientation).add(position);
  if(handedness==='left'){
    eq(p.rot,[0,0,0,1]);center.fromArray(center.toArray().map(Math.fround));
  }
  return {handedness,targetRaySpace:{transform:{position,orientation}},
    gripSpace:{transform:{position:center,orientation}},
    gamepad:{axes:p.axes,buttons:p.buttons.map(value=>({value,pressed:value===1}))}};
}
function sense(input,row,dt){
  const {kind,side}=row.loss??{};
  const inputSources=names.filter(k=>!(kind==='absent'&&side===k)).map(k=>controller(k,row[k]));
  const missing=inputSources.find(c=>c.handedness===side),requests=[];
  if(kind==='rayOnly')missing.gripSpace=null;
  const frame={getPose(space){
    if(missing){
      const id=space===missing.gripSpace?'grip':space===missing.targetRaySpace?'ray':null;
      if(id){requests.push(id);if(kind===id||kind==='pose')return null;}
    }
    return space;
  }};
  const wish=input.read({inputSources},frame,{},dt);
  if(kind){
    eq(requests,kind==='absent'?[]:kind==='rayOnly'?['ray']:['ray','grip']);
    eq([!!wish.pads[side],!!wish.hands[side]],[kind!=='absent',kind==='grip'||kind==='rayOnly']);
  }
  return wish;
}
export async function play(api,plan){
  const previous=XR.hands.light,group=await mount(api,['recorder_restart','recorder_lamp']);
  try{
    readOptions('?xrlight='+plan.query.xrlight);eq(XR.hands.light,'right');
    const own=ownThings(rooms,finished,map,rules.stage.switchAt);eq(own.refused,[]);
    const scene=new T.Scene(),rig=new T.Group(),tablet={group:new T.Group()};
    const body=makeBody({nav,map,rules,sight,free}),b=body.state;
    const things=api.buildThings({body,map,nav,rules,own,finished}),game={body,live:rules,things,tablet};
    scene.add(rig,tablet.group,things.group,group);
    const head=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
    const input=makeInput(),hands=api.makeHands({game,rig}),fix=api.makeFix({game,scene});
    const {lookOut}=api.makeHide({scene,view:()=>assert.fail('input replay')});
    const way=api.makeWay({game,scene,lookOut});
    hands.noThingAt(f=>f.kind==='hide'&&way.absent(f.o,!!f.open));
    const source=makeSource({input,body:head,hands:{...hands,tip:()=>XR.fix.tipGlove},fix,way,
      onStart:()=>head.place(b.x,b.z,b.yaw),lightOff:()=>rules.stage.hide.lightOff!==false});
    body.words(wordsOf(source),byHandOf(source),atEdgeOf(source));
    const rest=wish=>hands.rest(wish,head.state.hideEye!==null&&head.state.lift<0?XR.hide.handFloor-head.state.ry:null);
    const steps=[],beats=[],frames=[];
    let title=0,held=false,session,index;
    for(const [i,row] of plan.rows.entries()){
      index=i;
      const {head:h,n}=row,dt=n/hz;eq(h.slice(4,6),[0,0]);
      head.setHead(...h.slice(0,3),0,2*Math.atan2(h[3],h[6]));
      const wish=sense(input,row,dt);rest(wish);
      if(!session){
        if(held||!wish.trigger||title<XR.words.startAfter*hz){title+=n;held=wish.trigger;continue;}
        eq([i,n],[2,0]);
        session=game.session=openSession({sim:createSim(world),nav,map,rules,body,source,seed});
        session.onStep((sounds,events,s)=>{
          const z=session.night,c=z.C[0],j=z.jobs.find(v=>v.code==='J11');
          const sample=s.inputs.at(-1);
          beats.push(structuredClone({i:index,step:b.steps,t:z.t,lit:c.lit,loc:z.posOf(c),work:j?.prog,
            done:j?.fixedAt,out:z.F.nocam,input:sample,events,sounds}));
        });
      }
      const was=b.phase;
      for(let k=0;k<n&&!session.over;k++){
        rest(wish);session.step();
        const hide=b.phase==='free'?null:body.hides[b.hidden];
        head.after(b,wish.crouch,hide&&{phase:b.phase,eye:hide.eye,roof:hide.roof});
        if(hide)eq(hide.code,'H15');else assert(body.ok(b.x,b.z));
        steps.push([b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.hidden,b.torch,b.tablet,source.last.use]);
      }
      if(was==='free'&&b.phase!=='free'&&XR.hide.turn&&rules.stage.hide.turn!==false)head.face(lookOut(body.hides[b.hidden]));
      const p=head.rig(0),s=head.state,z=session.night;
      rig.position.set(p.x,p.y,p.z);rig.rotation.y=p.yaw;rig.updateMatrixWorld(true);
      things.show(session,z.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
      fix.frame({presenting:true,dt,at:[s.hx,s.hz]});
      way.frame({presenting:!session.over,dt,head:[s.hx,s.hz],b});
      if(i>=962){
        const a=fix.state(),m=a.pieces.J11,q=m.parts[0];
        eq([m.real,m.drawn,q.body],[true,false,'recorder_restart@J11']);
        const j=z.jobs.find(v=>v.code==='J11'),lamp=things.tellLight().tells.find(v=>v.code==='J11').set;
        const key=api.propBody(q.body);eq(key.parent,group);
        assert(Math.abs(key.position.z+.02-q.face[2])<1e-6&&Math.abs(key.position.z-36.18-q.value)<1e-6);
        frames.push({i,k:b.steps,t:z.t,table:b.tablet,angle:r(b.yaw/d),pads:names.map(k=>!!wish.pads[k]),
          hands:names.map(k=>!!wish.hands[k]),torch:b.torch,ray:b.beam?.map(r)??null,tip:a.hand?.tip?.map(r)??null,
          use:m.use,pressed:m.pressed,depth:r(q.fromRest??0),value:r(q.value),lamp,worked:j.prog,broken:m.broken,blind:!!z.F.nocam,lit:z.C[0].lit});
      }
      if(session.over)break;
      eq(b.steps,plan.timeline[i].k);
    }
    eq(hash(plan.rows),plan.commands);
    const result=session.state().result,bodyHash=hash(steps);
    eq([result.hides,result.bumps],[1,0]);
    if(plan.mode==='clear')eq(bodyHash,'429c341a8d2ea228229f3d6b2f7bdeb806936d88567d4cdfcc9cc8f85fa3b0f1');
    return {mode:plan.mode,commands:plan.commands,index,body:bodyHash,beats,frames,result,steps};
  }finally{readOptions('?xrlight='+previous);}
}
export function describe(a){
  const {mode,commands,body,beats,frames,result:s,index}=a,i=cases[mode][2]??980;
  const at=frames.find(q=>q.i===i),t=beats.find(b=>b.i===i);
  const ticks=beats.filter(b=>b.input.fix===2);
  const miss=beats.filter(b=>b.t>=609.25&&!b.lit);
  return {mode,commands,body,callback:hash(beats),frames:hash(frames),index,end:s.reason,caught:s.caughtBy,t:beats.at(-1).t,jobs:s.jobsFixed,
    paid:ticks.length,unlit:miss.map(b=>b.t).slice(0,4),at,aim:t?r(Math.atan2(-t.input.fx,-t.input.fy)/d):null,
    marks:[962,963,964,979,980,981,994,995,996,1004,1008].map(n=>frames.find(v=>v.i===n)?.worked)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),modes=process.argv.slice(2);
  for(const mode of modes.length?modes:Object.keys(cases)){
    const a=await play(api,tape(mode));console.log(JSON.stringify(describe(a)));
  }
}
