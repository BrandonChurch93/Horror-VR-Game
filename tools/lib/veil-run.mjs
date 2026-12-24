// R655. The same installed game, the same 95 moving frames. Stage
// by link, never by changing the earlier package or its receipt.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,packageOf,programs as previous} from './slip-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {plans,schedule,order,history} from './veil-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=p=>{eq(fs.realpathSync(p),resolve(p));return fs.readFileSync(p);};
export const programs='168e7c5bf7c445b057d3b53f2f9164c3cae5adec41cbfdb44e127bc23bef59e1';
export const cases=['sweep:2781:2784:2787:2805:2820:2835:2880:2940:3045:3120',
  'lower:2805:2820:3045:4609','escape:3210:3390:3660:3949:4609'];
export async function cloud(w,measure){
  const dir=join(w,'veil502-stage');
  eq(sha(read(join(dir,'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir,join(w,'veil502-cloud'),measure,identity(w),'veil502');
  eq(Object.keys(out.visits),order);
  const {logs,drift,packets,shots,frames}=out.totals;
  eq([logs,drift,packets,shots,frames],[9,0,1504,95,561+150]);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  const prev=join(w,'slip501-stage'),dest=join(w,'veil502-stage'),soft=join(w,'veil502-live');
  sharp.cache(false);sharp.concurrency(1);
  eq(sha(read(join(prev,'tests.json'))),previous);eq(history,previous);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(read(join(dest,'site.json')),read(join(prev,'site.json')));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./slip-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Veil readings',receipt,hash(stats));
  }
}
