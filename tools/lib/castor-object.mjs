// The original comparison harness shares the shipping geometry and roll.
import { hz } from './listener-walk.mjs';
import { pose } from '../../src/game/tool-trolley.js';
export { trolley, duration, transfer, roll, pose } from '../../src/game/tool-trolley.js';

// Read the FIRST bump only. Do not animate from the nearest player,
// from an audio buffer, or from the number of times this was drawn.
export function when({session,b},alpha=0){
  const first=session.story.find(e=>e.type==='bump'&&e.what==='N6');
  if(!first)return null;
  return Math.max(0,b.steps-1-first.t*hz+alpha);
}

// Wrap just one draw. The stock copy is back in its own slot before the
// next game step, including on a throwing inspector or an early catch.
export function instead(q,mesh,inspect){
  const {pool:{api},things}=q,copy=api.copyAt('N6');
  if(!copy.shown||copy.kind!=='clang'||copy.room!=='workshop'||mesh.parent)
    throw Error('Unexpected Workshop drawing');
  const age=when(q);
  if((age===null)!==(copy.turn[2]===0))throw Error('The stock copy disagrees with the first knock');
  try{
    api.showCopy('N6',false);
    if(api.copyAt('N6').shown)throw Error('Pinned N6');
    things.group.add(mesh);
    return inspect({...q,mesh,stock:copy,age,...pose(mesh,copy.home,age??0)});
  }finally{
    mesh.removeFromParent();
    api.showCopy('N6',true);
  }
}
