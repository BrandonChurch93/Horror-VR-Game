// R706. No browser, no editor, no saved game state. Prove the second
// grip, uninterrupted footwork and arrival BEFORE the dawn camera cut.
// node tools/lib/breakaway-steps.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {leaveGallery} from './transom-gallery.mjs';
import {entry,stepsOf} from './homeward-check.mjs';
import {program as old} from './homeward-run.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {guardAt} from './listener-geometry.mjs';
import {point,close} from './crossing-play.mjs';
import {plan,order,times,route,split,count,prefix,push} from './breakaway-route.mjs';
import {dawn} from './recess-route.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const rail=map.hides[21],gate=map.doors.find(x=>x.code==='D21');
const speed=rules.player.run/hz,depth=XR.way.inside.push;
const clamp=(n,max)=>Math.min(Math.max(n,0),max);
const after=(a,k=split)=>a.filter(([j])=>j>k);
const at=(a,b,id)=>close(point(a,b),0,id,2e-6);
const expand=p=>p.rows.slice(count).flatMap(({n,...q})=>Array(n).fill(q));

export function onlyWait(early,late){
  for(const p of [early,late]){
    eq(hash(p.rows.slice(0,count)),prefix);
    eq([p.free-p.exit,p.arrival-p.free],[45,165]);
  }
  const a=expand(early),b=expand(late),n=late.exit-early.exit;
  eq([n,n/hz],[per,rules.dt]);
  eq([a.length,b.length],[early.last-split,late.last-split]);
  // Remove one still rule beat from the longer wait, not from the run.
  eq(b.slice(0,n),Array(n).fill(a[0]));
  for(const [i,x] of a.entries())eq(b[n+i],x,'changed controller at '+(split+i+1));
  const more=b.slice(a.length+n);
  eq(more,Array(per).fill(a.at(-1))); // one more beat after the losing contact
  return {prefix,count,extraWait:n,paired:a.length,extraAfter:more.length,tape:hash(a)};
}

export function physical(p,ref){
  const {steps,frames,summary:s,beats}=ref,{exit,free,arrival}=p,{t,grip,depth:mm}=p.opts;
  const moving=grip&&mm===151,fire=exit-2;
  eq([s.body,s.rules,s.tape,s.calls,s.steps],[hash(steps),hash(beats),hash(p.rows),Math.ceil(p.last/per),p.last]);
  eq([frames.length,entry(ref).known,depth,p.labels.escape_push151],[p.rows.length-2,false,.15,fire]);
  eq(after(s.uses),moving?[[fire,'hidden']]:[]);
  eq(after(s.changes),moving?[[exit,t,'exiting'],[free,t+.75,'free']]:[]);
  eq(beats.filter(b=>b.step>split&&b.input.leave).map(b=>b.step),moving?[exit-1]:[]);
  const contact=push.map(d=>{
    const k=p.labels['escape_push'+d],r=frames.find(f=>f.k===k);
    const {cur:c}=r,pay=moving&&d===151;
    eq([c.mode,c.code,c.need,r.phase,r.pulses],[ 'out','H22',depth,'hidden',pay?10:9]);
    close(c.d,grip?Math.min(d,mm,depth*1000)/1000:0,'measured push '+k,1e-7);
    return [k,d,round(c.d*1000),r.pulses];
  });
  let ran=0,distance=0,largest=0,through=null;
  const cleared=free-exit;
  for(let k=split+1;k<=p.last;k++){
    const prev=steps[k-2],r=steps[k-1],id='foot '+k;
    const n=moving?clamp(k-free,arrival-free):0;
    const phase=!moving||k<exit?'hidden':k<free?'exiting':'free';
    const run=moving&&k>free&&k<=arrival;
    eq(r.slice(4),[run?'run':'still',phase,phase==='free'?-1:21,false,false,moving&&k===fire],id);
    const shift=moving?clamp(k-exit+1,cleared)/cleared:0;
    const x=rail.ex+speed*clamp(n-18,132);
    const z=rail.y+(rail.ey-rail.y)*shift+speed*(clamp(n-150,15)-clamp(n,18));
    at(r.slice(0,2),[x,z],id);
    const d=point(r.slice(0,2),prev);
    if(run){
      close(d,speed,id,1e-8);distance+=d;largest=Math.max(largest,d);ran++;
      if(prev[0]<gate.x&&r[0]>=gate.x){
        eq(through,null);
        const line=prev[1]+(r[1]-prev[1])*(gate.x-prev[0])/(r[0]-prev[0]);
        const margin=gate.w/2-rules.hand.body-Math.abs(gate.y-line);
        assert(margin>0);through=[gate.code,k,round(line),round(margin)];
      }
    }else if(phase==='exiting')close(d,(rail.y-rail.ey)/cleared,id,1e-8);
    else close(d,0,id,1e-8);
  }
  eq([ran,!!through,round(distance)],[moving?165:0,moving,moving?11:0]);
  const end=steps.at(-1).slice(0,2).map(round);
  eq(end,moving?[30,38.5]:[rail.x,rail.y]);
  if(moving)eq(steps[arrival-1].slice(0,2).map(round),end);
  eq([s.result.jobs,s.result.jobsFixed,s.result.faultsAtEnd],[['J6','J2','J8'],3,[]]);
  const lost=moving&&t===times.rush;
  eq([s.result.win,s.result.caughtBy,s.result.catchWhile,s.result.endT,p.last],
    lost?[false,'listener','idle',719.25,43156]:[true,null,null,719.75,dawn]);
  return {contact,ran,distance:round(distance),largest:round(largest),through,end,at:moving?arrival:null,
    steps:s.steps,calls:s.calls,body:s.body,rules:s.rules,endT:s.t,won:s.result.win};
}

// Turns are inputs, not consequences. Removing all post-locker head
// turns and their stick compensation must still land on the same line.
export async function controls(){
  const {api}=await engine(),game=p=>leaveGallery(api,{...p,commands:hash(p.rows)});
  const anchor=old('locker'),stay=await game(anchor),way=stepsOf(anchor,stay);
  const delay=onlyWait(...order.map(m=>route(m))),trips={},failed={};
  for(const m of order){
    const p=route(m),main=await game(p),q=route(m,false),plain=await game(q);
    eq(main.steps,plain.steps);eq(main.beats,plain.beats);eq(main.events,plain.events);
    // The first input difference from staying hidden is looking down
    // at the next grip, not the instant the push crosses the threshold.
    const wait=p.labels.escape_wait;
    eq(main.steps.slice(0,wait),stay.steps.slice(0,wait));
    eq(main.beats.filter(b=>b.step<wait),stay.beats.filter(b=>b.step<wait));
    const report=physical(p,main);
    const still=plan(times[m],{look:false}),fixed=await game(still);
    eq(main.summary.steps,fixed.summary.steps);
    // The stop lies on a navigation cell boundary. Rotating the stick
    // into head space and back changes the low bits of the coordinates.
    // Resolve each unrounded stop independently, including the catch
    // record, and still require every other result field to agree.
    const stops=[main,fixed].map(({steps,beats,summary:{result}})=>{
      const feet=steps.at(-1).slice(0,2),b=beats.at(-1),node=guardAt(...feet)[0];
      eq(b.guard,feet);eq(b.guardNode,node);
      eq(result.catchNode,result.caughtBy?node:-1);
      eq(feet.map(round),[30,38.5]);
      return {feet,node};
    });
    eq(fixed.summary.result,{...main.summary.result,
      catchNode:main.summary.result.caughtBy?stops[1].node:-1});
    let error=0;
    for(let i=split;i<main.steps.length;i++){
      const a=main.steps[i],b=fixed.steps[i];
      eq(a.slice(4),b.slice(4));
      error=Math.max(error,point(a.slice(0,2),b));
    }
    assert(error<2e-6);
    trips[m]={report,error,stops,fixed:fixed.summary.body,events:main.events.filter(e=>e.step>=p.exit-1)};
    console.log('Trip',m,JSON.stringify(trips[m]));
  }
  for(const [key,opts] of Object.entries({open:{grip:false},short:{depth:149}})){
    const p=plan(times.rush,opts),ref=await game(p);
    eq([ref.summary.uses,ref.summary.changes,ref.summary.result],[stay.summary.uses,stay.summary.changes,stay.summary.result]);
    failed[key]=physical(p,ref);
    console.log('Control',key,JSON.stringify(failed[key]));
  }
  return {way,delay,trips,failed};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await controls();
  console.log('Delay',JSON.stringify(proof.delay),'Approach',JSON.stringify(proof.way));
  console.log('Steps',hash(proof));
}
