// R585. Test whether the projected head leaves the lens independently
// of whether taking the Statue out changes any of the drawn pixels.
// A ray can pass through the wall. A changed pixel can belong to a hand.
// Neither observation by itself means the player can see a face.
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {hash} from './listener-walk.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {eye as n} from './return-xr-route.mjs';
const eq=assert.deepEqual;
eq(n,640);
export const both=fn=>[0,1].map(fn);

// Recover the head's extent from the original ray indices, NOT from
// the bounding rectangle of all changes to the image of the creature.
export function headBox(runs){
  let left=n,top=n,right=-1,bottom=-1,count=0,last=-1;
  const edges=[0,0,0,0];
  for(const [start,size] of runs){
    assert(Number.isInteger(start)&&Number.isInteger(size)&&size>0&&start>last&&start+size<=n*n);
    count+=size;last=start+size;
    for(let i=start;i<last;i++){
      const x=i%n,y=Math.floor(i/n);
      left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
      if(x===0)edges[0]++;if(y===0)edges[1]++;if(x===n-1)edges[2]++;if(y===n-1)edges[3]++;
    }
  }
  return {count,box:count?[left,top,right,bottom]:null,edges};
}

// A tablet refresh during the omission cannot be a direct sighting.
function refresh(s,images){
  const [front,omit,back]=images;
  eq([s.step,s.head,s.frames.map(x=>x.feed.drawn),s.frames.map(x=>x.draws.other)],
    [36327,[[],[]],[10,11,11],[0,33,0]]);
  assert(omit.equals(back)&&!front.equals(back));
  const pixels=both(e=>{
    let count=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      if(front[i]!==back[i]||front[i+1]!==back[i+1]||front[i+2]!==back[i+2])count++;
    }
    return count;
  });
  eq(pixels,[763,705]);return pixels;
}
export function measurements(s,r,images){
  const k=r.catch?.steps??null,compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
  const label=s.label;
  eq([s.step,s.clock,s.frames.map(f=>f.mask),images.length],
    [r.game.steps,r.clock,compare?[false,true,false]:[false],compare?3:1],label);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.head,f.rig,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
      [r.count+i+1,r.head,r.rig,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],label+' held');
  }
  const black=images[0].every(x=>x===0);
  // Two distinct cuts: leaving the sentry under the veil and losing
  // the night. The first is still gameplay, not part of a catch.
  const exit=r.phase==='night'&&[32605,34765].includes(s.step);
  if(exit)eq([r.veil.dark,r.veil.cut],[1,1],label+' exit cut');
  eq(black,exit||!!r.caught?.black,label+' blackout');
  const sample={label,k,phase:r.phase,step:s.step,beam:r.torch.on,black,rgb:s.frames[0].image.rgb};
  if(!compare){
    eq([s.parts,s.head,s.clearance],[undefined,undefined,undefined]);
    assert(black||r.phase==='title');return sample;
  }
  eq([s.parts,s.head.length,r.actors[0].id],[11,2,'statue']);
  if(s.step===36327)return {...sample,refresh:refresh(s,images)};
  const stats=score(...images,n,s.head,r.rays);
  const eyes=both(e=>{
    const a=headBox(s.head[e]),v=stats[e],g=v.grid;
    eq(a.count,v.projected);eq(g.clears,g.changed>=12&&g.meanDifference>=16);
    assert(v.headStrong<=v.inside&&v.inside<=a.count);
    const signal=v.headStrong>0&&g.clears;
    const type=!a.count?'outside':!v.inside?'covered':!v.headStrong?'weak':
      !g.clears?'low contrast':'signal';
    return {...a,changed:v.inside,strong:v.headStrong,body:v.strong,cells:g.changed,
      mean:g.meanDifference,type,signal,clipped:a.edges.some(Boolean),rgb:v.rgb};
  });
  return {...sample,eyes};
}
export function inventory(dir,v){
  const names=['observations.json.gz','visit.json.gz'],others=[];
  for(const s of v.shots)for(const [j,f] of s.frames.entries()){
    if(!f.image.webp)continue;
    const file=s.label+(j?'-xor'+j:'')+'.webp';
    (v.reuse.includes(file)?others:names).push(file);
  }
  eq(names.length,new Set(names).size);eq(others.sort(),v.reuse);
  eq(readdirSync(dir).sort(),names.sort());
  return {stored:names.length-2,reused:others.length};
}
export async function samples(v,get){
  const list=[];
  for(const s of v.shots)list.push(measurements(s,v.log[s.index],await unpack(s,get,n)));
  const view=list.filter(s=>s.phase==='night'),after=list.filter(s=>s.phase==='caught'&&!s.black);
  const warning=view.filter(s=>s.eyes?.every(e=>e.signal)).map(s=>s.step);
  const ungraded=list.filter(s=>!s.eyes).map(s=>s.label);
  if(v.mode==='rush'){
    eq(warning,[32701,32713,32716,32726]);eq(ungraded,['end-85','end-120','end-180','end-240']);
    eq(view.at(-1).eyes.map(e=>[e.count,e.box[1],e.box[3],e.strong,e.cells]),
      [[3007,0,44,3004,8],[2960,0,44,2958,7]]);
    eq(after[0].eyes.map(e=>e.box.slice(1).filter((_,i)=>i!==1)),[[0,108],[0,108]]);
  }else {eq(warning,[]);eq(ungraded,['step-36327']);}
  return {warning,ungraded,after,night:view.length,hash:hash(list),list};
}
