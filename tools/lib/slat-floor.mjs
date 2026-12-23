// R601. Compare only the intact, unmodified first draw of each stopped
// sample. No inferences about a new light bake: both use the original one.
// node tools/lib/slat-floor.mjs OUTSIDE_STOCK OUTSIDE_TRIAL
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {outside} from './slat-outside.mjs';
import {loadCopy,stockIntact} from './slat-live.mjs';
import {paired,pixels} from './slat-check.mjs';
import {camera} from './amphora-sight.mjs';
import {examine} from './van-xr-pixels.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './passage-check.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {hash,hz,per,dt,map} from './listener-walk.mjs';
import {want} from './crate-outside.mjs';

const eq=assert.deepStrictEqual,n=640;
const {x0,x1,y0:z0,h}=map.furn.find(o=>o.id==='crate_statue');
eq([x0,x1,z0,h,n,hz,per,dt],[15.4,17,38.2,3.3,640,60,15,.25]);
const indices=[551,671,791,822,942,1062];
const pairs=[[551,1062],[671,942],[791,822]];
function walk(v,p){
  const {log,beats,shots,first}=v;
  eq([v.eye,v.device,v.before,v.interruption,first.seed,first.player.room,first.step],
    [n,'Meta Quest 3',{phase:'title',night:0},null,29,'office',0]);
  eq([log.length,beats.length,shots.map(s=>s.step)],[30,71,indices]);
  eq(log.map(r=>r.controls),p.rows);eq(hash(p.rows),p.commands);
  const idle=new Set(waitIndices(p));eq(idle.size,2);
  const origin=log[2].clock;
  let k=-hz,count=log[0].count,skipped=0;
  for(const [i,r] of log.entries()){
    const q=p.rows[i];k+=q.n;
    const step=Math.max(0,k),ticks=Math.ceil(step/per);
    eq([r.i,r.game.steps,r.clock,r.count,r.phase,r.tier,r.views,r.seen,r.present,r.catch,r.reports],
      [i,step,origin+k,count,i<2?'title':'night','quest',2,'visible',true,null,[]]);
    eq([r.draws.omit,r.draws.error,r.draws.canvas>0,r.draws.skipped>0],
      [idle.has(i),0,!idle.has(i),idle.has(i)]);
    skipped+=r.draws.skipped;
    if(i>=2){
      const on=step<2||step>=p.labels.lit;
      // The game begins behind a cut. Check the actual startup fade,
      // then require a clear view, including every sampled picture.
      const fade=Math.max(0,1-step/(hz*XR.dark.cut));
      if(indices.includes(step))eq(fade,0);
      eq([r.t,r.rule,r.result,r.game.phase,r.torch.on,r.game.torch,r.tabletState,r.pulses,
        r.actors[0].mode,r.veil.dark,r.veil.cut,q.left.buttons[0],q.right.buttons[0]],
        [Math.max(0,ticks-1)*dt,ticks,null,'free',on,on,false,0,
         'dormant',fade,fade,0,+(i===2||i===4||step===p.labels.lit)],'packet '+i);
    }
    if(indices.includes(k)){
      const s=shots.find(t=>t.index===i);assert(s&&!idle.has(i));
      for(const f of s.frames)eq([f.draws.omit,f.draws.error,f.draws.canvas>0],[false,0,true]);
      count+=s.frames.length;
    }
    count++;
  }
  eq([k,v.final.phase,v.final.t,v.final.step,v.final.result],[1062,'night',17.5,71,null]);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.witness.t,b.phase,b.holding,b.witness.mode,b.events],
      [per*i,dt*i,'free',-1,'dormant',[]]);
  }
  const unit=x=>Math.round(1000*x);
  const settled=want.seen.map(([label,k])=>{
    const r=log.find(t=>t.game.steps===k),g=r.game;
    assert(g.pace==='still');
    return [label,k,unit(g.x),unit(g.z),Math.abs(unit(g.yaw))/1000,unit(g.pitch)/1000,r.torch.on,g.phase];
  });
  eq(settled,want.seen);
  return {settled,commands:p.commands,origin,steps:k,rules:beats.length,skipped,
    sight:tracking(v,p),grips:rawGrips(v,p)};
}

// Intersect pixel centre rays with two horizontal strips and the front
// plane. Neither the hand nor the thin projected edge of a board is an
// object ID. The near strip stops 5 mm short of the nominal front.
const bands=['picture','front','boards','floor','toe'];
function masks(r,e){
  const c=camera(r,e),d=new Vector3(),o=c.position;
  const set=Object.fromEntries(bands.map(name=>[name,[]]));
  assert(o.z<37.75&&o.y>0&&o.x>x0&&o.x<x1);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    set.picture.push(i);
    d.set((x+.5)*2/n-1,1-(y+.5)*2/n,0).unproject(c).sub(o);
    if(d.z>0){
      const t=(z0-o.z)/d.z,X=o.x+t*d.x,Y=o.y+t*d.y;
      if(X>=x0&&X<x1&&Y>=0&&Y<h)set.front.push(i);
      if(X>=15.49&&X<16.91&&Y>=1.59&&Y<1.92)set.boards.push(i);
    }
    if(d.y<0){
      const t=-o.y/d.y,X=o.x+t*d.x,Z=o.z+t*d.z;
      if(X<15.49||X>=16.91||Z<37.75||Z>=38.195)continue;
      set[Z<38.08?'floor':'toe'].push(i);
    }
  }
  assert(set.front.length&&set.floor.length&&set.toe.length);
  eq(set.picture.length,n*n);return set;
}
const luma=(b,i)=>(2126*b[i]+7152*b[i+1]+722*b[i+2])/10000;
const round=x=>+x.toFixed(5);
function measure(a,b,indices){
  if(!indices.length)return null;
  let changed=0,peak=0,above=0,total=0,old=0,fresh=0,sum=0;
  for(const i of indices){
    const d=Math.max(...[0,1,2].map(c=>Math.abs(a[i+c]-b[i+c])));
    const A=luma(a,i),B=luma(b,i);
    changed+=+(d>0);above+=+(d>3);peak=Math.max(peak,d);old+=A;fresh+=B;
    total++;sum+=Math.abs(B-A);
  }
  return {total,changed,above,peak,before:round(old/total),after:round(fresh/total),delta:round(sum/total)};
}
const sample=measure(Buffer.from([5,1,2,3,0,0]),Buffer.from([5,1,2,3,4,0]),[0,3]);
eq([sample.total,sample.changed,sample.above,sample.peak,sample.delta],[2,1,1,4,1.4304]);

const [dirA,dirB,...extra]=process.argv.slice(2);
assert(dirA&&dirB&&dirA!==dirB);eq(extra,[]);
const p=outside(),a=loadCopy(dirA,p),b=loadCopy(dirB,p);
const control=paired(a.v,b.v),A=walk(a.v,p),B=walk(b.v,p);
eq({...A,origin:B.origin},B);
const rows=[],direct=new Map();
const proof=[];
for(const [x,dir] of [[a,dirA],[b,dirB]]){
  const checks=await examine(x.v,dir,'statue');
  eq(checks.length,indices.length);assert(checks.every(t=>!t.black&&t.actor==='dormant'));
  proof.push({visit:x.visit,observations:x.observations,drawings:hash(checks)});
}
for(const [j,s] of a.v.shots.entries()){
  const r=a.v.log[s.index],t=b.v.shots[j];
  eq([s.index,s.step,r.game.steps,r.head],[t.index,t.step,t.step,b.v.log[t.index].head]);
  const [left,,again]=await pixels(dirA,s,n),[right,,twice]=await pixels(dirB,t,n);
  assert(left.equals(again)&&right.equals(twice));
  direct.set(s.step,{r,left,right});
  const eyes=[0,1].map(e=>{
    const m=masks(r,e);
    return Object.fromEntries(bands.map(key=>[key,measure(left,right,m[key])]));
  });
  const row={step:s.step,t:r.t,on:r.torch.on,position:[r.head.x,r.head.y,r.head.z],pitch:r.head.pitch,eyes};
  rows.push(row);console.log('Outside',JSON.stringify(row));
}
// Check actual off/on head transforms, not just stick requests. The
// times differ, so changes across the pair are not attributed to a bake.
for(const [off,on] of pairs){
  const first=direct.get(off),last=direct.get(on),{r}=first;
  eq([r.torch.on,last.r.torch.on],[false,true]);
  for(const axis of ['x','y','z','pitch','yaw','roll','eyesApart']){
    assert(Math.abs(r.head[axis]-last.r.head[axis])<1e-5,axis+' '+off);
  }
  const effects=[0,1].map(e=>{
    const m=masks(r,e);
    return ['left','right'].map(k=>Object.fromEntries(['front','floor','toe'].map(band=>
      [band,measure(first[k],last[k],m[band])])));
  });
  console.log('Off to on',JSON.stringify({off,on,eyes:effects}));
}
stockIntact();
console.log('Outside pair',JSON.stringify({control,proof,tape:A,drawings:hash(rows)}));
