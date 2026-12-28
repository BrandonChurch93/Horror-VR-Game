// R797. A timing scout, not a substitute for the headset controller run.
// Re-use the rule inputs of one uninterrupted night. Move only the
// pause: after the last tablet check at Restart instead of inside H22.
// Never move the last check, accelerate the clock or touch a creature.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sim,hz,per,hash} from './listener-walk.mjs';
import {take,dawn,seed} from './firstlight-input.mjs';
import {fixtures,play} from './firstlight-run.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
export function survey(p,r,inputs,cfg){
  const {m}=p,at=Math.ceil(m.start/per),still=inputs[at-1];
  eq([p.delay,p.pull,p.prior,p.read,r.stop,inputs.length*per],
    [0,'full','run',true,dawn,dawn+per-1]);
  eq([still.pace,still.tablet,still.flash,still.hide,still.leave,still.fix,still.sw],
    ['still',false,false,-1,false,-1,-1]);
  const fixed=m.raise/per,limit=Math.floor((m.raise-m.outlook)/per);
  for(let j=fixed-limit;j<fixed;j++)eq(inputs[j],inputs[fixed],'stationary before last check');
  // No re-use of a running simulator across candidates. All waits
  // cost one proper tick; the remaining stay in cover shrinks by i.
  const log=[];
  for(let i=0;i<=limit;i++){
    const n=sim.openNight(cfg,null,seed,{tell:true}),events=[],hear=[],min=[Infinity,Infinity,Infinity];
    const trace=[];
    for(let j=0;j<inputs.length&&!n.done;j++){
      const k=j*per;
      const h=j<at||j>=fixed?inputs[j]:j<at+i?still:inputs[j-i];
      n.tick(h);
      for(const e of n.told)if(e.type!=='aware')events.push([k,e.type,e.job??e.hide??e.who??null]);
      if(k<m.start)continue;
      n.C.forEach((c,h)=>{min[h]=Math.min(min[h],c.eP);});
      if(n.C[2].heardAt===n.t)hear.push(k);
      trace.push([k,n.P.px,n.P.py,n.P.mode,n.P.hidden,n.C.map(c=>[c.mode,c.node,c.eP,c.dP])]);
    }
    assert(n.done);
    const q=n.result;
    eq(q.jobsFixed,3);
    const row=[i*per,q.caughtBy??'dawn',q.endT*hz,q.catchWhile??null,
      hear[0]??null,hear.length,min.map(round),events.filter(e=>e[0]>m.start),hash(trace)];
    if(!i){
      eq(events,r.events);eq(q,r.result);
      eq(hear,r.hearing.map(x=>x[0]));
    }
    log.push(row);
  }
  eq(hash(inputs),r.rulesInput);
  return log;
}
export async function scan(key='run'){
  const f=await fixtures(),p=take(key);
  let inputs,cfg;
  const r=await play(f,p,{capture:({session})=>{
    inputs=structuredClone(session.inputs);cfg=structuredClone(session.cfg);
  }});
  const rows=survey(p,r,inputs,cfg);
  eq([key,rows.length,hash(rows)],['run',577,'f88c139ffa636e4bf31e0d3a467bceb22c4827dd0fa8650cb5bb5f5317ec6808']);
  const totals={},edges=[];
  for(const [i,row] of rows.entries()){
    const [delay,reason]=row;
    totals[reason]=(totals[reason]??0)+1;
    if(!i||reason!==rows[i-1][1]){
      const a=rows[i-1]?.slice(0,-1)??null;edges.push([a,row.slice(0,-1)]);
    }
    eq(delay,i*per);
  }
  console.log('Timing',key,JSON.stringify([hash(r),r.inputs,r.rulesInput,rows.length,totals,hash(rows)]));
  console.log('Edges',JSON.stringify(edges));
  eq(totals,{dawn:390,listener:187});
  eq(edges.map(([a,b])=>[a?.[0]??null,b[0]]),[[null,0],[1590,1605],[2835,2850],[3045,3060],[4605,4620]]);
  for(const row of rows)if([0,1590,1605,2835,2850,3045,3060,4605,4620].includes(row[0]))
    console.log('Boundary',JSON.stringify(row));
  const closest=rows.reduce((best,row)=>row[1]==='dawn'&&(!best||row[6][2]<best[6][2])?row:best,null);
  console.log('Nearest on survival',JSON.stringify(closest));
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await scan(process.argv[2]);
