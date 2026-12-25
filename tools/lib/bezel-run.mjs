// R698. Require the original production observations as the comparison
// and share only RGB arrays whose digests match the new recording.
// DIORAMA=out/work/diorama532 node tools/lib/bezel-run.mjs run|read [recording] [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order,schedule} from './bezel-live.mjs';
import {candidate,current} from './bezel-build.mjs';
import {open as previous} from './valance-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/bezel545';
export async function reference(){
  const before=await previous('after');
  eq(hash(before.store),'f3bbcd2e6f45f869ac6231eee9ca38d6cb9c0018f9d1e081bd53f5047ea1bda1');
  const dictionary=new Map();
  for(const mode of order)for(const {s,b} of before.result[mode].observations){
    for(const f of s.frames){
      const bytes=b[f.mode];eq(sha(bytes),f.rgb);
      if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(bytes));
      else dictionary.set(f.rgb,bytes);
    }
  }
  eq(dictionary.size,before.store.unique);
  return {before,dictionary};
}
export async function pair(dir=folder,ref=null){
  const {before,dictionary}=ref??await reference();
  const after=await restoreBatch(dir,{order,current,schedule,dictionary});
  eq(Object.keys(after.result),order);
  return {before,after};
}
async function record(dir,root){
  const visits=[];
  await compare(root,dir,order,candidate,schedule,async v=>{
    const p=schedule(v.mode);
    eq([v.summary,v.commands,v.program,v.log.length],[current,p.commands,p.program,p.rows.length+p.ages.length]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary);
  const sets=await pair(dir,ref);
  for(const v of visits)eq(hash(sets.after.result[v.mode].v),hash(v));
  return sets;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,root=process.cwd(),...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {after}=op==='run'?await record(dir,root):await pair(dir);
  console.log('Bezel',hash(after.store),JSON.stringify(after.store));
}
