// R690. Store only *exact* duplicates by reference. Every new picture
// still comes from its own visit. save() verifies both eyes against GL
// before testing byte equality. The archive is reopened after each run.
// node tools/lib/awning-run.mjs run|read [archive] [R688 archive]
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {mkdirSync,readdirSync,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {order,from,prefix,count} from './awning-route.mjs';
import {schedule,plans} from './awning-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {sha,hash} from './listener-walk.mjs';
import {folder as crossing,readVisit as prior} from './crossing-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/awning537';
export async function control(dir=crossing){
  const a=await prior(dir,'clear');
  if(resolve(dir)===resolve(crossing))
    eq(a.visit,'959d846aedb19014a05c30bc1a07fbfc93e93cb7b4ab443b512a9e25b45a11c5');
  eq([a.v.commands,a.v.log.length,a.v.log.at(-1).game.steps,a.v.final.t],[prefix,count,from,121]);
  return a;
}
function add(d,a){
  for(const {b} of a.observations)for(const data of Object.values(b))d.set(sha(data),data);
  return d;
}
export async function readVisit(dir,k,dictionary){
  assert(order.includes(k));
  const x=await restoreBatch(join(dir,k),{order,current,schedule,dictionary});
  eq(Object.keys(x.result),[k]);
  return {...x.result[k],store:x.store};
}
export async function open(dir=folder,base=null){
  base??=await control();
  eq(realpathSync(dir),resolve(dir));eq(readdirSync(dir).sort(),[...order].sort());
  const result={},parts={},dictionary=add(new Map(),base);
  let bytes=0;
  for(const k of order){
    const {store,...visit}=await readVisit(dir,k,dictionary);
    result[k]=visit;parts[k]=store;bytes+=store.bytes;
    if(k==='run')add(dictionary,visit);
  }
  return {result,store:{base:base.visit,parts,bytes}};
}
async function capture(dir,source){
  const doc=plans(),base=await control(source),dictionary=add(new Map(),base);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),'previous',base.visit);
  const saved=[];
  await compare(process.cwd(),dir,order,candidate,schedule,async (v,root)=>{
    const k=v.mode,d=join(root,k),p=doc.cases[k];
    eq(k,order[saved.length]);
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));
    mkdirSync(d);
    await save(d,[v],dictionary);
    const a=await readVisit(dir,k,dictionary);eq(hash(a.v),hash(v));
    console.log('Checked',k,JSON.stringify(a.store));
    if(k==='run')add(dictionary,a);
    saved.push(k);
  });
  eq(saved,order);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,d=folder,source,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await capture(d,source);
  else{
    eq(op,'read');const {store}=await open(d,await control(source));
    console.log('Restored',hash(store),JSON.stringify(store));
  }
}
