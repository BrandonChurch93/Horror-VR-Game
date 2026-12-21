// R441: compare the entire delayed run, including the personal sound that
// ends the night, to the controller-only simulation. No new browser visit.
// node tools/lib/dock-handoff-delay-read.mjs DIRECTORY MANIFEST
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {get,original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {driver} from './van-xr-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {query,eye} from './van-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {follow} from './dock-handoff.mjs';
import {check} from './dock-handoff-test.mjs';
import {delay,compile,kind} from './dock-handoff-delay-live.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual;
function network(v,{files,summary}){
  eq(v.summary,summary);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.mode,v.script,v.iwer,v.query,v.eye],[kind,summary.js,driver,query,eye]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  assert(v.card.includes('SwiftShader')&&v.version);
  const seen=new Set();
  for(const q of v.requests){
    const f=files.get(q.key);assert(f,q.key);
    const url=q.key==='index.html'?'/?'+new URLSearchParams(query):'/'+q.key;
    eq([q.method,q.url,q.status,q.type,q.n,q.hash,q.rejected],['GET',url,200,f.type,f.b.length,f.hash,null]);
    if(seen.has(q.key))assert(/^assets\/sight-[-\w]+\.u8$/.test(q.key));
    seen.add(q.key);
  }
  const needed=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen].sort(),[...files.keys()].filter(needed).sort());
  assert(v.requests.length<=seen.size+1);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  return {requests:v.requests.length,unique:seen.size};
}

// These are exactly the pose fields and ceilings of dock-handoff-records.
// Replace the few float values in a disposable comparison copy only AFTER
// checking each bound. Do not round or filter the cues, events or timings.
export function compareBeats(expected,observed){
  const ref=JSON.parse(JSON.stringify(expected)),other=structuredClone(observed),max={};
  eq(ref.length,other.length);
  const pose=(a,b,key,field,bound)=>{
    if(a[key]===b[key])return;
    const d=Math.abs(a[key]-b[key]);
    assert(Number.isFinite(a[key])&&Number.isFinite(b[key])&&d<=bound,field);
    max[field]=Math.max(max[field]??0,d);b[key]=a[key];
  };
  for(const [i,r] of ref.entries()){
    const b=other[i];
    for(const key of ['fx','fy','fup'])pose(r.input,b.input,key,'input.'+key,5e-8);
    pose(r.input,b.input,'y','input.y',1e-8);
    for(const k of r.witness.guard.keys())pose(r.witness.guard,b.witness.guard,k,'guard',1e-8);
    for(const k of r.jar.keys())pose(r.jar,b.jar,k,'jar',3e-7);
    for(const k of r.input.throws.keys())pose(r.input.throws[k],b.input.throws[k],'x','throw.x',3e-7);
    eq(r,b,'unexpected difference at update '+i);
  }
  return max;
}
function notices(v){
  const rows=v.beats,at=t=>rows.find(q=>q.witness.t===t);
  const glass=at(55.25),search=at(59),step=at(59.5),caught=at(59.75);
  eq([glass.broken,glass.witness.player,glass.witness.sound.map(s=>s.what)],[true,false,['thrown']]);
  eq([search.witness.mode,at(59.25).witness.mode,at(59.25).witness.player],['search','search',false]);
  eq([step.witness.mode,step.witness.player,step.witness.sound.map(s=>s.what)],['hunt',true,['run']]);
  const alarms=rows.flatMap(b=>b.events.filter(e=>e.who==='listener'&&['hunt','sting'].includes(e.type))
    .map(e=>[b.step,b.witness.t,e.type]));
  const cues=rows.flatMap(b=>b.sounds.filter(s=>s.who==='listener'&&['hunt starts','sting'].includes(s.what))
    .map(s=>[b.step,b.witness.t,s.what]));
  eq(alarms,[[3570,59.5,'hunt'],[3570,59.5,'sting']]);
  eq(cues,[[3570,59.5,'sting'],[3570,59.5,'hunt starts']]);
  eq(rows.filter(b=>b.witness.heard===b.witness.t).map(b=>b.witness.t),[59.5,59.75]);
  eq([caught.step,caught.caught,v.interruption.step,v.interruption.result.caughtBy],[3585,'travel',3586,'listener']);
  eq([v.log.at(-1).phase,v.log.at(-1).reports.length],['title',1]);
  return {alarms,cues,second: caught.witness.heard,cut: caught.witness.t};
}
export async function inspect(dir,pin){
  const {data:v,record}=get(dir,'visit'),raw=get(dir,'observations');
  eq(original(v),raw.data);eq(hash(original(v)),hash(raw.data));
  const game=await compile(),route=delay();
  eq([v.commands,game.summary.manifest],[route.commands,pin]);
  const net=network(v,game),timing=packets(v,route),changes=events(v),warn=notices(v);
  const sim=follow(await engine(),route.payload.rows),checked=check('search',sim);
  eq([checked.steps,checked.rules,changes.consequence],[3586,240,['caught','listener','travel']]);
  const delta=compareBeats(sim.beats,v.beats);
  const photos=await examine(v,dir);
  const invalid=[
    b=>b[238].sounds.splice(b[238].sounds.findIndex(e=>e.what==='sting'),1),
    b=>b[239].events.push({type:'hunt',who:'listener'}),
    b=>{b[238].witness.t+=.25;},
    b=>{b[238].witness.guard[0]+=.000001;},
    b=>{b[239].caught='idle';}
  ];
  for(const mutate of invalid){
    const bad=structuredClone(v.beats);mutate(bad);
    assert.throws(()=>compareBeats(sim.beats,bad),assert.AssertionError);
  }
  game.site.clean();
  return {record,observations:raw.record,mode:v.mode,version:v.version,card:v.card,package:v.summary,net,
    timing,warn,expected:checked,commands:v.commands,observed:hash(v.beats),delta,rejected:invalid.length,
    eyes:hash(photos),moments:photos.map(p=>[p.label,p.phase,p.t,p.actor,p.black,p.eyes?.map(e=>e.grid.changed)])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,4);
  console.log(JSON.stringify(await inspect(...process.argv.slice(2))));
}
