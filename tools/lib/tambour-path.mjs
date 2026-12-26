// R736. Mechanical checks over the same visits for A, B and C.
// node tools/lib/tambour-path.mjs [trip ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {stage,inspect,trips} from './tambour-visit.mjs';
import {openRoom,contact} from './tambour-scene.mjs';
import {hash} from './listener-walk.mjs';
import {track} from './tambour-bay.mjs';

const eq=assert.deepStrictEqual;
const mm=m=>Math.round(1e3*m);
export function span(spans,k){
  const prev=spans.at(-1);
  if(prev&&prev[1]+1===k)prev[1]=k;
  else spans.push([k,k]);
}
export function checks(){
  const totals={touches:{},hits:{},pairs:{}},near={eye:[Infinity],body:[Infinity],face:[Infinity]},conflicts={};
  const open=[],partial=[],encounters={},steps=[];
  const record=(group,tag,k)=>span(group[tag]??=[],k);
  function watch(q,age){
    const c=contact(q),{k,travel}=q.now;
    if(travel===track)span(open,k);
    else if(travel>0)span(partial,k);
    for(const [key,old] of Object.entries(near))if(c[key]<old[0])near[key]=[c[key],k];
    for(const [field,group] of Object.entries(totals))for(const tag of c[field])record(group,tag,k);
    const bad=new Set();
    for(const tag of c.collisions){
      const [part,where]=tag.split(' / ');
      const what=where.includes('floor')?'floor':where==='beyond north plaster'?'wall':'locker';
      bad.add(what);
      if(['head','bulb','body','stalk'].includes(part))bad.add(part+' / '+what);
      if(what==='locker')bad.add('steel / '+where);
    }
    for(const v of bad)record(age===null?conflicts:encounters,v,age??k);
    steps.push([k,travel,c.eye,c.body,c.face,c.hits,c.pairs,c.touches,c.collisions]);
    return c;
  }
  function result(){
    return {poses:steps.length,sha:hash(steps),open,partial,
      mm:Object.fromEntries(Object.entries(near).map(([k,[d,t]])=>[k,[mm(d),t]])),
      ...totals,conflicts,encounters};
  }
  return {watch,result};
}
export async function testRoute(f,name){
  const hand=name==='right'?'right':'left';
  const arms=['A','B','C'].map(v=>({...openRoom(hand,v),...checks()}));
  const control=await inspect(f,name,ctx=>{
    const [a,b,c]=arms.map(o=>o.snapshot(ctx));
    eq(a.lenses,b.lenses);
    eq(b.lenses,c.lenses);
    eq(a.total,b.total);
    eq(b.total,c.total);
    eq([b.now.k,b.now.active],[c.now.k,c.now.active]);
    eq(a.now.k,b.now.k);
    eq(a.bay.events,b.bay.events);
    if(a.now.active!==b.now.active){
      // B parks the handle, then brings it back after both doors
      // are fully shut. A seats its handle while the plate moves.
      eq([a.now.active,a.now.travel,b.now.active,b.now.travel],[null,0,b.bay.events.at(-1)[1],0]);
      const end=b.now.active==='in'?21991:name==='now'?32326:35026;
      assert(b.now.k>end+20&&b.now.k<=end+24);
    }
    for(const [j,q] of [a,b,c].entries())arms[j].watch(q,ctx.age);
  });
  const [A,B,C]=arms.map(o=>({...o.intact(),...o.result()}));
  eq([A.events,A.poses,A.mm.face],[B.events,B.poses,B.mm.face]);
  eq([C.events,C.poses,C.mm.face,C.built,C.removed],[B.events,B.poses,B.mm.face,B.built,B.removed]);
  if(Number.isInteger(+name))eq(C,B);
  eq([A.removed,B.removed,A.built,B.built],[12,14,29,37]);
  return {name,hand,replay:hash(control),A,B,C};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:trips){
    const result=await testRoute(f,name);
    console.log(name,hash(result),JSON.stringify(result));
  }
}
