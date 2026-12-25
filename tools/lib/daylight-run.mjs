// R707. Reuse the earlier images for storage only after fresh readback.
// Run each visit separately, with the same software driver as the races.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {plan} from './daylight-live.mjs';
import {visit as race} from './breakaway-run.mjs';
import {dictionary} from './latched-run.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import * as old from './unveil-build.mjs';
const eq=assert.deepStrictEqual;
export const folder=key=>'out/work/daylight554-'+key;
export const prior={beat:'a878614427264bca93155677a84fc4ee3b6669a5662f7187121468ea1b913ea1',
  rush:'fe10bddbc184bb0dddca7da46970ae7045ce2837a29b9f75a38e3719a8d2704d'};
export async function visit(key,record=false,base=null,proposal=null){
  assert(['before','after','early'].includes(key));
  // A component test is not an installed package. A future integration
  // must supply its own verified compiler and manifest, never the old one.
  if(key!=='before')assert(proposal?.candidate&&proposal.current?.game!==old.game,'no verified trial package');
  const mode=key==='early'?'rush':'beat',dir=folder(key);
  const ref=base??(key==='after'?await visit('before'):await race(mode));
  if(key!=='after')eq(hash(ref.store),prior[mode]);
  const dict=dictionary(ref);
  const build=key==='before'?old:proposal;
  let sum;
  if(record){
    await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],build.candidate,plan,async v=>{
      const inputs=t=>[t.mode,t.version,t.card,t.iwer,t.query,t.eye];
      eq(inputs(v),inputs(ref.v));eq(v.summary,build.current);assert(v.card.includes('SwiftShader'));
      await save(dir,[v],dict);sum=hash(v);
    });
  }
  const {store,result}=await restoreBatch(dir,{order:[mode],current:build.current,schedule:plan,dictionary:dict});
  const data=result[mode];
  if(record)eq(hash(data.v),sum);
  return {...data,store};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,key]=process.argv.slice(2);
  if(op==='pins'){
    for(const mode of ['beat','rush']){
      const p=plan(mode);eq(sha(p.code),p.program);
      console.log(mode,p.rows.length,p.ages.length,p.marks.length,p.commands,p.program);
    }
  }else{
    assert(['read','run'].includes(op));eq(key,'before');
    const {store}=await visit(key,op==='run');
    console.log('Daylight',key,hash(store),JSON.stringify(store));
  }
}
