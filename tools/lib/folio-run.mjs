// R663. The old package comes from the same read-only R662 capture.
// Only two entry points differ. All 133 other files must match exactly.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './folio-id.mjs';
import {compile,oldManifest} from './folio-build.mjs';
import {identity as prior,packageOf} from './portico-run.mjs';
import {programs as last} from './daybreak-run.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,schedule,plans,software as samples} from './folio-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='1c0c204821cc52bf03bbeca32407d441de213976ed4bfc557c467c91a8ce3bfa';
export const manifest='5c32dfb2b4ee450c700e95b31aac4d72c7849dd06f6d6d0bab9d5e7a4bb031e9';
export function identity(w){
  const s=JSON.parse(read(join(w,'trial510.package')));
  eq([s.game,s.tree,s.files,s.manifest,prior(w).manifest],[game,delivery.expectedTree,135,manifest,oldManifest]);
  return s;
}
async function build(r){
  const b=await compile(r);
  eq(b.summary,identity(join(r,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=name=>join(w,'folio510-'+name);
  const raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'folio510',prior(w));
  const {visits,totals}=out,tests=Object.values(JSON.parse(raw).cases);
  eq(Object.keys(visits),order);
  eq([totals.logs,totals.packets,totals.shots],
    [tests.length,tests.reduce((n,p)=>n+p.packets,0),tests.reduce((n,p)=>n+p.marks.length,0)]);
  const {paired}=await import('./folio-check.mjs');
  out.pairs=paired(visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'daybreak509-stage'),dest=join(w,'folio510-stage');
  const root=join(w,'trial510'),soft=join(w,'folio510-control');
  eq(sha(read(join(prev,'tests.json'))),last);
  if(op==='software')await compare(root,soft,samples,build,schedule);
  else if(op==='stage'){
    const suite=plans();
    eq(sha(JSON.stringify(suite)+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,build,prior(w),()=>suite);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./folio-check.mjs');
    await software([[soft,identity(w)]],samples,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Folio readings',receipt,hash(stats),JSON.stringify({pairs,totals}));
  }
}
