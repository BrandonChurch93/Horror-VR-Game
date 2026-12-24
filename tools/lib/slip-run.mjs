// R654. Reuse the live R653 artifact, not a second build with a
// different hash. Re-read all 135 served files and IWER on opening.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,programs as before} from './impact-run.mjs';
import {media} from './static-night-package.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './slip-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='629e7fd2130461a00134e13547df4a35228d36b9be041d27f2f15263a42a2d8d';
export const cases=['escape:2679:2791:3045:3734:3735:3949:4609','hurry:2679:3720:3994:4021',
                    'search:3105:3181','palm:3735:4609'];
export function packageOf(base){
  const {rows,summary}=JSON.parse(read(join(base,'site.json'))).game;
  eq(summary,identity(join(base,'..')));eq([hash(rows),rows.length],[summary.manifest,135]);
  const iwer=read(join(base,'iwer.js')),files=new Map();
  eq(sha(iwer),driver);
  for(const [name,len,h,type] of rows){
    assert(!files.has(name)&&!name.startsWith('/')&&!name.includes('..')&&/^[\w./-]+$/.test(name));
    const b=read(join(base,'site',name));eq([b.length,sha(b),media(name)],[len,h,type],name);
    files.set(name,{b,hash:h,type});
  }
  eq([files.get(summary.asset).hash,files.get('index.html').hash],[summary.js,summary.html]);
  return {files,iwer,summary,rows,site:{asset:summary.asset,clean(){}}};
}

export async function cloud(w,measure){
  const dir=p=>join(w,'slip501-'+p);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const result=await verify(dir('stage'),dir('cloud'),measure,identity(w),'slip501');
  const {visits,totals}=result;
  eq(Object.keys(visits),order);
  const tests=Object.values(plans().cases);
  eq([totals.logs,totals.drift,totals.packets,totals.shots],
     [tests.length,0,tests.reduce((s,x)=>s+x.packets,0),tests.reduce((s,x)=>s+x.marks.length,0)]);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq(args,[]);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'impact500-stage'),dest=join(w,'slip501-stage'),soft=join(w,'slip501-live');
  eq(sha(read(join(prev,'tests.json'))),before);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./slip-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Slip readings',receipt,hash(stats));
  }
}
