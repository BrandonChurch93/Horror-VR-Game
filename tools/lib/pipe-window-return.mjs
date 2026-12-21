// R550, continued. The walker supplied only the keys after the original
// 3,724 steps in the Great Hall (seed 666), folded as in desktop-keys.
// A real desktop entry turns the view to face out and puts the torch out.
// The walker does neither. The recorded guard looked out at 4.712389 rad,
// not the walker's 2.930717 rad. Correct with ordinary, whole-pixel mouse
// input on exit, NOT by writing a yaw, and use F when back on the floor.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {compact,LOOK} from './desktop-keys.mjs';
const more=[
  [2400,"",0,0],[6,"KeyE",0,0],[51,"",0,0],[8,"",120,0],[1,"KeyW+KeyZ",15,0],
  [3,"KeyW+KeyZ",0,0],[8,"",120,0],[1,"KeyW+KeyZ",111,0],[323,"KeyW+KeyZ",0,0],[5,"",-120,0],
  [1,"KeyW+KeyZ",-114,0],[527,"KeyW+KeyZ",0,0],[5,"",120,0],[1,"KeyW+KeyZ",109,0],[5,"KeyW+KeyZ",0,0],
  [5,"",-120,0],[1,"KeyW+KeyZ",-109,0],[11,"KeyW+KeyZ",0,0],[5,"",120,0],[1,"KeyW+KeyZ",114,0],
  [11,"KeyW+KeyZ",0,0],[5,"",-120,0],[1,"KeyW+KeyZ",-114,0],[5,"KeyW+KeyZ",0,0],[5,"",120,0],
  [1,"KeyW+KeyZ",114,0],[185,"KeyW+KeyZ",0,0],[5,"",-120,0],[1,"KeyW+KeyZ",-114,0],[367,"KeyW+KeyZ",0,0],
  [1,"KeyW+KeyZ",4,0],[15,"KeyW+KeyZ",0,0],[6,"",-120,0],[1,"KeyW+KeyZ",-2,0],[5,"KeyW+KeyZ",0,0],
  [5,"",120,0],[1,"KeyW+KeyZ",118,0],[11,"KeyW+KeyZ",0,0],[5,"",-120,0],[1,"KeyW+KeyZ",-114,0],
  [11,"KeyW+KeyZ",0,0],[5,"",120,0],[1,"KeyW+KeyZ",113,0],[5,"KeyW+KeyZ",0,0],[5,"",-120,0],
  [1,"KeyW+KeyZ",-113,0],[500,"KeyW+KeyZ",0,0],[1,"KeyW+KeyZ",4,0],[20,"KeyW+KeyZ",0,0],[5,"",120,0],
  [1,"KeyW+KeyZ",110,0],[161,"KeyW+KeyZ",0,0],[5,"",-120,0],[1,"KeyW+KeyZ",-115,0],[5,"KeyW+KeyZ",0,0],
  [5,"",120,0],[1,"KeyW+KeyZ",117,0],[11,"KeyW+KeyZ",0,0],[5,"",-120,0],[1,"KeyW+KeyZ",-116,0],
  [11,"KeyW+KeyZ",0,0],[5,"",120,0],[1,"KeyW+KeyZ",114,0],[5,"KeyW+KeyZ",0,0],[5,"",-120,0],
  [1,"KeyW+KeyZ",-114,0],[229,"KeyW+KeyZ",0,0],[1,"KeyW+KeyZ",4,0],[9,"KeyW+KeyZ",0,0],[5,"",120,0],
  [1,"KeyW+KeyZ",110,0],[493,"KeyW+KeyZ",0,0],[1,"KeyW+KeyZ",4,0],[21,"KeyW+KeyZ",0,0],[1,"",24,0],
  [378,"KeyE",0,0],[1200,"",0,0]
];
const eq=assert.deepEqual;
export function beyond(flee){
  const tail=compact(more).map(([step,...a])=>[step+3724,...a]);
  eq(createHash('sha256').update(JSON.stringify(tail)).digest('hex'),
     'a8814c43c935bb7a412a94f3efae5dc6b0d1c645880405d9a469758b0ed1480b');
  const n=Math.round((4.71238898038469-2.930717322673144)/LOOK);
  eq([n,tail.length,tail[0]],[810,226,[6124,'down','KeyE']]);
  const events=[...flee.events,...tail];
  for(let i=0;i<30;i++)events.push([6140+i,'move',[n/30,0]]);
  events.push([6200,'press','KeyF']);
  // Check the tablet and look back, still at the wheel. This is the
  // same head turn as in the quiet branch, not a target-tracking camera.
  events.push([9650,'press','Tab'],[9720,'press','Tab']);
  for(let i=0;i<24;i++)events.push([9730+i*2,'move',[i===23?47:60,i<12?9:0]]);
  events.sort((a,b)=>a[0]-b[0]);
  const marks=[[1561,'pipe'],[2518,'offer'],[2716,'watch'],[3724,'after'],
    [6124,'exit'],[6181,'out'],[6201,'torch'],[7800,'cross'],[9268,'valve'],
    [9466,'held'],[9631,'fixed'],[9700,'clear'],[9856,'behind',true],
    [10126,'near'],[10276,'search',true],[10846,'still']];
  return {name:'return',seed:flee.seed,events,marks};
}
