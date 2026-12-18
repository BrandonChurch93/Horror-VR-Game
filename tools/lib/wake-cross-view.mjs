// QA 4. In the same compiled page and observer as the catch tests, compare
// the two adjacent departures where the director changes its decision.
// Invoke via wake-window.mjs with --cross FILE before the ids.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha,digest,size} from './locker-night.mjs';
import {approach,names} from './wake-study.mjs';
import {run} from './wake-crossing.mjs';
const eq=assert.deepEqual;
export const sides=['now','later'];
export const adjacent=names.flatMap(w=>sides.map(s=>w+'-'+s));

export function crossing(path,m,saved,pins,audio){
  eq(dirname(resolve(path)),resolve('out/work'));
  const bytes=read(path),table=JSON.parse(bytes),sweep=sha(bytes);
  const {period,hz,data:{rules:r}}=m;
  eq([table.pin,table.prior,table.study,table.hz,table.period],
    [m.pin,pins.prior,pins.study,hz,period]);
  const due=r.wakes[0]*hz;
  const watch=[...new Set(Object.values(audio.pcm).map(p=>p.n))];
  return id=>{
    assert(adjacent.includes(id));
    const [who,side]=id.split('-'),index=names.indexOf(who),later=sides.indexOf(side);
    const {seed,data,boundary}=table.actors[index];
    const [a,b]=boundary.map(t=>data[t.lead]),lead=boundary[later].lead;
    eq([a.start,a.arrived,a.movement,a.at.player,a.actual.k],
      [b.start+1,b.arrived+1,b.movement,b.at.player,due]);
    eq(b.actual.k,due+hz*r.wakeWait);
    assert(a.prior.walk>r.wakeClear&&b.prior.walk<=r.wakeClear);
    const t=run(m,saved,index,approach(m,index,true),lead),v=t.record;
    eq(v,data[lead]);eq([v.who,v.seed,digest(t.commands)],[who,seed,v.commands]);
    eq(v.steps,v.actual.k+1);
    t.result={...v,caught:null};
    const frames=[],at=(label,k,photo=false)=>frames.push({label,k,photo});
    at('prior',due-period+1);at('stop',due);at('due',due+1,true);
    if(later){at('wait',v.steps-1);at('wake',v.steps);}
    const query={mode:'live',tier:'quest',seed};
    return {header:{...pins,id,size,who,query,steps:v.steps,trace:v.trace,
      commands:v.commands,watch,frames,sweep,lead},t};
  };
}

// All rules snapshots, sounds, build identifiers and request
// hashes have already been compared by inspect() in wake-window.
export async function checkCross(out,h,v,z,native,proof,period){
  const {id,who,query,steps,lead}=h,{trace,facts,frames}=z;
  eq(z.end,null);eq(frames.length,h.frames.length);
  for(const [i,{label,k,photo,a}] of frames.entries()){
    const ix=Math.floor((k-1)/period),row=trace.rows[ix];
    eq([label,k,photo],[h.frames[i].label,h.frames[i].k,h.frames[i].photo]);
    eq([a.phase,a.t,a.k,a.clock.steps,a.body,a.audioSteps],['night',row.t,k,k,k,ix+1]);
    eq(a.caught,null);
    eq(a.viewport,photo?[size.width,size.height]:[256,144]);
  }
  const [prior,stop,due]=frames;
  eq(due.label,'due');eq([prior.label,stop.label],['prior','stop']);
  eq(due.path,id+'-due.jpg');
  const image=read(join(out,due.path));
  eq(sha(image),due.hash);const meta=await sharp(image).metadata();
  eq([meta.format,meta.width,meta.height],['jpeg',size.width,size.height]);
  // The lossless screenshot was hashed in memory, before JPEG encoding.
  // Retain that observation separately from the file we can recheck.
  assert.match(due.png,/^[a-f0-9]{64}$/);
  const {room,torch,view:{camera,projection}}=due.a;
  eq([typeof torch,camera.length,projection.length],['boolean',16,16]);
  assert([...camera,...projection].every(Number.isFinite));
  const sight=digest({camera,projection,viewport:due.a.viewport});
  const at=trace.rows[due.a.audioSteps-1],old=trace.rows[prior.a.audioSteps-1];
  eq([old.rule[0],old.rule[5],old.player.slice(0,2)],
    [false,+v.prior.walk.toFixed(6),v.prior.player]);
  eq([at.player,at.rule[0],at.rule[7]],[v.at.player,v.at.awake,v.at.grace]);
  eq([+stop.a.lens[0].toFixed(6),+stop.a.lens[1].toFixed(6)],v.at.player.slice(0,2));
  for(const q of frames.slice(2))eq([q.a.lens,q.a.torch],[stop.a.lens,stop.a.torch]);
  const final=trace.rows.at(-1);
  eq([final.rule[0],final.k,final.t,final.rule[7]],[true,v.actual.k,v.actual.at,v.actual.until]);
  eq(final.voices.filter(q=>q[0]==='wake'),[['wake',who]]);
  assert(trace.rows.slice(0,-1).every(row=>!row.rule[0]&&row.voices.every(q=>q[0]!=='wake')));
  const key='creature.'+who+'.wake',sound=native[key];
  assert(sound&&!sound.loop);
  eq([sound.step,facts.played[key],final.k+1,frames.at(-1).k],[trace.rows.length,1,steps,steps]);
  return {id,who,seed:query.seed,lead,steps,ticks:trace.rows.length,requests:z.requests.length,
    previous:old.rule[5],endpoint:stop.a.lens,movement:v.movement,active:at.rule[0],
    time:final.t,until:final.rule[7],nativeStep:sound.step,drops:facts.dropped,
    late:facts.lateSteps,photo:due.hash,proof,room,torch,sight,png:due.png};
}

export function compareCross(results){
  eq(results.map(r=>r.id).sort(),[...adjacent].sort());
  const totals={};
  for(const key of ['steps','ticks','requests','drops','late'])
    totals[key]=results.reduce((n,r)=>n+r[key],0);
  for(const who of names){
    const [a,b]=sides.map(s=>results.find(r=>r.id===who+'-'+s));
    eq([a.endpoint,a.movement,a.lead+1,a.seed],[b.endpoint,b.movement,b.lead,b.seed]);
    eq([a.room,a.torch,a.sight],[b.room,b.torch,b.sight]);
    eq([a.active,b.active],[true,false]);
    // The trace and native sound start establish the actual wake.
    // A visual difference (or none) is an observation, not that oracle.
    console.log('one command earlier',who,'wake',a.time,'to',b.time,
      'same endpoint',JSON.stringify(a.endpoint),'in',a.room,'torch',a.torch,
      'same camera and projection','native steps',a.nativeStep,b.nativeStep,
      'same PNG hash',a.png===b.png,'same JPEG bytes',a.photo===b.photo);
  }
  console.log('compiled crossings',JSON.stringify(totals));
}
