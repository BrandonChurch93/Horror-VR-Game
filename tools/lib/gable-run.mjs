// R689. One run through the same four nights. Discard no previous
// observations. Only the last catch receives extra post-contact taps.
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {realpathSync,readdirSync,mkdirSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {schedule as original,plans} from './crossing-live.mjs';
import {order} from './crossing-route.mjs';
import {open as reference} from './crossing-run.mjs';
import {candidate,current} from './gable-build.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/gable536',extras=[9,15,25,32,38];
export function schedule(k){
  const p=original(k);if(k!=='again')return p;
  eq([p.last,p.ages],[7051,[1,6,12,22,42,84,85]]);
  const ages=[...p.ages,...extras].sort((a,b)=>a-b);
  const after=x=>'"after":'+JSON.stringify(x);
  eq(p.code.split(after(p.ages)).length,2);
  const code=p.code.replace(after(p.ages),()=>after(ages));
  new Function('return '+code);
  return {...p,ages,code,program:sha(code),marks:p.marks.concat(extras.map(()=>p.last))};
}
export async function control(dir){
  eq(sha(JSON.stringify(plans())+'\n'),'5b04234674089b16f433b07fe5816a6b46660c7ac92115024d39cfbae7e3c7f8');
  const a=await reference(dir);
  if(!dir)eq(hash(a.store),'69a82a316006e3a24405aeb5692823839d35d140b7359347666d437c1d87f054');
  for(const k of order){
    const p=schedule(k),v=a.result[k].v;
    eq([p.commands,p.rows.length+(p.ages?.length??0)],[v.commands,v.log.length+(k==='again'?extras.length:0)]);
    if(k!=='again')eq(v.program,p.program);
  }
  return a;
}
function dictionary(a){
  const d=new Map();
  for(const {b} of a.observations)for(const data of Object.values(b))d.set(sha(data),data);
  return d;
}
export async function readVisit(dir,k,base){
  assert(order.includes(k));
  const v=await restoreBatch(join(dir,k),{order,current,schedule,dictionary:dictionary(base)});
  eq(Object.keys(v.result),[k]);return {...v.result[k],store:v.store};
}
export async function open(dir=folder,base=null){
  base??=await control();
  eq(realpathSync(dir),resolve(dir));eq(readdirSync(dir).sort(),[...order].sort());
  const result={},parts={};let bytes=0;
  for(const k of order){
    const {store,...v}=await readVisit(dir,k,base.result[k]);
    result[k]=v;parts[k]=store;bytes+=store.bytes;
  }
  return {result,store:{base:hash(base.store),parts,bytes}};
}
async function run(dir,root,from){
  eq(resolve(dir,'..'),resolve('out/work'));
  const a=await control(from),modes=['again',...order.filter(k=>k!=='again')],saved=[];
  console.log('Reference',hash(a.store),'extra catch ages',extras);
  await compare(root,dir,modes,candidate,schedule,async(v,d)=>{
    const k=v.mode,prior=a.result[k];
    eq(k,modes[saved.length]);eq(v.summary,current);eq(v.script,current.js);
    for(const f of ['card','version','device','iwer','query','eye','commands','errors','blocked','failed','stop'])
      eq(v[f],prior.v[f],k+' '+f);
    const path=join(d,k);mkdirSync(path);
    await save(path,[v],dictionary(prior));
    const record=await readVisit(d,k,prior);
    eq(hash(v),hash(record.v));
    console.log('Checked',k,JSON.stringify(record.store));saved.push(k);
  });
  eq(saved,modes);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,d=folder,root='.',ref,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await run(d,root,ref);
  else{
    eq(op,'read');const {store}=await open(d,await control(ref));
    console.log('Restored',hash(store),JSON.stringify(store));
  }
}
