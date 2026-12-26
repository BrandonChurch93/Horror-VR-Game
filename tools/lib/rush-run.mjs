// R729. The same full night through the start of Night 2 on both builds.
// Take the two visits serially; keep the original even if the test fails.
// node tools/lib/rush-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {statfsSync,existsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {baseline,installed,candidate,current} from './rush-build.mjs';
import {compare as plans,schedule} from './rush-live.mjs';
import {folder as prior,pair as ledge} from './ledge-run.mjs';
import {visit} from './rush-replay.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';

const eq=assert.deepStrictEqual;
export const folder='out/work/rush576';
const order=['run'],builds={Stock:baseline,Open:candidate},packages={Stock:installed,Open:current};
const xz=(args,input)=>execFileSync('xz',args,{input,maxBuffer:240*1024**2});
const metadata={file:'room.json.xz',pack:b=>xz(['-c','-4','-T1','--lzma2=dict=32MiB'],b),
  unpack:b=>xz(['-dc'],b)};
function add(dictionary,run){
  for(const {s,b} of run.observations)for(const f of s.frames){
    const bytes=b[f.mode];eq(sha(bytes),f.rgb);
    if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(bytes));
    else dictionary.set(f.rgb,bytes);
  }
}
export async function reference(){
  const {trial}=await ledge(process.env.LEDGE??prior);
  eq(trial.store.records.run,visit);
  const prev=trial.result.run,dictionary=new Map();
  add(dictionary,prev);
  return {prev,dictionary};
}
async function read(dir,key,ref,v){
  const {dictionary}=ref;
  const {store,result:{run}}=await restoreBatch(dir+key,{order,current:packages[key],schedule,dictionary,metadata});
  if(v)eq(hash(v),hash(run.v));
  eq([run.v.card,run.v.version],[ref.prev.v.card,ref.prev.v.version]);
  add(dictionary,run);
  console.log(key,hash(store),JSON.stringify(store));
  return {...run,store};
}
export async function pair(dir=folder,ref=null){
  ref??=await reference();
  const stock=await read(dir,'Stock',ref),open=await read(dir,'Open',ref);
  return {prev:ref.prev,stock,open};
}
export async function capture(dir=folder){
  eq(hash(plans()),'bceae8d48e51f65c4b4fd101d062def1bd36e9f9f8f68561ed04a39d34e3241c');
  eq(dirname(resolve(dir)),resolve('out/work'));
  for(const k of Object.keys(builds))assert(!existsSync(dir+k));
  const p=schedule('run'),results={},visits=new Map();
  try{
    for(const [key,build] of Object.entries(builds)){
      const f=statfsSync('.'),free=f.bavail*f.bsize/1024;
      console.log('Preflight',key,free,'KiB free');
      assert(free>2125824,'insufficient space before XR');
      await compare(process.cwd(),dir+key,order,build,schedule,async v=>{
        eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
          [packages[key],p.commands,p.program,p.rows.length+p.extra.length,p.marks]);
        assert(v.card.includes('SwiftShader'));assert(!visits.has(key));visits.set(key,v);
      });
    }
  }finally{
    if(visits.size){
      const ref=await reference();
      for(const [key,v] of visits){
        await save(dir+key,[v],ref.dictionary,metadata);
        results[key.toLowerCase()]=await read(dir,key,ref,v);
      }
      results.prev=ref.prev;
    }
  }
  eq([...visits.keys()],Object.keys(builds));
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir=folder,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['run','read'].includes(op));
  const {stock,open}=op==='run'?await capture(dir):await pair(dir);
  console.log('Pair',hash([stock.store,open.store]));
}
