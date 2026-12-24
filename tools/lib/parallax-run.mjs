// R664. Use the R663 installed client and its sealed 135 files, not an
// instrumented client. All observer code lives outside that site.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {programs as prior,identity} from './folio-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,sample} from './parallax-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='ef076cc974ccccbc44b6025203049b747872da5eeeb6c4d73adf0a115daad24f';
export const packageOf=root=>openPackage(root,identity(join(root,'..')));
export async function cloud(w,measure){
  const dir=x=>join(w,'parallax511-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'parallax511');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'folio510-stage'),dest=join(w,'parallax511-stage'),soft=join(w,'parallax511-control');
  eq(sha(read(join(prev,'tests.json'))),prior);
  if(op==='software')await compare(prev,soft,[sample],packageOf,schedule);
  else if(op==='stage'){
    const test=plans();
    eq(sha(JSON.stringify(test)+'\n'),programs);
    await stage(prev,dest,prev,packageOf,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./parallax-check.mjs');
    await software([[soft,identity(w)]],[sample],schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,totals}=await cloud(w);
    console.log('Parallax readings',receipt,hash(stats),JSON.stringify(totals));
  }
}
