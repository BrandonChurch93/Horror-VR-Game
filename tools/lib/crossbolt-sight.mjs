// R762. No WebGL. Re-run the actual escape tape in the six loaded rooms.
// Compare both lenses at EVERY displayed step of the shut-tent pull.
// node tools/lib/crossbolt-sight.mjs left
// node tools/lib/crossbolt-sight.mjs right
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {id} from './riser-depth.mjs';
import {hash,sha} from './listener-walk.mjs';
import {load,trace,warning} from './bivouac-route.mjs';
import {clean} from './bivouac-sight.mjs';
import {counts,bars} from './bivouac-depth.mjs';
import {trial,source,success,refusal} from './crossbolt-cue.mjs';

const eq=assert.deepStrictEqual,N=640,bar=id['way edge'],width=N*2;
const times=[...Array.from({length:22},(_,i)=>33953+i),34143,34368,34623,34624,34771];
const held=k=>k>=33954&&k<33974;
const actor=i=>i>=id.body&&i<=id.rear1;
const m=()=>new Matrix4(),v=new Vector3();
// Read the depth arrays already used to compute R761's masks and RGB.
// No scene, draw, culling, aperture, ray test or camera changes.
export async function reader(){
  const u=new URL('./bivouac-depth.mjs?crossbolt',import.meta.url),s=readFileSync(u,'utf8');
  eq(sha(s),'577f6523ed73dc84e06dda9401e5abd2823fee74fad47b2f8d08ae0942f931d9');
  const token='return {notes,pixels:rgb?together(...rgb):null};';
  eq(s.split(token).length,2);
  const code=s.replace(token,'return {notes,pixels:together(...rgb),data,matrix:edge.matrixWorld.clone()};');
  const hook='let a;export function initialize(d){a=d}export function load(u,c,n){return u===a.url?{format:"module",shortCircuit:true,source:a.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:u.href,code}});
  const mod=await import(u.href);return mod.stereo();
}

// Unproject winning depth at pixel centres into the submitted mesh.
// An arm counts only outside the original square bar, on the visible
// front or sides. A projected bounding rectangle is NOT a visible X.
export function arms(d,lens,matrix,control,horizontal=false,n=N){
  const transform=m().copy(matrix).invert().multiply(m().fromArray(lens.view));
  const wings=[0,0,0,0],added=[0,0,0,0],shared=[0,0,0,0];let total=0;
  eq([control.length,d.mask.length],[n*n,n*n]);
  eq([0,5,8,9,11].map(i=>lens.proj[i]),[1,1,0,0,-1]);
  for(let j=0;j<d.mask.length;j++)if(d.mask[j]===bar){
    const x=j%n,y=Math.floor(j/n),z=d.depth[j];
    v.set(((2*x+1)/n-1)/z,(1-(2*y+1)/n)/z,-1/z).applyMatrix4(transform);
    const u=horizontal?v.y:v.x,t=horizontal?v.x:v.y;
    assert(Math.abs(u)<=1.500001&&Math.abs(t)<=.500001&&Math.abs(v.z)<=.500001);
    total++;
    if(Math.abs(u)>.500001){
      const quadrant=2*+(t>0)+ +(u>0);
      // A visible wing can cover the old handle from an oblique
      // viewpoint. Only pixels not previously on the handle extend
      // the projected silhouette in the equal-grey comparison.
      wings[quadrant]++;
      (control[j]===bar?shared:added)[quadrant]++;
    }
  }
  eq(total,d.out.count['way edge']??0);
  eq(wings,added.map((v,i)=>v+shared[i]));
  return {wings,added,shared};
}

// One neutral value for the bar in both versions. No red/green information,
// no outline, no erasing gloves or filling in a hidden part of the symbol.
export function neutral({pixels,data}){
  const out=Buffer.alloc(pixels.length);
  for(const [e,d] of data.entries())for(let j=0;j<d.mask.length;j++){
    const i=3*(Math.floor(j/N)*width+e*N+j%N);
    const y=d.mask[j]===bar?230:Math.round(.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2]);
    out[i]=out[i+1]=out[i+2]=y;
  }
  return out;
}

function compare(a,b,e,denied){
  const first=a.data[e],next=b.data[e],x=first.mask,y=next.mask;
  const old=bars(a.notes)[e][0],now=bars(b.notes)[e][0];
  const halo=(j,x0,y0)=>x[j]===bar||y[j]===bar||
    (x0>0&&(x[j-1]===bar||y[j-1]===bar))||(x0<N-1&&(x[j+1]===bar||y[j+1]===bar))||
    (y0>0&&(x[j-N]===bar||y[j-N]===bar))||(y0<N-1&&(x[j+N]===bar||y[j+N]===bar));
  let gain=0,loss=0,both=0,changed=0,neighbours=0;
  eq([x.length,y.length],[N*N,N*N]);
  for(let j=0;j<x.length;j++){
    const X=j%N,Y=Math.floor(j/N),i=3*(Y*width+e*N+X);
    const before=x[j]===bar,after=y[j]===bar;
    if(before&&after)both++;
    if(x[j]!==y[j]||first.depth[j]!==next.depth[j]){
      assert(denied&&(before||after)&&!actor(x[j])&&!actor(y[j]),'not the grip '+[e,j]);
      if(!before)gain++;
      if(!after)loss++;
    }
    if(a.pixels[i]!==b.pixels[i]||a.pixels[i+1]!==b.pixels[i+1]||a.pixels[i+2]!==b.pixels[i+2]){
      // R738's relief ink reads the depth at the four direct neighbours.
      assert(denied&&halo(j,X,Y));changed++;
      if(!before&&!after)neighbours++;
    }
  }
  eq([gain+both,loss+both],[now,old]);
  if(!denied)eq([gain,loss,changed,neighbours],[0,0,0,0]);
  const detail=denied?arms(next,b.notes.lenses[e],b.matrix,x):null;
  if(denied){
    assert(gain>0&&loss>0);
    const count=a=>a.reduce((s,v)=>s+v,0);
    assert(count(detail.added)>0&&count(detail.added)<=gain);
    assert(count(detail.shared)<=both&&count(detail.wings)<=now);
  }
  return {old,now,gain,loss,changed,neighbours,...(detail??{wings:null})};
}
const strip=({marks,colours,barBounds,hex,...rest})=>rest;
export function pair(a,b){
  const s=a.notes,t=b.notes,k=s.step,denied=held(k);
  eq(strip(s),strip(t));eq(counts(s),counts(t));
  if(denied){
    eq([s.hex,t.hex,s.prompt,s.grip],[success,refusal,warning,['H12','in',false,true,true,0]]);
  }else{
    eq(s,t);assert(a.pixels.equals(b.pixels));
    if(k===34624)eq([t.grip,t.hex],[['H11','in',true,true,true,.2],success]);
    if(k===34771)eq([t.phase,t.actor],['hidden','lamp']);
  }
  const eyes=[0,1].map(e=>compare(a,b,e,denied));
  return {k,denied,eyes,stock:[hash(s),sha(a.pixels)],trial:[hash(t),sha(b.pixels)]};
}
export async function inspect(hand){
  assert(['left','right'].includes(hand));
  const pool=await load(),alt=await trial(pool),frame=await reader(),before=new Map(),rows=[];
  async function one(set,changed){
    const v=await trace(set,hand,'back',(q,p)=>{
      const k=q.b.steps;
      if(!times.includes(k))return;
      const shot=frame(q,p);
      if(!changed){assert(!before.has(k));before.set(k,shot);}
      else{rows.push(pair(before.get(k),shot));before.delete(k);}
    });
    eq([v.result.win,v.result.jobsFixed,v.steps,v.uses,v.enter],[true,3,43186,[33954,34624],34636]);
    return v;
  }
  const a=await one(pool,false),b=await one(alt,true);
  eq(clean(a),clean(b));eq(before.size,0);eq(rows.map(r=>r.k),times);
  const exposed=rows.filter(r=>r.denied).flatMap(r=>r.eyes);
  const range=f=>[Math.min(...exposed.map(f)),Math.max(...exposed.map(f))];
  const tally={seen:exposed.length,allWings:exposed.filter(e=>e.wings.every(Boolean)).length,
    old:range(e=>e.old),now:range(e=>e.now),newPixels:range(e=>e.gain),lost:range(e=>e.loss),
    leastArm:range(e=>Math.min(...e.wings)),halo:range(e=>e.neighbours),
    allExtended:exposed.filter(e=>e.added.every(Boolean)).length,
    leastExtension:range(e=>Math.min(...e.added)),
    sameFootprint:range(e=>e.shared.reduce((a,b)=>a+b,0))};
  eq(tally.seen,40);
  const record={hand,game:hash(a),trial:hash(b),assets:hash(pool.assets),module:sha(source()),
    steps:a.steps,metres:a.metres,patrol:a.patrol,feet:a.feet,tally,rows};
  console.log('Range',hand,JSON.stringify(tally));
  console.log('Sight',hand,hash(record),JSON.stringify(record));
  return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await inspect(process.argv[2]);
