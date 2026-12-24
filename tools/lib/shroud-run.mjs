// R658. The stock package is archived by R657. Verify every byte at
// opening and again when the paired installation is sealed for the T4.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './shroud-id.mjs';
import {compile,compare as match,oldManifest} from './shroud-build.mjs';
import {identity as prior} from './impact-run.mjs';
import {media} from './static-night-package.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './shroud-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='87c6617009fe66486925d59ad5231b30357042d2a73faf2c68385af63e827b03';
export const cases=['early:8579:8581:8606:8611','hide:8564:8579:8580:8656:9166:9436'];
export function identity(w){
  const rec=JSON.parse(read(join(w,'trial505.package')));
  eq([rec.game,rec.tree,rec.files,rec.manifest,prior(w).manifest],
    [game,delivery.expectedTree,135,'74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c',oldManifest]);
  return rec;
}
export function packageOf(base){
  return openPackage(base,prior(join(base,'..')));
}
// R659 also reads the installed side of the R658 pair. Require a pinned
// identity from the caller; never trust the archive to vouch for itself.
export function openPackage(base,expected){
  const {rows,summary}=JSON.parse(read(join(base,'site.json'))).game;
  eq(summary,expected);eq([hash(rows),rows.length],[expected.manifest,135]);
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
  const dir=p=>join(w,'shroud505-'+p);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const result=await verify(dir('stage'),dir('cloud'),measure,identity(w),'shroud505',prior(w));
  const {visits,totals}=result;
  eq(Object.keys(visits),order);
  const {comparisons}=await import('./shroud-check.mjs');
  result.pairs=comparisons(visits);
  console.log('Compared pairs',result.pairs.length,hash(result.pairs));
  const tests=Object.values(JSON.parse(read(join(dir('stage'),'tests.json'))).cases);
  eq([totals.logs,totals.drift,totals.packets,totals.shots],
     [tests.length,0,tests.reduce((s,x)=>s+x.packets,0),tests.reduce((s,x)=>s+x.marks.length,0)]);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq(args,[]);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  const dir=p=>join(w,p),root=dir('trial505'),prev=dir('refuge504-stage'),dest=dir('shroud505-stage');
  const stock=dir('shroud505-base'),trial=dir('shroud505-live');
  if(op==='base')await compare(prev,stock,cases,packageOf,schedule);
  else if(op==='software')await compare(root,trial,cases,build,schedule);
  else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,async root=>{
      const b=await build(root);console.log('Unchanged 133 files',await match(dir('trial500'),b));return b;
    },prior(w),plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./shroud-check.mjs');
    await software([[stock,prior(w)],[trial,identity(w)]],cases);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Shroud readings',receipt,hash(stats));
  }
}
