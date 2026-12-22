// R570. Component check: the real controller reader, clock, source and
// repair. Fix the player's focus and each stage's starting time; this
// measures acquisition and release, NOT time earned by the night.
// From the checkout being compared: node PATH/tree-xr-grip-timing.mjs original|trial
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {map,hash,rules} from './listener-walk.mjs';
import {mount} from './tree-xr-armour.mjs';
import {shift} from './tree-xr-device.mjs';
import {sample} from './tree-xr-rim.mjs';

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
    let beam;
    function frame(closed,loss=null,dt=BODY_DT){
      const a=Object.fromEntries(sides.map(h=>[h,{
        pos:h===hand&&loss!=='only'?pos:h===hand?local.toArray():[.2,1.35,-.2],
        rot:[0,0,0,1],axes:[0,0,0,0],buttons:[0,+(closed&&h===hand),0,0,0,0,0]
      }]));
      if(loss)a.loss={kind:loss==='lamp'?'grip':loss,side:loss==='lamp'?XR.hands.light:hand};
      const wish=sample(input,a,hand,dt);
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
    return {frame,trace};
  }
  return {stream,part:part.body??part.name,point,fix};
}
export async function bench(mode){
  assert(['original','trial'].includes(mode));eq(BODY_DT,1/60);
  const {api}=await engine(),prior=XR.hands.light;
  const extra=[...new Set(stages.flatMap(([c])=>moves(c).map(m=>m.body)))].filter(n=>n!=='valve_wheel');
  const models=await mount(api,extra),rows=[],between=[];
  try{
    for(const hand of sides){
      readOptions('?xrlight='+(hand==='left'?'right':'left'));assert.notEqual(XR.hands.light,hand);
      for(const a of stages){
        const {stream,part,point,fix}=stage(api,models,a),id=[hand,...a,part];
        const {frame,trace}=stream(hand);
        const miss=mode==='trial',check=(x,held,seen=true)=>{
          eq([x.held,x.seen],[held,seen],id.join(' '));if(!held)eq(x.use,false);
        };
        check(frame(false),false);
        const take=frame(true,'grip');check(take,!miss,!miss);
        check(frame(true),!miss);check(frame(false),false);
        // At J9 a stationary take earns nothing: the door and plug
        // require movement before the first count. Check hold separately.
        const valid=frame(true);check(valid,true);eq(valid.use,a[0]!=='J9',id.join(' '));
        const mid=frame(true,'grip');check(mid,!miss,!miss);
        const back=frame(true);check(back,!miss);
        if(miss)eq([mid.takes,mid.lets,back.takes,back.lets],[1,1,1,1]);
        check(frame(false),false);
        check(frame(true),true);check(frame(true,'lamp'),true);
        check(frame(true,'ray'),false,false);check(frame(true),false);
        check(frame(false),false);check(frame(true,'only'),true);check(frame(false),false);
        rows.push({id,point,steps:trace.length,take,mid,back,valid,trace:hash(trace)});
        // An invalid edge between two steps is a different question.
        // Carry the real clock forward. Do not consume input at the
        // zero-step picture, and do not assume a later acquisition is OK.
        for(const rate of [72,90,120]){
          const pair=invalid=>{
            fix.hide();const {frame:f,trace:t}=stream(hand);
            check(f(false),false);eq(f(true,invalid?'grip':null,1/rate),undefined);
            const ret=f(true,null,1/rate);assert(ret);
            eq(t.map(v=>[v.n,v.edge,v.missing]),[[1,false,false],[0,true,invalid],[1,true,false]]);
            check(f(false),false);check(f(true),true);check(f(false),false);
            return {held:ret.held,use:ret.use,trace:hash(t)};
          };
          const good=pair(false),gap=pair(true);
          eq([good.held,good.use],[true,valid.use],id.join(' '));
          // Distinguish accepting a new squeeze from retaining a hold
          // when only the intervening display frame reports a lost grip.
          const held=invalid=>{
            fix.hide();const {frame:f,trace:t}=stream(hand);
            check(f(false),false);check(f(true),true);
            eq(f(true,invalid?'grip':null,1/rate),undefined);
            const back=f(true,null,1/rate);assert(back);
            eq(t.map(v=>[v.n,v.edge,v.missing]),[[1,false,false],[1,true,false],[0,false,invalid],[1,false,false]]);
            check(f(false),false);check(f(true),true);check(f(false),false);
            return {held:back.held,use:back.use,trace:hash(t)};
          };
          const kept=held(false),brief=held(true);
          eq([kept.held,kept.use],[true,valid.use],id.join(' '));
          between.push({id,rate,good,gap,kept,brief});
        }
      }
    }
  }finally{readOptions('?xrlight='+prior);}
  eq([new Set(rows.map(q=>q.id.join(':'))).size,between.length],[22,66]);
  return {mode,parts:rows.length/2,hands:sides.length,steps:rows.reduce((s,q)=>s+q.steps,0),
    dropped:rows.filter(q=>!q.take.held&&!q.mid.held&&!q.back.held).length,
    cases:between.length,controls:between.filter(q=>q.good.held).length,
    queued:between.filter(q=>q.gap.held).length,active:between.filter(q=>q.gap.use).length,
    retained:between.filter(q=>q.brief.held).length,retainedActive:between.filter(q=>q.brief.use).length,
    carriedControls:between.filter(q=>q.kept.held).length,
    targets:rows.filter(q=>q.id[0]==='left').map(q=>q.id.slice(1)),
    rates:[72,90,120],direct:hash(rows),split:hash(between)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...rest]=process.argv.slice(2);eq(rest,[]);
  const result=await bench(mode);
  console.log(JSON.stringify(result));console.log('Grip timing',hash(result));
}
