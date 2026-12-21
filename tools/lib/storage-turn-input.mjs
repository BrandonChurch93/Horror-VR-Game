// R542. Turn left while running east, then south, then east again.
// This is a prewritten sequence of controller and headset readings, not
// feedback from the body or the Listener. The rig still faces east.
import assert from 'node:assert/strict';

export const start=7770,interval=6,increment=10,extent=150;
export const samples=[7710,7800,7818,7836,7845,7855,7860,7875,7882,7890,7900,7901,7902,7904,7905];
export const controls=[7818,7836,7845,7855,7860,7875,7882,7890,7900,7901,7902,7904,7905];

// k is the number of completed steps, not the index of the next picture.
export function steer(k,j){
  assert(Number.isInteger(k)&&Number.isInteger(j)&&j>=0&&j<3);
  const turn=Math.max(0,Math.floor((k-start)/interval)+1);
  const look=Math.min(extent,increment*turn),a=look*Math.PI/180;
  const s=Math.sin(a),c=Math.cos(a);
  const move=(j===1?[c,s]:[s,-c]).map(x=>Math.abs(x)<1e-12?0:x);
  // The game's dead band applies to each component, not the stick radius.
  assert(move.every(x=>!x||Math.abs(x)>.15)&&Math.abs(Math.hypot(...move)-1)<1e-9);
  return {look,move,next:look===extent?Infinity:start+turn*interval};
}
