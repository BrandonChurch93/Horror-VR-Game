// R545. An ordinary walk off the wheel, then ease the left stick, no
// click or neutral. Look right, back down the lane, and forward again.
// A fixed input schedule: no session, creature or body reads.
import assert from 'node:assert/strict';

export const depart=7624,walk=160,ease=depart+walk,watch=12;
export const stops=[8088,8196,8292];
export const marks=[7771,7784,7785,7905,7935,7950,7965,7980,7995,8088,8196,8292];
export const peeks=[8715,8775,8820,8850,8880,8910,8970];
export const masks=[7905,7935,7950,7965,7980,7995,8820,8850,8880];
const turn=7845,back=7995,interval=7,rotations=10,deg=15;
const cuts=[ease,...[turn,back].flatMap(k=>Array.from({length:rotations},(_,i)=>k+i*interval))];
export function control(k,j){
  assert(k>=(j?stops[j-1]:depart)&&k<stops[j]);
  const pace=k<ease?'walk':'sneak',tilt=k<ease?1:.65;
  const ahead=t=>Math.min(rotations,Math.max(0,Math.floor((k-t)/interval)+1));
  const look=-deg*(ahead(turn)-ahead(back)),a=look*Math.PI/180;
  const s=Math.sin(a),c=Math.cos(a);
  const move=(j===1?[c,s]:[s,-c]).map(v=>Math.abs(v)<1e-12?0:v*tilt);
  assert(move.every(x=>!x||Math.abs(x)>.15));
  assert(Math.abs(Math.hypot(...move)-tilt)<1e-9);
  return {pace,look,move,next:cuts.find(t=>t>k)??Infinity};
}
