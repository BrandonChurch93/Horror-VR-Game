// R672. Identical 133 supporting files, one new entry pair, one night
// from the title per visit. Compare the earlier controller schedules too.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity as prior} from './jamb-run.mjs';
import {programs as oldPrograms} from './flue-run.mjs';
import {compile,oldManifest} from './chiller-build.mjs';
import {game,delivery,manifest} from './chiller-id.mjs';
import {driver} from './valve-glance-live.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,tests} from './chiller-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='ce28aab3595eb14c1a96760c15622142ab7d598f204f26dc42d03f91b85f8981';
export function identity(w){
  const x=JSON.parse(read(join(w,'trial519.package')));
  eq([x.game,x.tree,x.files,x.manifest,prior(w).manifest],[game,delivery.expectedTree,135,manifest,oldManifest]);
  return x;
}
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=x=>join(w,'chiller519-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'chiller519');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  const {pairs}=await import('./chiller-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'flue518-stage'),dest=join(w,'chiller519-stage'),soft=join(w,'chiller519-control');
  const expected=identity(w),root=join(w,'trial519');
  eq(sha(read(join(prev,'tests.json'))),oldPrograms);
  eq(sha(read(join(w,'flue518-cloud','receipt.json'))),'af35c99055bd53d2597785cedb28c73b123b1c12b3cb3c5370baf4f94bab26d3');
  const test=plans();
  eq(sha(JSON.stringify(test)+'\n'),programs);
  if(op==='software')await compare(root,soft,tests,build,schedule);
  else if(op==='stage'){
    openPackage(prev,prior(w));
    await stage(root,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(openPackage(dest,expected).summary,expected);
    const stable=x=>JSON.parse(read(join(x,'site.json'))).game.rows.filter(([k])=>k!=='index.html'&&!k.startsWith('assets/index-'));
    eq(stable(dest).length,133);eq(stable(dest),stable(prev));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./chiller-check.mjs');
    await software([[soft,expected]],tests,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,pairs,totals}=await cloud(w);
    console.log('Chiller readings',receipt,hash(stats),JSON.stringify({totals,pairs}));
  }
}
