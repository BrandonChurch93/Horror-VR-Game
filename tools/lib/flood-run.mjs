// R656. Verify the real installed build, not a separate test build.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,packageOf} from './slip-run.mjs';
import {programs as previous} from './veil-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './flood-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='54816f976ee7d117648efd064385021a32d43935a3301d64b0e97c24e2391200';
export const cases=['walk:4729:6381:7156:7336:7501:7516:7637:7833',
  'run:4729:6382:6746:6766','back:6736:6746:6761:6766','palm:7156:7336:7516:7637:7833'];
export async function cloud(w,measure){
  const src=join(w,'flood503-stage');
  eq(sha(read(join(src,'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(src,join(w,'flood503-cloud'),measure,identity(w),'flood503');
  eq(Object.keys(out.visits),order);
  const {logs,packets,shots}=out.totals;
  const all=Object.values(plans().cases);
  eq([logs,packets,shots],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0)]);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'veil502-stage'),dest=join(w,'flood503-stage'),soft=join(w,'flood503-control');
  eq(sha(read(join(prev,'tests.json'))),previous);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(read(join(dest,'site.json')),read(join(prev,'site.json')));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./flood-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Flood readings',receipt,hash(stats));
  }
}
