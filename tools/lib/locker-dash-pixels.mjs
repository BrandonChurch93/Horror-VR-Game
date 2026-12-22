// R590. Measure the Statue at the shared camera, then only the Listener.
// The pre-contact warning, lunge, cut and report are different samples.
// Never credit a dramatic catch frame to the guard's chance to react.
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {both,inventory,headBox} from './statue-return-pixels.mjs';
import {start,eye as n} from './locker-dash-route.mjs';

const eq=assert.deepEqual;
eq(n,640);

export function compare(s,r,frames){
  const id=s.step===start?0:2,actor=id===0?'statue':'listener';
  const black=!!r.caught?.black,catchStep=r.catch?.steps??null;
  const grade=r.phase==='night'||r.phase==='caught'&&!black;
  eq([s.step,s.subject,s.clock,s.frames.map(f=>f.mask),frames.length],
    [r.game.steps,id,r.clock,grade?[false,true,false]:[false],grade?3:1],s.label);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.head,f.rig,f.torch,f.veil,f.hide,f.edge,f.words,f.catch],
      [r.count+i+1,r.head,r.rig,r.torch,r.veil,r.hide,r.edge,r.lines,r.catch],s.label+' drift');
    eq(f.draws.omit,false);assert(f.draws.canvas>0);
  }
  eq(frames[0].every(x=>x===0),black,s.label+' black');
  const sample={label:s.label,phase:r.phase,step:s.step,t:r.t,catchStep,black,beam:r.torch.on,
    words:r.lines,rgb:s.frames[0].image.rgb};
  if(!grade){
    eq([s.parts,s.head,s.clearance],[undefined,undefined,undefined]);assert(black||r.phase==='title');
    return sample;
  }
  eq([r.game.tablet,r.actors[id].id,s.head.length,s.clearance.length],[false,actor,2,2]);
  eq(s.parts,id===0?11:19);
  // A ray through an opaque object is still counted by headIn. Test
  // the difference using a fresh draw with just this creature omitted.
  const stats=score(...frames,n,s.head,r.rays);
  const eyes=both(e=>{
    const a=headBox(s.head[e]),m=stats[e],g=m.grid,c=s.clearance[e];
    eq(a.count,m.projected);eq(g.clears,g.changed>=12&&g.meanDifference>=16);
    assert(m.headStrong<=m.inside&&m.inside<=a.count&&m.headStrong<=m.strong);
    eq([c.near,c.lines,c.parts,c.joints],[.05,144,id===0?8:9,
      id===0?{meshes:1,triangles:436,corners:389,inside:'skin',shapes:8}:undefined]);
    const signal=m.headStrong>0&&g.clears;
    const type=!a.count?'outside':!m.inside?'no head change':!m.headStrong?'weak':
      !g.clears?'low contrast':'signal';
    return {...a,changed:m.inside,strong:m.headStrong,body:m.strong,pixels:m.changed,
      cells:g.changed,mean:g.meanDifference,type,signal,clipped:a.edges.some(Boolean),
      inside:c.inside,cut:c.cut,cutPart:c.cutPart,near:c.near,nearest:c.nearest,part:c.part,rgb:m.rgb};
  });
  return {...sample,actor,mode:r.actors[id].mode,parts:s.parts,eyes,without:s.frames[1].image.rgb,
    whole:eyes.every(e=>e.signal&&!e.clipped)};
}

export async function pixels({dir,v,part}){
  const files=inventory(dir,{...v,reuse:[]}),list=[],parts=new Map(),labels=new Set();
  let prev=-1;
  for(const s of v.shots){
    assert(s.index>prev&&!labels.has(s.label));prev=s.index;labels.add(s.label);
    const m=compare(s,v.log[s.index],await unpack(s,part,n));
    if(m.eyes){
      if(!parts.has(m.actor))parts.set(m.actor,m.parts);
      eq(m.parts,parts.get(m.actor));
    }
    list.push(m);
  }
  const night=list.filter(m=>m.phase==='night'),lunge=list.filter(m=>m.phase==='caught'&&!m.black);
  eq(night[0].actor,'statue');assert(night.slice(1).every(m=>m.actor==='listener'));
  eq(night.at(-1).step,v.interruption.step-1);
  eq(lunge.map(m=>m.catchStep),[0,6,18,36,50,72]);
  const bothEyes=m=>m.eyes.every(u=>u.signal),whole=m=>bothEyes(m)&&m.eyes.every(u=>!u.clipped);
  const strides=night.slice(1);
  return {files,night:night.length,lunge:lunge.length,parts:Object.fromEntries(parts),
    preContact:strides.filter(bothEyes).map(m=>m.step),complete:strides.filter(whole).map(m=>m.step),
    catchSignals:lunge.filter(bothEyes).map(m=>m.catchStep),wholeCatch:lunge.filter(whole).map(m=>m.catchStep),
    ungraded:list.filter(m=>!m.eyes).map(m=>m.label),digest:hash(list),list};
}
