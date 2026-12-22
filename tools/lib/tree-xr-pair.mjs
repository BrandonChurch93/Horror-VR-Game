// R556–557. Compare the same eye across two hand assignments. A flashlight
// moves on a hand swap: compare the response to omitting the Listener,
// not the brightness of one hand's whole frame against the other.
// node tools/lib/tree-xr-pair.mjs LEFT-PREFIX RIGHT-PREFIX
import assert from 'node:assert/strict';
import {readFileSync,realpathSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {saved,wholePair} from './tree-xr-check.mjs';
import {compareRoles} from './tree-xr-replay.mjs';
import {checked} from './tree-xr-device.mjs';
import {engine} from './dock-throw-replay.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {sensitivity,apart,selfTest} from './xr-booth-meter.mjs';
import {hash} from './listener-walk.mjs';
import {pin} from './pipe-window-live.mjs';
import {eye as n} from './tree-xr-route.mjs';

const eq=assert.deepEqual,eyes=['left','right'];
const same=(a,b,keys,id)=>{for(const k of keys)eq(a[k],b[k],id+' / '+k);};
function opened(prefix,mode,api){
  const dir=prefix+'-'+mode,visit=saved(dir,mode);
  const {v,plan:p}=visit;
  eq([v.errors,v.blocked,v.failed],[[],[],[]]);
  same(v.summary,pin,Object.keys(pin),mode);
  const {timing,hand:reach,ref,path:check}=checked(api,v,p);
  const receipt={mode,visit:visit.visit,commands:p.commands,trace:check.trace,steps:ref.summary.body,
    timing,uses:ref.summary.uses,changes:ref.summary.changes};
  return {...visit,dir,ref,reach,receipt};
}
// Positions, gaze and rules are checked before looking at the pictures.
// Step zero is the shared initial camera, not a mirrored direction.
function pair(a,b){
  const id=a.plan.mode+' / '+b.plan.mode;
  eq([a.plan.hand,b.plan.hand,a.plan.late],['left','right',b.plan.late]);
  same(a.v,b.v,['version','card','iwer','summary','eye','script'],id);
  same(a.ref,b.ref,['steps','events','publicResult'],id);
  same(a.ref.summary,b.ref.summary,['steps','uses','changes','result','warning'],id);
  const beams=compareRoles(a.v.beats,b.v.beats,a.ref.steps,{browser:true});
  const expected=compareRoles(a.ref.beats,b.ref.beats,a.ref.steps);
  eq(a.v.log.length,b.v.log.length);eq(a.reach.length,b.reach.length);
  for(const [i,r] of a.v.log.entries()){
    const q=b.v.log[i];
    same(r,q,['i','phase','rule','t','head','rig','actors','pulses','near','last','catch','reports'],id+' '+i);
    same(r.game,q.game,['steps','x','z','yaw','pitch','pace','phase','torch','tablet'],id+' '+i);
    for(const hand of eyes)eq(r.controls[hand].axes,q.controls[hand].axes);
  }
  const mm=[];
  for(const [i,p] of a.reach.entries()){
    const q=b.reach[i];same(p,q,['label','step','held','spent','pulses'],id);
    const d=Math.abs(p.mm-q.mm);
    assert(d<.001,'unequal fabric travel at '+p.label);
    mm.push(d);
  }
  return {id,beams,expected,largestTravelDifferenceMm:Math.max(...mm),
    steps:a.ref.steps.length,packets:a.v.log.length,visits:[a.receipt,b.receipt]};
}
async function readFrame(visit,s){
  const {dir,v}=visit,r=v.log[s.index];
  eq([s.step,s.clock],[r.game.steps,r.clock]);
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  const get=f=>{const path=join(dir,f);eq(realpathSync(path),resolve(path));return readFileSync(path);};
  const [shown,omitted,again]=await unpack(s,get,n);
  const pixels=score(shown,omitted,again,n,s.head,r.rays);
  const origins=sensitivity(shown,omitted,n,pixels.map(p=>p.grid));
  const results=pixels.map(({grid,change,inside},i)=>{
    const m=origins[i];eq([grid.eye,change.eye,m.eye],[eyes[i],eyes[i],eyes[i]]);
    return {eye:eyes[i],changed:change.changed,inside,bounds:change.bounds,cells:grid.changed,
      delta:grid.meanDifference,pass:grid.clears,range:m.countRange,passingOrigins:m.originsClearing};
  });
  return {shown,omitted,results};
}
// Compute a difference of differences without converting to a thresholded
// image. One identical delta need not imply identical colours underneath.
export function responses(a,b,size){
  const bufs=[a.shown,a.omitted,b.shown,b.omitted];
  assert(Number.isInteger(size)&&size>0&&bufs.every(v=>Buffer.isBuffer(v)&&v.length===6*size*size));
  return eyes.map((eye,e)=>{
    let either=0,both=0,different=0,peak=0;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const i=3*((2*y+e)*size+x);
      let l=false,r=false,max=0;
      for(let k=i;k<i+3;k++){
        const dl=a.shown[k]-a.omitted[k],dr=b.shown[k]-b.omitted[k];
        l||=dl!==0;r||=dr!==0;max=Math.max(max,Math.abs(dl-dr));
      }
      either+=Number(l||r);both+=Number(l&&r);different+=Number(max!==0);peak=Math.max(peak,max);
    }
    return {eye,either,both,different,peak};
  });
}
function guard(){
  const zero=Buffer.alloc(6),l=Buffer.from([10,0,0,0,1,0]),r=Buffer.from([20,0,0,0,0,0]);
  const a={shown:l,omitted:zero},b={shown:r,omitted:Buffer.from([10,0,0,0,0,0])};
  eq(responses(a,b,1),[{eye:'left',either:1,both:1,different:0,peak:0},
    {eye:'right',either:1,both:0,different:1,peak:1}]);
  eq(responses(a,{shown:zero,omitted:l},1).map(x=>x.peak),[20,2]);
  assert.throws(()=>responses(a,b,2));
}
export async function proof(leftPrefix,rightPrefix){
  const {api}=await engine(),visits={};
  for(const mode of ['left','later','right','right-later'])
    visits[mode]=opened(mode.startsWith('right')?rightPrefix:leftPrefix,mode,api);
  const timing=[wholePair(visits.left,visits.later),wholePair(visits.right,visits['right-later'])];
  const pairs=[],frames=[];
  for(const [a,b] of [[visits.left,visits.right],[visits.later,visits['right-later']]]){
    pairs.push(pair(a,b));
    eq(a.v.shots.length,b.v.shots.length);
    for(const [i,s] of a.v.shots.entries()){
      const t=b.v.shots[i];same(s,t,['label','step','index','parts','head'],s.label);
      eq(s.frames.length,t.frames.length);
      if(s.frames.length!==3)continue; // only cut to black or title
      const row=a.v.log[s.index];
      const l=await readFrame(a,s),r=await readFrame(b,t);
      const frameChange=apart(l.shown,r.shown,n).map(p=>p.changed);
      const response=responses(l,r,n);
      frames.push({route:a.plan.late?'late':'early',label:s.label,step:s.step,t:row.t,
        phase:row.phase,body:row.game.phase,mode:row.actors[2].mode,flash:row.game.torch,
        frameChange,response,leftFree:l.results,rightFree:r.results});
      if(s.label==='step-2611'){
        assert(!l.shown.equals(l.omitted)&&!r.shown.equals(r.omitted));
        assert.throws(()=>score(l.shown,l.omitted,l.omitted,n,s.head),/restoration/);
      }
    }
  }
  for(const k of ['step-2341','step-2386','step-2423','step-2611','interrupted','end-18'])
    eq(frames.filter(f=>f.label===k).length,1);
  return {timing,pairs,frames};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,2);
  selfTest();guard();
  const report=await proof(...args);
  console.log(JSON.stringify(report));
  console.log('Verified roles and sight',hash(report));
}
