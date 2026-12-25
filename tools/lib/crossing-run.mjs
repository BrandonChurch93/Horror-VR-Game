// R688. Store an independent, recoverable batch after every title start.
// One unsuccessful recording must not cost the previous three nights.
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {mkdirSync,readdirSync,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {order} from './crossing-route.mjs';
import {schedule,plans} from './crossing-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/crossing535';
export async function readVisit(dir,k){
  assert(order.includes(k));
  const x=await restoreBatch(join(dir,k),{order,current,schedule});
  eq(Object.keys(x.result),[k]);
  return {...x.result[k],store:x.store};
}
export async function open(dir=folder){
  eq(realpathSync(dir),resolve(dir));
  eq(readdirSync(dir).sort(),[...order].sort());
  const result={},parts={},records={};let bytes=0;
  for(const k of order){
    const {store,...v}=await readVisit(dir,k);
    result[k]=v;parts[k]=store;bytes+=store.bytes;records[k]=v.visit;
  }
  return {result,store:{parts,records,bytes}};
}
async function capture(dir,modes){
  const doc=plans();
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
  eq(modes,order.filter(m=>modes.includes(m)));assert(modes.length);
  const saved=[];
  await compare(process.cwd(),dir,modes,candidate,schedule,async (v,root)=>{
    const k=v.mode,d=join(root,k),p=doc.cases[k];
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));
    mkdirSync(d);
    await save(d,[v]);
    const data=await readVisit(dir,k);
    eq(hash(data.v),hash(v));
    console.log('Checked',k,JSON.stringify(data.store));
    saved.push(k);
  });
  eq(saved,modes);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,d=folder,...modes]=process.argv.slice(2);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await capture(d,modes.length?modes:order);
  else{
    eq([op,modes],['read',[]]);const {store}=await open(d);
    console.log('Restored',hash(store),JSON.stringify(store));
  }
}
