// R737. Reproduce the extra stick-turn contact independently of the
// general triangle/box test. Intersect actual skinned glove and torch
// triangles with the interior of each confirmed rectangular solid.
// node tools/lib/crook-turn.mjs [24030 24060]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {stage} from './tambour-visit.mjs';
import {route} from './stillcut-route.mjs';
import {watch} from './crook-freedom.mjs';
import {span} from './tambour-path.mjs';
import {anchors} from './crook-pass.mjs';
const eq=assert.deepStrictEqual;
const names=['hand: right','torch'];
const keys=['x','y','z'],v=()=>new Vector3();
const xyz=p=>p.toArray(),xz=p=>[p.x,p.z];
const sample=[20,21,22,24,29,30,31,32,36,84,85];
function solid(o){
  const {min:lo,max:hi}=o.box;
  const points=new Set();
  for(const {tri} of o.faces)for(const a of tri){
    for(const k of keys)assert(a[k]===lo[k]||a[k]===hi[k]);
    points.add(xyz(a).join(','));
  }
  eq([points.size,o.faces.length],[8,12]);
  return {name:o.name,a:xz(lo),b:xz(hi),lo:xyz(lo),hi:xyz(hi)};
}
function split(poly,k,limit,sign){
  const out=[];
  let a=poly.at(-1);
  for(const b of poly){
    const d=sign*(a[k]-limit),e=sign*(b[k]-limit);
    if(d*e<0)out.push(a.clone().lerp(b,d/(d-e)));
    if(e>=0)out.push(b);
    a=b;
  }
  return out;
}
function inside(o,part){
  const {min:lo,max:hi}=part.box;
  const red=[];
  let pad=0,point=null;
  if(!o.box.intersectsBox(part.box))return {red,pad,point};
  for(const {tri} of o.faces){
    let poly=tri;
    for(const k of keys){
      poly=split(poly,k,lo[k]+1e-7,1);
      poly=split(poly,k,hi[k]-1e-7,-1);
      if(!poly.length)break;
    }
    if(poly.length<3)continue;
    const c=poly.reduce((a,b)=>a.add(b),v()).multiplyScalar(1/poly.length);
    const d=Math.min(...keys.flatMap(k=>[c[k]-lo[k],hi[k]-c[k]]));
    assert(d>0);
    // This is an interior witness, NOT the maximum penetration depth.
    if(d>pad){pad=d;point=xyz(c);}
    red.push(poly.map(xz));
  }
  return {red,pad,point};
}
export async function inspect(f,name,draw){
  assert(Object.hasOwn(anchors,name));
  const job=await route(f.lib,[+name,'level']),hits={},rows=[],trace=[];
  const check=await watch(f,job,'stick',({t,q,shot,evidence,fade,yaw})=>{
    const metal=q.trial.filter(r=>r.name==='east return'||r.name==='post'&&r.box.min.x>49.2);
    eq(metal.map(m=>m.name),['east return','post']);
    const hand=names.map(n=>q.hands.find(h=>h.name===n));
    const found={},red=[],walls=metal.map(solid);
    for(const o of hand)for(const part of metal){
      const cut=inside(o,part);
      if(!cut.red.length)continue;
      const key=o.name+' / '+part.name;
      found[key]={faces:cut.red.length,pad:cut.pad,point:cut.point};
      red.push(...cut.red);
      span(hits[key]??=[],t);
    }
    for(const state of [evidence.old,evidence.trialTouch])
      eq([...state.hits].sort(),Object.keys(found).sort());
    trace.push([t,found,walls]);
    if(!sample.includes(t))return;
    const footprint=hand.map(o=>({name:o.name,a:xz(o.box.min),b:xz(o.box.max),
      triangles:o.faces.map(({tri})=>tri.map(xz))}));
    const geometry={walls,footprint,red};
    const row={t,k:q.now.k,fade,yaw,travel:q.now.travel,found,views:hash(q.lenses),
      bounds:footprint.map(({name,a,b})=>({name,a,b})),plan:hash(geometry)};
    rows.push(row);draw?.(row,geometry,q,shot);
  });
  eq(hits,check.obstructions);eq(trace.length,237);
  eq(hits,name==='24030'?{
    'hand: right / east return':[[21,29]],'hand: right / post':[[21,85]],
    'torch / east return':[[22,31]],'torch / post':[[31,85]]
  }:{});
  return {name,check:hash(check),moves:check.moves,hits,rows,proof:hash(rows),trace:hash(trace)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),names=process.argv.slice(2);
  for(const name of names.length?names:Object.keys(anchors)){
    const r=await inspect(f,name);
    console.log('Turn',name,hash(r),JSON.stringify(r));
  }
}
