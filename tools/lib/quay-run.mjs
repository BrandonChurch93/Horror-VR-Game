// R715. Re-run both R714 controller tapes. Never substitute old frames
// for a readback; deduplicate identical RGB only after verification.
// AMBER=out/work/amber561 node tools/lib/quay-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './amber-route.mjs';
import {schedule,plans} from './amber-live.mjs';
import {candidate,current} from './quay-build.mjs';
import {open as previous} from './amber-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/quay562';
export async function reference(){
  const before=await previous(process.env.AMBER??'out/work/amber561');
  eq(before.store,{
    "meta": "10916708840f4f4aa55aa9e3a416a8de63ca123f5a82cfd98260efcd12883679",
    "rgb": "d8691c1f5d8e13198674093c4003d444708b3da5c5ac352ef8ebb062aa1149bb",
    "unique": 99,
    "bytes": 17936496,
    "records": {
      "dark": "cda844d9f4eb38d5c677ce460de6425c55330a1d25f530e60a72d2bdd80e3ed3",
      "light": "540a62809e7ffe46143a0be49e66e0c6be380ed910e1d53deef120e7a549351f"
    }
  });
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
export async function pair(dir=folder,ref=null,expected=current){
  const {before,dictionary}=ref??await reference();
  const after=await restoreBatch(dir,{order,current:expected,schedule,dictionary});
  eq(Object.keys(after.result),order);
  return {before,after};
}
export async function record(dir,root,build=candidate,expected=current){
  const visits=[],tapes=plans();
  eq(hash(tapes),'e91a0aab3c62a266a291bf56c9378c3831699b4e4527684faf71ec1edbd15470');
  await compare(root,dir,order,build,schedule,async v=>{
    const p=tapes.cases[v.mode];
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [expected,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary);
  const sets=await pair(dir,ref,expected);
  for(const v of visits)eq(hash(sets.after.result[v.mode].v),hash(v));
  return sets;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,root=process.cwd(),...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {after}=op==='run'?await record(dir,root):await pair(dir);
  console.log('Quay',hash(after.store),JSON.stringify(after.store));
}
