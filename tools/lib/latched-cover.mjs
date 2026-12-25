// R703. Real restored eyes and four diagnostic pairs after each live
// view. No camera motion, wall cut or relighting in the game itself.
// DIORAMA=out/work/diorama532 node tools/lib/latched-cover.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {current} from './unveil-build.mjs';
import {XR} from '../../src/xr/numbers.js';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {sample} from './homeward-eyes.mjs';
import {mode,hit} from './latched-live.mjs';
import {report} from './latched-check.mjs';
import {archive,program} from './latched-run.mjs';
import {cells} from './latched-eyes.mjs';
import {schedule,south,ticks,tests,probes,control} from './latched-wall.mjs';
import {motion,office,lens,verifyPose} from './latched-rays.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1];
const round=x=>+x.toFixed(6);
const key=s=>s.step+'+'+(s.age??0);
const step=q=>q.k===hit&&q.phase==='caught'&&!q.cut;
const plain=({n,...rest})=>rest;
const words=['version','card','device','iwer','query','eye','summary','first','beats','nextBeats','interruption'];

export function paired(a,b){
  const {s,r,b:rgb}=a,id=key(s);
  eq(key(b.s),id);
  const fixed=o=>{
    const {s,r}=o;
    return [s.draw.eyes,s.head,r.head,r.rig,r.game,r.phase,r.screen,r.player,r.actors,r.figures,
      r.catch,r.caught,r.torch,r.alerts,r.reports,r.summaryLine,r.result,r.t,r.nightClock,
      round(r.veil.dark),plain(r.controls)];
  };
  eq(hash(fixed(a)),hash(fixed(b)),id+' changed state at shared view');
  const names=Object.keys(rgb).filter(k=>!probes.some(p=>k.startsWith(p)));
  for(const k of names)assert(rgb[k].equals(b.b[k]),id+' '+k+' image drift');
  return [id,sha(rgb.live),hash(fixed({s,r}))];
}
export function pairedRun(full,before){
  const a=full.v,b=before.v;
  eq(hash(before.store),control);
  for(const k of words)eq(hash(a[k]),hash(b[k]),k);
  const rows=program().rows.length;
  eq([a.interruption.i,b.interruption.i],[rows-1,rows-1]);
  // Only the grouping of stationary requests AFTER impact can change.
  const inputs=v=>v.log.flatMap(({controls:c})=>c.n?Array(c.n).fill(plain(c)):[{zero:plain(c)}]);
  eq(hash(inputs(a)),hash(inputs(b)));
  const lookup=new Map(full.observations.map(o=>[key(o.s),o]));
  eq(lookup.size,a.shots.length);
  return before.observations.map(o=>paired(lookup.get(key(o.s)),o));
}
export function layers(o,q){
  const {b,s}=o,out={};
  for(const name of probes){
    const on=b[name],off=b[name+'Pursuer'],grid=contrast(on,off,n);
    out[name]=eyes.map(e=>{
      const {changed,strong,projected,inside,headStrong}=compareEye(on,off,n,e,s.head[e]);
      const ref=q.actor.eyes[e],d=cells(b.live,b.pursuer,on,off,e);
      eq([d.shared+d.lost,d.shared+d.gained,projected,ref.strong+d.addedStrong-d.hiddenStrong],
        [ref.changed,changed,ref.projected,strong]);
      return {changed,strong,inside,headStrong,blocks:grid[e].changed,delta:grid[e].meanDifference,
        clears:grid[e].clears,...d};
    });
  }
  return out;
}
const pair=(a,k)=>a.map(p=>p[k]);
export function gaps(samples){
  const events=['projected','changed','strong','headStrong','clears'];
  eq(samples.map(q=>q.age),ticks);
  return Object.fromEntries(events.map(k=>[k,eyes.map(e=>{
    const at=samples.find(q=>q.actor.eyes[e][k])?.age;
    assert(Number.isInteger(at)&&at<=49,'no continuous first '+k);
    return at;
  })]));
}
export function view(data,before,print=false){
  const {v,observations,visit,store}=data,p=schedule();
  eq([store.records[mode],sha(JSON.stringify(v)+'\n')],[visit,visit]);
  const screens=report(v,p,current),common=pairedRun(data,before),tested=[];
  const shots=observations.map(o=>{
    const q=sample(o,p,v);
    const mask=step(q)&&tests.includes(q.age);
    eq([!!o.s.wall,!!o.b.minusBack],[mask,mask]);
    if(step(q)){
      eq([q.t,q.guard,q.cover,q.room,q.clock,o.r.player.hidden,o.r.hide.on],
        [659,[21.2,39.5],'hidden','office','5:29 AM','H22',false]);
      eq(q.dark,round(Math.max(0,1-(q.age+1)/(hz*XR.dark.cut))));
      q.head=o.r.catch.head.map(round);
      if(mask){
        tested.push(q.age);q.layers=layers(o,q);
        if(print)console.log('Test',q.age,JSON.stringify(q.layers));
      }
      if(print){
        const row=q.actor.eyes.map(e=>[e.projected,e.changed,e.strong,e.headStrong,e.blocks,e.delta,e.clears]);
        console.log('Tick',JSON.stringify([q.age,q.dark,q.beam,q.head,...row]));
      }
    }
    return q;
  });
  eq(tested,tests);
  const film=shots.filter(step),checks=observations.filter(o=>o.s.wall),wall=checks[0].s.wall;
  for(const a of checks)eq(a.s.wall,wall);
  const first=gaps(film),seen=film.filter(q=>q.actor.eyes.every(e=>e.clears)).map(q=>q.age);
  const readout=film.filter(q=>q.layers).map(q=>[q.age,...[q.actor.eyes,...Object.values(q.layers)].map(x=>pair(x,'changed'))]);
  const summary={screens,common:common.length,identical:hash(common),first,seen,wall,readout,shots:hash(shots),visit,record:hash(store)};
  if(print)console.log('Comparison',hash(summary),JSON.stringify(summary));
  return {summary,shots};
}
export async function test(data,before,print=false){
  const {summary,shots}=view(data,before,print),{frames,trace}=await motion();
  const faces=await office(summary.wall),first=data.observations.find(o=>o.s.wall);
  const lenses=first.s.draw.eyes,measure=lenses.map(e=>lens(e,faces)),vectors=[];
  for(const [i,q] of shots.entries()){
    if(!step(q))continue;
    const o=data.observations[i],frame=frames[q.age];
    eq(o.s.draw.eyes,lenses,'headset moved '+q.age);
    const grid=eyes.map(e=>verifyPose(o,frame,e,measure[e]));
    eq(pair(grid,'count'),pair(q.actor.eyes,'projected'));
    vectors.push([q.age,frame.z,...grid]);
    if(print)console.log('Ray',JSON.stringify(vectors.at(-1)));
  }
  const geometry={trace,digest:hash(vectors),ticks:vectors.length,
    clear:eyes.map(e=>vectors.find(q=>q[e+2].clear)?.[0]??null)};
  const evidence={summary,geometry};
  if(print)console.log('South test',hash(evidence),JSON.stringify(geometry));
  return {...evidence,shots,vectors};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const before=await archive('before'),data=await south(before);
  await test(data,before,true);
}
