// R694. No state transplant. Start at the title, measure the stock
// installation, and losslessly deduplicate only identical RGB buffers.
// DIORAMA=out/work/diorama532 node tools/lib/wick-run.mjs run|read [folder]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {compare} from './valve-glance-stage.mjs';
import {sha,hash} from './listener-walk.mjs';
import {order,schedule} from './wick-live.mjs';
import {open as previous} from './bolt-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/wick541b';
export const previousHash='13890c5d0a142e832dfe95e7c58e1bd87c2eac152a7a624e531e383fc8c8f730';
export async function controls(){
  const {result}=await previous();
  eq(result.tablet.visit,previousHash);
  const dictionary=new Map();
  for(const {b} of result.tablet.observations)for(const data of Object.values(b))dictionary.set(sha(data),data);
  return {result,dictionary};
}
export async function open(dir=folder,base=null){
  base??=await controls();
  const a=await restoreBatch(dir,{order,current,schedule,dictionary:base.dictionary});
  eq(Object.keys(a.result),order);
  return {...a,original:base.result.tablet,escape:base.result.dash};
}
async function capture(dir){
  const plan=schedule(order[0]);
  const base=await controls();
  console.log('Replaying',plan.commands,'on',current.game,'against',base.result.tablet.visit);
  await compare(process.cwd(),dir,order,candidate,schedule,async(v,root)=>{
    eq([v.summary,v.mode,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,order[0],plan.commands,plan.program,plan.rows.length+plan.ages.length,plan.marks]);
    assert(v.card.includes('SwiftShader'));
    await save(root,[v],base.dictionary);
    const a=await open(root,base);
    eq(hash(a.result.tablet.v),hash(v));
    console.log('Verified',JSON.stringify(a.store));
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await capture(dir);
  else{eq(op,'read');console.log('Restored',JSON.stringify((await open(dir)).store));}
}
