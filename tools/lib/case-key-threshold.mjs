// R499. Check a new grip against a continuous grip AT THE SAME WRIST
// ANGLE. Also try a still pose spanning multiple rule boundaries. These
// are synthetic step bundles, not a measurement of Quest frame latency.
import assert from 'node:assert/strict';
import {fixture,wrist} from './case-key-hands.mjs';
import {turn} from './case-key-route.mjs';
import {hz,per,hash} from './listener-walk.mjs';
import {Clock} from '../../src/core/time.js';
const eq=assert.deepEqual;
const [mode,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['before','trial','after'].includes(mode));
eq([hz,per,turn%per],[60,15,0]);
const steps=[0,6.75,7.25,8.75,9.75,10.25,13],shape={};
for(const kind of ['keep','retake','between','first']){
  const f=await fixture();f.start();
  const held=(length,d=0,use=true)=>{
    let r;for(let i=0;i<length;i+=5)r=f.send(wrist(5,d,use));return r;
  };
  if(kind!=='first'){held(30);held(15,0,kind==='keep');}
  if(kind==='between'||kind==='first'){
    f.send({n:per,e:true});f.send({n:per,e:false});held(per,0,false);
  }
  const start=f.state();eq(start.work,kind==='between'?2:1.75);
  const row=[];
  for(const a of steps){
    const r=held(30,a);eq([r.held,r.done],[true,-1]);
    assert(Math.abs(r.turned+a)<1e-5);row.push(r.work-start.work);
  }
  console.log('Edge',kind,JSON.stringify([start.work,start.key,row]));
  const first=kind==='first',renew=kind!=='keep'&&!first;
  const base=first||(renew&&mode==='before') ? .25 : 0;
  const edge=renew&&mode==='trial'?7:10;
  eq(row,steps.map(x=>base+(x>edge ? .25 : 0)));
  shape[kind]=row;
}
const stalls=[];
for(const n of [5,15,30,45,60]){
  // Use equal amounts of closed time (six groups), open time and total
  // steps. Move the five releases only. A completely new night per row.
  const together=[];
  for(const repeat of [false,true]){
    const f=await fixture();f.start();
    const mask=Array.from({length:12},(_,i)=>repeat?i%2===0:i<6);
    eq(mask.filter(Boolean).length,6);
    // Floating-point subtraction at a fresh, capped one-second feed
    // gives 59 steps here. Start half a step into a frame and confirm
    // a full 60-step cap is reachable. Do not change the game clock.
    const clock=new Clock();
    const cold=clock.feed(n/hz+1e-9,()=>{});
    eq(cold,n===hz?hz-1:n);
    clock.reset();eq(clock.feed(.5/hz,()=>{}),0);
    const fed=clock.feed(n/hz,()=>{});
    eq(fed,n);
    let frames=[];
    for(const closed of mask)frames.push(f.send(wrist(n,0,closed)));
    f.send(wrist(per,0,false));const r=f.report();
    eq(r.step,turn+n*12+per);
    assert(frames.every(q=>q.turned===0));
    eq(r.takes,r.lets);
    if(mode==='after')eq([r.work,r.degrees,r.paid,r.fixed,r.takes],[1.75,18,[117.5],[],repeat?6:1]);
    if(mode==='trial')assert(!r.fixed.length);
    together.push([r.work,r.degrees,r.paid.length,r.takes,r.inputs]);
  }
  if(mode==='after')eq(together[0][4],together[1][4]);
  console.log('Grouped',n,JSON.stringify(together));
  stalls.push([n,together]);
}
console.log('Boundary',JSON.stringify({mode,steps,shape,sign:hash(stalls),paid:stalls.map(([n,p])=>[n,...p.map(v=>v[2])])}));
