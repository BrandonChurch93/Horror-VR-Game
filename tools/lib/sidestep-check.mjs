// R683. Compare complete visits, not two picked frames. A change in
// actor visibility may not change exposure, poses, clocks or controls.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {archive} from './dusk-exposure.mjs';
import {open,key,plan} from './sidestep-run.mjs';
import {added,joinRows,boundary} from './sidestep-tape.mjs';
import {candidate} from './keyway-build.mjs';
import {shoulder,trial} from './sidestep-build.mjs';
import {current,match} from './keyway-id.mjs';
import {hash,sha} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {replay} from './effigy-check.mjs';
import {engine} from './dock-throw-replay.mjs';
import {BODY_HZ} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const offset=(r,c)=>r.clock-c.log[0].clock;
const sizes=v=>[v.log.length,v.beats.length,v.nextBeats.length,v.shots.length,v.shots.reduce((s,q)=>s+q.frames.length,0)];
const signals=['version','card','iwer','query','device','mode','eye','before','first','errors','failed','blocked',
  'stop','beats','nextBeats','cameras','final'];
const strip=({i,clock,count,controls,...state},v)=>({...state,relative:clock-v.log[0].clock});
const stamp=(s,v)=>{
  const {index,head,frames,clock,...fixed}=s;
  return {...fixed,ageOfFrame:offset(s,v),passes:frames.map(({mode,draws})=>[mode,draws])};
};
const contact=v=>{
  const {clock,i,...rest}=v.interruption;
  eq([v.log[i].phase,v.log[i].clock],['caught',clock]);
  return {...rest,relative:offset(v.interruption,v)};
};

// The throw history uses the time between controller *readings*, not
// body steps. The original 10-step gap cleared the history. Extra
// observations keep it alive for the last step and two catch samples.
// Reconstruct its duration independently from integer draw times, from
// the last common gap through the first common window after the split.
// This comparison applies only to an empty, open and stationary grip.
function idleWindows(v,extra){
  const first=boundary-2,last=boundary+3+extra,origin=v.log[first];
  const past=[],spans=[];
  assert(origin.controls.n/BODY_HZ>XR.swing.late);
  for(let j=first;j<=last;j++){
    const r=v.log[j],gap=r.clock-v.log[j-1].clock;
    eq(gap,r.controls.n);assert(gap>0);
    eq(r.raw,origin.raw);eq(r.controls.left.pos,origin.controls.left.pos);
    eq(r.controls.left.rot,origin.controls.left.rot);
    assert(r.raw?.length===3&&r.controls.left.buttons.every(x=>x===0));
    eq([r.wish.grab,r.held,r.throw,r.swing.far,r.swing.speed,r.swing.v],
      [false,null,null,0,0,[0,0,0]],'moving or occupied grip '+j);
    if(gap/BODY_HZ>XR.swing.late)past.length=0;
    past.push(r.clock);
    const start=past.findLast(t=>r.clock-t>=XR.swing.over*BODY_HZ)??past[0];
    const ticks=r.clock-start;
    assert(Math.abs(r.swing.over-ticks/BODY_HZ)<1e-10,'grip sample window '+j);
    if(j>=boundary+extra)spans.push(ticks);
  }
  return spans;
}

// Controller and simulation signals stay strict, as does every
// same-cadence comparison including the two full expanded logs.
export function compareLogs(a,b,dense=false){
  for(const k of signals)eq(hash(a[k]),hash(b[k]),k);
  eq(contact(a),contact(b));
  const da=a.log.map(r=>r.controls),db=b.log.map(r=>r.controls);
  eq([hash(da),hash(db)],[a.commands,b.commands]);
  if(dense)eq(joinRows(db,da),a.commands);
  else eq([a.commands,a.program,da],[b.commands,b.program,db]);
  const old=b.log.filter(r=>!dense||!added.includes(r.game.steps));
  eq(old.length,a.log.length);
  const windows=dense?[idleWindows(a,0),idleWindows(b,added.length)]:null;
  if(dense)eq(windows,[[0,1,2,5],[4,4,4,5]]);
  const ordinal=(v,r)=>r.count-v.log[0].count;
  const matched=[];
  for(const [i,q] of a.log.entries()){
    const r=old[i],extra=dense&&i>=boundary?added.length:0;
    eq([r.i,ordinal(b,r)],[i+extra,ordinal(a,q)+extra*4],'draw clock '+i);
    const observed=strip(r,b);
    if(dense&&i>=boundary&&i<boundary+3){
      // Only after checking both durations and all three zero velocities.
      observed.swing={...r.swing,over:q.swing.over};
    }
    eq(observed,strip(q,a),'recorded state '+i);matched.push(observed);
  }
  return {common:old.length,rules:hash(b.beats),next:hash(b.nextBeats),cameras:hash(b.cameras),
    contact:hash(contact(b)),state:hash(matched),...dense?{windows}:{}};
}

// All old display taps must survive. Across rig versions, only the
// tested last four moving poses are allowed to differ. In particular,
// no difference is allowed on the first flash or any empty-room pass.
export function pictures(a,b,pose=false){
  const lookup=new Map(b.shots.map(s=>[key(s),s]));
  eq(lookup.size,b.shots.length);
  const changed=[],silhouette=[];
  let same=0,omitted=0,restored=0;
  for(const s of a.shots){
    const k=key(s),q=lookup.get(k),allowed=pose&&s.step>=36402&&s.step<=36405;
    assert(q,k);eq(stamp(s,a),stamp(q,b),k+' camera, hands, lights and draws');
    eq(s.draw.eyes,q.draw.eyes,k+' lenses');
    if(hash(s.head)!==hash(q.head)){assert(allowed,k+' head');silhouette.push(s.step);}
    for(const [j,f] of s.frames.entries()){
      const g=q.frames[j];
      eq([f.mode,f.frame-s.frames[0].frame],[g.mode,g.frame-q.frames[0].frame]);
      if(f.mode==='pursuer')omitted++;
      if(f.mode==='again')restored++;
      if(f.rgb!==g.rgb){
        assert(allowed&&f.mode!=='pursuer',k+' '+f.mode);
        if(f.mode==='live')changed.push(s.step);
      }else{eq(f.gl,g.gl,k+' '+f.mode);same++;}
    }
    if(s.head){
      for(const view of [s,q]){
        const [first,hold,absent,again]=view.frames;
        eq([first.mode,hold.mode,absent.mode,again.mode],['live','held','pursuer','again']);
        eq([hold.rgb,again.rgb],[first.rgb,first.rgb]);
      }
    }
  }
  eq(restored,omitted);
  if(pose)assert(changed.includes(36405));
  return {common:a.shots.length,layers:same,omitted,restored,changed,silhouette,
    lenses:hash(a.shots.map(s=>s.draw.eyes)),empty:hash(a.shots.filter(s=>s.head).map(s=>s.frames[2].rgb))};
}
function summary(v,side){
  const stride=side.startsWith('stride'),first=side.endsWith('A');
  eq(sizes(v),stride?[1266,2428,1,25,79]:[1261,2428,1,20,59]);
  eq([v.summary.game,v.summary.tree,v.script,v.iwer,v.eye,v.first.seed],
    [current.game,current.tree,v.summary.js,match.driver,640,12]);
  if(first)eq(v.summary,current);
  else{eq(v.summary.trial,trial);assert.notEqual(v.summary.js,current.js);}
  assert(v.card.includes('SwiftShader'));
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.final.phase,v.final.night,v.final.seed,v.final.player.room,v.log.at(-1).game.steps],
    ['night',2,13,'office',15]);
}
export function pair(stride=false){
  const a=open(stride?'strideA':'A'),b=open(stride?'strideB':'B');
  summary(a.v,stride?'strideA':'A');summary(b.v,stride?'strideB':'B');
  const control={};
  if(stride){
    for(const [id,x] of [['A',a],['B',b]]){
      const old=open(id).v;eq(old.summary,x.v.summary);
      control[id]={log:compareLogs(old,x.v,true),views:pictures(old,x.v)};
    }
  }else{
    const old=archive().v;
    control.R680={log:compareLogs(old,a.v),views:pictures(old,a.v)};
  }
  const proof={log:compareLogs(a.v,b.v),views:pictures(a.v,b.v,true),control};
  return {a,b,proof};
}
// Negative controls run on the loaded objects only. Disturb one
// channel at a time, restore it even if the assertion fails and
// require the original positive result again at the end.
export function challenge(stride=false){
  const {a:{v:x},b:{v:y},proof}=pair(stride);
  const last=y.shots.find(s=>s.step===36405);
  const hit=y.shots.find(s=>s.step===36406&&s.age===undefined);
  const frame=y.log[last.index],bad=[];
  const states=()=>compareLogs(x,y),views=()=>pictures(x,y,true);
  function perturb(channel,o,k,value,check){
    const old=o[k];assert.notEqual(old,value);
    try{
      o[k]=value;
      assert.throws(check,assert.AssertionError,channel);
      bad.push(channel);
    }finally{o[k]=old;}
  }
  perturb('clock',frame,'clock',frame.clock+1,states);
  perturb('stick',frame.controls.left.axes,3,0,states);
  perturb('right projection',last.draw.eyes[1].proj,0,last.draw.eyes[1].proj[0]+.01,views);
  perturb('room without pursuer',last.frames[2],'rgb',last.frames[0].rgb,views);
  perturb('restoration',last.frames[3],'rgb',last.frames[2].rgb,views);
  perturb('first flash',hit.frames[0],'rgb',last.frames[0].rgb,views);
  eq(states(),proof.log);eq(views(),proof.views);
  if(stride){
    const old=open('B').v,verify=()=>compareLogs(old,y,true);
    const n=bad.length;
    perturb('idle duration',frame.swing,'over',0,verify);
    perturb('moving grip',y.log[boundary].swing,'speed',1,verify);
    eq(verify(),proof.control.B.log);
    console.log('Cadence rejected',JSON.stringify(bad.splice(n)),'restored',JSON.stringify(proof.control.B.log.windows));
  }
  console.log('Rejected',JSON.stringify(bad),'restored',hash(proof));
}
// First prove the installation against the stored record. Then check
// every decoded frame again against its browser readback, reconstruct
// the program that served it, and replay the exact unsplit night.
export async function certify(stride=false){
  const {a,b,proof}=pair(stride),ids=stride?['strideA','strideB']:['A','B'];
  const reports=[],e=await engine();
  for(const [j,id] of ids.entries()){
    const lib=j?b:a,{v}=lib,build=await (j?shoulder:candidate)();
    const cfg=await plan(id),p=cfg('dash');
    eq([v.program,v.commands,v.shots.map(q=>q.step)],[sha(p.code),p.commands,p.marks]);
    const access=network(v,build);
    for(let i=0;i<v.shots.length;i++)await lib.get(i);
    const s=await replay(v,p,e,build.summary);
    const {win,caughtBy,jobsFixed,hides}=s.proof.report;
    eq([s.next,s.clock,s.steps,win,caughtBy,jobsFixed,hides],[[2,13,15],'5:03 AM',36406,false,'statue',3,3]);
    build.site.clean();
    const result={id,visit:lib.visit,file:lib.file,storage:lib.storage,manifest:v.summary.manifest,
      access,script:v.script,size:sizes(v),commands:v.commands,program:v.program,body:s.body,rules:s.sim,
      replay:hash(s),clock:s.clock,win,caughtBy,jobsFixed,hides,next:s.next};
    reports.push(result);
    console.log('Night',JSON.stringify(result));
  }
  eq([reports[0].body,reports[0].rules],[reports[1].body,reports[1].rules]);
  console.log('Proof',JSON.stringify(proof));
  console.log('Certified',ids.join('+'),hash({proof,reports}));
  return {proof,reports};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,scope,...extra]=process.argv.slice(2);eq(extra,[]);assert(['first','stride'].includes(scope));
  const stride=scope==='stride';
  if(op==='check')await certify(stride);
  else if(op==='challenge')challenge(stride);
  else if(op==='compare')console.log('Matched',JSON.stringify(pair(stride).proof));
  else{
    eq(op,'control');eq(stride,false);
    const previous=archive().v,now=open('A').v;summary(now,'A');
    console.log('Unchanged',JSON.stringify({log:compareLogs(previous,now),views:pictures(previous,now)}));
  }
}
