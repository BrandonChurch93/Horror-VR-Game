// R708. Each outcome is played from the title. A dictionary may remove
// matching bytes from storage, never a draw or readback from the visit.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {candidate,current} from './sunrise-build.mjs';
import {program,visit as race} from './breakaway-run.mjs';
import {prior,visit as controlVisit} from './daylight-run.mjs';
import {control} from './daylight-check.mjs';
import {program as dawn} from './sunrise-head.mjs';
import {dictionary} from './latched-run.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
const eq=assert.deepStrictEqual;
const inputs=v=>[v.version,v.card,v.iwer,v.query,v.eye];
export async function visit(mode,record,schedule,reference){
  assert(['rush','beat','hold'].includes(mode));
  const dir='out/work/sunrise555-'+mode,dict=dictionary(reference);
  const p=schedule(mode);
  eq([sha(p.code),hash([...p.rows,...p.extra])],[p.program,p.commands]);
  let sum;
  if(record){
    await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],candidate,schedule,async v=>{
      eq([v.mode,v.summary],[mode,current]);assert(v.card.includes('SwiftShader'));
      eq(inputs(v),inputs(reference.v));
      await save(dir,[v],dict);sum=hash(v);
    });
  }
  const {store,result}=await restoreBatch(dir,{order:[mode],current,schedule,dictionary:dict});
  const data=result[mode];
  if(record)eq(hash(data.v),sum);
  eq(inputs(data.v),inputs(reference.v));
  return {...data,store};
}
export async function early(record=false){
  const ref=await race('rush');eq(hash(ref.store),prior.rush);
  const fresh=await visit('rush',record,program,ref),v=fresh.v;
  const identical=['first','log','beats','shots','cameras','interruption','final','nextBeats','commands','program'];
  for(const field of identical)eq(hash(v[field]),hash(ref.v[field]),field);
  eq([v.interruption.step,v.interruption.result.caughtBy,v.final.night,v.final.seed],[43156,'listener',2,10]);
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  return fresh;
}
// The retained recording supplies storage duplicates, not game state.
// Reconstruct the winning archive first so the loss can use that same
// immutable dictionary when reopened on its own.
export async function nights(mode,record=false){
  assert(['beat','hold'].includes(mode));
  const before=await controlVisit('before');eq(hash(before.store),control);
  const beat=await visit('beat',record&&mode==='beat',dawn,before);
  const group=mode==='beat'?beat:await visit('hold',record,dawn,beat);
  return {group,before,beat};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,id]=process.argv.slice(2);
  assert(['read','run'].includes(op));
  const {store,v}=id==='rush'?await early(op==='run'):(await nights(id,op==='run')).group;
  console.log(id==='rush'?'Listener':'Sunrise',hash(store),JSON.stringify(store),v.interruption.step,v.log.at(-1).game.steps);
}
