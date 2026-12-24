// R661. Reopen the installed side of the paired R660 archive. No old
// entry point, saved-session state or game patch in the new stage.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,programs as prior} from './glass-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule} from './portico-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='a5e522d9a63da49bfb8b6d117b8b514787a2f64e8c0969190acb19cadd435a6f';
export const cases=[
  'secure:26835:32161:32221:37024:37081:39793:40831:40920:40936:41024:41025:41056:41073:41103:41149',
  'dash:32161:32221:32344:32401:32689:32790:32791',
  'quiet:32161:32221:33433:34636:34665:34666'
];
export const packageOf=base=>openPackage(base,identity(join(base,'..')));
export async function cloud(w,measure){
  const dir=x=>join(w,'portico508-'+x);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'portico508');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs}=out.totals,all=Object.values(plans().cases);
  eq([logs,packets,shots],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0)]);
  const {pairs}=await import('./portico-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'glass507-stage'),dest=join(w,'portico508-stage'),soft=join(w,'portico508-control');
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./portico-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Portico readings',receipt,hash(stats));
  }
}
