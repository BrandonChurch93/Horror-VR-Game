// R499, second control. Are the equally spaced long-frame tests sensitive
// to where one long display interval starts? Use a stationary controller
// and vary only display spacing and the position of five releases.
// node tools/lib/case-key-cadence.mjs observe|clean
import assert from 'node:assert/strict';
import {fixture,wrist} from './case-key-hands.mjs';
import {turn} from './case-key-route.mjs';
import {hz,per,hash} from './listener-walk.mjs';
import {Clock} from '../../src/core/time.js';

const [mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
eq(extra,[]);assert(['observe','clean'].includes(mode));
const gap=per*2;
eq([hz,per,turn%per],[60,15,0]);
const clock=new Clock();
// Give both groups the same half-step of carry and wall time.
function feed(sizes){
  clock.reset();
  eq(clock.feed(.5/hz,()=>{}),0);
  return sizes.map(n=>{const count=clock.feed(n/hz,()=>{});eq(n,count);return count;});
}
const small=feed(Array(6).fill(5)),large=feed([gap]);
eq(small.reduce((a,b)=>a+b,0),large[0]);
const proof=[];
let approach;
async function visit(offset,long,retake){
  const f=await fixture(),pre=f.start();
  approach??=pre.inputs;eq(pre.inputs,approach);
  const send=(n,closed=true)=>f.send(wrist(n,0,closed));
  const normal=(n,closed=true)=>{
    for(let k=0;k<n;k+=5)send(Math.min(5,n-k),closed);
  };
  // First paid tick is on the 16th movement step from the waiting pose.
  // Offset zero puts the last pre-gap picture on that very step.
  normal(per+1+offset);
  const before=f.state();
  eq([before.k,before.work,before.held,before.done],[turn+per+1+offset,1.75,true,-1]);
  eq(f.report().paid,[117.5]);
  for(const n of long?large:small)send(n);
  const after=f.state();
  eq(after.k-before.k,gap);
  // Five more quarters closed and six open. The continuous grip
  // holds all five first. The other releases before each quarter.
  if(retake){
    for(let i=0;i<5;i++){normal(per,false);normal(per);}
    normal(per,false);
  }else{normal(5*per);normal(6*per,false);}
  const r=f.report();
  eq([r.step,r.takes,r.lets,r.fixed],[before.k+gap+11*per,retake?6:1,retake?6:1,[]]);
  assert(f.frames.every(q=>q.turned===0&&q.done===-1));
  eq(r.work,after.work);
  eq(r.work,1.5+r.paid.length*.25);
  assert(Math.abs(r.degrees-18*r.paid.length)<1e-7);
  return {before:[before.k,before.key],paid:r.paid,work:r.work,key:r.degrees,inputs:r.inputs};
}
for(let offset=0;offset<per;offset++){
  const smooth=await visit(offset,false,false);
  const hold=await visit(offset,true,false),six=await visit(offset,true,true);
  eq(smooth.before,hold.before);eq(hold,six);
  eq(smooth.paid,[117.5]);
  const row={offset,smooth,hold,six};
  proof.push(row);
  console.log('Spacing',JSON.stringify([offset,smooth.before[1],smooth.paid,hold.paid,six.paid]));
}
const extraAt=proof.filter(r=>r.hold.paid.length!==r.smooth.paid.length).map(r=>r.offset);
console.log('Offset control',JSON.stringify({approach,steps:gap,offsets:proof.length,visits:3*proof.length,
  extraAt,counts:proof.map(r=>r.hold.paid.length),signature:hash(proof)}));
// An observation diagnoses, not approves, a result. Clean requires
// the same actions, not just the same number of completed jobs.
if(mode==='clean')for(const v of proof)eq(v.hold,v.smooth);
