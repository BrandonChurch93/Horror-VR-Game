// R673. Check the game installed at R672; never use a save for the boiler gap.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,programs as prior} from './chiller-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,tests} from './spill-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='8483a20ef8a88ece7f3eaf39c33db6d3d04a5bdd6740819c592cc4eddc1c6615';
export async function cloud(w,measure){
  const dir=x=>join(w,'spill520-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'spill520');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  const {pairs}=await import('./spill-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'chiller519-stage'),dest=join(w,'spill520-stage'),soft=join(w,'spill520-software');
  const expected=identity(w),build=x=>openPackage(x,expected);
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(read(join(w,'chiller519-cloud','receipt.json'))),'4c2f24e5a0c6987f670243d0cea052ddaf583dda698be94336b0a64a7e30daec');
  const test=plans();
  eq(sha(JSON.stringify(test)+'\n'),programs);
  // Small software readbacks exercise the same controller inputs.
  // Only full, lossless pairs are used for visibility. The independent
  // software run has its own index and never enters the hardware verifier.
  const control=(m,o)=>schedule(m,{...o,eye:144});
  if(op==='software')await compare(prev,soft,tests,build,control);
  else if(op==='panel')await compare(prev,soft,tests.slice(2),build,control);
  else if(op==='stage'){
    await stage(prev,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(build(dest).summary,expected);
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay,pairs}=await import('./spill-check.mjs');
    const visits={};
    await software([[soft,expected]],tests,control,async(v,...args)=>{
      assert(!visits[v.mode]);visits[v.mode]=v;
      return replay(v,...args);
    });
    eq(Object.keys(visits),order.slice(1));
    console.log('Software pairs',JSON.stringify(pairs(visits)));
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Spill readings',receipt,hash(stats),JSON.stringify({totals,pairs}));
  }
}
