// R703. GAME_ROOT=out/work/trial548 node tools/lib/latched-run.mjs run|read before
// A storage reference is allowed only after a newly recorded readback
// and GL probe agree with an independently decoded frame, byte for byte.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {mode,schedule} from './latched-live.mjs';
import {read as winner,program as late} from './homeward-run.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import * as original from './unveil-build.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=key=>'out/work/latched550-'+key;
export const winning='49c6d5c42d1f25ce3416493664d742b27376dfa66ad9d07970a0d56659db9d81';
const pins=['ab348069d0d485591a09b2c0ec223c81d080285cbd7d028fd11ccce3d4089cb6',
  '2aeb5a08961d90f6eff445f957833b3f3d0541510b1b0ea75055f092e4c0c67c'];
export function program(id=mode){
  if(id==='locker')return late(id);
  eq(id,mode);
  const p=schedule();
  eq([p.commands,p.program],pins);eq([hash([...p.rows,...p.extra]),sha(p.code)],pins);
  return p;
}
export function dictionary(q){
  const map=new Map();
  for(const {s,b} of q.observations)for(const f of s.frames){
    const bytes=b[f.mode];eq(sha(bytes),f.rgb);
    if(map.has(f.rgb))assert(map.get(f.rgb).equals(bytes));
    else map.set(f.rgb,bytes);
  }
  eq(map.size,q.store.unique);
  return map;
}
export async function previous(){
  const q=await winner('locker');eq(hash(q.store),winning);return q;
}
export async function archive(key,record=false,ref=null){
  eq(key,'before');
  const id=mode,dir=folder(key);
  const get=async()=>ref??await previous();
  let digest,dict;
  if(record){
    await compare(process.env.GAME_ROOT||process.cwd(),dir,[id],original.candidate,program,async v=>{
      eq(v.mode,id);eq(v.summary,original.current);assert(v.card.includes('SwiftShader'));
      const q=await get(),o=q.v;
      eq([v.version,v.card,v.iwer,v.query,v.eye],[o.version,o.card,o.iwer,o.query,o.eye]);
      dict=dictionary(q);
      await save(dir,[v],dict);digest=hash(v);
    });
  }
  dict??=dictionary(await get());
  const {store,result}=await restoreBatch(dir,{order:[id],current:original.current,schedule:program,dictionary:dict});
  if(record)eq(hash(result[id].v),digest);
  return {...result[id],store};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...keys]=process.argv.slice(2);
  assert(['run','read'].includes(op));eq(keys,['before']);
  sharp.cache(false);sharp.concurrency(1);
  const {store}=await archive('before',op==='run');
  console.log('Latched','before',hash(store),JSON.stringify(store));
}
