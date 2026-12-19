// The ordinary QA 12 path. Three clock domains: body ticks, rule
// batches and rendered pictures. Do not count a skipped draw as a view.
import assert from 'node:assert/strict';
import {reference,keySteps,per} from './catch-routes.mjs';
import {contact} from './catch-review.mjs';

export const seed=7,hit=contact('lamp'),modes=['flat','desktop','stereo'];
export const {meta,trace,seq}=reference(seed);
const {plan:{moves:legs,at,look,arrive},body:stop}=meta;
const moves=legs.map(([from,to,x,z,pace])=>{
  assert(!!x!==!!z&&pace==='walk'&&Math.abs(x+z)===1);
  return {from,to,axes:[-z||0,x||0]}; // XR head faces west: right is north
});
export const p={seed,moves,arrive,at,yaw:look[0][2],pitch:look[0][4],stop};
assert.deepEqual([at,seed,meta.who,meta.room,arrive,stop,meta.caught,meta.batches,hit],
  [[9,3.2],7,'lamp','dock',1656,3391,56.5,227,27]);
export function schedule(xr){
  const cut=keySteps.cut+Number(xr);
  const shots=[-2*per,-per,16,hit,60,cut];
  const offsets=[-2*per,-per,-1,0,3,6,9,12,16,20,23,24,25,26,hit,28,36,42,53,60,72,83,
    ...(xr?[84]:[]),cut,keySteps.return-1,keySteps.return];
  return {cut,shots,offsets};
}
