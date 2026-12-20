// R447. Same office, Storage patrol and noisy sprint as the reset test.
// Steps are relative to the first caught pose, not the end of a render.
import assert from 'node:assert/strict';
import {reference,keySteps,hz,hitTime} from './catch-routes.mjs';
import {contact} from './catch-review.mjs';

export const seed=4,hit=contact('listener'),modes=['flat','desktop','stereo'];
// The standard close-up is three ticks AFTER the sound request and
// full extension. Count all three earlier poses in the hold as well.
export const impact=Math.ceil(hz*hitTime('listener'));
assert.deepEqual([impact,hit],[24,27]);
export const {meta,trace,seq}=reference(seed);
const {plan:{moves:legs,at,look,arrive},body:stop}=meta;
const moves=legs.slice(0,-1).map(([from,to,x,z,pace])=>{
  assert(!!x!==!!z&&pace==='walk'&&Math.abs(x+z)===1);
  return {from,to,axes:[-z||0,x||0]};
});
const [from,to,x,z,pace]=legs.at(-1);
assert.deepEqual([from,to,x,z,pace],[3282,3318,1,0,'run']);
assert.deepEqual([at,meta.who,meta.room,moves.at(-1).to,arrive,stop,meta.caught,meta.batches,hit],
  [[25.8,4.9],'listener','storage',1725,1725,3331,55.5,223,27]);
assert.deepEqual(trace.feet[to].slice(1,3),[28.2,4.9]);
// Right is north while looking west. Backwards is east. Do not let
// the dead zone swallow the small rightward component of a tilted run.
export const p={seed,moves,arrive,at,yaw:look[0][2],pitch:look[0][4],stop,
  sprint:{from,to,axes:[0,1]}};
export function schedule(xr){
  const cut=keySteps.cut+Number(xr);
  const offsets=[from-stop,to-stop,-1,...Array.from({length:cut+1},(_,i)=>i),
    keySteps.return-1,keySteps.return];
  const shots=[to-stop,17,20,21,...(xr?[22]:[]),hit,cut-1,cut];
  assert(shots.every(k=>offsets.includes(k)));
  return {cut,shots,offsets};
}

// A second visit to photograph the failures missed by the fixed sample
// schedule. Do not skip any intermediate controller or simulation step.
export function gaps(xr){
  assert.equal(xr,true);
  const normal=schedule(xr),shots=[hit,28,33,65,66,67,normal.cut];
  assert(shots.every(k=>normal.offsets.includes(k)));
  return {...normal,shots};
}
