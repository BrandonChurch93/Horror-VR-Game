// R501. Independent comparison of a closed emulated-headset visit and
// the input fixture. Keep numerical differences in the report, never
// use a rounded comparison for a grip, repair, tick, or terminal event.
// node tools/lib/wrist-match.mjs J8|J3|J12 VISIT_DIR
import assert from 'node:assert/strict';
import {hash,per,hz} from './listener-walk.mjs';
import {record} from './egress-read.mjs';
import {first} from './wrist-route.mjs';
import {fixture} from './wrist-parts.mjs';
import {plan} from './wrist-visit.mjs';
import {captureCheck,payment} from './wrist-read.mjs';
const eq=assert.deepEqual;
const [code,dir,...extra]=process.argv.slice(2);eq(extra,[]);
const {data:v,record:sha}=record(dir),p=first(code),route=plan(code);
const timing=captureCheck(v,route),out=payment(v,route);
const f=await fixture(),base=f.start(p);
eq([base.ticks,base.work],[Math.ceil(p.turn/per),out.prior.length/4]);
for(const row of route.payload.rows.slice(p.approach.length))f.send(row);
const report=f.report(),tail=v.log.slice(p.approach.length);
eq(report.fixed,[[hz*out.finished+1,out.finished,code]]);
eq(report.paid,out.paid);eq(report.step,route.end);
eq([f.frames.length,f.beats.length],[tail.length,timing.rules]);
const exact=[],readout=[],diff={};
const recordNumber=(name,x,y,i)=>{
  if(x===y)return;
  assert(Number.isFinite(x)&&Number.isFinite(y),JSON.stringify([i,name,x,y]));
  const d=diff[name]??={max:0,count:0,first:i,last:i};
  d.count++;d.last=i;
  const dist=Math.abs(x-y);
  if(dist>d.max)Object.assign(d,{max:dist,sample:[i,x,y]});
};
const match=(key,x,y,i)=>{
  if(x===y)return;
  if(!x||typeof x!=='object'||!y||typeof y!=='object')return recordNumber(key,x,y,i);
  eq(Array.isArray(x),Array.isArray(y));eq(Object.keys(x).sort(),Object.keys(y).sort(),key+' '+i);
  for(const f of Object.keys(x))match(key+(Array.isArray(x)?'[]':'.'+f),x[f],y[f],i);
};
function point(q){
  const job=q.faults.find(z=>z.code===code),a=q.job.parts.at(-1);
  return [q.game.steps,q.t,job.worked,job.fixedAt,a.held,a.takes,a.lets,q.job.use,q.game.phase];
}
for(const [i,q] of f.frames.entries()){
  const r=tail[i],a=r.job.parts.at(-1);
  const identity=[q.k,q.t,q.work,q.done,q.held,q.takes,q.lets,q.use,'free'];
  eq(identity,point(r),'repair state '+q.k);readout.push(identity);
  recordNumber('hand',q.turned,a.turned,q.k);
  recordNumber('object',q.degrees,a.value,q.k);
  recordNumber('distance',q.far,a.far,q.k);
}
const event=r=>r.events.map(e=>[e.type,e.job??null,e.who??null]);
for(const [i,r] of f.beats.entries()){
  const actual=v.beats[i],a=r.input,b=actual.input;
  const control=[r.t,r.step,a.fix,a.pace,a.tablet,a.flash,event(r)];
  eq(control,[actual.witness.t,actual.step,b.fix,b.pace,b.tablet,b.flash,event(actual)],'rule '+i);
  exact.push(control);match('rule',JSON.parse(JSON.stringify(a)),b,i);
}
console.log('Residuals',code,JSON.stringify(diff));
const inputs=f.beats.map(r=>r.input),wire=v.beats.map(r=>r.input);
eq(hash(inputs),report.inputs);
const keys=Object.keys(diff);
for(const key of keys){
  assert(['distance','hand','object','rule.fx','rule.fy','rule.fup','rule.fh','rule.x','rule.y',
    'rule.ftall[]'].includes(key),key);
  assert(diff[key].max<1e-5,key);
}
const n=wire.filter((b,i)=>JSON.stringify(b)===JSON.stringify(inputs[i])).length;
console.log('Alignment',JSON.stringify({code,version:v.mode,sha,packets:timing.packets,
  body:route.end,afterContact:readout.length,rules:exact.length,identicalJSON:n,paid:report.paid,
  fixed:report.fixed,inputs:report.inputs,browser:hash(wire),fields:keys,
  states:hash(readout),actions:hash(exact),residual:hash(diff)}));
