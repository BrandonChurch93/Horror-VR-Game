import { buildPedalBin } from './pedal-bin.js';
import { buildHandDryer } from './hand-dryer.js';

import { animateKnock } from './knock.js';

export function buildRestrooms(parent,bin,dryer,room,wall,bearing,bodyRadius){
  const east=Math.max(...room.rects.map(r=>r[2]))-wall;
  const waste=buildPedalBin(parent,bin,bearing,bodyRadius);
  const fan=buildHandDryer(parent,dryer,east-.16);
  const a=animateKnock(waste,bin.i),b=animateKnock(fan,dryer.i);
  return {
    tall:waste.tall,
    reset(){a.reset();b.reset();},
    step(knocks){a.step(knocks);b.step(knocks);},
    show(alpha){a.show(alpha);b.show(alpha);},
    state:()=>({bin:waste.state(),dryer:fan.state()}),
  };
}
