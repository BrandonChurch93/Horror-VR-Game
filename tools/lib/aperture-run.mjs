// R699. Replay the stock gallery approach and experimental approach with
// the very same camera visits, draw list and input packets. The installed
// sprint already uses this exact recording program (no tablet in H19).
// DIORAMA=out/work/diorama532 node tools/lib/aperture-run.mjs run|read before|after [directory] [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order,schedule} from './bezel-live.mjs';
import {reference} from './bezel-run.mjs';
import * as stock from './valance-build.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=side=>'out/work/aperture546-'+side;
export const programs={
  run:'0d7e1ab90affa6f17d2e144bd0eba796b82648321c87b5adac63769bd25111f6',
  sneak:'8d80e45e8ab739ab4082fe6ffd265af2ec8d66b1f69957c49d1032c1720c38d1'
};
function plan(mode){
  const p=schedule(mode);eq(p.program,programs[mode]);eq(sha(p.code),p.program);
  eq(hash([...p.rows,...p.extra]),p.commands);
  return p;
}
const builds=side=>side==='before'?stock:import('./aperture-build.mjs');
async function readback(side,dir,ref){
  const {current}=await builds(side);
  const group=await restoreBatch(dir,{order,current,schedule:plan,dictionary:ref.dictionary});
  if(side==='before'){
    eq(Object.keys(group.result),['sneak']);
    const {run}=ref.before.result;
    eq([run.v.program,run.v.commands,run.v.summary],[plan('run').program,plan('run').commands,current]);
    group.result={run,...group.result};
  }
  eq(Object.keys(group.result),order);
  return group;
}
export async function pair(){
  const ref=await reference();
  const before=await readback('before',folder('before'),ref);
  const after=await readback('after',folder('after'),ref);
  return {before,after,original:ref.before};
}
async function record(side,dir,root){
  const {current,candidate}=await builds(side),visits=[];
  const request=side==='before'?['sneak']:order;
  await compare(root,dir,request,candidate,plan,async v=>{
    const p=plan(v.mode);
    eq([v.summary,v.commands,v.program,v.log.length],[current,p.commands,p.program,p.rows.length+p.ages.length]);
    assert(v.card.includes('SwiftShader'));visits.push(v);
  });
  eq(visits.map(v=>v.mode),request);
  const ref=await reference();
  await save(dir,visits,ref.dictionary);
  const group=await readback(side,dir,ref);
  for(const v of visits)eq(hash(group.result[v.mode].v),hash(v));
  return group;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,side,dir=folder(side),root=process.cwd(),...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['run','read'].includes(op)&&['before','after'].includes(side));
  sharp.cache(false);sharp.concurrency(1);
  const group=op==='run'?await record(side,dir,root):await readback(side,dir,await reference());
  console.log('Aperture',side,hash(group.store),JSON.stringify(group.store));
}
