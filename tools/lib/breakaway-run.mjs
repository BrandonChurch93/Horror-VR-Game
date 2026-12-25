// R706. GAME_ROOT=out/work/trial548 node tools/lib/breakaway-run.mjs run rush
// Repeat with beat, separately. Reopen with read. Only the independent
// title-to-locker recording supplies exact storage duplicates.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {route,order} from './breakaway-route.mjs';
import {observe} from './homeward-live.mjs';
import {program as old} from './homeward-run.mjs';
import {program as early,dictionary,previous} from './latched-run.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {candidate,current} from './unveil-build.mjs';
const eq=assert.deepStrictEqual;
export const folder=mode=>'out/work/breakaway553-'+mode;
export function schedule(mode){
  const tape=route(mode),p=observe(tape,mode,tape.marks);
  eq([p.mode,p.enemy,p.seed,p.fifth,p.caught,p.last],[mode,2,9,'H22',mode==='rush',tape.last]);
  eq(p.commands,hash([...p.rows,...p.extra]));eq(p.program,sha(p.code));
  return p;
}
const pins={
  rush:['cf0cc30fb15c0eec5cc020f10b8522a9d8f9d3edd07a37e4fd8e916ff09493fa',
    '04feddd413c69f8dce1c1ff524192d21988fb4fa8f16ab7764bcb6158b714782'],
  beat:['6da16e139a1564d8542c26f6e6cfa2fb8291d6bcc09f2d3ee25871ce4855aad6',
    '9cad1002ad81b4068f8b48ff09fa5f0683f603c33f422221253d3357d0d51562']
};
export function program(mode){
  const p=schedule(mode);
  eq([p.commands,p.program],pins[mode]);return p;
}
export async function visit(mode,record=false,base=null){
  assert(order.includes(mode));
  const dir=folder(mode),q=base??await previous(),dict=dictionary(q);
  let sum;
  if(record){
    await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],candidate,program,async v=>{
      eq([v.mode,v.summary],[mode,current]);assert(v.card.includes('SwiftShader'));
      const input=t=>[t.version,t.card,t.iwer,t.query,t.eye];
      eq(input(v),input(q.v));
      await save(dir,[v],dict);sum=hash(v);
    });
  }
  const {store,result}=await restoreBatch(dir,{order:[mode],current,schedule:program,dictionary:dict});
  const data=result[mode];
  if(record)eq(hash(data.v),sum);
  return {...data,store};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...names]=process.argv.slice(2);
  assert(['pins','run','read'].includes(op));
  if(op==='pins'){
    for(const mode of ['dark','lit','locker'])old(mode);
    early();
    for(const mode of order){
      const p=schedule(mode);
      console.log('Tape',mode,p.rows.length,p.extra.length,p.marks.length,JSON.stringify([p.commands,p.program]));
    }
  }else{
    if(op==='run')eq(names.length,1);
    for(const mode of names.length?names:order){
      const {store}=await visit(mode,op==='run');
      console.log('Breakaway',mode,hash(store),JSON.stringify(store));
    }
  }
}
