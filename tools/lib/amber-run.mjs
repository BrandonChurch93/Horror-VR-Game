// R714. Both moving-eye recordings of the accepted game on the same
// renderer. Never substitute another session's bytes or a still for play.
// node tools/lib/amber-run.mjs run|read out/work/NEW
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {current,candidate} from './sunrise-build.mjs';
import {order} from './amber-route.mjs';
import {schedule,plans} from './amber-live.mjs';
import {hash} from './listener-walk.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
const eq=assert.deepStrictEqual;
export async function open(dir){
  const a=await restoreBatch(dir,{order,current,schedule});
  eq(Object.keys(a.result),order);
  return a;
}
export async function capture(dir){
  eq(resolve(dir,'..'),resolve('out/work'));
  const doc=plans(),visits=[];
  console.log('Programs',hash(doc));
  await compare(process.cwd(),dir,order,candidate,schedule,async v=>{
    const p=doc.cases[v.mode];
    eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    eq([v.program,v.commands,v.log.length,v.shots.map(s=>s.step)],[p.program,p.commands,p.packets,p.marks]);
    visits.push(v);
  });
  eq(visits.map(v=>v.mode),order);
  // Close the browser before encoding and authenticate each layer
  // against its two independent GL readbacks before sharing any bytes.
  await save(dir,visits);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='run')await capture(dir);
  else eq(op,'read');
  const {store}=await open(dir);
  console.log('Restored',JSON.stringify(store));
}
