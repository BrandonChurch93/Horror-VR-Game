// R652. The stock package is archived by R651. Verify every byte at
// opening and again when the paired installation is sealed for the T4.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './drape-id.mjs';
import {compile,compare as match,oldManifest} from './drape-build.mjs';
import {identity as prior} from './coat-run.mjs';
import {media} from './static-night-package.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './drape-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='670b2e99ec4f694dac912a9fddebc8c2df921dafe377ecdb87169e9b71087441';
export const cases=['flight:2665:2679:2716', 'rightNear:2670:2684:2910',
  'releaseLeft:2678:2679:2702','releaseRight:2683:2684:2707'];
export function identity(w){
  const rec=JSON.parse(read(join(w,'trial499.package')));
  eq([rec.game,rec.tree,rec.files,rec.manifest,prior(w).manifest],
    [game,delivery.expectedTree,135,'3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af',oldManifest]);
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
  const dir=p=>join(w,'drape499-'+p);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const result=await verify(dir('stage'),dir('cloud'),measure,identity(w),'drape499',prior(w));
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
  const dir=p=>join(w,p),root=dir('trial499'),prev=dir('coat498-stage'),dest=dir('drape499-stage');
  const stock=dir('drape499-base'),trial=dir('drape499-live');
  if(op==='base')await compare(prev,stock,cases,packageOf,schedule);
  else if(op==='software')await compare(root,trial,cases,build,schedule);
  else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,async root=>{
      const b=await build(root);console.log('Unchanged 133 files',await match(dir('trial498'),b));return b;
    },prior(w),plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./drape-check.mjs');
    await software([[stock,prior(w)],[trial,identity(w)]],cases);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Drape readings',receipt,hash(stats));
  }
}
