// R700. DIORAMA=out/work/diorama532 node tools/lib/parting-run.mjs run|read [near|passed|clear ...]
// Each visit has an independently recoverable archive: no frame from
// another run supplies any bytes to this one.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {order} from './parting-route.mjs';
import {schedule} from './parting-live.mjs';
import {compare} from './valve-glance-stage.mjs';
import {current,candidate} from './aperture-build.mjs';
import {save,restoreBatch} from './diorama-run.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const folder=mode=>'out/work/parting547-'+mode;
const pins={
  near:['a45d2506792f74e36693eaaaa85f1e7d9253cc971613c8cb0b34fe1333844f0a',
    '35ef4d346cacb9cc55e79cac6ddd532a7f4989b3c10497653b5eb28d6a2843a7'],
  passed:['70f452e505c87e46713a1976bc1fd464433ede305b44f4579876a073cabe4706',
    'e3c7fb917205b77198c532f8ce06d4b34427026b17b927243688e6da817b3c51'],
  clear:['441e7f3a8e2292cdf4fa455874771ed10299faaaf99dc328084d18a6b275e3f0',
    'c98e074df18e6312da4fd4a52d6f1aea07e93cad3061c10a8d44141ee8614fd1']
};
export function program(mode){
  assert(order.includes(mode));
  const p=schedule(mode);
  eq([p.commands,p.program],pins[mode]);
  eq([hash(p.rows),sha(p.code)],pins[mode]);
  return p;
}
export async function read(mode,dir=folder(mode)){
  const {store,result}=await restoreBatch(dir,{order:[mode],current,schedule:program});
  return {...result[mode],store};
}
async function capture(mode){
  const dir=folder(mode);
  let visit;
  await compare(process.cwd(),dir,[mode],candidate,program,async v=>{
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
    console.log('Parting',mode,hash(store),JSON.stringify(store));
  }
}
