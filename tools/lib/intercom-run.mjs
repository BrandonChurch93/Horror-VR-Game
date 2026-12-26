// R718. Three new runs from the title on the installed package. The
// R714 archive only deduplicates already verified, bit-equal layers.
// AMBER=out/work/amber561 node tools/lib/intercom-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order,schedule,plans} from './intercom-live.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {reference} from './quay-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/intercom565';
export async function open(dir=folder,ref=null){
  const {dictionary}=ref??await reference();
  const a=await restoreBatch(dir,{order,current,schedule,dictionary});
  eq(Object.keys(a.result),order);
  return a;
}
export async function capture(dir=folder){
  const visits=[],tapes=plans();
  eq(hash(tapes),'bcd4eb0b4d4e26f179d94026fff5432b14223a03c9643bdaafea166b18823103');
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=tapes.cases[v.mode];
    eq([v.summary,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,p.commands,p.program,p.packets,p.marks]);
    assert(v.card.includes('SwiftShader'));
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  const ref=await reference();
  await save(dir,visits,ref.dictionary);
  const sets=await open(dir,ref);
  for(const v of visits)eq(hash(sets.result[v.mode].v),hash(v));
  return sets;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir=folder,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {store}=op==='run'?await capture(dir):await open(dir);
  console.log('Intercom',hash(store),JSON.stringify(store));
}
