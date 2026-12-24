// R659. Reopen the installed side of the paired R658 archive. No old
// entry point, saved-session state or game patch in the new stage.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity,openPackage,programs as prior} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule} from './relay-office-live.mjs';
export {identity};
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export const programs='b00cff88ac8625384e4681e58cacad042c3e5b5b4325846adef2f5854a994df8';
export const cases=[
  'restart:17761:17821:17913:17926:17955:17971:17986:18165:21031:21256:21496:21542:21601:21602:21661:21722',
  'shallow:21031:21496:21601:21661:21722',
  'trolley:20326:20595:20596','sprint:9584:9631'
];
export const packageOf=base=>openPackage(base,identity(join(base,'..')));
export async function cloud(w,measure){
  const dir=x=>join(w,'relay506-'+x);
  eq(sha(read(join(dir('stage'),'tests.json'))),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'relay506');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs}=out.totals,all=Object.values(plans().cases);
  eq([logs,packets,shots],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0)]);
  const {pairs}=await import('./relay-office-check.mjs');
  out.pairs=pairs(out.visits);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'shroud505-stage'),dest=join(w,'relay506-stage'),soft=join(w,'relay506-control');
  eq(sha(read(join(prev,'tests.json'))),prior);
  eq(sha(JSON.stringify(plans())+'\n'),programs);
  if(op==='software')await compare(prev,soft,cases,packageOf,schedule);
  else if(op==='stage'){
    await stage(prev,dest,prev,packageOf,null,plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./relay-office-check.mjs');
    await software([[soft,identity(w)]],cases,schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats}=await cloud(w);console.log('Relay readings',receipt,hash(stats));
  }
}
