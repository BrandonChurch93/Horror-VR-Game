// R667. Retain the last tested shrine package as the comparison.
// Only two entry points differ. All 133 other files must match exactly.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery,manifest} from './threshold-id.mjs';
import {compile,oldManifest} from './threshold-build.mjs';
import {identity as prior,packageOf} from './stoop-run.mjs';
import {programs as last} from './shrine-run.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,schedule,plans,software as samples} from './threshold-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='967e3cd7ab2fe9bb6b3b743a766753a1cd0d34c305e895bf33740924b62c3547';
export {manifest};
export function identity(w){
  const s=JSON.parse(read(join(w,'trial514.package')));
  eq([s.game,s.tree,s.files,s.manifest,prior(w).manifest],[game,delivery.expectedTree,135,manifest,oldManifest]);
  return s;
}
async function build(r){
  const b=await compile(r);
  eq(b.summary,identity(join(r,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=name=>join(w,'threshold514-'+name);
  const raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'threshold514',prior(w));
  const {visits,totals}=out,tests=Object.values(JSON.parse(raw).cases);
  eq(Object.keys(visits),order);eq(totals.drift,0);
  eq([totals.logs,totals.packets,totals.shots],
    [tests.length,tests.reduce((n,p)=>n+p.packets,0),tests.reduce((n,p)=>n+p.marks.length,0)]);
  const {paired}=await import('./threshold-check.mjs');
  out.pairs=paired(visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'shrine513-stage'),dest=join(w,'threshold514-stage');
  const root=join(w,'trial514'),soft=join(w,'threshold514-control');
  eq(sha(read(join(prev,'tests.json'))),last);
  eq(sha(read(join(w,'shrine513-cloud/receipt.json'))),'077dcac13654a1738596df3900369f9c83ba7343ec1e63afd0ba9b695717f935');
  if(op==='software')await compare(root,soft,samples,build,schedule);
  else if(op==='stage'){
    const suite=plans();
    eq(sha(JSON.stringify(suite)+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,build,prior(w),()=>suite);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./threshold-check.mjs');
    await software([[soft,identity(w)]],samples,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Threshold readings',receipt,hash(stats),JSON.stringify({pairs,totals}));
  }
}
