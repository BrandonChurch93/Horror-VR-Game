// R504. Check that this really is one change of grip, not a different
// walk, a different wrist turn or a different starting point in the night.
// node tools/lib/case-finish-pair.mjs SNEAK EARLY FULL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {per,hash,hz,rules} from './listener-walk.mjs';
import {transport} from './doorway-observe.mjs';
import {expanded} from './doorway-route.mjs';
import {record,pick} from './egress-read.mjs';
import {route as approach} from './egress-route.mjs';
import {work} from './egress-check.mjs';
import {changes} from './case-key-read.mjs';
import {turn} from './case-key-route.mjs';
import {fifth,endTurn,retake,still,finish,isolate,marks} from './case-finish-route.mjs';
import {inspect,baseline} from './case-finish-read.mjs';
import {verify} from './case-finish-check.mjs';

const eq=assert.deepEqual;
const prior='a23d5f44bab42e4dc50600a5bbc47a3054f9a644a8a5445316c7a498de751c97';
const poseKeys=['grip','rig','head','torch','t','rule','light','views','tier','phase'];
function positions(v){
  return v.log.map(r=>[r.game.steps,r.game.x,r.game.z,r.game.yaw,r.game.pitch,r.game.eye,r.game.pace,
    r.game.phase,r.game.hidden,r.game.tablet,...poseKeys.map(k=>r[k])]);
}
function matchOrigin(dir,a,b){
  const base=record(dir),old=base.data,seq=approach('sneak');
  eq(base.record,prior);transport(old);eq(work(old,seq).fixed,118.75);
  const original=expanded(old.log.map(r=>r.controls));
  const same=[fifth,7156],rulesChecked=[];
  for(const [j,visit] of [a,b].entries()){
    const through=same[j],ticks=Math.ceil(through/per);
    eq(expanded(visit.log.map(r=>r.controls)).slice(0,through),original.slice(0,through));
    const beats=visit.beats.slice(0,ticks).map(({caseWork,...rest})=>rest);
    eq(beats,old.beats.slice(0,ticks),'R498 rules through '+through);
    for(const k of [turn,fifth,through]){
      const before=pick(old,k),now=pick(visit,k);
      for(const f of [...poseKeys,'controls','actors','player','faults'])eq(before[f],now[f],f+' '+k);
    }
    rulesChecked.push(ticks);
  }
  return {prior,steps:same,rulesChecked};
}
// hands.load() is asynchronous. On the first title sample, exactly two
// recorded states are possible in these visits. Check both geometries,
// retain the difference in the report and require the same display. No
// exception for a button, a hand position, the second title or gameplay.
function opening(v){
  const r=structuredClone(v.log[0]),next=v.log[1];
  eq([r.i,r.phase,r.game.steps,next.phase,next.game.steps,next.gloves],
    [0,'title',0,'title',0,'gloves']);
  const shape=r.gloves;
  assert(['blocks','gloves'].includes(shape));
  const block=shape==='blocks';
  eq([r.fit.curls.right,r.fit.lowest.left],block
    ?[[.45,1],.9416421242058277]:[[.5,.65],.9409421274069661]);
  const detail={shape,right:r.fit.curls.right,low:r.fit.lowest.left};
  delete r.gloves;delete r.fit.curls.right;delete r.fit.lowest.left;
  return {rest:r,detail};
}
export function opposed(a,b){
  eq([a.mode,b.mode],['early','full']);
  const restored=structuredClone(a.log.map(r=>r.controls));
  const squeezed=[],different=[];
  for(const [i,row] of restored.entries()){
    const x=a.log[i],y=b.log[i],k=x.game.steps;
    if(row.left.buttons[1]!==y.controls.left.buttons[1]){
      eq([row.left.buttons[1],y.controls.left.buttons[1]],[0,1]);
      row.left.buttons[1]=1;squeezed.push([k-row.n+1,k]);
    }
    if(k>=fifth&&k<=finish){
      eq(x.job.parts[1].value,y.job.parts[1].value,'different key angle '+k);
      eq(x.job.parts[0].value,y.job.parts[0].value,'different door angle '+k);
    }
  }
  eq(squeezed,[[7112,7116],[7117,7121],[7122,7125]]);
  eq(restored,b.log.map(r=>r.controls),'more than one change of input');
  const poses=positions(a);
  eq(poses,positions(b),'different body, head, hand, flashlight or tablet path');
  eq(a.first,b.first);eq(a.summary,b.summary);
  const prefix=a.log.findIndex(r=>r.game.steps===fifth)+1;
  const initial=[opening(a),opening(b)];
  eq(initial[0].rest,initial[1].rest,'different title at rest');
  const title=initial.map(s=>s.detail);
  assert(prefix>1);eq(a.log.slice(1,prefix),b.log.slice(1,prefix),'different before opening the glove');
  eq(a.displays.slice(0,prefix),b.displays.slice(0,prefix),'different first pictures');
  const common=a.beats.findIndex((r,i)=>r.input.fix!==b.beats[i].input.fix);
  eq(common,(endTurn-1)/per);
  eq(a.beats.slice(0,common),b.beats.slice(0,common));
  eq(a.beats.length,b.beats.length);
  for(const [i,beat] of a.beats.entries()){
    const {fix,...rest}=beat.input,{fix:f,...other}=b.beats[i].input;
    eq(rest,other,'rules input other than work changed '+i);
    if(fix!==f)different.push([beat.step+1,beat.witness.t,fix,f]);
  }
  eq(different,[[endTurn,118.75,-1,0],[finish,122,0,-1]]);
  const at=k=>[pick(a,k),pick(b,k)];
  for(const k of [endTurn,7141,7156,7203,retake+1,still,finish-1]){
    const pair=at(k);
    eq(pair.map(r=>r.job.parts[1].value),[90,90]);
    eq(pair.map(r=>r.faults[0].worked),[2.75,3]);
    eq(pair.map(r=>r.signal.tell.colour===r.signal.lens.colour),[true,true]);
    eq(pair.map(r=>r.signal.tell.colour==='#30d060'),[false,true]);
    eq(pair.map(r=>!!r.prompt),[true,false]);
  }
  for(const k of [finish,7351,7398]){
    const pair=at(k);
    eq(pair.map(r=>r.job.parts[1].value),[90,90]);
    eq(pair.map(r=>r.faults[0].worked),[3,3]);
    eq(pair.map(r=>r.faults[0].fixedAt),[122,118.75]);
    eq(pair.map(r=>r.signal.tell.colour),['#30d060','#30d060']);
    eq(pair.map(r=>r.prompt),[null,null]);
  }
  const pause=(still-retake-1)/hz,delay=(finish-endTurn)/hz;
  eq([hz,per,rules.dt,pause,delay],[60,15,.25,.75,3.25]);
  return {same:common,prefix,title,squeezed,poses:poses.length,path:hash(poses),different,pause,delay};
}
export function images(a,b){
  const result=[];
  for(const [i,k] of marks.entries()){
    const affected=changes(a.pixels[i],b.pixels[i],a.v.eye);
    eq([a.v.shots[i].step,b.v.shots[i].step],[k,k]);
    if(k<=fifth)eq(affected.map(s=>s.count),[0,0]);
    if(k>=endTurn&&k<finish)assert(affected.every(s=>s.count>0),'no stereo change '+k);
    result.push([k,...affected]);
  }
  return result;
}
export async function review(dir,early,full,target=baseline){
  const runs=[];
  for(const [mode,path] of [['early',early],['full',full]]){
    const r=await inspect(mode,path,target);
    r.result=verify(r.v,target!==baseline);runs.push(r);
  }
  const [a,b]=runs,input=isolate(a.p,b.p);
  const precedent=matchOrigin(dir,a.v,b.v);
  const pair=opposed(a.v,b.v);eq(input,pair.squeezed);
  const contrast=images(a,b);
  return {runs,pair:{...pair,precedent,contrast}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,3);
  const {pair,runs}=await review(...paths);
  for(const {info} of runs)console.log('Visit',info.mode,info.visit,info.observations,info.motion);
  console.log('Pair',JSON.stringify(pair));
}
