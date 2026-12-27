// R752. All movement is from the two pads and the head. The simulated
// cart, bottle, player and Listener are never placed by the test.
import assert from 'node:assert/strict';
import {tape} from './drawbar-check.mjs';
import {wake} from './regrip-wake.mjs';
import {active,hz,per} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const factors={
  swing:[1,1],mirror:[-1,1],short:[.9,1],long:[1.1,1],
  level:[1,0],reverse:[1,-1],deep:[1,1.5],shallow:[1,.5]
};
export const arcs=Object.keys(factors);
export function swing(key='swing'){
  assert(Object.hasOwn(factors,key));
  const {rows,marks:{end,second}}=tape('swing');
  eq([end.step,second.step,rows.length],[1200,1140,end.row+1]);
  const at=s=>rows[end.row+s-end.step],from=at(1120).left.pos;
  const [x,z]=factors[key];
  for(let s=1121;s<=end.step;s++){
    const r=at(s),p=r.left.pos;
    eq([r.n,r.left.buttons[1]],[1,Number(s<second.step)]);
    if(x!==1)p[0]=from[0]+(p[0]-from[0])*x;
    if(z!==1)p[2]=from[2]+(p[2]-from[2])*z;
  }
  if(key==='swing')eq(rows,tape('swing').rows);
  return rows;
}

// Move the same swing into the last quarter-second of patrol. Delay
// the complete stroke by ONE steady-grip sample for the second take.
// Trim a duplicate at the far end. The retreat always begins on the
// same step; do not shift the player, the clock or the Listener.
export const flight=21,land=active-per,shift=land-1140-flight;
export const end=active+14*hz;
export const at=(rows,s)=>rows.at(-1-end+s);
export function departure(late=false,pace='stop',key='swing'){
  eq(typeof late,'boolean');
  const rows=swing(key),tail=wake(false,pace),idle=[];
  const first=rows.length-1-1200+1121;
  const sum=()=>rows.slice(2).reduce((v,r)=>v+r.n,0);
  eq([shift,sum(),rows[first-1].n,rows[first-1].left.buttons[1]],[2124,1200,1,1]);
  if(late){
    rows.splice(first,0,structuredClone(rows[first-1]));
    eq(rows.at(-1),rows.at(-2));rows.pop();
  }
  for(let wait=shift;wait>0;wait-=30){
    const r=structuredClone(rows[86]);
    eq([r.left.axes.slice(-2),r.left.buttons.some(Boolean)],[[0,0],false]);
    r.n=Math.min(wait,30);idle.push(r);
  }
  rows.splice(87,0,...idle);
  eq(sum(),1200+shift);
  // Use the old turn, gaze and retreat with the pad raised where
  // this throw actually ends. Settle it back during the same turn.
  const turn=land+12,duration=48;
  rows.length-=sum()-turn;
  eq([sum(),rows.at(-1).left.buttons[1]],[turn,0]);
  const delta=rows.at(-1).left.pos.map((x,i)=>x-at(tail,turn).left.pos[i]);
  for(let s=turn+1;s<=end;s++){
    const row=structuredClone(at(tail,s)),t=Math.min(1,(s-turn)/duration);
    if(t<1)row.left.pos=row.left.pos.map((x,i)=>x+delta[i]*(1-t*t*(3-2*t)));
    rows.push(row);
  }
  eq(sum(),end);
  const release=land-flight+Number(late);
  eq([at(rows,release-1).left.buttons[1],at(rows,release).left.buttons[1]],[1,0]);
  eq(rows.slice(-1-end+turn+duration),tail.slice(-1-end+turn+duration));
  return rows;
}
