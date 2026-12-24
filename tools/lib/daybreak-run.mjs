// R662. Use the installed game without rebuilding it, including the right
// flashlight and the same emulated hands. Every visit begins at the title.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {programs as prior} from './glass-run.mjs';
import {identity,packageOf} from './portico-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule} from './daybreak-live.mjs';

const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='0707332311fe6dc685cb01f4a712bd902558f17c1002ef0980f3b0726c7c6329';
export const cases=[
  'run:41073:41103:41149:41299:41356:41446:41475:41476',
  'near:41073:41103:41149:41551:41611:42325:42385:42841:42960:42961',
  'bull:41073:41103:41149:41551:41611:42325:42469:42529:42961:43126:43185:43186'
];
export async function cloud(w,measure){
  const dir=x=>join(w,'daybreak509-'+x);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'daybreak509');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs}=out.totals,all=Object.values(plans().cases);
  eq([logs,packets,shots],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0)]);
  const {pairs}=await import('./daybreak-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'glass507-stage'),dest=join(w,'daybreak509-stage');
  const soft=join(w,'daybreak509-control');
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./daybreak-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs}=await cloud(w);
    console.log('Daybreak readings',receipt,hash(stats),JSON.stringify(pairs));
  }
}
