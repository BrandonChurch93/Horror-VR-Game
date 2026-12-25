// node tools/lib/recess-run.mjs run|read [out/work/recess543]
// No png or comparison references outside the new recording. Read every
// decoded frame back against the GL probes before accepting the visit.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {candidate,current} from './sill-build.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {order,schedule} from './recess-live.mjs';
import {count,prefix} from './recess-route.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/recess543';
export async function open(dir=folder){
  const group=await restoreBatch(dir,{order,current,schedule});
  eq(Object.keys(group.result),order);
  return group;
}
export function report(v,p,expected=current){
  const frames=displays(v,p,expected,{seed:9,count,tape:prefix});
  return {...frames,...ending(v,p,{seed:9,hide:p.caught?null:'H19'})};
}
async function run(dir){
  const visits=[];
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=schedule(v.mode);
    eq([v.summary,v.commands,v.program,v.log.length],[current,p.commands,p.program,p.rows.length+p.ages.length]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  await save(dir,visits);
  const {result,store}=await open(dir);
  for(const v of visits)eq(hash(result[v.mode].v),hash(v));
  console.log('Restored both controller visits',hash(store),JSON.stringify(store));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(op==='run')await run(dir);
  else{
    eq(op,'read');const {result,store}=await open(dir);
    console.log('Restored',hash(store),JSON.stringify(store));
    for(const mode of order)console.log(mode,JSON.stringify(report(result[mode].v,schedule(mode))));
  }
}
