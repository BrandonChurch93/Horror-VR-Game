// R668. Retain the last tested shrine package as the comparison.
// Only two entry points differ. All 133 other files must match exactly.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery,manifest} from './hinge-id.mjs';
import {compile,oldManifest} from './hinge-build.mjs';
import {openPackage} from './shroud-run.mjs';
import {identity as prior,programs as last} from './threshold-run.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,schedule,plans,software as samples} from './jamb-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='a64297f99ecaa8c412082a531a2bd25b3f2ecd05781b6741101c702bc7670d99';
export {manifest};
export function identity(w){
  const s=JSON.parse(read(join(w,'trial515.package')));
  eq([s.game,s.tree,s.files,s.manifest,prior(w).manifest],[game,delivery.expectedTree,135,manifest,oldManifest]);
  return s;
}
async function build(r){
  const b=await compile(r);
  eq(b.summary,identity(join(r,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=name=>join(w,'jamb515-'+name);
  const raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'jamb515',prior(w));
  const {visits,totals}=out,tests=Object.values(JSON.parse(raw).cases);
  eq(Object.keys(visits),order);eq(totals.drift,0);
  eq([totals.logs,totals.packets,totals.shots],
    [tests.length,tests.reduce((n,p)=>n+p.packets,0),tests.reduce((n,p)=>n+p.marks.length,0)]);
  const {paired}=await import('./jamb-check.mjs');
  out.pairs=paired(visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'threshold514-stage'),dest=join(w,'jamb515-stage');
  const root=join(w,'trial515'),soft=join(w,'jamb515-control');
  eq(sha(read(join(prev,'tests.json'))),last);
  eq(sha(read(join(w,'threshold514-cloud/receipt.json'))),'0bd89190b9f32667a815742a20e867e9917ebcd77a3cd85c6d8f302562855339');
  if(op==='software')await compare(root,soft,samples,build,schedule);
  else if(op==='stage'){
    const suite=plans();
    eq(sha(JSON.stringify(suite)+'\n'),programs);openPackage(prev,prior(w));
    await stage(root,dest,prev,build,prior(w),()=>suite);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./jamb-check.mjs');
    await software([[soft,identity(w)]],samples,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Jamb readings',receipt,hash(stats),JSON.stringify({pairs,totals}));
  }
}
