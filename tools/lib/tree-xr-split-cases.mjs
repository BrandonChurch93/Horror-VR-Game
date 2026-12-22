// R571. Production input, actual Clock and mounted repair parts, not a
// timed playthrough. As in R570 the job progress/active stage are fixed.
// In addition to a grip dropout, both spaces can disappear at the same
// sample, or the whole input source can leave the controller list.
// node PATH/tree-xr-split-cases.mjs original|trial
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,hash,rules} from './listener-walk.mjs';
import {mount} from './tree-xr-armour.mjs';
import {shift} from './tree-xr-device.mjs';
import {sample as touch} from './tree-xr-rim.mjs';

const eq=assert.deepEqual,here=f=>import(pathToFileURL(resolve(f)).href);
const {makeInput,makeSource}=await here('src/xr/input.js');
const {readOptions,XR}=await here('src/xr/numbers.js');
const {Clock,BODY_DT}=await here('src/core/time.js');
const {engine}=await here('tools/lib/dock-throw-replay.mjs');
const rooms=Object.values(JSON.parse(read('data/rooms.json'))).flatMap(r=>r.own_things??[]);
const stages=[
  ['J1',0,'lever'],['J2',0,'handle'],['J3',1,'knob'],['J4',0,'wheel'],
  ['J7',0,'handle'],['J7',1,'knob'],['J8',0,'handle'],['J8',1,'knob'],
  ['J9',0,'leaf'],['J9',1,'slide'],['J12',0,'knob']
];
const sides=['left','right'],vec=a=>new T.Vector3(...a);
const moves=code=>rooms.find(q=>q.code===code&&q.move)?.move??[];
function stage(api,models,[code,i,kind]){
  const m=map.jobs.find(j=>j.code===code),o={...m,z:m.y,wz:m.wy};
  const scene=new T.Scene();scene.add(models);scene.updateMatrixWorld(true);
  const line=moves(code),total=line.reduce((s,t)=>s+(t.share??1),0);
  let w=0;
  // The grip coordinates in rooms.json already include the 'from' angle.
  // Only the active part is exercised. The other parts are not advanced.
  const grips=line.map((p,k)=>{
    const body=p.body+'@'+code,mesh=api.propBody(body),lo=w/total;w+=p.share??1;
    assert(mesh&&mesh.parent===models);
    return {body,code,kind:p.kind,lo,hi:w/total,back:p.back??(p.kind==='slide'),
      inTurn:k===i,value:p.from,progress:0,at:mesh.localToWorld(vec(p.grip)).toArray()};
  });
  eq(!grips.length,code==='J9');
  const lo=grips[i]?.lo??(i?XR.fix.jobs.J9.parts[i-1].ends:0);
  const job=Object.freeze({code,secs:o.secs,prog:o.secs*lo,fixedAt:-1});
  const game={live:rules,body:{jobs:[o]},things:{grips:()=>grips},session:{night:{jobs:[job],t:0}}};
  const fix=api.makeFix({scene,game});
  fix.frame({presenting:true,dt:2,at:[o.x,o.z]});
  const p=fix.state().pieces[code],part=p.parts[i];
  eq([p.turn,p.broken,p.real,part.kind,part.local],[i,true,code!=='J9',kind,0],code);
  const point=part.handle??part.at;
  if(grips[i])eq(point,grips[i].at);
  const yaw=Math.atan2(...p.out),origin=[o.x,0,o.z];
  const state={yaw,rx:o.x,ry:0,rz:o.z,head:{x:0,y:1.62,z:0}};
  const body={state,ask:()=>({move:[0,0],turn:[0,0],pace:'still',crouch:false})};
  const hands={tip:()=>XR.fix.tipGlove,nearThrowable:()=>false};
  const local=vec(point).sub(vec(origin)).applyAxisAngle(new T.Vector3(0,1,0),-yaw);
  function stream(hand){
    const clock=new Clock(),input=makeInput(),source=makeSource({input,body,hands,fix});
    const b={steps:0,phase:'free',focus:{kind:'job',o},cam:0,holding:-1};
    const pos=local.clone().sub(vec(shift(hand))).toArray(),trace=[];
    const light=XR.hands.light;assert.notEqual(light,hand);
    let beam;
    function frame(closed,loss=null,dt=BODY_DT){
      const a=Object.fromEntries(sides.map(h=>[h,{
        pos:h===hand?loss==='only'?local.toArray():pos:[.2,1.35,-.2],
        rot:[0,0,0,1],axes:[0,0,0,0],buttons:[0,+(closed&&h===hand),0,0,0,0,0]
      }]));
      let wish;
      if(loss==='both'||loss==='absent'){
        const place=xyz=>({transform:{position:vec(xyz),orientation:new T.Quaternion()}});
        const pads=sides.map(h=>({handedness:h,targetRaySpace:place(a[h].pos),
          gripSpace:place(vec(a[h].pos).add(vec(shift(h))).toArray()),
          gamepad:{axes:a[h].axes,buttons:a[h].buttons.map(value=>({value,pressed:!!value}))}}));
        const bad=pads.find(p=>p.handedness===hand);
        const inputSources=loss==='absent'?pads.filter(p=>p!==bad):pads;
        const reads=[];
        wish=input.read({inputSources},{getPose(s){
          reads.push(s);
          return s===bad.targetRaySpace||s===bad.gripSpace?null:s;
        }},{},dt);
        eq(reads,inputSources.flatMap(p=>[p.targetRaySpace,p.gripSpace]));
        eq(wish.hands.left,null);eq(wish.pads.left,loss==='absent'?null:bad.gamepad);
      }else{
        if(loss)a.loss={kind:loss==='lamp'?'grip':loss,side:loss==='lamp'?light:hand};
        wish=touch(input,a,hand,dt);
      }
      const edge=wish.fresh.closed,missing=!!wish.hands.left?.gripLost;
      const rows=[];
      const n=clock.feed(dt,()=>{
        const intent=source.read(b);b.steps++;
        const z=fix.state(),q=z.pieces[code],part=q.parts[i],g=part.left??part;
        eq([intent.grab,intent.throw,q.turn,q.use],[false,false,i,intent.use]);
        assert(intent.beam&&intent.beam.dir.every(Number.isFinite));beam??=intent.beam;eq(intent.beam,beam);
        if(z.hand&&!missing)assert(vec(z.hand.grip).distanceTo(vec(point))<1e-5);
        rows.push({held:g.held,use:q.use,takes:g.takes,lets:g.lets,seen:!!z.hand});
      });
      eq([clock.step,n],[b.steps,rows.length]);assert(n<=1);
      trace.push({closed,loss,dt,edge,missing,n,rows});return rows[0];
    }
    function change(mode){
      assert(['next','handoff','session'].includes(mode));
      source.stop();
      // A session ends and the next one begins. The title alone isn't
      // an open grip; don't supply a controller reading here.
      if(mode==='session'){
        fix.hide();source.reset();input.reset();source.reset();
      }
      source.start(mode==='next'?667:666,
        mode==='next'?undefined:{phase:'free',phaseWas:'free',flashlight:true});
    }
    return {frame,trace,change};
  }
  return {stream,part:part.body??part.name,point,fix};
}

// "queued": a good squeeze THEN a bad picture before a body step.
// "retake": the bad picture THEN an open and a new tracked squeeze.
// The open and fresh squeeze must both fit in the same time budget.
// The clock, not a stub, decides which picture advances the game.
const losses=['grip','ray','both','absent'];
const pairs=losses.flatMap(loss=>['new','held','queued','retake','retakeHeld','lostAgain','direct'].map(kind=>[kind,loss]));
const stable=['tracked','continued','lamp','lampHeld','only','onlyHeld','open','tap'].map(k=>[k,null]);
const rates=[72,90,120];
function test(stage,id,rate,kind,loss,trial){
  stage.fix.hide();
  const {frame,trace}=stage.stream(id[0]),at=1/rate,tag=[...id,rate,kind,loss].join(' ');
  const check=(q,hold)=>{
    assert(q,tag);eq([q.held,q.use],[hold,hold&&id[1]!=='J9'],tag);
  };
  const zero=(closed,lost,div)=>eq(frame(closed,lost,at/div),undefined,tag+' advanced too soon');
  const held=['held','retakeHeld','continued','lampHeld','onlyHeld','direct'].includes(kind);
  const retake=['retake','retakeHeld'].includes(kind);
  check(frame(false),false);
  if(held)check(frame(true),true);
  let back;
  if(kind==='direct'){
    const missing=frame(true,loss);check(missing,false);eq(missing.seen,false,tag);
    back=frame(true);
  }else{
    if(kind==='queued'){
      zero(true,null,2);zero(true,loss,2);
    }else if(retake||kind==='lostAgain'){
      zero(true,loss,4);zero(false,null,4);zero(true,null,4);
      zero(true,kind==='lostAgain'?loss:null,4);
    }else{
      const what=kind.startsWith('lamp')?'lamp':kind.startsWith('only')?'only':loss;
      zero(kind!=='open',what,1);
    }
    back=frame(!['open','tap'].includes(kind),null,at);
  }
  const shouldHold=loss?retake||(!trial&&kind!=='direct'&&(loss!=='absent'||kind==='held')):
      !['open','tap'].includes(kind);
  check(back,shouldHold);
  // Suppression must persist for another body step. No artificial
  // squeeze on tracking return, and no disarming a subsequent good one.
  check(frame(!['open','tap'].includes(kind)),shouldHold);
  check(frame(false),false);check(frame(true),true);check(frame(false),false);
  const moves=trace.map(t=>t.n);
  eq(moves.filter(n=>n===0).length,kind==='direct'?0:kind==='queued'?2:(retake||kind==='lostAgain')?4:1,tag);
  assert(!moves.some(n=>n>1));
  return {id,rate,kind,loss,held:back.held,use:back.use,takes:back.takes,lets:back.lets,digest:hash(trace)};
}
export async function verify(mode){
  assert(['original','trial'].includes(mode));eq(BODY_DT,1/60);
  const {api}=await engine(),prior=XR.hands.light;
  const extra=[...new Set(stages.flatMap(([c])=>moves(c).map(m=>m.body)))].filter(n=>n!=='valve_wheel');
  const models=await mount(api,extra),rows=[],parts=[];
  try{
    for(const hand of sides){
      readOptions('?xrlight='+(hand==='left'?'right':'left'));assert.notEqual(XR.hands.light,hand);
      for(const a of stages){
        const obj=stage(api,models,a),id=[hand,...a,obj.part];
        parts.push([id,obj.point]);
        for(const [kind,loss] of [...pairs,...stable]){
          // No need to repeat a normal full-step test at three display rates.
          for(const rate of kind==='direct'?[60]:rates)
            rows.push(test(obj,id,rate,kind,loss,mode==='trial'));
        }
      }
    }
  }finally{readOptions('?xrlight='+prior);}
  eq(parts.length,22);eq(new Set(parts.map(p=>p[0].join(':'))).size,22);
  const groups=[];
  for(const [kind,loss] of [...pairs,...stable]){
    const r=rows.filter(t=>t.kind===kind&&t.loss===loss);
    eq(r.length,kind==='direct'?22:66);
    groups.push({kind,loss,readings:r.length,held:r.filter(t=>t.held).length,used:r.filter(t=>t.use).length,
      digest:hash(r)});
  }
  return {mode,parts:hash(parts),rates,count:rows.length,groups,history:hash(rows)};
}
// Separate from the timing matrix. The fault itself is mounted and
// visible; start/end follow the source handoff, not a full title or menu.
// Keep the actual game step clock running with an unfinished fraction.
export async function transitions(){
  const {api}=await engine(),prior=XR.hands.light;
  const extra=[...new Set(stages.flatMap(([c])=>moves(c).map(m=>m.body)))].filter(n=>n!=='valve_wheel');
  const models=await mount(api,extra),rows=[];
  try{
    for(const hand of sides){
      readOptions('?xrlight='+(hand==='left'?'right':'left'));
      for(const a of stages){
        const obj=stage(api,models,a);
        for(const change of ['next','handoff','session'])for(const lost of losses){
          obj.fix.hide();const s=obj.stream(hand),f=s.frame,id=[hand,...a,lost,change];
          const check=(v,on)=>{
            eq([v?.held,v?.use],[on,on&&a[0]!=='J9'],id.join(' '));
          };
          s.change('handoff');
          check(f(false),false);
          const part=BODY_DT/4;
          eq(f(true,lost,part),undefined);
          eq(f(false,null,part),undefined);
          eq(f(true,null,part),undefined);
          // A good post-loss closure is queued for the old source, but
          // it must not be spent on a different night or handed off.
          s.change(change);
          check(f(true,null,part),false);
          check(f(true),false);check(f(false),false);
          check(f(true),true);check(f(false),false);
          eq(s.trace.map(t=>t.n),[1,0,0,0,1,1,1,1,1]);
          rows.push([id,hash(s.trace)]);
        }
      }
    }
  }finally{readOptions('?xrlight='+prior);}
  eq(rows.length,264);
  return {changes:['next','handoff','session'],losses,count:rows.length,history:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...rest]=process.argv.slice(2);eq(rest,[]);
  const result=mode==='transitions'?await transitions():await verify(mode);
  console.log(JSON.stringify(result));console.log('Split controls',hash(result));
}
