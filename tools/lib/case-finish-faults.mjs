// R504. Rejection controls on copies, never on the recorded files.
// node tools/lib/case-finish-faults.mjs SNEAK EARLY FULL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {pick} from './egress-read.mjs';
import {clocks,network} from './case-finish-read.mjs';
import {charge,hardware,tablet} from './case-finish-check.mjs';
import {review,opposed} from './case-finish-pair.mjs';
import {samples,footer} from './case-finish-signal.mjs';
import {hash,sha} from './listener-walk.mjs';
import {fifth,endTurn,finish,still,retake} from './case-finish-route.mjs';

const eq=assert.deepEqual;
function reject(names,name,obj,field,bad,run){
  assert(Object.hasOwn(obj,field),name);const saved=obj[field];
  assert.notDeepEqual(bad,saved,name);
  try{
    obj[field]=bad;
    assert.throws(run,{code:'ERR_ASSERTION'},name);
    names.push(name);
  }finally{obj[field]=saved;}
}
export function probe(runs){
  const fingerprint=()=>runs.map(r=>[hash(r.v),hash(r.pixels.map(sha))]);
  const initial=fingerprint(),results=[];
  for(const r of runs){
    const {p}=r,v=structuredClone(r.v),names=[];
    const k=v.mode==='early'?finish:endTurn,m=pick(v,k),q=pick(v,fifth);
    const last=v.beats.find(b=>b.step===k-1);
    const tryIt=(fn,name,obj,field,bad)=>reject(names,name,obj,field,bad,()=>fn(v,p));
    const draw=(x)=>hardware(x);
    tryIt(network,'wrong build',v.summary,'js','changed');
    tryIt(network,'request failed',v.requests.at(-1),'status',404);
    tryIt(clocks,'missed step',m.game,'steps',k-1);
    tryIt(clocks,'bad grip path',m.controls.left.pos,0,0);
    tryIt(clocks,'right eye duplicated',v.displays[m.i].eyes[1],'eye','left');
    tryIt(clocks,'black right eye',v.displays[m.i].eyes[1],'mean',0);
    tryIt(clocks,'misaligned image',v.displays[m.i],'aligned',false);
    tryIt(clocks,'substituted redraw',v.displays[m.i],'samePNG',!v.displays[m.i].samePNG);
    tryIt(charge,'extra payment',q.faults[0],'worked',3);
    tryIt(charge,'stale charge',last.caseWork[0],0,2.75);
    tryIt(charge,'early fix time',m.faults[0],'fixedAt',118.5);
    tryIt(charge,'no completion',last,'events',last.events.filter(e=>e.type!=='fixed'));
    tryIt(charge,'twice completed',last,'events',[...last.events,{type:'fixed',job:'J7'}]);
    tryIt(charge,'no completion cue',last,'sounds',last.sounds.filter(s=>s.what!=='fault fixed'));
    tryIt(draw,'wrong hand',q.fit.curls.left,1,0);
    tryIt(draw,'door reopened',m.job.parts[0],'value',-10);
    tryIt(draw,'fake key',q.job.parts[1],'body','other');
    tryIt(draw,'jump to end',q.job.parts[1],'value',90);
    tryIt(draw,'turned at rest',m.job.parts[1],'turned',0);
    tryIt(draw,'left grip missed',q.grip,1,2);
    tryIt(draw,'false green',q.signal.tell,'colour','#30d060');
    tryIt(draw,'stale red',m.signal.lens,'colour','#ff2a1a');
    tryIt(draw,'unlit working part',q.signal,'light',[null,null,[0,-50,0],0]);
    tryIt(draw,'lingering hand light',m.signal.light,3,1);
    tryIt(draw,'false countdown',q,'prompt','0.0');
    tryIt(draw,'missing instruction',q,'prompt',null);
    tryIt(draw,'clipped instruction',q.inside[1],'whole',false);
    tryIt(tablet,'missed X press',pick(v,7173).controls.left.buttons,4,0);
    tryIt(tablet,'wrong camera',pick(v,7203).words,'camera',2);
    tryIt(tablet,'wrong status',pick(v,7203).words,'sheet','old');
    tryIt(tablet,'stale break',pick(v,7398).words,'jobs',[{code:'J7'}]);
    if(v.mode==='early'){
      tryIt(draw,'paid on retake',pick(v,retake+1).job,'use',true);
      tryIt(draw,'quiet turn',pick(v,still).job.parts[1],'turned',-14);
      tryIt(draw,'open at retake',pick(v,still).job.parts[1],'held',false);
    }
    const pixels=r.pixels.map(b=>Buffer.from(b)),copy={...r,pixels,v};
    for(let e=0;e<2;e++){
      // Wrong light in just one actual image, while the mesh claims it
      // is still green. The opposite eye and the mesh stay authoritative.
      const i=v.shots.findIndex(s=>s.step===k),b=pixels[i];
      const {x,y}=samples(copy).rows[i].probes[e];
      reject(names,'green channel lost in eye '+e,b,3*(640*y+320*e+x)+1,0,()=>samples(copy));
    }
    eq(hash(v),hash(r.v));eq(pixels.map(sha),r.pixels.map(sha));
    results.push({mode:v.mode,denied:names});
  }
  const a=structuredClone(runs[0].v),b=runs[1].v,names=[];
  reject(names,'wrong first curl',a.log[0].fit.curls.right,0,0,()=>opposed(a,b));
  reject(names,'wrong first height',a.log[0].fit.lowest,'left',0,()=>opposed(a,b));
  reject(names,'changed title picture',a.displays[0].eyes[1],'hash','bad',()=>opposed(a,b));
  reject(names,'late fallback',a.log[1],'gloves','blocks',()=>opposed(a,b));
  reject(names,'one extra trigger',pick(a,7125).controls.right.buttons,0,1,()=>opposed(a,b));
  reject(names,'one step back',pick(a,7156).game,'z',0,()=>opposed(a,b));
  reject(names,'late extra work',a.beats.at(-1).input,'fix',0,()=>opposed(a,b));
  reject(names,'missing tablet comparison',pick(a,7203),'prompt',null,()=>footer({...runs[0],v:a},runs[1]));
  eq(fingerprint(),initial);
  results.push({mode:'pair',denied:names});
  return {count:results.reduce((n,r)=>n+r.denied.length,0),results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,3);
  const {runs}=await review(...paths);
  console.log('Denied',JSON.stringify(probe(runs)));
}
