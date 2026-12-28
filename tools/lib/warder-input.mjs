// R794. Keep every frame of the escape via the middle stall and the
// Riser cupboard, including the five-metre sprint and its one-second
// stop. The player can only supply poses, sticks, buttons and elapsed
// steps. A planned key press is not evidence the guard got that far.
import assert from 'node:assert/strict';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {route} from './afterbell-input.mjs';
import {walk} from './sabre-input.mjs';
import {swap} from './tins-route.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
const seals={
  right:{same:'437c322bb371e34ec04546b82ff83772734b560065779780fda85f69ce1abe2f',
    switch:'e82aca758f86835f05a9f970354a835cf381af7afee6eac56baa3e26a7a57c86'},
  left:{same:'dc64316b77dfb5372893e46c42f4521faa01a6b6a9fabbc199f28cef5cd32df5',
    switch:'6fc6077e4d7794bdcfda1d76924c280514ecd322b4ec608771d788bdab49d37b'}
};
export const anchor=17640;
export const door=map.doors.find(d=>d.code==='D10');
eq([door.a,door.b,door.wall,door.x,door.y,door.w,hz,per],['armour','corridor','h',8.5,13,1.4,60,15]);
const shift=(obj,dt,keys)=>Object.fromEntries(Object.entries(obj).map(([a,v])=>[a,keys.includes(a)?v+dt:v]));

export function approach({pause=0,hand='right',action='same',turn=null,...plan}={}){
  assert(Number.isInteger(pause)&&pause>=0&&pause%per===0);
  assert([null,'back','panel'].includes(turn));
  assert(!['wait','reverse'].some(k=>Object.hasOwn(plan,k)));
  const p=route(hand,'quiet',action),{rows,after:a,out}=p;
  const prefix={steps:a.end,rows:rows.length,hash:p.inputs};
  eq(prefix,{steps:anchor,rows:7964,hash:seals[hand][action]});
  eq([a.west,a.stride,a.end-a.stride],[17505,17580,hz]);
  const old=walk(out,plan),{pace,hall,marks,legs,touches}=old,first=legs[0];
  eq([first.name,first.start,first.end,first.x,first.z,first.u,first.v],
    ['lane',a.west+1,marks.lane,48.95,11.65,door.x+.05,11.65]);
  const walked=p.legs.at(-1),skip=5*hz/rules.player[pace];
  eq([walked.u,walked.v,walked.end],[43.95,11.65,a.stride]);
  // The discarded part ends at the same point but not necessarily
  // at the same time. Translate the *remaining* instructions, not the
  // player. Work only in whole rule intervals to retain key cadence.
  const cut=marks.west+skip,start=anchor+pause,dt=start-cut;
  assert(dt%per===0);
  const rest=rows.at(-1);
  for(const h of ['left','right'])eq([rest[h].buttons.some(Boolean),rest[h].axes.slice(2)],[false,[0,0]]);
  for(let k=0;k<pause;k+=per)rows.push({...rest,n:per});
  let k=old.prefix.steps;
  for(const packet of old.rows.slice(old.prefix.rows)){
    eq(packet.n,1);
    if(++k<=cut)continue;
    const r=out==='right'?swap(packet):structuredClone(packet);
    // The stop ended the earlier sprint. A new run needs a real
    // edge on the physical left stick, even with the hands swapped.
    if(k===cut+1)r.left.buttons[3]=+(pace==='run');
    rows.push(r);
  }
  const next={start};
  for(const [name,k] of Object.entries(marks))if(k>cut)next[name]=k+dt;
  const path=legs.map(l=>shift(l,dt,['start','end']));
  Object.assign(path[0],{x:walked.u,start:start+1});
  const keys=touches.map(t=>shift(t,dt,['hover','short','touch','last','lift']));
  eq([k,rows.slice(2).reduce((s,r)=>s+r.n,0)],[marks.end,next.end]);
  if(turn){
    // As the tablet drops, turn toward the north aisle and back to
    // the hall. The comparison holds the right stick centred for
    // exactly as long. Do not steer with the pursuer's position.
    eq([next.end-next.down,XR.turn.mode,XR.turn.smooth],[85,'smooth',90]);
    const at=rows.length-(next.end-next.down),n=2*hz+4;
    // The last original sample falls *within* the turn. Take a copy
    // before changing any stick value; only the copy is neutral.
    const rest=structuredClone(rows.at(-1));
    for(const side of ['left','right'])eq([rest[side].axes.slice(2),rest[side].buttons.some(Boolean)],[[0,0],false]);
    let by=0;
    for(let i=0;i<n+8*hz;i++){
      const r=rows[at+i]??structuredClone(rest);
      eq([r.n,r.right.axes[2]],[1,0]);
      const tilt=i<n&&turn==='back'?Math.min(1,(i+1)/5,(n-i)/5):0;
      assert(!tilt||tilt>=XR.stick.dead);by+=tilt*XR.turn.smooth/hz;
      r.right.axes[2]=tilt;rows[at+i]=r;
    }
    assert(Math.abs(by-(turn==='back'?180:0))<1e-9);
    next.facing=next.down+n;next.end=next.facing+8*hz;
  }
  eq(rows.slice(2).reduce((s,r)=>s+r.n,0),next.end);
  eq(hash(rows.slice(0,prefix.rows)),prefix.hash);
  for(const t of keys)eq([t.short%per,t.touch-t.short,t.last-t.short,t.lift-t.last],[0,1,hz,1]);
  return {...p,prefix,pace,hall,pause,turn,read:old.read,plan,next,touches:keys,legs:[...p.legs,...path],
    marks:{...p.marks,end:next.end},rows,inputs:hash(rows)};
}
