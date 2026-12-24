// R653. The stock package is archived by R652. Verify every byte at
// opening and again when the paired installation is sealed for the T4.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './impact-id.mjs';
import {compile,compare as match,oldManifest} from './impact-build.mjs';
import {identity as prior} from './drape-run.mjs';
import {media} from './static-night-package.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './impact-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='7304be553cb3ea11b44ecc43f66630af22ff3bd5eb3c7ae9c7cb9e228929bdda';
export const cases=['flight:2679:2715:2716','again:2692:2715:2716'];
export function identity(w){
  const rec=JSON.parse(read(join(w,'trial500.package')));
  eq([rec.game,rec.tree,rec.files,rec.manifest,prior(w).manifest],
    [game,delivery.expectedTree,135,'cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f',oldManifest]);
  return rec;
}
export function packageOf(base){
  const {rows,summary}=JSON.parse(read(join(base,'site.json'))).game;
  eq(summary,prior(join(base,'..')));eq([hash(rows),rows.length],[oldManifest,135]);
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
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=p=>join(w,'impact500-'+p);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const result=await verify(dir('stage'),dir('cloud'),measure,identity(w),'impact500',prior(w));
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
  const dir=p=>join(w,p),root=dir('trial500'),prev=dir('drape499-stage'),dest=dir('impact500-stage');
  const stock=dir('impact500-base'),trial=dir('impact500-live');
  if(op==='base')await compare(prev,stock,cases,packageOf,schedule);
  else if(op==='software')await compare(root,trial,cases,build,schedule);
  else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,async root=>{
      const b=await build(root);console.log('Unchanged 133 files',await match(dir('trial499'),b));return b;
    },prior(w),plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./impact-check.mjs');
    await software([[stock,prior(w)],[trial,identity(w)]],cases);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Impact readings',receipt,hash(stats));
  }
}
