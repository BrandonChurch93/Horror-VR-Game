// R712. Never mix a model render and a game render. Both packages run
// through the same local WebXR session driver, one browser at a time.
// node tools/lib/glaze-run.mjs run out/work/<trial> out/work/<new prefix> both
// node tools/lib/glaze-run.mjs read out/work/<prefix> both
import assert from 'node:assert/strict';
import {resolve,dirname} from 'node:path';
import {statfsSync,existsSync,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {compare as compile} from './splinter-build.mjs';
import {current} from './sunrise-build.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,sha} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {order,plans,schedule} from './glaze-live.mjs';
const eq=assert.deepStrictEqual;
const seal='b03e9dc1dec218645817017ab54f1f5b2f2898d1cde6bcc6510c5d454159ac5b';
const moving={
  control:current.manifest,inputs:'d4eaac9cf76a55a187506625e96e7f5c61e762cb03ba376c12f527676d250b91',
  manifest:'b0ded88161dfde525be1739c615cfe65b9dd1cb546d7e9658cb9d27811504562',
  trialFiles:137,asset:'assets/index-3q6PjWNr.js',
  js:'72d7dabd219be1ccd965fdd8a7398762a6ed37b6a6210be4341f25ade67608a5',
  html:'fd12b5e87c4a2c483e5e25c84bdaf14ae13e8814ef887ffc3b481ab2d05a938e',
  modelBytes:423092,changeBytes:428273,unchanged:133,
  unchangedHash:'bd09d5223be1a5ae087aca0816057ff7cd9498c1a4d05c412f2c6260fbffb826',checkedLinks:5
};
export const versions={stock:current,trial:{...moving,game:current.game,files:moving.trialFiles}};
export async function packages(root){
  const pair=await compile(root);
  eq([pair.summary,pair.base.summary,sha(pair.iwer),hash(pair.rows)],[moving,current,driver,moving.manifest]);
  return {stock:pair.base,trial:{...pair,summary:versions.trial}};
}
let cache;
export function program(mode){
  if(!cache){
    const all=plans();eq(hash(all),seal);
    cache=new Map(order.map((m,i)=>{
      const p=schedule(m);
      eq([hash([...p.rows,...p.extra]),sha(p.code)],[all[i].commands,all[i].program]);
      return [m,p];
    }));
  }
  assert(cache.has(mode));return cache.get(mode);
}
export function groups(set){
  const stages={trial:['trial',['turn']],stock:['stock',['turn']],
    paths:['trial',['slow','soft']],control:['stock',['slow','soft']]};
  const names={pair:['trial','stock'],both:['trial','stock','paths','control'],
    walk:['trial','stock','paths'],routes:['paths','control']};
  const which=names[set]??[set];
  return which.map(key=>{assert(Object.hasOwn(stages,key));return [key,...stages[key]];});
}
function dir(prefix,key){
  const d=resolve(prefix+'-'+key);
  eq(dirname(d),realpathSync('out/work'));return d;
}
function room(){
  const {bsize,bavail}=statfsSync('.');
  const k=bsize*bavail/1024;
  assert(k>2125824,'insufficient XR reserve: '+k);return k;
}
export async function collect(prefix,set,root=null){
  const stages=groups(set),visits={},stored={},atlas=new Map(),seen={stock:{},trial:{}};
  const builds=root?await packages(root):null;
  let failure;
  if(root){
    for(const [key] of stages)assert(!existsSync(dir(prefix,key)));
    for(const [key,which,modes] of stages){
      const take=[];
      try{
        console.log('Visit',key,modes,room(),'KiB free');
        await compare(root,dir(prefix,key),modes,()=>builds[which],program,async v=>{
          const p=program(v.mode);
          eq([v.summary,v.log.length,v.program,v.commands,v.iwer,v.eye],
            [versions[which],p.rows.length+p.extra.length,p.program,p.commands,driver,640]);
          assert(v.card.includes('SwiftShader'));
          take.push(v);
        });
        eq(take.map(x=>x.mode),modes);
        visits[key]=take;
      }catch(e){failure=e;break;}
    }
  }
  // Finish the browser work before committing any pixels to disk. Every
  // image has an independent GL readback, even if two images were equal.
  for(const [key,which,modes] of stages){
    if(root&&!visits[key])break;
    const d=dir(prefix,key);
    if(root)await save(d,visits[key],atlas);
    const {result,store}=await restoreBatch(d,{current:versions[which],order,schedule:program,dictionary:atlas});
    eq(Object.keys(result),modes);stored[key]=store;
    for(const [mode,item] of Object.entries(result)){
      const {v,observations}=item;
      assert(!seen[which][mode]);seen[which][mode]=item;
      if(root){
        eq(hash(visits[key].find(x=>x.mode===mode)),hash(v));
        network(v,builds[which]);
      }
      for(const {s,b} of observations)for(const f of s.frames){
        const rgb=b[f.mode];eq(sha(rgb),f.rgb);
        if(atlas.has(f.rgb))assert(atlas.get(f.rgb).equals(rgb));
        else atlas.set(f.rgb,rgb);
      }
    }
    console.log('Restored',key,hash(store),JSON.stringify(store));
  }
  if(failure)throw failure;
  return {...seen,stored,unique:atlas.size};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);
  assert(['run','read'].includes(op));const root=op==='run'?args.shift():null;
  eq(args.length,2);sharp.cache(false);sharp.concurrency(1);
  const {stored,unique}=await collect(...args,root);
  console.log('Archive set',hash(stored),unique,'unique stereo images');
}
