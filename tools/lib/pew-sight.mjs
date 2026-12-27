// R757. Can a guard track the search without having to lean?
// node tools/lib/pew-sight.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {museum} from './strips-route.mjs';
import {trace} from './pew-route.mjs';
import {galleryEyes,dimensions} from './pew-depth.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const options=['still','lean','lower'];
// Same level as the bottom of the upper side panels in the exterior
// joinery (pipeline/blender/rooms/paintings.py). Only the inside band
// is being tried; the rough exterior lattice is still a blind recess.
const deep=.42,normal=.24554463615326727,soft=.046039619278737676;
export async function check(pool,hand,version,show){
  assert(options.includes(version));
  const base=XR.hide.under,prior=hash(base);
  assert(!Object.hasOwn(base,'H20'));
  if(version==='lower')XR.hide.under={...base,H20:{edge:deep}};
  try{
    return await trace(pool,hand,'inside',(q,p)=>{
      const {hide:{state:s},b}=q;
      if(b.phase==='hidden'){
        eq([s.i,s.under,s.soft.under],[19,version==='lower'?deep:normal,soft]);
        if(version==='lower')assert(Math.abs(s.at[1]-s.under-1.2)<1e-6);
      }
      show(q,p);
    },{lean:version==='lean'});
  }finally{
    XR.hide.under=base;eq(hash(base),prior);
  }
}
const n=160,start=7066,stop=7110;
const precise=[7025,7040,7050,7066,7075,7080,7083,7090,7100,7130,7380];
const face=([,head,l,r,jaw])=>head>0&&l>0&&r>0&&jaw>0;
export const counts=r=>r.marks.map(dimensions);
function ranges(list,test){
  const rows=[];
  for(const [j,p] of list.entries())if(test(p)){
    const k=j+start;
    if(rows.at(-1)?.[1]===k-1)rows.at(-1)[1]=k;
    else rows.push([k,k]);
  }
  return rows;
}
async function run(pool,hand,version,v,cache){
  const little=[],full=[],kinematics=[],centres=[],camera=[];
  const r=await check(pool,hand,version,(q,p)=>{
    const k=q.b.steps;
    const watch=k>=start&&k<=stop;
    if(!watch&&!precise.includes(k))return;
    assert(k>7006+v.cut&&k<p.marks.raise&&q.headMotion.dark===0);
    if(watch){
      eq(k,start+little.length);
      const {notes:a}=v.frame(q,cache,n,true);
      kinematics.push([k,a.guard,a.at,a.pose,a.mode,a.time]);
      camera.push(a.lenses);
      centres.push(a.pane);
      little.push([counts(a),a.upper.map(o=>o.max),a.covered]);
    }
    if(precise.includes(k)){
      const {notes:a}=v.frame(q,cache,640,true);
      if(watch)eq([k,a.guard,a.at,a.pose,a.mode,a.time],kinematics.at(-1));
      const row=[k,counts(a),a.upper.map(o=>o.max),a.covered,a.marks.map(m=>m.all),hash(a)];
      full.push(row);console.log('Eyes',hand,version,JSON.stringify(row));
    }
  });
  eq([hz,r.near,r.hidden,r.caught],[60,[1.150001,7083,'search',58.049999,32.2],7005,null]);
  eq(little.length,stop-start+1);eq(full.map(o=>o[0]),precise);
  eq(new Set(centres).size,1);
  const at=k=>full.find(x=>x[0]===k);
  assert(at(7050)[1].every(face));
  assert(at(7380)[1].every(o=>o[1]>0&&o[2]>0&&o[3]>0));
  for(const a of at(7083)[4])assert(a>0);
  if(version==='still'){
    assert(at(7066)[1].every(o=>!o[1]&&o[3]>0));
    // The coarse grid misses the few body samples at the very edge.
    // Keep the clear band and the soft-border upper bound separate.
    eq(at(7083)[1],Array(2).fill([0,0,0,0,0]));
    eq(at(7083)[2],[[6,0,0,0,0],[5,0,0,0,0]]);
    eq(at(7090)[2],Array(2).fill([0,0,0,0,0]));
  }
  const absent=ranges(little,([,e])=>e.every(x=>!x[0]));
  const blocked=ranges(little,([e])=>e.every(x=>!x[0]));
  const lost=ranges(little,([e])=>e.some(x=>!x[0]));
  const ear=ranges(little,([e])=>e.every(x=>x[2]||x[3]));
  return {version,hand,input:hash(r),body:hash(kinematics),lenses:hash(camera),pane:centres[0],
    track:r.track,rule:r.rules,path:r.path,ink:r.tablet.log,coarse:hash(little),n,start,stop,
    blocked,absent,lost,ear,full:hash(full),near:at(7083).slice(1,5)};
}

export async function compare(pool,hand){
  const v=await galleryEyes(),cache=v.batches(),all=[];
  for(const version of options){
    const r=await run(pool,hand,version,v,cache);
    all.push(r);console.log('Sweep',hand,version,hash(r),JSON.stringify(r));
  }
  const [still,lean,lower]=all;
  for(const field of ['body','track','rule','path','ink'])eq(new Set(all.map(x=>x[field])).size,1,field);
  for(const k of ['input','lenses']){eq(still[k],lower[k]);assert(still[k]!==lean[k]);}
  eq(still.pane,lean.pane);assert(still.pane!==lower.pane);
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);eq(extra,[]);assert(['left','right'].includes(hand));
  const pool=await museum(),all=await compare(pool,hand);
  console.log('Sweeps',hand,hash(all),'assets',hash(pool.assets));
}
