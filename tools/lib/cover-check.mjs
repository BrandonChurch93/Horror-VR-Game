// R593. Read the two independent experiments together. The first one
// places a player near a handle in WebXR; the second uses the actual game
// modules from the office on foot but does not claim any eye pixels.
// node tools/lib/cover-check.mjs REV TREE ROUTES.gz OLD_L OLD_R NEW_L NEW_R
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {audit,compare,load} from './cover-audit.mjs';
import {scope,pages} from './cover-live.mjs';
import {plan} from './cover-plan.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,near=(a,b)=>assert(Math.abs(a-b)<2e-5,a+' vs '+b);
const angle=(x,y)=>near(((x-y)%360+540)%360-180,0);
const [game,tree,record,...dirs]=process.argv.slice(2);
eq(dirs.length,4);
const {records,runs}=await compare(dirs);
const build=records[2].v.summary;
eq([build.game,build.tree],[game,tree]);
const p=await plan(),t=p.times;
eq(hash(p),scope);
const counts=records.map(({v,visit},i)=>{
  const {attempts,...row}=runs[i];
  eq(row.visit,visit);
  const logs=v.visits.flatMap(x=>x.log);
  // Independent of falsePress and of the buttons on the virtual handle:
  // which sample did the live body actually use after losing tracking?
  const attemptsByEvent={lost:0,returned:0,fresh:0,finish:0};
  for(const a of v.visits){
    for(const mode of ['in','out']){
      const rows=a.log.filter(x=>x.key.startsWith(mode+'-'));
      const loss=rows.findIndex(x=>x.trace.grip[0]===null);
      const use=rows.findIndex(x=>x.use);
      assert(loss>0&&use>=loss);
      const before=rows.slice(loss,use+1);
      const released=before.findIndex(x=>x.squeeze===0);
      const bad=i<2&&!a.id.endsWith('-both');
      eq(released===-1,bad);
      if(released!==-1){
        assert(released>0&&released<before.length-1);
        eq(before[released].key,mode+'-cancel');
        eq(before[released+1].key,mode+'-fresh');
      }
      eq(rows[use].button,true);
      const key=rows[use].key.slice(mode.length+1);
      assert(Object.hasOwn(attemptsByEvent,key));
      attemptsByEvent[key]++;
    }
  }
  const {lost,returned,fresh,finish}=attemptsByEvent;
  eq([lost+returned,fresh+finish],[row.bad,row.approved]);
  return {...row,packets:logs.length,rules:v.events.length,requests:v.requests.length,
    skipped:logs.filter(x=>x.draws?.omit).length,attemptsByEvent};
});
const bytes=read(record),walk=JSON.parse(gunzipSync(bytes));
const {results,...brief}=walk;
eq(walk.summary,build);eq(walk.scope,scope);
const map=JSON.parse(read('data/map.json')),rows=new Map();
for(const a of p.rows)for(const variant of a.open?['normal','gap','between']:['denied']){
  rows.set([a.hand,a.code,variant].join('/'),a);
}
function checkRoute(r,a){
  const {entry:e,exit:x,stats:s,variant:k}=r;
  const auto=k!=='between',axis=(k==='normal'||!a.open)?0:(a.hand==='left'?1:-1)*(auto?1:-1);
  eq([r.seed,r.open,r.auto,s.starts,s.rooms[0],s.rooms.at(-1)],[a.seed,a.open,auto,1,'office',map.hides[a.i].room]);
  assert(s.gap<1e-8&&s.seconds<t.wake&&s.run>0&&s.metres>0&&s.checks>0);
  for(const digest of [s.path,s.commands,s.inputs,r.frames])assert(/^[a-f0-9]{64}$/.test(digest));
  if(!a.open){
    eq([s.notes,s.phases,r.turns,r.loss,e,x],[[],[],[],[],undefined,undefined]);
    assert(r.refusal.includes(a.warning));return;
  }
  eq(s.phases.map(y=>[y.step,y.phase]),[
    [e.start,'entering'],[e.finish,'hidden'],[x.start,'exiting'],[x.finish,'free']]);
  eq(s.notes.length,2);
  eq(s.pulses.map(q=>[q.step,q.mode,q.code,q.open]),[[e.request-1,'in',a.code,true],[x.request-1,'out',a.code,true]]);
  eq(s.uses.map(q=>q.step),[e.request,x.request]);
  for(const [act,len,yaw] of [[e,t.in,axis],[x,t.out,0]]){
    eq([act.start,act.finish,act.axis],[1+Math.ceil(act.request/t.period)*t.period,act.start+len,yaw]);
    assert(act.clear>act.finish&&act.clear<=act.finish+p.fade+1);
    angle(act.steered,act.prior-yaw*p.speed*t.period/t.hz);
  }
  eq(r.turns.map(q=>[q.step,q.phase]),auto?[[e.finish,'hidden']]:[]);
  angle(e.after,auto?a.out:e.steered);angle(x.prior,e.after);angle(x.after,x.prior);
  assert(e.clear<x.request&&x.clear===s.steps);
  if(!axis)eq(r.loss,[]);
  else{
    eq(r.loss.map(q=>[q.mode,q.between,q.n,q.need]),[['in',!auto,0,a.need],['out',!auto,1,a.push]]);
    for(const [j,q] of r.loss.entries()){
      eq(q.resumed,q.step+1);
      assert(q.resumed<(j?x:e).request);
    }
  }
}
for(const r of results){
  const id=[r.hand,r.code,r.variant].join('/'),a=rows.get(id);assert(a,id);
  checkRoute(r,a);rows.delete(id);
}
eq(rows.size,0);eq(hash(results),walk.digest);
const sum=f=>results.reduce((n,q)=>n+f(q),0);
eq([results.length,sum(r=>Number(r.open)),sum(r=>Number(!r.open)),sum(r=>r.loss.length)],[168,138,30,184]);
eq([walk.routes,walk.pairs,walk.refused,walk.interruptions],[168,138,30,184]);
eq([walk.steps,walk.running,walk.floorChecks],[sum(r=>r.stats.steps),sum(r=>r.stats.run),sum(r=>r.stats.checks)]);
eq(walk.last,Math.max(...results.map(r=>r.stats.seconds)));
const rejected=[];
// Corrupt copies only. Prove that an attractive image alone cannot pass.
const configs=pages(p).filter(x=>x.suite==='loss');
for(const hand of [0,1]){
  const config=configs[hand],label=config.hand;
  for(const [name,change] of [
    ['grip',v=>{v.visits[0].log.find(q=>q.key==='in-lost').trace.grip[0]=[0,0,0];}],
    ['ray',v=>{v.visits[0].log.find(q=>q.key==='in-lost').trace.ray[0]=null;}],
    ['no-step',v=>{v.visits[2].log.find(q=>q.key==='out-lost').n++;}],
    ['early',v=>{v.visits[1].log.find(q=>q.key==='in-returned').edge.held=true;}],
    ['release',v=>{v.visits[1].log.find(q=>q.key==='out-cancel').squeeze=1;}],
    ['turn',v=>{v.visits[0].log.find(q=>q.key==='in-last').look+=1;}],
    ['arrival',v=>{v.visits[1].log.find(q=>q.key==='in-arrive').step++;}],
    ['rules',v=>{v.events.find(q=>q.input.leave).input.leave=false;}],
    ['image',v=>{v.shots[0].frames[0].gl[hand].hash='wrong';}]
  ]){
    const copy=load(dirs[hand+2]);change(copy.v);
    await assert.rejects(audit(copy,config,false),{code:'ERR_ASSERTION'});
    rejected.push(label+'/'+name);
  }
  for(const [name,kind,change] of [
    ['reset','normal',r=>{r.stats.starts++;}],
    ['heading','between',r=>{r.entry.after+=2;}],
    ['timing','gap',r=>{r.turns[0].step--;}],
    ['closed','denied',r=>{r.stats.phases.push({phase:'hidden'});}]
  ]){
    const copy=structuredClone(results.find(r=>r.hand===label&&r.variant===kind));
    const a=p.rows.find(a=>a.hand===label&&a.code===copy.code&&a.open===copy.open);
    change(copy);assert.throws(()=>checkRoute(copy,a),{code:'ERR_ASSERTION'});
    rejected.push(label+'/'+name);
  }
}
const facts={build,version:records[2].v.version,renderer:records[2].v.card,
  counts,controls:hash(runs),walk:brief,routeFile:sha(bytes),rejected};
console.log(JSON.stringify({...facts,digest:hash(facts)}));
console.log('Cover evidence '+hash(facts));
