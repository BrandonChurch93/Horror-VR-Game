// R501. Read the complete reports, not their tail lines. No new play.
// node tools/lib/wrist-compare.mjs BEFORE_CONTROLS BEFORE_EDGES [AFTER_CONTROLS AFTER_EDGES]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {hash,per,hz,rules,map} from './listener-walk.mjs';
import {first,codes} from './wrist-route.mjs';
import {plan} from './wrist-visit.mjs';
const eq=assert.deepEqual,lines=f=>read(f,'utf8').split('\n');
const files=process.argv.slice(2);assert([2,4].includes(files.length));
const select=(raw,key)=>raw.filter(s=>s.startsWith(key+' ')).map(s=>s.slice(key.length+1));
function pick(text,key){
  const result=select(text,key);
  eq(result.length,1,key);
  return JSON.parse(result[0]);
}
function rows(controls,edges,version){
  const c=lines(controls),e=lines(edges),readings=select(c,'Controls').map(s=>JSON.parse(s));
  const limits=select(e,'Edges').map(s=>JSON.parse(s));
  eq(readings.map(r=>r.code),codes);eq(limits.map(r=>r.code),codes);
  return codes.map((code,i)=>{
    const meta=readings[i],bounds=limits[i],p=first(code),route=plan(code);
    const count=p.span/per,total=map.jobs.find(q=>q.code===code).secs;
    eq([meta.version,bounds.version,per/hz],[version,version,rules.dt]);
    const all={};
    for(const s of select(c,'Control '+code)){
      const n=s.indexOf(' '),key=s.slice(0,n);assert(n>0&&!all[key]);
      all[key]=JSON.parse(s.slice(n+1));
    }
    eq([Object.keys(all).length,hash(all)],[meta.count,meta.checks]);
    const keys=['turn','oneLeft','manyLeft','sweepLeft','oneRight','manyRight','sweepRight',
      'visit','reverse','rapid','resume','pose','poseReturn','pad','padReturn','slow',
      'follow1','follow3','follow5','partial','freshFault'];
    eq(Object.keys(all),keys);eq(all.visit.step,route.end);
    const details={};
    for(const k of ['continuous','retake','between','first']){
      const d=pick(e,'Boundary '+code+' '+k);
      eq(d.delta,bounds.boundaries[k].delta);eq(d.work,bounds.boundaries[k].work);
      details[k]=d;
    }
    const timings=bounds.paid.map(([n,x,y])=>{
      const pair=pick(e,'Timing '+code+' '+n);eq(pair.map(r=>r[0]),[x,y]);
      return [n,x,y,pair[0][4].length,pair[1][4].length];
    });
    eq(timings.map(t=>t[0]),[1,3,5,15,30,60]);
    const held=all.oneLeft.paid.length,repeat=all.manyLeft.paid.length;
    const tested={};
    for(const [k,r] of Object.entries(all)){
      eq(r.work,total-(count-r.paid.length)*rules.dt,k);eq(r.fixed.length,Number(r.work===total));
      if(r.fixed.length)eq(r.fixed,[[1+hz*r.paid.at(-1),r.paid.at(-1),code]]);
      if(r.takes>0)eq(r.lets,r.takes,k);
      tested[k]=[r.paid,r.fixed.length,r.degrees];
    }
    for(const side of ['Left','Right']){
      const one=all['one'+side],many=all['many'+side],sweep=all['sweep'+side];
      eq([one.takes,many.takes,sweep.takes,many.step],[1,count,1,one.step]);
      eq(sweep.paid,all.turn.paid);eq(sweep.fixed,all.turn.fixed);
      eq([one.paid.length,many.paid.length,sweep.paid.length],[held,repeat,count]);
    }
    eq(held,code==='J8'?1:2);
    if(version==='before')eq(repeat,count);else assert(repeat>0&&repeat<=held);
    eq(all.freshFault.paid,all.manyLeft.paid);
    eq(all.pose.paid,all.pad.paid);eq(all.poseReturn.paid,all.padReturn.paid);
    if(version==='after')eq(details.continuous.delta,details.retake.delta);
    const pairs={code,version,closedSteps:p.span,held,repeat,extra:(repeat-held)*rules.dt,
      moved:all.turn.fixed[0][1],early:all.manyLeft.fixed.at(0)?.[1]??null,
      visit:all.visit.fixed[0][1],clock:meta.sameClock,minimum:bounds.edge,timings,
      checks:meta.checks,bounds:hash(bounds),signature:hash(tested)};
    console.log('Measures',JSON.stringify(pairs));
    return {code,meta,all,bounds,details,pairs};
  });
}
const old=rows(...files.slice(0,2),'before');
if(files.length===4){
  const fixed=rows(...files.slice(2),'after');
  for(const [i,a] of old.entries()){
    const b=fixed[i];eq([a.code,a.meta.approach,a.meta.observed],[b.code,b.meta.approach,b.meta.observed]);
    const diffs=[];
    for(const [name,v] of Object.entries(a.all)){
      const r=b.all[name];
      if(v.inputs!==r.inputs)diffs.push(name);
      if(['oneLeft','oneRight','turn','sweepLeft','sweepRight','reverse','partial','slow','pose','pad',
          'follow1','follow3','follow5'].includes(name))eq(v,r,name);
    }
    eq(a.details.continuous,b.details.continuous);
    for(const k of ['manyLeft','manyRight','visit','freshFault'])assert(diffs.includes(k));
    assert(b.pairs.extra<=0&&b.pairs.early===null&&b.pairs.visit>a.pairs.visit);
    console.log('Differences',JSON.stringify({code:a.code,diffs,before:a.pairs.signature,after:b.pairs.signature}));
  }
}
