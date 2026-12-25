// Each capture is complete on its own. No file references to earlier
// visits, no checkpoints and no network other than the local game.
// node tools/lib/transom-run.mjs run|read early|wait|run [fresh folder]
// node tools/lib/transom-run.mjs run|read level [fresh folder]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {candidate,current} from './sill-build.mjs';
import {compare} from './valve-glance-stage.mjs';
import {schedule,levelSchedule,visits} from './transom-live.mjs';
const eq=assert.deepStrictEqual;
export const folder=k=>'out/work/transom542-'+k;
const plan=id=>id==='level'?['run',levelSchedule]:[id,schedule];
export async function open(id,dir=folder(id)){
  const [k,make]=plan(id);
  assert(visits.includes(k));
  const {result,store}=await restoreBatch(dir,{order:[k],current,schedule:make});
  eq(Object.keys(result),[k]);
  return {...result[k],store};
}
async function capture(id,dir){
  const [k,make]=plan(id),p=make(k);
  console.log('Playing',p.commands,'on',current.game,'to',p.last);
  await compare(process.cwd(),dir,[k],candidate,make,async(v,root)=>{
    eq([v.summary,v.mode,v.commands,v.program,v.log.length,v.shots.map(s=>s.step)],
      [current,k,p.commands,p.program,p.rows.length+(p.ages?.length??0),p.marks]);
    assert(v.card.includes('SwiftShader'));
    await save(root,[v]);
    const a=await open(id,root);eq(hash(a.v),hash(v));
    console.log('Verified',hash(a.store),JSON.stringify(a.store));
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,k,dir=folder(k),...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);assert(visits.includes(k)||k==='level');
  if(op==='run')await capture(k,dir);
  else{eq(op,'read');const {store}=await open(k,dir);console.log('Restored',hash(store),JSON.stringify(store));}
}
