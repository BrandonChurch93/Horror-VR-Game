// R657. Seal the same installed game as the valve run. Preserve
// the software comparison separately from every T4 readback.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,packageOf} from './slip-run.mjs';
import {programs as previous} from './flood-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './refuge-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='a3762fed04fdeb7e000c792469e9ff3565725d9a15c3bb10f051e1e6fc21d322';
export const cases=['hide:7833:8326:8509:8564:8578:8580:8581:8656:9166:9436',
  'early:8324:8579:8581:8611','sprint:7833:8025:8066:8086','palm:8564:8580:9436','probe:7637'];
export async function cloud(w,measure){
  const src=join(w,'refuge504-stage');
  eq(sha(read(join(src,'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(src,join(w,'refuge504-cloud'),measure,identity(w),'refuge504');
  eq(Object.keys(out.visits),order);
  const {logs,packets,shots}=out.totals;
  const all=Object.values(plans().cases);
  eq([logs,packets,shots],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0)]);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'flood503-stage'),dest=join(w,'refuge504-stage'),soft=join(w,'refuge504-control');
  eq(sha(read(join(prev,'tests.json'))),previous);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(read(join(dest,'site.json')),read(join(prev,'site.json')));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./refuge-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Refuge readings',receipt,hash(stats));
  }
}
