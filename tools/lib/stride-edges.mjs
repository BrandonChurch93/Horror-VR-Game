// R446: each possible phase where the next sprint tick is empty, with a
// preceding walk, run or crouch. Actual play, not an accumulator reset.
// node tools/lib/stride-edges.mjs [--before] [--require-onset]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {N} from '../../src/audio/numbers.js';
import {active,meet,hz,per,dt,rules,record,hash} from './listener-walk.mjs';
import {near} from './listener-geometry.mjs';
import {audit} from './listener-memory.mjs';
import {path} from './stride-route.mjs';
import {footfalls,original,checkTimes} from './stride-window.mjs';

const eq=assert.deepEqual,ready=active/hz,heard=ready+dt,contact=meet/hz,memory=rules.listener.memory;
const approaches={
  run:[['rrrrrrrrrr',14],['wwwrrrrrrrrrr',14],['wwrrr',14],['wrrrrrr',14]],
  walk:[['wwwrrrrrrrw',14.5],['www',15],['wrrrw',14.5],['rrrrrrw',14.5]],
  sneak:[['ssssssss',14.5],['wwwss',14.5],['wwsrrrs',14.5],['wsrrrrrrs',14.5]]
};
const inc=pace=>dt*40*N.steps[pace].rate;
const round=x=>+x.toFixed(9);
export function edges(before=false){
  const out=[],dry=new Map();
  for(const seed of [10,514])for(const [pace,prefixes] of Object.entries(approaches)){
    eq(prefixes.length,40-inc('run'));
    for(const [phase,[base,x]] of prefixes.entries()){
      const id=pace+'-'+phase,pattern=base+'r',wet=seed===514;
      const {plan,batches,commands,start,stop}=path(seed,id,{pattern,x,d:per});
      eq(batches.slice(-2),[[ready,pace],[heard,'run']]);
      eq(batches.slice(0,-1).reduce((a,[,p])=>a+inc(p),0)%40,phase);
      const data=record(plan),{rows,feet}=data.trace,v=audit(data),h=v.touch;
      eq(v.failures,[]);eq(data.commands,commands);
      eq([v.seenWake,v.grace,v.broken],[50,ready,[wet?'J4':'J6']]);
      eq([v.end.lastFoot,v.end.why,v.end.t],[stop,'idle',contact]);
      near(feet[stop][1],x);near(feet[stop][2],11.5);
      const a=rows.slice(start/per+1,stop/per+1);
      eq(a.map(r=>[r.t,r.input.pace]),batches);
      eq(a.map(r=>r.cues.filter(c=>c.what==='steps').map(c=>[c.pace,c.wet])),
        batches.map(([,p])=>[[p,wet]]));
      eq([h.t,h.age,h.lastHeard,h.state,h.hide,h.matching,h.pursuing,h.eligible,h.caught],
        [contact,memory,heard,'open',-1,true,true,true,true]);
      const first=pace==='run'?ready:heard;
      const personal=v.history.filter(r=>r.best?.personal);
      eq(personal.map(r=>r.t),first===heard?[heard]:[ready,heard]);
      const {best}=personal.at(-1);
      eq([best.reason,best.kind,best.node,best.hide,best.limit],
        ['selected','run',a.at(-1).guard[0],-1,rules.listener.hearRun]);
      for(const r of rows.slice(stop/per,meet/per+1))eq([r.last,r.heardAt,r.heardHide,r.count],
        [best.node,heard,-1,1]);
      const alerts=rows.flatMap(r=>r.cues.filter(e=>['hunt starts','sting'].includes(e.what)).map(e=>[r.t,e.what,e.who]));
      eq(alerts,[[first,'sting','listener'],[first,'hunt starts','listener']]);
      const full=footfalls(data.trace),hits=full.filter(f=>f.t>start/hz),old=original(batches);
      checkTimes(full,original(rows.map(r=>[r.t,r.cues.find(c=>c.what==='steps')?.pace??'still'])),before);
      eq(hits.map(f=>[f.t,f.pace,f.wet]),old.map(f=>[f.t,f.pace,wet]));
      const last=hits.at(-1),prior=old.at(-1);
      eq([last.t,last.pace,prior.t],[ready,pace,ready]);
      eq(prior.edge,true);
      near(prior.when,heard-dt*Math.max(.001,phase/inc(pace)));
      assert(prior.when<heard&&last.when<=heard);
      const pair=[commands,hash(hits.map(({wet,splash,...v})=>v)),h.age,h.t,alerts];
      if(!wet)dry.set(id,pair);else eq(pair,dry.get(id),'same dry and wet dispatch');
      out.push({seed,id,pattern,x,phase,pace,wet,commands,body:feet.length,rules:rows.length,
        trace:hash(data.trace),takes:hash(full.map(({when,...v})=>v)),hits:hits.length,
        heard,first,node:best.node,contact,age:h.age,prior:round(prior.when),onset:round(last.when),
        elapsed:round(contact-last.when),late:contact-last.when>memory});
    }
  }
  const late=out.filter(v=>v.late).map(v=>[v.seed,v.id]);
  const stable=hash(out.map(({onset,elapsed,late,...v})=>v));
  eq(stable,'575479e437db4e3e4afcdef846d95312d05265582c7847de1533b99ec41b1378');
  eq(late.length,before?out.length:0);
  return {total:out.length,stable,late,out};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const opts=process.argv.slice(2),before=opts.includes('--before'),r=edges(before);
  assert(opts.every(k=>['--require-onset','--before'].includes(k)));
  console.log(JSON.stringify(r));
  eq(r.total,24);
  if(before){
    eq(r.late.length,r.total);
    for(const f of r.out)eq(f.onset,f.prior);
  }
  if(opts.includes('--require-onset')&&r.late.length)process.exitCode=2;
}
