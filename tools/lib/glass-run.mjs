// R660. Compare two complete installations from the same recorded title
// start, then play onward with the ordinary controls. No saved games.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game,delivery} from './glass-id.mjs';
import {compile,compare as match,oldManifest} from './glass-build.mjs';
import {identity as prior,packageOf,programs as previous} from './relay-run.mjs';
import {driver} from './valve-glance-live.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {schedule,plans,order} from './glass-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='d5369e93e28c466177b99e8e66f1ae359720112299dae059562389e0c8a19074';
export const cases=[
  'restart:17761:17821:17913:17926:17971:21601:21661:21722',
  'motion:17821:17822:17837:17838:17882',
  'short:22279:26656',
  // Keep the first picture of the recovered feed. Without the 32161
  // comparison, the camera's three-draw throttle expires between the held
  // and restored views at 32221. Never relax the restoration check.
  'locker:22279:26835:32161:32221:32282'
];
export function identity(w){
  const rec=JSON.parse(read(join(w,'trial507.package')));
  eq([rec.game,rec.tree,rec.files,rec.manifest,prior(w).manifest],
    [game,delivery.expectedTree,135,'ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca',oldManifest]);
  return rec;
}
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w,measure){
  const dir=p=>join(w,'glass507-'+p);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const result=await verify(dir('stage'),dir('cloud'),measure,identity(w),'glass507',prior(w));
  const {visits,totals}=result;
  eq(Object.keys(visits),order);
  const tests=Object.values(JSON.parse(read(join(dir('stage'),'tests.json'))).cases);
  eq([totals.logs,totals.packets,totals.shots],
    [tests.length,tests.reduce((s,x)=>s+x.packets,0),tests.reduce((s,x)=>s+x.marks.length,0)]);
  const {comparisons}=await import('./glass-check.mjs');
  result.pairs=comparisons(visits);
  console.log('Compared pairs',hash(result.pairs));
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const dir=p=>join(w,p),root=dir('trial507'),prev=dir('relay506-stage'),dest=dir('glass507-stage');
  const trial=dir('glass507-live');
  eq(sha(read(join(prev,'tests.json'))),previous);
  const locker=dir('glass507-locker');
  if(op==='software')await compare(root,trial,cases.slice(0,3),build,schedule);
  else if(op==='locker')await compare(root,locker,cases.slice(3),build,schedule);
  else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);packageOf(prev);
    await stage(root,dest,prev,async root=>{
      const b=await build(root);console.log('Unchanged 133 files',await match(dir('trial505'),b));return b;
    },prior(w),plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./glass-check.mjs');
    await software([[trial,identity(w)]],cases.slice(0,3),schedule,replay);
    await software([[locker,identity(w)]],cases.slice(3),schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Glass readings',receipt,hash(stats));
  }
}
