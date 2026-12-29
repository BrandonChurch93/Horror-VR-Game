import { buildPedalBin } from './pedal-bin.js';
import { buildHandDryer } from './hand-dryer.js';

// A new cooldown stamp means the simulation accepted a noise. The
// meshes consume that decision, never issue a second sound or hunt.
// Advance once per body step and sample the same pose for both eyes.
function animate(model,index){
  let stamp,age,previous,shown;
  function reset(){
    stamp=age=previous=shown=0;
    model.pose(0);
  }
  function step(knocks){
    if(knocks[index]!==stamp){
      stamp=knocks[index];
      age=0;
    }
    previous=age;
    if(stamp&&age<model.duration)age++;
  }
  function show(alpha=1){
    const frame=previous+(age-previous)*alpha;
    if(frame===shown)return;
    shown=frame;
    model.pose(frame);
  }
  reset();
  return {reset,step,show};
}

export function buildRestrooms(parent,bin,dryer,room,wall,bearing,bodyRadius){
  const east=Math.max(...room.rects.map(r=>r[2]))-wall;
  const waste=buildPedalBin(parent,bin,bearing,bodyRadius);
  const fan=buildHandDryer(parent,dryer,east-.16);
  const a=animate(waste,bin.i),b=animate(fan,dryer.i);
  return {
    tall:waste.tall,
    reset(){a.reset();b.reset();},
    step(knocks){a.step(knocks);b.step(knocks);},
    show(alpha){a.show(alpha);b.show(alpha);},
    state:()=>({bin:waste.state(),dryer:fan.state()}),
  };
}
