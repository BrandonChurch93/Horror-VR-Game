// R624. Stitch the installed-game checks to the actual Quest eye pairs.
// node tools/lib/between-report.mjs PREFIX OUTPUT.json west late [dark shoulder]
// All post-contact times are display-step offsets, not night seconds.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hz,hash,sha} from './listener-walk.mjs';
import {game,manifest} from './trolley-right-live.mjs';
import {tapes} from './between-check.mjs';
import {load,enemy} from './between-live.mjs';
import {checks} from './between-audit.mjs';
import {controls,pictures} from './between-eyes.mjs';

const eq=assert.deepStrictEqual;
const round=f=>+f.toFixed(5);
const runs={
  west:[279,281.5,284.75,14,284.75,'lamp'],
  late:[281,283.25,285.25,9,285.25,'listener'],
  dark:[279,285.25,285.75,3,285.75,'lamp'],
  shoulder:[279,282.5,284.75,10,285,'lamp']
};
const current=(q,k)=>q.matches&&q[k]!=null;

// Measure the two eyes independently. Two first passes at different
// times need not imply a simultaneous pass. Also keep every gap.
export function series(list,key){
  const marks={project:q=>q.projected>0,signal:q=>q.strong>0,grid:q=>q.passes,
    head:q=>q.headStrong>0,gridHead:q=>q.passes&&q.headStrong>0,
    inset:q=>q.passes&&q.headStrong>0&&q.frame.inset>0};
  const stamp=r=>r.age??r.step;
  const results={};
  for(const [k,test] of Object.entries(marks)){
    const passes=[0,1].map(i=>list.filter(r=>current(r,key)&&test(r[key].eyes[i])).map(stamp));
    const both=passes[0].filter(t=>passes[1].includes(t));
    const previous=t=>{const i=list.findIndex(r=>stamp(r)===t);return i<=0?null:stamp(list[i-1]);};
    const b=both[0]??null;
    results[k]={first:passes.map(p=>p[0]??null),both,firstBoth:b,previous:previous(b)};
  }
  results.unmeasured=list.filter(r=>!current(r,key)).map(stamp);
  return results;
}

export function compare(a,frames,p){
  const {mode,visit,contact,route,roots,sound,between,timing}=a;
  const {summary:s,views}=frames;
  const [go,x,y,count,at,who]=runs[mode];
  eq([s.mode,s.visit,s.who,s.records],[mode,visit,who,hash(views)]);
  eq([p.labels.go,between.window,contact,route.steps,route.through],
    [hz*go,[x,y,count],[at*hz+1,at,who,'travel'],at*hz+1,at]);
  eq([route.uses,route.changes,timing.photos,views.length,route.rules],
    [[],[],p.marks.length+p.after.length,s.displays,1+4*at]);
  eq(sound.impact.map(q=>q.slice(0,3)),[[at,who,'scream'],[at,who,'catch hit']]);
  const live=views.filter(r=>r.phase==='night'),caught=views.filter(r=>r.phase==='caught'&&!r.black);
  eq(live.map(r=>r.step),p.marks.slice(0,-1));
  eq(live.map(r=>r.step),roots.marks.map(r=>r.step));
  eq(caught.map(r=>r.age),[0,...p.after.filter(k=>k<=84)]);
  eq(views.filter(r=>r.phase==='title').map(r=>r.age),[180,240]);
  const last=live.at(-1),hit=caught[0];
  eq([last.step,hit.step,hit.clock-last.clock,hit.t,hit.age,last.body,hit.body],
    [contact[0]-1,contact[0],1,at,0,'free','free']);
  for(const r of live){
    eq(r.torch,p.opts.lit&&r.step>=p.labels.sprint);
    eq([r.grip,r.pulses],[0,0]);
  }
  const seriesByActor={};
  for(const key of enemy.slice(1)){
    const before=series(live,key),after=series(caught,key);
    eq([before.grid.both,after.grid.both,before.gridHead.both,after.gridHead.both],
       [s.phases[key].night.clear,s.phases[key].caught.clear,s.phases[key].night.head,s.phases[key].caught.head]);
    eq([before.inset.both,after.inset.both],[s.phases[key].night.inset,s.phases[key].caught.inset]);
    seriesByActor[key]={before,after};
  }
  const {before,after}=seriesByActor[who],first=after.grid.firstBoth,head=after.gridHead.firstBoth;
  const pose=r=>r&&{label:r.label,step:r.step,age:r.age,clock:r.clock,t:r.t,shown:r.shown,
    same:r.matches,yaw:r.yaw,torch:r.torch,lamp:r.lamp,listener:r.listener,liveRGB:r.liveRGB};
  const find=k=>k===null?null:pose(caught.find(r=>r.age===k));
  const end=roots.marks.at(-1).actors;
  const distances=end.map(m=>[m.name,round(m.fromHead),round(m.bearing),round(m.lag)]);
  return {go,who,at,step:contact[0],window:between.window,distances,
    timing:{last:last.step,contact:hit.step,before:before.grid.firstBoth,first,head,
      insetBefore:before.inset.firstBoth,insetAfter:after.inset.firstBoth,
      firstWasConsecutive:first!==null&&first<=12,firstHappensAfter:first===null?null:first/hz},
    seriesByActor,last:pose(last),hit:pose(hit),first:find(first),head:find(head)};
}

export function join(records){
  const names=Object.keys(records);
  assert(names.length>=2);eq(names,Object.keys(runs).slice(0,names.length));
  const {p}=tapes();
  const {west:w,late:l}=records;
  for(const mode of names){
    const {audit:a,eyes:e,read:r}=records[mode];
    eq([a.original,a.mode,a.visit,a.net,e.summary.visit],
       [p[mode].commands,mode,e.summary.visit,{requests:123,distinct:122},a.visit]);
    eq([r.go,r.at,r.who],[p[mode].opts.go,a.contact[1],a.contact[2]]);
    eq(e.summary.liveOnly,[]);
    eq(e.summary.parts,w.eyes.summary.parts);
  }
  const wait=p.late.labels.go-p.west.labels.go;
  const delay=l.read.step-w.read.step;
  eq([wait,delay],[120,30]);
  const common=(u,v)=>{
    const same=[];
    for(const r of u.eyes.views.filter(r=>r.phase==='night')){
      const q=v.eyes.views.find(q=>q.phase==='night'&&q.step===r.step);
      if(q)same.push([r.step,r.liveRGB===q.liveRGB]);
    }
    return same;
  };
  const commonViews={};
  for(const mode of names.slice(2)){
    const shared=common(w,records[mode]);
    // The torch changes at sprint, the head after the look starts.
    const limit=mode==='dark'?p.west.labels.sprint-1:p.shoulder.labels.lookStart;
    for(const [k,same] of shared)if(k<=limit)assert(same,'same input until '+k);
    commonViews[mode]=shared;
  }
  const totals={};
  for(const key of ['displays','matched','readings','redraws','files'])
    totals[key]=names.reduce((n,k)=>n+records[k].eyes.summary[key],0);
  for(const key of ['steps','rules'])
    totals[key]=names.reduce((n,k)=>n+records[k].audit.route[key],0);
  return {game,manifest,hz,wait,delay,lessTimeAfterLeaving:wait-delay,commonViews,totals,records};
}

export async function collect(prefix,names){
  const results=await checks(prefix,names),records={};
  for(const [i,mode] of names.entries()){
    const item=load(prefix+'-'+mode,mode),test=await controls(item);
    const audit=results[i],eyes={...await pictures(item),test};
    console.log('Eyes',JSON.stringify(eyes));
    const read=compare(audit,eyes,item.p);
    records[mode]={audit,eyes,read};
    console.log('Steps',mode,JSON.stringify(read.timing));
  }
  return join(records);
}
export function save(report,out){
  eq(dirname(resolve(out)),fs.realpathSync('out/work'));
  const bytes=Buffer.from(JSON.stringify(report)+'\n');
  const f=fs.statfsSync('.');
  assert(f.bsize*f.bavail>2101248*1024+bytes.length+131072);
  fs.writeFileSync(out,bytes,{flag:'wx',flush:true});assert(fs.readFileSync(out).equals(bytes));
  console.log('Corridor',sha(bytes),bytes.length,JSON.stringify(report.totals));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,out,...names]=process.argv.slice(2);assert(prefix&&out&&names.length>=2);
  save(await collect(prefix,names),out);
}
