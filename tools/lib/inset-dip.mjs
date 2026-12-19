// Same 30 simulation steps between the parked grip and letting go,
// but now the emulator supplies a new grip position on every step.
// 150 mm is the reflection of the previous *upward* test. 199 mm
// probes just inside the configured hold distance without changing it.
import {swing} from './arc-path.mjs';

export const lowShots=Object.freeze({low:'low',edge:'edge',centre:'centre',let:'let'});
export function dip(){
  const moves=swing(),i=moves.findIndex(q=>q.tag==='cross');
  const depths=[15,30,45,60,75,90,105,120,135,140,141,142,143,145,150,
    160,175,190,199,180,160,150,140,120,100,80,60,40,20,0];
  const names={15:'low',19:'edge',22:'rise',30:'centre'};
  moves.splice(i,2,...depths.map((v,j)=>{
    const tag=names[j+1]??'dip'+(j+1);
    return {tag,steps:1,down:true,mm:0,photo:Object.hasOwn(lowShots,tag),part:'leaf',rise:-v||0};
  }));
  return moves;
}

// Read what the part thinks about the grip, not just the physical
// squeeze button. Don't append twice when a render reads the same step.
export function observeHold(){
  const d=window.__court,hand=d.hand,list=d.counters=[];
  d.hand=s=>{
    const h=hand(s);
    if(!list.length||list.at(-1).k!==h.k){
      const {takes,lets,far,off,ahead,held}=s.fix.pieces.J9.parts[0];
      d.check([takes,lets,far,off,ahead].every(Number.isFinite),'unavailable handle counters');
      list.push({k:h.k,takes,lets,far,off,ahead,held});
    }
    return h;
  };
}
