// R670. One package, unchanged from the accepted shrine-grip build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,programs as prior} from './jamb-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,tests} from './fuse-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='b8268c2bc1879a7edb16addc6bdd0843294af5fec57dbd2602d9339e951502af';
export async function cloud(w,measure){
  const dir=x=>join(w,'fuse517-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'fuse517');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  const {pairs}=await import('./fuse-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'jamb515-stage'),dest=join(w,'fuse517-stage'),soft=join(w,'fuse517-control');
  const expected=identity(w),build=x=>openPackage(x,expected);
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(read(join(w,'jamb515-cloud','receipt.json'))),'4b7e20867f04b1d998b2dc92643a7cd061536da1d05e05243c69f7ddfdef1bd5');
  const test=plans();
  eq(sha(JSON.stringify(test)+'\n'),programs);
  if(op==='software')await compare(prev,soft,tests,build,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(build(dest).summary,expected);
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./fuse-check.mjs');
    await software([[soft,expected]],tests,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Fuse readings',receipt,hash(stats),JSON.stringify({totals,pairs}));
  }
}
