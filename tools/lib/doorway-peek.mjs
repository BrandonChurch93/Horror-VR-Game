// R497. Walk the SAME line to H8, facing west. Let go of the sprint
// switch by centring the stick for three steps. Back up at half tilt.
// No turn is requested until the original left-handed reach. Nothing in
// the player or in the enemy decides which controls to send.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {route,pair} from './cupboard-route.mjs';
import {duration,fade,interval,split,expanded} from './doorway-route.mjs';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {follow} from './dock-handoff.mjs';
import {capture} from './doorway-live.mjs';

const eq=assert.deepEqual;
const speed=rules.player;
export const stop=33*hz+5*per,centre=3;
const base=route();
eq([base.commands,stop,speed.run,speed.sneak],[pair.early.pin,2055,4,1]);
export const sneak=(base.arrived-stop)*speed.run/speed.sneak;
export const arrived=stop+centre+sneak;
eq([sneak,arrived],[84,2142]);
const half=.5;
assert(half>XR.stick.dead&&half<XR.stick.walkAt);

// Choose a timing on the quarter-second grid BEFORE recording. Send
// the pulse on the last body step before the corresponding rule read.
// The run-on and standing controls use the same hand and clock.
export function approach({pull,press=true,pace='sneak',brake=stop}){
  assert(pull%per===0&&pull>=arrived+25&&pull<=41*hz);
  assert(Number.isInteger(brake)&&brake>=base.leave+2*hz/speed.run&&brake<=stop);
  assert(['sneak','run','walk'].includes(pace));
  const src=route({press}),rows=[],timeline=[];
  let k=-hz;
  const send=(r,n,label)=>{
    assert(Number.isInteger(n)&&n>=0&&n<=hz);
    rows.push({...structuredClone(r),n});
    timeline.push({k:k+=n,label,sample:false});
  };
  const sendTo=(until,r,label)=>{
    assert(k<=until);while(k<until)send(r,Math.min(hz,until-k),label);
  };
  const input=label=>src.payload.rows[src.timeline.findIndex(q=>q.label===label)];
  const back=input('sprint'),rest=input('wait');
  eq(back.left.axes,[null,null,0,1]);
  eq({...back,n:1,left:{...back.left,axes:rest.left.axes}},{...rest,n:1});
  for(const [i,t] of src.timeline.entries()){
    const row=src.payload.rows[i],n=Math.min(t.k,brake)-k;
    send(row,n,t.label);
    if(k===brake)break;
  }
  eq(k,brake);
  if(pace!=='run')send(rest,centre,'centre');
  const closing=structuredClone(back);
  if(pace==='sneak')closing.left.axes[3]=half;
  const foot=(base.arrived-brake)*speed.run/speed[pace];
  sendTo(k+foot,closing,'finish-'+pace);
  const halt=k;
  sendTo(pull-25,rest,'watch-door');
  const hand=src.timeline.findIndex(r=>r.label==='reach');
  for(let i=hand;i<hand+31;i++)send(src.payload.rows[i],src.payload.rows[i].n,src.timeline[i].label);
  eq(k,pull+18);
  const calm=src.payload.rows.at(-1);
  sendTo(44*hz,calm,'watch');
  const plan={payload:{rows,eye:src.payload.eye},timeline,leave:base.leave,arrived:halt,pull};
  const held=expanded(rows);
  eq(held.slice(0,brake),expanded(src.payload.rows).slice(0,brake));
  eq(held.slice(pull-25,pull+18),expanded(src.payload.rows).slice(src.pull-25,src.pull+18));
  eq(held.length,hz*44);
  return {...plan,commands:hash(rows),held:hash(held),pace,press,brake};
}

export function rehearsal(env,args){
  const p=approach(args),r=follow(env,p.payload.rows);
  const steps=r.beats,first=steps.find(b=>b.witness.player),at=t=>steps.find(b=>b.witness.t===t);
  const on=steps.filter(b=>b.witness.t>=33&&b.witness.sound.some(s=>s.self));
  const last=on.filter(b=>b.witness.t===b.witness.heard).at(-1);
  const phase=r.phases.map(x=>[x[1],x[2]]);
  const guard=steps.filter(b=>b.step>=p.arrived&&b.step<=p.pull&&b.phase==='free');
  assert(guard.length>0||steps.at(-1).caught&&steps.at(-1).step<p.arrived);
  assert(guard.every(b=>Math.hypot(b.witness.guard[0]-10.4,b.witness.guard[1]-11.5)<1e-6));
  eq([first.witness.t,first.witness.mode,at(32.75).broken],[33.25,'hunt',true]);
  const tail=steps.at(-1),hide=steps.find(b=>b.events.some(e=>e.type==='hide'));
  const w=hide?.witness;
  const report={pull:p.pull,pace:p.pace,press:p.press,stop:p.brake,arrived:p.arrived,
    commands:p.commands,held:p.held,steps:r.end[0],updates:r.beats.length,beats:hash(r.beats),phase,
    run:on.filter(b=>b.witness.sound.some(e=>e.what==='run')).map(b=>b.witness.t),
    feet:on.length,heard:last.witness.t,first:first.witness.t,
    search:steps.find(b=>b.step>first.step&&b.witness.mode==='search')?.witness.t??null,
    entry:w?[w.t,w.hide===7,w.dist]:null,caught:tail.caught,until:tail.witness.t};
  return {r,p,report};
}

export async function study(){
  const env=await engine(),list=[];
  for(const i of interval(Math.ceil((arrived+25)/per),41*hz/per)){
    const pull=i*per;
    for(const pace of ['sneak','walk','run']){
      const yes=rehearsal(env,{pull,pace}),no=rehearsal(env,{pull,pace,press:false});
      const inputs=a=>expanded(a.p.payload.rows).map(({left,...r})=>({...r,left:{...left,buttons:[]}}));
      eq(inputs(yes),inputs(no));
      const through=a=>a.r.beats.filter(b=>b.step<pull);
      eq(through(yes),through(no));
      eq(no.r.phases,[]);
      list.push(yes.report,no.report);
    }
  }
  const rows=list.filter(r=>r.pace==='sneak'&&r.press);
  console.log('Timing',JSON.stringify(rows.map(r=>[r.pull,r.phase,r.heard,r.search,r.entry,r.caught,r.until])));
  for(const pace of ['sneak','walk','run']){
    const no=list.filter(r=>r.pace===pace&&!r.press),yes=list.filter(r=>r.pace===pace&&r.press);
    console.log('Controls',pace,JSON.stringify({open:no.map(r=>[r.caught,r.until]),shut:yes.map(r=>[r.caught,r.until])}));
  }
  return {from:rows[0].pull,to:rows.at(-1).pull,runs:list.length,steps:list.reduce((n,r)=>n+r.steps,0),
    ticks:list.reduce((n,r)=>n+r.updates,0),caught:list.filter(r=>!!r.caught).length,digest:hash(list)};
}
// After mapping the times for a sprint to x=9, try ending the sprint
// earlier. Stop at a full rule boundary, or halfway to the next. Do
// not steer or query the enemy to decide what to do during a visit.
export async function stops(){
  const env=await engine(),list=[];
  const brakes=interval(1,6).map(i=>stop-Math.floor(i*per/2));
  for(const brake of brakes){
    const at=brake+centre+(base.arrived-brake)*speed.run/speed.sneak;
    const first=Math.ceil((at+25)/per)*per,summary=[];
    for(let pull=first;pull<=hz*41;pull+=per){
      const {r,report:q}=rehearsal(env,{pull,brake});
      eq(q.arrived,at);
      list.push(q);
      const line=r.beats.filter(b=>b.step>=at&&b.step<=pull-25);
      const near=line.reduce((d,b)=>Math.min(d,b.witness.dist),Infinity);
      summary.push([pull,line.length,Number.isFinite(near)?+near.toFixed(3):null,
        q.entry?.[1]??null,q.caught,q.until]);
    }
    console.log('Brake',brake,at,JSON.stringify(summary));
  }
  return {runs:list.length,steps:list.reduce((n,r)=>n+r.steps,0),
    ticks:list.reduce((n,r)=>n+r.updates,0),caught:list.filter(r=>!!r.caught).length,
    safe:list.filter(r=>r.entry&&!r.entry[1]&&!r.caught).length,digest:hash(list)};
}

// Keep a continuous record from the approach, including the steps
// between the coarse simulation samples at the end of the wall.
export function clearPlan(brake,pull,press=true){
  const p=approach({brake,pull,press}),begin=pull+1,close=begin+duration;
  const start=35*hz+3*per,end=close+fade+3;
  const marks=[start,...interval(36*hz,Math.min(pull-25,36*hz+3*per+1)),p.arrived,
    pull-25,pull-24,pull-21,pull-16,pull-12,pull,begin,close-1,close,close+1,close+fade-1,end,44*hz];
  for(let k=36*hz+2*per+1;k<pull-25;k+=per)marks.push(k);
  // Did the pursuer pass the opening on the way back? Preserve the
  // real search from INSIDE cover, not only the last distant sample.
  for(const dt of [3,4,5,6,7,10])if(close+dt*per<44*hz)marks.push(close+dt*per);
  const take=split(p,start,end,[...new Set(marks.filter(k=>k>=start))].sort((a,b)=>a-b));
  return {...take,begin,close};
}

// The only different controls are the left squeeze samples that operate
// the door. Verify the approach, the hand, and the earlier/no-pull pair
// from a cold title BEFORE opening a browser.
export async function preview(brake,pull,lab){
  const env=lab??await engine(),press=clearPlan(brake,pull),open=clearPlan(brake,pull,false);
  const {r:original,report}=rehearsal(env,{brake,pull});
  const a=follow(env,press.payload.rows),b=follow(env,open.payload.rows);
  for(const key of ['inputs','state','beats','phases','end','result'])eq(a[key],original[key],key);
  const squeeze=[];
  for(const [i,row] of press.payload.rows.entries()){
    const other=open.payload.rows[i];
    if(row.left.buttons[1]!==other.left.buttons[1]){
      const z=structuredClone(row);eq(z.left.buttons[1],1);z.left.buttons[1]=0;
      eq(z,other);squeeze.push(press.timeline[i].k);
    }else eq(row,other);
  }
  eq(squeeze,interval(pull-12,pull));
  eq(a.beats.filter(q=>q.step<pull),b.beats.filter(q=>q.step<pull));
  eq(b.phases,[]);eq(b.beats.filter(q=>q.input.hide>=0),[]);
  const before=a.beats.filter(q=>q.step<pull),last=b.beats.at(-1);
  const result={...report,commands:press.commands,original:report.commands,
    through:press.through,start:press.start,marks:press.payload.marks,
    rows:press.payload.rows.length,squeeze:[squeeze[0],squeeze.at(-1)],
    before:hash(before),open:{commands:open.commands,until:last.witness.t,caught:last.caught,
      steps:b.end[0],ticks:b.beats.length,beats:hash(b.beats),track:b.track}};
  return {press,open,a,b,result};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);
  if(op==='study'){eq(extra,[]);console.log('Study',JSON.stringify(await study()));}
  else if(op==='stops'){eq(extra,[]);console.log('Stops',JSON.stringify(await stops()));}
  else if(op==='one'){
    const env=await engine();
    const {report,r}=rehearsal(env,{pull:Number(extra[0]),brake:Number(extra[1]??stop)});
    console.log(JSON.stringify(report));
    console.log('Hall',JSON.stringify(r.beats.filter(b=>b.witness.t>=34&&b.witness.t<=41.5)
      .map(({witness:w})=>[w.t,w.mode,w.heard,...w.at.map(v=>+v.toFixed(2)),+w.dist.toFixed(3),w.hide])));
  }else if(op==='plan'||op==='clear'){
    eq(extra.length,op==='plan'?2:3);
    const [brake,pull,out]=extra;
    const {press,result}=await preview(+brake,+pull);
    console.log('Preview',JSON.stringify(result));
    if(op==='clear')await capture('clear',press,out);
  }else assert.fail('study, stops, one PULL [BRAKE], plan BRAKE PULL or clear BRAKE PULL DIRECTORY');
}
