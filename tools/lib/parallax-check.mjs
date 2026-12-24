// R664. Reject a different chase even when it happens to end in the same
// place. Compare the two 60 Hz body paths separately from the rule ticks.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {play} from './relay-replay.mjs';
import {managed as original} from './daybreak-live.mjs';
import {split,packets} from './daybreak-route.mjs';
import {managed,clocks} from './parallax-live.mjs';
import {verifyNight} from './daybreak-check.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {game} from './folio-id.mjs';
import {manifest} from './folio-run.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;

export async function replay(v,p,e,expected){
  eq([v.mode,expected.game,expected.manifest],[p.mode,game,manifest]);
  if(p.mode==='probe')return probe(v,p,e,expected);
  assert(p.parallax);eq(sha(p.code),p.program);
  const stats=await verifyNight(v,p,e,expected);
  for(const s of v.shots){
    const r=v.log[s.index],test=s.step>split&&r.phase==='night';
    eq(!!s.audit,test);
    if(!test)continue;
    const {counts,meshes,reads}=s.audit;
    eq([reads,s.actor,r.game.phase,r.game.torch,s.draw.drawn,s.frames[1].copy,s.frames.at(-1).copy],
      [2,0,'free',false,false,'live','live']);
    eq(Object.keys(counts),['rooms','joined','greybox','props','night things']);
    eq(Object.values(counts).reduce((a,b)=>a+b,0),meshes);
    assert(counts.rooms>0&&counts['night things']>0&&s.omitted>0);
  }
  return stats;
}
const meters=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export async function comparePaths(api,m){
  const a=original(m),b=managed(m),[hunt,end]=clocks[m];
  eq(a.timeline,b.timeline);eq(a.rows.slice(0,packets),b.rows.slice(0,packets));
  const A=await play(api,a),B=await play(api,b);
  const same=hash(A.events)===hash(B.events);
  const events=B.events.filter(e=>e.step>split&&e.type!=='aware').map(e=>[e.step,e.type,e.who]);
  const body=A.steps.map((p,i)=>B.steps[i]?meters(p,B.steps[i]):Infinity);
  const after=c=>c.observed.filter(t=>t.k>split);
  const sim=after(A),test=after(B);
  let displacement=0,changed=0;
  for(const [j,o] of test.entries()){
    for(const [i,row] of o.who.entries()){
      const other=sim[j]?.who[i];
      if(!other){changed++;continue;}
      if(hash(row.slice(0,5))!==hash(other.slice(0,5)))changed++;
      displacement=Math.max(displacement,meters(row.slice(6),other.slice(6)));
    }
  }
  const max=Math.max(...body);
  const result={steps:body.length,actual:B.steps.length,max,events,same,ruleSteps:test.length,
    changed,displacement,body:B.summary.body,rules:B.summary.rules,
    degrees:B.frames.filter(t=>[hunt+1,end-1].includes(t.k)).map(t=>[t.k,t.yaw*180/Math.PI,t.pitch*180/Math.PI])};
  console.log('Route',m,JSON.stringify(result));
  eq([A.steps.length,B.steps.length,same,changed,displacement,sim.length],[end,end,true,0,0,test.length]);
  eq(events,[[hunt,'hunt','statue'],[end-1,'caught','statue']]);
  eq(A.publicResult,B.publicResult);eq(hash(A.steps.slice(0,split)),hash(B.steps.slice(0,split)));
  for(let i=split;i<end;++i)eq(A.steps[i].slice(4),B.steps[i].slice(4),m+' pace '+i);
  assert(max<1e-6,m+' body drift '+max);
  eq(sim.map(o=>[o.k,o.t,o.outage]),test.map(o=>[o.k,o.t,o.outage]));
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();let ok=true;
  for(const m of Object.keys(clocks))try{await comparePaths(api,m);}catch(e){console.error(String(e).slice(0,400));ok=false;}
  assert(ok);
}
