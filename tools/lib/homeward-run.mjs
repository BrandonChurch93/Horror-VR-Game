// R702. DIORAMA=out/work/diorama532 node tools/lib/homeward-run.mjs run|read [dark|lit|locker ...]
// Each visit has an independently recoverable archive: no frame from
// another run supplies any bytes to this one.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './homeward-route.mjs';
import {schedule} from './homeward-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {current,candidate} from './unveil-build.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=mode=>'out/work/homeward549-'+mode;
const pins={
  dark:['d9ffc2a829571d6f45f4c67194f3b570257f4bd77fbd4f1db3ca2a00a4d6aed5',
    'ba707f04746717cbb2d23e0f1671e655746d0bd5dc78622108483949492b94b2'],
  lit:['0a750e46a32a44ca1821c76af3800f5c548ae158a942e8bb9681d4cacca1addf',
    '6195adfb6a85f952198b06e10b12c1a60e8fa78179db4d9a406c3a08df2b8d5f'],
  locker:['08693670d65fc087be46828b75acd3bbe7336f1b41289cb64c2ba062c162c208',
    '449b8a5c2bb618508f35d6e7b74979f4d81d5add10dfe074cd175dac5db9c3aa']
};
export function program(mode){
  assert(order.includes(mode));
  const p=schedule(mode);
  eq([p.commands,p.program],pins[mode]);
  eq([hash([...p.rows,...p.extra]),sha(p.code)],pins[mode]);
  return p;
}
export async function read(mode,dir=folder(mode)){
  const {store,result}=await restoreBatch(dir,{order:[mode],current,schedule:program});
  return {...result[mode],store};
}
async function capture(mode){
  const dir=folder(mode);
  let visit;
  await compare(process.env.GAME_ROOT||process.cwd(),dir,[mode],candidate,program,async v=>{
    eq(v.mode,mode);eq(v.summary,current);assert(v.card.includes('SwiftShader'));
    await save(dir,[v]);visit=hash(v);
  });
  const group=await read(mode,dir);
  eq(hash(group.v),visit);
  return group;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...which]=process.argv.slice(2);
  assert(['run','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  for(const mode of which.length?which:order){
    assert(order.includes(mode));
    const {store}=op==='run'?await capture(mode):await read(mode);
    console.log('Homeward',mode,hash(store),JSON.stringify(store));
  }
}
