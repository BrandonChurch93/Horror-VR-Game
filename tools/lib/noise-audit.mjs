// QA 8. Read the paired rules and Web Audio receipts. Check the native
// starts independently and isolate the bell's ordering in the cue table.
// No AudioContext, screen, game input or product change in this reader.
// node tools/lib/noise-audit.mjs CHECKOUT PAIRS AUDIO [--strict]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {checkout,game,tree,js,sha,digest} from './locker-night.mjs';
import {name,origin,distance,close} from './noise-route.mjs';
import {expected,checkPCM} from './noise-speakers.mjs';

const [dir,file,audio,op]=process.argv.slice(2),eq=assert.deepEqual;
assert(op===undefined||op==='--strict');
const site=checkout(dir),study=read(file),{pin,rows}=JSON.parse(study),raw=read(audio),a=JSON.parse(raw);
const map=JSON.parse(site.read('data/map.json')),rules=JSON.parse(site.read('config/rules.json'));
const {PLAY}=await site.load('src/audio/table.js');
const {makeBank}=await site.load('src/audio/bank.js');
const {BODY_HZ:hz,BODY_PER_RULE:period}=await site.load('src/core/time.js');
eq([pin.game,pin.tree,pin.js,a.pin,a.pairs],[game,tree,js,pin,sha(study)]);
const bank=makeBank(),active=rows.filter(r=>r.f.how!=='throw'),throws=rows.filter(r=>r.release);
eq([rows.length,a.rows.length,map.noise.length,throws.length],[42,84,33,9]);
eq(active.map(r=>r.f.code),map.noise.map(o=>o.code));
eq(throws.map(r=>r.f.code),map.noise.filter(o=>!!o.throw).map(o=>o.code));
eq(new Set(rows.map(r=>name(r.f))).size,rows.length);
eq(new Set(a.requests.map(q=>q.key)).size,a.requests.length);
for(const q of a.requests){
  eq([q.status,q.method,q.rejected],[200,'GET',null]);
  if(q.key!=='index.html')eq(q.hash,sha(site.read(q.key)));
}
for(const [n,s] of Object.entries(a.index)){
  checkPCM(s);assert(bank.has(n));eq(s.rate,bank.rate);
  const cue=bank.get(n);
  eq([s.n,s.gain,s.samples.length],[cue.ch[0].length,cue.gain,cue.ch.length]);
}
eq(new Set(Object.values(a.index).map(digest)).size,Object.keys(a.index).length);
const failures=[],legacy=[],release=[],radii={},goalErr={},totals={commands:0,callbacks:0};
let at=0;
for(const [j,r] of rows.entries()){
  const {f,window:w,route,cal,heard,closest,source}=r,hit=w.time*hz+1;
  eq([f.i,f.code,f.radius,cal.event.r,heard.t,heard.r,heard.from,r.goal],
    [f.i,map.noise[f.i].code,rules.noise[map.noise[f.i].reach],f.radius,w.time,f.radius,+w.d.toFixed(1),cal.event.node]);
  eq([r.byPlayer,cal.event.byPlayer,r.steps.map(q=>q.pace)],
    [f.how==='knock',f.how==='knock',f.how==='knock'?['walk']:[]]);
  // The movement tick can reach the node and switch to search BEFORE
  // the catch test of that same tick. Outcome and mode are separate.
  eq([w.before[1],r.mode],['patrol',r.graph===0?'search':'hunt']);
  if(r.caught)assert(r.byPlayer&&r.end-w.time<=rules.listener.memory);
  else eq(r.mode,'search');
  assert(r.split>=w.time&&r.split<=r.end&&w.d>rules.listener.hearWalk&&w.d<=f.radius);
  eq(route.cues.filter(q=>q.thing).map(q=>q.thing),[f.code]);
  eq(origin(route.cues.find(q=>q.thing)),source);
  close(distance(r.snap,source),r.error);assert(r.error<rules.hand.reach);
  close(distance(closest.at,source),closest.near);close(distance(closest.empty,source),closest.quiet);
  assert(closest.near<closest.quiet);eq(r.withinTwo,r.graph<=2);
  if(!r.withinTwo)legacy.push({id:name(f),seed:w.seed,from:w.time,at:closest.t,
    target:r.goal,graph:r.graph,metres:closest.near,quiet:closest.quiet,caught:r.caught});
  radii[f.radius]=(radii[f.radius]??0)+1;
  goalErr[f.how]=Math.max(goalErr[f.how]??0,r.error);
  if(f.how==='throw'){
    const q=r.release;
    eq([q.broken,q.last[1],q.frames,q.offered],[f.kind==='shatter',0,32,cal.offer]);
    assert(q.cueError<.01&&q.length>2);close(distance([q.last[0],q.last[2]],source),q.cueError);
    const jump=q.launch.map((v,i)=>v-q.held[i]);eq(jump,q.delta);close(Math.hypot(...jump),q.gap);
    if(q.gap>1e-8)release.push(f.code);
  }else eq(r.release,null);
  for(const [i,on] of [true,false].entries()){
    const n=a.rows[2*j+i],log=on?r.active:r.control;
    eq([n.id,n.on,n.first,n.want],[name(f),on,at,expected(f,on)]);
    eq([log.commands,log.callbacks],[r.end*hz+1,r.end/rules.dt+1]);
    for(const key of ['commands','callbacks'])totals[key]+=log[key];
    const len=(rules.hand.lure[f.code]??0)/rules.dt;
    eq(n.steps,len+1);eq(n.loop,on&&f.code==='N8'?Array.from({length:len},(_,i)=>w.time/rules.dt+1+i):[]);
    const got={};
    for(const v of a.starts.slice(at,n.last)){
      assert(v.cue in a.index);
      eq([v.id,v.state,v.rate,v.step,v.args[0],v.loop],[at++,'suspended',1,Math.ceil(hit/period),rules.dt,v.cue==='lure.N8']);
      got[v.cue]=(got[v.cue]??0)+1;
    }
    eq(at,n.last);eq(got,n.played);
    const ok=digest(got)===digest(n.want);
    eq(ok,n.ok);if(!ok)failures.push({id:name(f),on,played:got,want:n.want});
  }
}
eq(failures,a.faults);eq(at,a.starts.length);
eq(a.stops.length,1);
const stop=a.stops[0],start=a.starts[stop.id];
eq([start.cue,(stop.step-start.step)*rules.dt],['lure.N8',rules.hand.lure.N8]);
const bells=a.starts.filter(v=>v.cue==='lure.N27.start');
if(bells.length===2){
  const [b,c]=bells;assert(b.id!==c.id);eq([b.buffer,b.args,b.step],[c.buffer,c.args,c.step]);
}
// Only the sound table is under test in these controls. The 'lure'
// coordinates are the rules waypoint, not necessarily the map object.
// Use the production bank membership and the map's nearest-lure rule.
// The observed audio schedules above do NOT use this substitute engine.
const lures=map.noise.filter(n=>n.kind==='lure'),isolated={};
for(const c of rows.filter(r=>r.f.how==='lure')){
  const id=c.f.code,[pulse,strike]=c.route.cues;
  eq([pulse.what,strike.what,strike.thing],['lure','lure starts',id]);
  const nearer=(x,z)=>lures.slice().sort((a,b)=>Math.hypot(a.x-x,a.y-z)-Math.hypot(b.x-x,b.y-z))[0].code;
  eq(nearer(pulse.x,pulse.z),id);
  function single(list){
    const events=[];
    const record=(role,key,{at})=>events.push([role,key,at.x,at.z]);
    const ctx={n:c.window.time/rules.dt+1,when:rules.dt,mem:{lure:null},lureAt:nearer,
      e:{has:key=>bank.has(key),shot:(...args)=>record('hit',...args),loop:(_,key,o)=>record('loop',key,o)}};
    for(const q of list)PLAY[q.what](ctx,q);
    return events;
  }
  const normal=single([pulse,strike]),reverse=single([strike,pulse]),one=single([strike]),fallback=single([pulse]);
  eq(single([]),[]);eq(one,[['hit','lure.'+id+'.start',strike.x,strike.z]]);
  eq(fallback.length,1);eq(fallback[0].slice(2),origin(pulse));
  const eventNames=normal.map(q=>q[1]);
  eq(eventNames,a.starts.filter(v=>v.cue.startsWith('lure.'+id)).map(v=>v.cue));
  if(id==='N27')eq(reverse,one);
  else eq(reverse,normal.slice().reverse());
  isolated[id]={normal,reverse,one,fallback,apart:distance(origin(pulse),origin(strike))};
}
site.clean();
const span=list=>[Math.min(...list),Math.max(...list)];
const summary={pin,study:sha(study),audio:sha(raw),version:a.version,totals,
  cases:rows.length,controls:a.rows.filter(v=>!v.on&&!Object.keys(v.played).length).length,
  sources:active.length,throws:throws.length,catches:rows.filter(r=>r.caught).length,
  atNodeOnCatch:rows.filter(r=>r.caught&&r.mode==='search').length,
  searchWithoutCatch:rows.filter(r=>!r.caught&&r.mode==='search').length,
  radii,goalErr,closest:span(rows.map(q=>q.closest.near)),quiet:span(rows.map(q=>q.closest.quiet)),
  handGap:span(throws.map(q=>q.release.gap)),up:span(throws.map(q=>q.release.delta[1])),
  metres:span(throws.map(q=>q.release.length)),landError:span(throws.map(q=>q.release.cueError)),
  starts:at,pcm:Object.keys(a.index).length,isolated,legacy,release,failures};
console.log(JSON.stringify(summary,null,2));console.log('digest',digest(summary));
if(op==='--strict')eq({failures,release,legacy},{failures:[],release:[],legacy:[]});
