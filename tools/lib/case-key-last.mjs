// R499. The model reaches 90 degrees one rules update before the
// job finishes. After one still grip, leave just that update for the
// hand, or let E earn it. Test completed work, not the drawn angle.
// Run from the root of the corrected checkout: node tools/lib/case-key-last.mjs
import assert from 'node:assert/strict';
import {fixture,wrist} from './case-key-hands.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
eq([hz,per,rules.dt],[60,15,.25]);
const proof=[];
for(const counts of [4,5]){
  const f=await fixture();
  const pre=f.start();
  // Hold the pose in five-step packets so the controller and the
  // room both receive new samples within each tick.
  const hand=(ticks,down,degrees=0)=>{
    let q;
    for(let i=0;i<ticks*per;i+=5)q=f.send(wrist(5,degrees,down));
    return q;
  };
  hand(2,true);
  const held=hand(1,false);
  eq([held.work,held.done,held.key],[1.75,-1,18]);
  eq(f.report().paid,[117.5]);
  // A single key-down, then a single key-up. The previous body
  // input is consumed at the start of the next rules interval.
  f.send({n:counts*per,e:true});
  const released=f.send({n:per,e:false});
  const at=hand(2,false);
  // The fixture keeps one events array for the active night. Save the
  // events now, not the length of that live array after a later turn.
  const initial=structuredClone(f.report()),full=counts===5;
  eq([released.work,at.work,at.key,at.held],[1.75+counts*.25,1.75+counts*.25,90,false]);
  eq(initial.paid.length,counts+1);
  eq([initial.takes,initial.lets],[1,1]);
  eq(initial.fixed.length,Number(full));
  assert(full?released.done>=0:released.done===-1);
  for(let i=0;i<6;i++){
    const down=hand(1,true),up=hand(1,false);
    eq([down.held,up.held,up.work,up.done],[!full,false,at.work,at.done]);
  }
  const still=structuredClone(f.report());
  eq([still.degrees,still.takes,still.lets],[90,full?1:7,full?1:7]);
  eq(still.paid,initial.paid);eq(still.fixed,initial.fixed);
  if(!full){
    hand(2,true);
    const low=hand(2,true,9.75);
    eq([low.held,low.work,low.done],[true,2.75,-1]);
    const high=hand(2,true,10.25);
    eq(high.work,3);assert(high.done>at.t);
    hand(1,false,10.25);
  }
  const end=f.report();
  eq([initial.fixed.length,still.fixed.length],[Number(full),Number(full)]);
  eq([end.degrees,end.work,end.paid.length,end.fixed.length],[90,3,6,1]);
  const t=end.paid.at(-1);
  eq(end.fixed,[[t*hz+1,t,'J7']]);
  eq(end.paid.slice(0,counts+1),initial.paid);
  assert(full?t<=released.t:t>at.t);
  const result={counts,prefix:pre.inputs,onRelease:[released.k,released.work,released.done],
    displayed:at.key,still:[still.takes,still.work,still.fixed.length],paid:end.paid,
    fixed:end.fixed[0],inputs:end.inputs};
  console.log('Last count',JSON.stringify(result));
  proof.push(result);
}
eq(proof[0].prefix,proof[1].prefix);
eq(proof[0].paid.slice(0,5),proof[1].paid.slice(0,5));
console.log('Last pair',JSON.stringify({proof,signature:hash(proof)}));
