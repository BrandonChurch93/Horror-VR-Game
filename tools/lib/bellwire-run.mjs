// R691. Store only *exact* duplicates by reference. Every new picture
// still comes from its own visit. save() verifies both eyes against GL
// before testing byte equality. The archive is reopened after each run.
// node tools/lib/bellwire-run.mjs run|read [archive] [R690 archive]
import assert from 'node:assert/strict';
import {resolve,join} from 'node:path';
import {mkdirSync,readdirSync,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {order,from,prefix,count} from './bellwire-route.mjs';
import {schedule,plans} from './bellwire-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {sha,hash} from './listener-walk.mjs';
import {folder as awning,readVisit as prior,control as earlier} from './awning-run.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/bellwire538';
export async function control(dir=awning){
  const a=await prior(dir,'run',add(new Map(),await earlier()));
  if(resolve(dir)===resolve(awning))
    eq(a.visit,'f227074cae9cae361d343273effa8715981c700e966318f0db058989a30e016b');
  eq([hash(a.v.log.slice(0,count).map(r=>r.controls)),a.v.log[count-1].game.steps],[prefix,from]);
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
    if(k==='now')add(dictionary,visit);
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
    if(k==='now')add(dictionary,a);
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
