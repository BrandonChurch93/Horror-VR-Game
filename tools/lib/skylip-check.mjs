// R686. Compare the two actual visits, without relabelling a build or
// normalizing the poses. The old certificate only runs on old bytes.
// node tools/lib/skylip-check.mjs [site root] [recording] [R685 archive]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {wolves} from './trolley-pass-play.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observe} from './valve-glance-check.mjs';
import {current as original} from './keyway-id.mjs';
import {entry,witness,replay,paired} from './diorama-check.mjs';
import {schedule} from './diorama-live.mjs';
import {motion} from './diorama-motion.mjs';
import {order} from './diorama-route.mjs';
import {candidate,current} from './skylip-build.mjs';
import {control,open} from './skylip-run.mjs';
import {compareState} from './skylip-shell.mjs';
import {anchor} from './skylip-rays.mjs';

const eq=assert.deepStrictEqual;
const resultId='9d81cb61e5c01342c5d05f975c9dc9552b2d7a8f5c115c28f357c4e90ef071a1';
const motionId='a90ced29adf32859197fb34ba0cd67aafb43a6a354a0fcefa811557cbdcb4645';
const except=(q,keys)=>Object.fromEntries(Object.entries(q).filter(([k])=>!keys.includes(k)));
const scheme=s=>except(s,['frames']);
// Loading the gloves is asynchronous (src/xr/hands.js). Only title
// packet zero can use either of these two COMPLETE observations. For
// the faster load, also derive the hand data from the control's next
// title packet. No capture, night packet, control or pose is skipped.
const plainTitle='f1cb40d3acffbbad5eaa401c927f6aefb08e6a1061df98dddb658fc2912d89dc';
const readyTitle='04128300c07b35b279b91a26cd8c7adc9b5e6e1acef187fcc71c188326471235';
function firstTitle(a,b){
  const [first,next]=a.log,opening=b.log[0];
  eq(hash(first),plainTitle);
  if(opening.gloves===first.gloves)return first;
  eq(hash(opening),readyTitle);
  eq([first.phase,next.phase,first.game.steps,next.game.steps,first.gloves,next.gloves],
    ['title','title',0,0,'blocks','gloves']);
  eq(b.log[1],next);
  assert(b.shots.every(s=>s.index>1));
  return {...first,drawn:next.drawn,gloves:next.gloves,draws:{...first.draws,canvas:62},
    fit:{...first.fit,lowest:next.fit.lowest,curls:next.fit.curls}};
}
function assets(v){
  // Request order can depend on network scheduling. The multisets of
  // requests, including any repeat fetch, must match for all static data.
  return v.requests.filter(r=>!['index.html',v.summary.asset].includes(r.key)).map(r=>hash(r)).sort();
}
export function aligned(a,b){
  const mode=a.mode;
  eq([a.summary,b.summary],[original,current]);
  const allowed=['summary','script','requests','log','shots'];
  eq(except(b,allowed),except(a,allowed),mode+' all rules, inputs, events, contacts and endpoints');
  eq(assets(a),assets(b),mode+' unchanged asset bytes');
  eq(a.log.length,b.log.length);eq(a.shots.length,b.shots.length);
  const title=firstTitle(a,b);
  let active=0,retained=0;
  for(const [i,q] of b.log.entries()){
    const before=i===0?title:a.log[i];
    compareState(before.hide,q.hide);
    eq(q,{...before,hide:q.hide},mode+' packet '+i+' controls, poses and prompts');
    if(q.hide.on)active++;
    else if(q.hide.over!==0)retained++;
  }
  for(const [i,s] of b.shots.entries()){
    const t=a.shots[i];
    eq(scheme(s),scheme(t),mode+' step '+s.step+' lenses, board, head projection and joints');
    eq(s.frames.length,t.frames.length);
    for(const [j,f] of s.frames.entries()){
      const fields=['gl','rgb','copy','png'];
      eq(except(f,fields),except(t.frames[j],fields),mode+' redraw '+j);
      if(!b.log[s.index].hide.on||f.mode.startsWith('slot'))eq(f.rgb,t.frames[j].rgb,mode+' outside lining');
    }
  }
  return {active,retained,title:[a.log[0].gloves,title.gloves],events:hash(a.beats),controls:hash(b.log.map(r=>r.controls)),
    poses:hash(b.shots.map(scheme)),resources:hash(assets(b))};
}
export async function audit(base,next,build,log=false){
  const {api}=await engine(),night={},report={},data={};
  for(const mode of order){
    const p=schedule(mode),ref=wolves(api,p),a=base.result[mode].v,b=next.result[mode].v;
    const received=network(b,build);
    const stats=observe(b,p,current),q=aligned(a,b);
    const old=replay(a,p,ref);
    eq([witness(b,ref),entry(b.beats,mode==='seen')],[old.actual,old.sight]);
    const {start,packets,steps,shots,frames,end}=old;
    eq(stats,{start,packets,steps,shots,frames,end});
    eq(a.requests.length,received.requests);
    eq(new Set(a.requests.map(r=>r.key)).size,received.distinct);
    night[mode]={...old,received};
    data[mode]={body:ref.summary.body,sim:ref.summary.rules};
    report[mode]={...stats,...q,received,calls:b.beats.length,clipped:old.clipped,sight:old.sight,
      uses:old.uses,route:old.route,transitions:old.changes,exit:old.exit,metres:old.progress,caught:old.caught};
    if(log)console.log('Route',mode,JSON.stringify(report[mode]));
  }
  const comparison=paired(base.result,night);
  const verified=hash({store:base.store,night,comparison});
  if(hash(base.store)===anchor)eq(verified,resultId);
  eq(hash({night,comparison}),'da9c7630995f5990e1c912753c0518b15e16f84f87c01454db056d526c97332b');
  eq(paired(next.result,data),comparison);
  const joints=await motion(next);
  eq(hash(joints),motionId);
  const sum=key=>Object.values(report).reduce((n,row)=>n+row[key],0);
  const counts=['packets','calls','shots','frames','active','retained'].map(sum);
  eq(counts.slice(0,4),[854,1696,67,366]);
  return {current,before:hash(base.store),after:hash(next.store),counts,report,
    physical:hash(joints),inputs:hash(comparison),replay:verified};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,dir,from,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await control(from),b=await open(dir,a),site=await candidate(root);
  try{
    const report=await audit(a,b,site,true);
    console.log('Aligned',...report.counts,report.after,hash(report));
  }finally{site.site.clean();}
}
