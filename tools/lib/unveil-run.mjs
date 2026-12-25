// R701. Reuse the R700 observer and controller bytes, not a new route.
// DIORAMA=out/work/diorama532 node tools/lib/unveil-run.mjs run|read [near|passed|clear ...]
// Optional GAME_ROOT names an isolated checkout of the proposed game.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './parting-route.mjs';
import {program,read as previous} from './parting-run.mjs';
import {compare} from './valve-glance-stage.mjs';
import {current,candidate} from './unveil-build.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=mode=>'out/work/unveil548-'+mode;
const pins={
  near:'c5594fbcda4f088b59cd7176b2bde9084b6966ef22087f1a0c3b20a28f5f7af9',
  passed:'829f776b61dcbc24e720bd1affbd253969e665fed5cadbd98dbfe694afac8056',
  clear:'acae10e45c54ed6569625bfada4d9a1e4521adb60513e03b26eb9a33d6573822'
};
async function reference(mode){
  assert(order.includes(mode));
  const before=await previous(mode);eq(hash(before.store),pins[mode]);
  // A dictionary entry is eligible only after decoding the old frame
  // and comparing the NEW independent GPU readback to it byte for byte.
  const dictionary=new Map();
  for(const {s,b} of before.observations)for(const f of s.frames){
    const bytes=b[f.mode];eq(sha(bytes),f.rgb);
    if(dictionary.has(f.rgb))assert(dictionary.get(f.rgb).equals(bytes));
    else dictionary.set(f.rgb,bytes);
  }
  eq(dictionary.size,before.store.unique);
  return {before,dictionary};
}
export async function pair(mode,ref=null){
  const {before,dictionary}=ref??await reference(mode);
  const {store,result}=await restoreBatch(folder(mode),{order:[mode],current,schedule:program,dictionary});
  return {before,after:{...result[mode],store}};
}
async function record(mode){
  const dir=folder(mode);
  let visit,ref;
  await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],candidate,program,async v=>{
    eq(v.mode,mode);eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    ref=await reference(mode);
    const o=ref.before.v;
    eq([v.program,v.commands,v.card,v.version,v.iwer,v.query,v.eye],[o.program,o.commands,o.card,o.version,o.iwer,o.query,o.eye]);
    await save(dir,[v],ref.dictionary);visit=hash(v);
  });
  const group=await pair(mode,ref);
  eq(hash(group.after.v),visit);
  return group;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...which]=process.argv.slice(2);
  assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  for(const mode of which.length?which:order){
    assert(order.includes(mode));
    const {after:{store}}=op==='run'?await record(mode):await pair(mode);
    console.log('Unveil',mode,hash(store),JSON.stringify(store));
  }
}
