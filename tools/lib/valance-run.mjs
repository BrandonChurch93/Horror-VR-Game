// Both sides pass the same live readback and restoration checks. A
// dictionary avoids storing a second copy of *identical* raw pixels.
// node tools/lib/valance-run.mjs before|after run|read [folder] [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import * as stock from './sill-build.mjs';
import {open as reference} from './recess-run.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {order,schedule} from './valance-live.mjs';
const eq=assert.deepStrictEqual;
export const folder=side=>'out/work/valance544-'+side;
const base='8208e5f5e8028726192fb8c85a54f258cf66adfab3b7c728e3943d0fd3cb2771';
export async function build(side){
  assert(['before','after'].includes(side));
  return side==='before'?stock:import('./valance-build.mjs');
}
function append(dictionary,{result}){
  for(const mode of order)for(const {s,b} of result[mode].observations){
    for(const f of s.frames){
      const bytes=b[f.mode];eq(sha(bytes),f.rgb);
      if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(bytes));
      else dictionary.set(f.rgb,bytes);
    }
  }
}
export async function stockFrames(){
  const group=await reference();eq(hash(group.store),base);
  const dict=new Map();append(dict,group);eq(dict.size,group.store.unique);
  return dict;
}
export async function open(side,dir=folder(side),dict=null){
  const {current}=await build(side);
  const dictionary=dict??await stockFrames();
  if(!dict&&side==='after')append(dictionary,await open('before',undefined,dictionary));
  const group=await restoreBatch(dir,{order,current,schedule:mode=>schedule(mode,side),dictionary});
  eq(Object.keys(group.result),order);
  return group;
}
// Keep one verified copy of R696 while reading the two new batches.
// A shared pixel record still needs a matching digest in each batch.
export async function pair(dir=folder('after')){
  const dictionary=await stockFrames();
  const before=await open('before',undefined,dictionary);
  append(dictionary,before);
  const after=await open('after',dir,dictionary);
  return {before,after};
}
async function run(side,dir,root){
  const {current,candidate}=await build(side),visits=[];
  await compare(root,dir,order,candidate,mode=>schedule(mode,side),async v=>{
    const p=schedule(v.mode,side);
    eq([v.summary,v.commands,v.program,v.log.length],[current,p.commands,p.program,p.rows.length+p.ages.length]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const dict=await stockFrames();
  if(side==='after')append(dict,await open('before',undefined,dict));
  await save(dir,visits,dict);
  const group=await open(side,dir,dict);
  for(const v of visits)eq(hash(group.result[v.mode].v),hash(v));
  return group;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side,op,dir=folder(side),root=process.cwd(),...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {store}=op==='run'?await run(side,dir,root):await open(side,dir);
  console.log('Valance',side,hash(store),JSON.stringify(store));
}
