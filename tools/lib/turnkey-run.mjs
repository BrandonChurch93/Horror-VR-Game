// R721. Two new runs from the title on the installed package. The
// R714 archive only deduplicates already verified, bit-equal layers.
// AMBER=out/work/amber561 node tools/lib/turnkey-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order,schedule,plans} from './turnkey-live.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {reference} from './quay-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder='out/work/turnkey568';
export async function open(dir=folder,ref=null){
  const {dictionary}=ref??await reference();
  const a=await restoreBatch(dir,{order,current,schedule,dictionary});
  eq(Object.keys(a.result),order);
  for(const mode of order)for(const {b} of a.result[mode].observations){
    assert(b.live.equals(b.held)&&b.live.equals(b.again),mode+' stopped draw drift');
  }
  return a;
}
export async function capture(dir=folder){
  const visits=[],tapes=plans();
  eq(hash(tapes),'bd4e95b54db459b15e6afcd0e287a6c80c8ad995313c80821486dd811e2f0c21');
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
  console.log('Turnkey',hash(store),JSON.stringify(store));
}
