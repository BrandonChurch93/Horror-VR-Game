// R666. No rebuild: both browsers get the same R665 game and IWER bytes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,packageOf,programs as prior} from './stoop-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,sample} from './shrine-live.mjs';

const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='509ccb94170b8df193f78d56b868e898ac19db4fae81bd73859f25c4409d6c43';
export const cases=[sample,'seen:41073:41103:41149:41674:41685:41700:41701:41716:41791:41809:41895:41910:41911'];
export async function cloud(w,measure){
  const dir=x=>join(w,'shrine513-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'shrine513');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  const {pairs}=await import('./shrine-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'stoop512-stage'),dest=join(w,'shrine513-stage'),soft=join(w,'shrine513-control');
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(read(join(w,'stoop512-cloud','receipt.json'))),'b5e6775709acb18bfa49985dcd50c36795aefbd5f08fff0caf737343d2fb2a89');
  const test=plans();
  eq(sha(JSON.stringify(test)+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    assert(read(join(dest,'site.json')).equals(read(join(prev,'site.json'))));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./shrine-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Shrine readings',receipt,hash(stats),JSON.stringify({totals,pairs}));
  }
}
