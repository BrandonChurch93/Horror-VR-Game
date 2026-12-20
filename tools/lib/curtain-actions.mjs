// H19 on the accepted game. A step is not a picture, and a signal
// in the VR input is not an acceptance in the slower night rules.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {original,stickReturn} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {near,distance,wrap} from './xr-shelter-stick.mjs';
import {oldLabel,once} from './curtain-exit.mjs';

const eq=assert.deepEqual,rad=Math.PI/180;
export const round=x=>+x.toFixed(6);
export const mm=x=>round(x*1000);
export const same=(a,b,t=1e-6)=>{eq(a.length,b.length);near(distance(a,b),0,t);};
const feet=q=>[q.x,q.z];
const origin=q=>[q.rig.x,q.rig.y,q.rig.z];
const sub=(u,v)=>u.map((x,i)=>x-v[i]);
const axis=(p,e)=>sub(p,e.rest).reduce((s,a,j)=>s+a*e.way[j],0);
const clean=({render,near,label,...q})=>({label:oldLabel(label),...q});
export const right=(start,yaw)=>round(wrap((start-yaw)*rad)/rad);

// At zero interpolation the picture is a step behind the turn driving
// the hands. Use the same fixed controller offset throughout the walk.
function project(q,angle){
  const [u,v,w]=q.raw,c=Math.cos(angle*rad),s=Math.sin(angle*rad);
  return [q.rig.x+c*u+s*w,q.rig.y+v,q.rig.z+c*w-s*u];
}
function action(lab,v,mode){
  const {trace,test}=v,{m,api:{XR}}=lab,turn=test.method==='turn',exit=mode==='out';
  const part=name=>once(trace,mode+'-'+name);
  const grip=part('squeeze'),before=part(turn?'before':'short-by-mm'),signal=part('cross');
  const released=part(turn?'release':'let-go'),end=part('end'),settled=part('settle');
  const phase=exit?'exiting':'entering',accept=trace.find(q=>q.phase===phase);
  const need=exit?XR.way.inside.push:XR.way.pull,prior=Number(exit);
  const samples=trace.filter(q=>q.step>=grip.step&&q.step<=signal.step);
  eq([part('ready').grab,part('ready').step+1,grip.grab],[false,grip.step,true]);
  eq([before.step+1,samples.at(-2),signal.use,signal.last.mode,signal.last.code,signal.last.step],
    [signal.step,before,true,mode,test.code,signal.step-1]);
  eq([signal.last.open,signal.last.kind],[true,'soft']);
  for(const [j,q] of samples.entries()){
    const {edge:e}=q;
    eq([q.grab,q.trigger,q.pace,q.room,q.phase,q.use,q.pulses,q.drawn],
      [true,false,'still','paintings',exit?'hidden':'free',q===signal,prior+Number(q===signal),e]);
    eq([e.open,e.kind,e.code,e.mode,e.need,e.held,e.spent],[true,'soft',test.code,mode,need,true,q===signal]);
    eq([e.rest,e.way],[grip.edge.rest,grip.edge.way]);near(Math.hypot(...e.way),1);
    same(feet(q),feet(grip));same(origin(q),origin(grip));near(q.eye,grip.eye);
    const degrees=turn?j*XR.turn.smooth/m.hz:0;
    const input=grip.rig.yaw-degrees,display=samples[Math.max(0,j-1)].look;
    near(wrap((q.look-input)*rad),0,1e-5);
    near(wrap((q.rig.yaw-display)*rad),0,1e-5);
    same(q.world,project(q,input),1e-5);
    if(turn){
      eq([q.step,q.turn,q.move,q.pad,q.raw,q.padRotation,q.head],
        [grip.step+j,Number(j>0),[0,0],grip.pad,grip.raw,grip.padRotation,grip.head]);
      const [x,,z]=grip.raw;
      near(distance(q.world,grip.world),2*Math.hypot(x,z)*Math.sin(degrees*rad/2),1e-5);
    }else near(distance(q.world,grip.world),distance(q.raw,grip.raw),1e-5);
    const projected=axis(q.world,e);
    near(e.d,Math.min(need,Math.max(0,projected)),1e-6);
    same(e.handle,e.rest.map((x,k)=>x+e.way[k]*e.d));
    if(q!==signal)assert(e.d<need);
  }
  near(grip.edge.d,0,1e-6);near(signal.edge.d,need);
  near(distance(grip.raw,signal.raw),turn?0:need+.002,1e-6);
  if(!turn)near(before.edge.d,need-.001,1e-6);
  // On the deliberate entry the three-step hold ends exactly one step
  // before the next rule update. Letting go and acceptance then coincide.
  const held=turn?signal:part('hold');
  eq([held.step,held.grab,held.pulses,held.edge.spent],[signal.step+(turn?0:3),true,prior+1,true]);
  eq(released.step,held.step+1);
  if(!turn&&!exit)eq(released.step,accept.step);
  else assert(released.step<accept.step);
  eq([released.grab,released.use,released.pulses],[false,false,prior+1]);
  // Count from a request read on the body tick, not from a green bar.
  const expected=1+Math.ceil(signal.step/m.period)*m.period;
  eq([accept.step,accept.cut,part('before-end').step,part('before-end').phase,end.step],
    [expected,1,end.step-1,phase,expected+(exit?m.exit:m.entry)]);
  eq([end.phase,end.code,settled.phase,settled.code,settled.shell,settled.cut,settled.torch],
    [exit?'free':'hidden',exit?null:test.code,end.phase,end.code,!exit,0,false]);
  if(exit){
    eq([end.shell,end.entering,end.exiting],[false,false,false]);
    near(end.cut,1-1/(XR.dark.cut*m.hz));
  }
  return {mode,from:grip.step,short:before.step,request:signal.step,accepted:accept.step,
    release:released.step,rule:end.step,clear:settled.step,veil:round(end.cut),observations:samples.length,
    inputRight:right(grip.look,signal.look),shownRight:right(grip.rig.yaw,signal.rig.yaw),
    handMM:mm(distance(grip.raw,signal.raw)),feetMM:mm(distance(feet(grip),feet(signal))),
    worldMM:mm(distance(grip.world,signal.world)),alongMM:mm(axis(signal.world,signal.edge)),
    shortMM:mm(before.edge.d),edgeMM:mm(signal.edge.d),toHandleMM:mm(distance(signal.world,signal.edge.handle))};
}

export function actions(lab,v,p,old){
  const {start,trace,views,finish}=v,{m}=lab,{query,test,commands}=p;
  const {s,result}=old;
  eq([v.key,v.test,v.plan,v.query,v.eye,v.identity,v.served,v.iwer,v.bad,v.errors,v.margin],
    [p.key,test,digest(p),query,eye,lab.identity,stickReturn.js,sha(read('node_modules/iwer/build/iwer.min.js')),[],[],0]);
  eq([s.test,s.query,s.iwer,s.offset,old.input],[test,query,v.iwer,v.offset,p.input]);
  eq([start.game.steps,start.first.seed,start.first.player.room,start.first.player.hidden,
    start.first.hides.open.includes(test.code),start.eyes,start.hand,start.source],
    [0,3,'office',null,true,2,'left','VR sticks and hands']);
  eq(start.first.hides.shut,lab.flat.nights.find(n=>n.seed===test.seed).shut);
  same(feet(start.game),[m.data.map.start.x,m.data.map.start.y]);
  assert(Math.hypot(...v.offset)<.2);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq(v.requests.filter(r=>r.key===stickReturn.asset).map(r=>r.hash),[stickReturn.js]);
  for(const r of v.requests){
    const file=m.pkg.files.get(r.key);assert(file);
    eq([r.method,r.rejected,r.status,r.hash,r.n,r.type],['GET',null,200,file.hash,file.b.length,file.type]);
  }
  const files=(o,rel)=>o.requests.map(r=>r.key===rel.asset?'entry':r.key).sort();
  eq(files(v,stickReturn),files(s,original));
  eq(views.map(f=>f.label),p.shots);
  eq(views.filter(f=>f.render).map(f=>f.label),p.watch);
  eq(trace.filter(q=>q.render).map(q=>q.label),p.watch);
  eq(trace.length,commands.length);
  for(const [i,k] of commands.entries()){
    const q=trace[i];
    eq(k.from,trace[i-1]?.step??0);eq(k.step,k.from+k.count);
    eq([q.label,q.step,q.grab,q.trigger,q.pace,q.phase,q.pulses,q.torch,q.rest,q.gloves],
      [k.label,k.step,k.grab,false,k.pace,k.phase,k.pulses,k.lit,0,'on']);
    eq(k.trigger,false);eq(q.t,Math.floor((q.step-1)/m.period)*m.data.rules.dt);
    eq([q.code,q.entering,q.exiting],[k.hidden===-1?null:test.code,k.phase==='entering',k.phase==='exiting']);
    if(q.entering||q.exiting)eq(q.cut,1);
    same(q.raw,k.raw,1e-5);same(sub(q.raw,q.pad),v.offset,1e-5);same(feet(q),feet(k),1e-5);
    near(wrap(q.look*rad-k.look),0,1e-5);
    if(p.watch.includes(q.label)){
      eq(q.edge.held,k.held);near(q.edge.d,k.d,1e-6);
      eq([q.render.turn,q.render.move],[k.turn,[0,0]]);
    }
  }
  const offer=once(trace,'offer'),index=m.data.map.hides.findIndex(h=>h.code===test.code);
  eq([offer.focus.kind,offer.focus.i,offer.edge.code,offer.edge.open,offer.room],['hide',index,test.code,true,'paintings']);
  eq(trace.filter(q=>q.use).map(q=>q.label),['in-cross','out-cross']);
  eq(trace.filter((q,i)=>i&&trace[i-1].phase!==q.phase).map(q=>q.phase),['entering','hidden','exiting','free']);
  const a=['in','out'].map(mode=>action(lab,v,mode));
  // Compare by action. Do not substitute a neighbouring photograph
  // when an older request has no image, or reuse its release's result.
  for(const k of a){
    const earlier=result.actions.find(rec=>rec.mode===k.mode);
    const oldRelease=once(s.trace,k.mode+(test.method==='turn'?'-release':'-let-go'));
    eq(k.release,oldRelease.step);
    for(const key of ['from','request','accepted','rule','observations'])eq(k[key],earlier[key]);
    eq([k.handMM,k.feetMM,k.worldMM,k.edgeMM].map(Math.round),
      [earlier.handMm,earlier.walkMm,earlier.worldMm,earlier.edgeMm]);
    if(test.method==='turn')eq([+k.shortMM.toFixed(3),k.inputRight],[earlier.previousMm,earlier.rightDegrees]);
  }
  const last=trace.at(-1);
  eq([last.step,last.room,last.cut,last.shell,last.pulses,last.phase],[a[1].clear,'paintings',0,false,2,'free']);
  eq([finish.room,finish.hidden,finish.gettingIn,finish.gettingOut,finish.flashlight,finish.tablet,finish.holding],
    [last.room,null,false,false,false,false,null]);
  same(feet(finish),feet(last));eq(finish,s.finish);
  return {actions:a,offset:v.offset,commands:trace.length,input:p.input,route:digest(trace.map(clean)),
    previous:digest(s.trace.map(clean)),requests:v.requests.length,offer:offer.step,finish:feet(finish)};
}
