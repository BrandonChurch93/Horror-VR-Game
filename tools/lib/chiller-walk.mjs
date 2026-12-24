// R672. Physical routes without a save / engine hook. Never stop sprint
// at the historical contact; play the rest of the tape if still alive.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {plant,gallery} from './trolley-pass-play.mjs';
import {route} from './flue-route.mjs';
import {route as fuse} from './fuse-route.mjs';
import {route as lattice} from './lattice-route.mjs';
import {managed as original,order as previous} from './flue-live.mjs';
import {replay} from './chiller-sight.mjs';
import {hash,per,hz} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const modes=previous.slice(1);
const gallery12=(api,p)=>gallery(api,p,12);
export function report(ref,current,label){
  const {plan:p,summary:s,steps,events,beats}=ref;
  const t=replay(ref);
  const table=t.filter(q=>q.sees!==!!q.exact.length);
  for(const q of t)eq(q.sees,!!(current?q.exact:q.old).length,label+' at '+q.t);
  const last=t.at(-1),caught=s.result?.caughtBy??null;
  eq(steps.length,s.steps);eq(s.calls,beats.length);
  eq([last.t,last.after.caught],[s.t,caught==='lamp']);
  if(caught)eq(s.steps,s.t*hz+1);
  const hunt=t.filter((q,i)=>q.sees&&!t[i-1]?.sees).map(q=>q.t);
  const changes=t.filter((q,i)=>q.after.mode!==t[i-1]?.after.mode).map(q=>[q.t,q.after.mode]);
  const tail=events.filter(e=>e.type!=='aware').map(e=>[e.t,e.type,e.job??e.hide??e.who]);
  const result={label,seed:p.seed,inputs:hash(p.rows),steps:s.steps,calls:s.calls,end:s.t,caught,
    doing:s.result?.catchWhile??null,body:s.body,rules:s.rules,phase:steps.at(-1)[5],
    rays:t.length,disagree:table.map(q=>q.t),measures:hash(t),hunt,changes,tail};
  console.log('Walk',JSON.stringify(result));
  if(modes.includes(label)){
    const seen=t.filter(q=>q.t>=115.75&&(!Number.isInteger(4*q.t)||q.t<121||
      q.after.caught||q.mode!==q.after.mode||q.t===124||q===last));
    for(const q of seen)console.log('Sight',label,q.t,q.nodes.join('/'),+q.range.toFixed(4),+q.path.toFixed(4),
      q.graph.hits,q.moving.hits,q.moving.solid,q.moving.chiller,q.sees,q.exact.join('+')||'-',q.after.mode,q.after.last,
      +q.after.range.toFixed(4),q.after.caught);
  }
  return {result,t};
}
export async function walk(api,mode){
  if(['rush','hold','open'].includes(mode))return traceLever(api,fuse(mode),gallery12);
  if(mode.startsWith('door-'))return gallery12(api,lattice(mode.slice(5)));
  return traceLever(api,route(mode),plant);
}
export async function earlier(api){
  const {schedules}=await import('./trolley-stride-live.mjs');
  const {follow}=await import('./trolley-pass-check.mjs');
  const {managed}=await import('./daybreak-live.mjs'),{play}=await import('./relay-replay.mjs');
  const tests=await schedules(),all=[];
  for(const [mode,p] of Object.entries(tests)){
    const ref=await traceLever(api,p,follow);
    const s=ref.summary;
    all.push({mode:'stride-'+mode,commands:p.commands,steps:s.steps,end:s.t,body:s.body,rules:s.rules,
      caught:s.result?.caughtBy??null,tail:ref.events.filter(e=>e.step>6500)});
  }
  for(const mode of ['bull','near']){
    const p=managed(mode),ref=await play(api,p),s=ref.summary;
    all.push({mode:'dawn-'+mode,commands:p.commands,steps:s.steps,end:s.t,body:s.body,rules:s.rules,
      caught:s.result?.caughtBy??null,win:s.result?.win??null,fixes:ref.events.filter(e=>e.type==='fixed')});
  }
  console.log('Other nights',JSON.stringify(all));
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [kind='moving',group='all',...args]=process.argv.slice(2);
  assert(['old','moving'].includes(kind)&&['all','prior','other','main'].includes(group));eq(args,[]);
  const {api}=await engine(),rows=[];
  if(group==='main'||group==='all'){
    for(const m of modes){
      const ref=await walk(api,m),r=report(ref,kind==='moving',m),old=original(m);
      // A held packet can be split for a still. A button or stick cannot change.
      const expand=p=>p.rows.flatMap(({n,...rest})=>Array(Math.max(n,1)).fill(hash(rest)));
      const a=expand(ref.plan),b=expand(old);eq(a.slice(0,b.length),b);
      const base=await traceLever(api,old,plant),n=Math.min(base.steps.length,ref.steps.length);
      eq(base.steps.slice(0,n),ref.steps.slice(0,n));
      const k=Math.ceil(n/per);
      eq(base.beats.slice(0,k),ref.beats.slice(0,k));
      console.log('Prefix',m,old.commands,n,k,ref.plan.labels.takeGap,ref.plan.labels.pullGap);
      rows.push(r.result);
    }
    console.log('Primary checks',hash(rows));
  }
  if(group==='prior'||group==='all'){
    const earlier=[];
    for(const mode of ['door-dark','door-read','door-wait','rush','hold','open','direct','dark','torch','pause','read'])
      earlier.push(report(await walk(api,mode),kind==='moving',mode).result);
    console.log('Prior checks',hash(earlier));
  }
  if(group==='other'||group==='all')console.log('Independent checks',hash(await earlier(api)));
}
