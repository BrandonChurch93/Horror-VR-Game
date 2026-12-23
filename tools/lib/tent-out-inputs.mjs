// R633, test only. Input for getting out of the campaign tent (H12) by
// hand after the gauntlet (N16): the lead's `short` or `reach` rows
// (gauntlet-lure.mjs) with one span of the wait inside the tent replaced
// by an ordinary left-hand move: reach the edge, close the grip on it,
// draw it aside, let go, hand back. Same title, head, sticks, right hand
// and total step count. Input only: nothing here plays, places or sets.
import assert from 'node:assert/strict';
import {plan,stretch} from './gauntlet-lure.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,f=Math.fround;
// The edge inside H12 as the game states it (way.js state().cur while
// hidden; MEASURED R633): metres, world.
export const edge={code:'H12',rest:[14.25,1.32,28.15],way:[0,0,1],need:.15,grip:.14,hold:.3};
// Left ray pose in tracking space, metres. wait: the lead's resting hand.
// at: the grip's middle on the edge (the grip's middle is 4 mm left,
// 16 mm under and 50 mm behind the ray pose with the lead's upright
// rotation [0,0,0,1]; MEASURED R633). The body stands at (14.6, 28)
// facing -x, so tracking -z is world -x and tracking -x is world +z.
export const wait=[-.21,1.24,-.27],at=[-.146,1.336,-.4],draw=.16;
export const aside=[at[0]-draw,at[1],at[2]];
// Steps of a sixtieth: reach, rest on the edge, grip closed still,
// draw aside, hold, hand back.
export const beat={reach:24,rest:6,close:3,draw:18,hold:6,back:24};
export const length=Object.values(beat).reduce((a,b)=>a+b,0);
// Body step counts (the plan's timeline; a rules tick every 15, the tick
// at T seconds is told at step 60 T + 1). Hidden from 39481, dawn at 43186.
export const first=39482,last=43186-60;
const mix=(p,q,u)=>p.map((x,k)=>f(x+(q[k]-x)*u));
// One row per step: [left ray pose, grip button].
export function motion(){
  const out=[];
  for(let i=1;i<=beat.reach;i++)out.push([mix(wait,at,i/beat.reach),0]);
  for(let i=0;i<beat.rest;i++)out.push([at.map(f),0]);
  for(let i=0;i<beat.close;i++)out.push([at.map(f),1]);
  for(let i=1;i<=beat.draw;i++)out.push([mix(at,aside,i/beat.draw),1]);
  for(let i=0;i<beat.hold;i++)out.push([aside.map(f),1]);
  for(let i=1;i<=beat.back;i++)out.push([mix(aside,wait,i/beat.back),0]);
  eq(out.length,length);return out;
}
// key: 'short' or 'reach'. start: the body step count of the first changed
// step (the hand begins to move at that step).
export function tentOut(key,start){
  assert(['short','reach'].includes(key)&&Number.isInteger(start)&&start>=first&&start+length-1<=last);
  const p=plan(key),{tape}=stretch([-.22,1.38,key==='short'?-.52:-.58]),moves=motion(),rows=[];
  let changed=null;
  eq(p.timeline.map(t=>t.i),p.rows.map((r,i)=>i));
  for(const [i,r] of p.rows.entries()){
    const b=p.timeline[i].k,a=(i?p.timeline[i-1].k:0)+1;   // this row plays body steps a..b
    if(b<start||a>start+length-1){rows.push(structuredClone(r));continue;}
    eq(b-a+1,r.n);
    eq([r.left.pos.map(f),r.left.buttons,r.left.axes.slice(2),r.right.buttons,r.right.axes.slice(2)],
      [wait.map(f),[0,0,0,0,0,0,0],[0,0],[0,0,0,0,0,0,0],[0,0]]);
    if(a<start)rows.push({...structuredClone(r),n:start-a});
    for(let s=Math.max(a,start);s<=Math.min(b,start+length-1);s++){
      const [pos,grip]=moves[s-start],q=structuredClone(r);q.n=1;q.left.pos=pos;q.left.buttons[1]=grip;
      changed??=rows.length;rows.push(q);
    }
    if(b>start+length-1)rows.push({...structuredClone(r),n:b-(start+length-1)});
  }
  eq(rows.reduce((n,r)=>n+r.n,0),p.rows.reduce((n,r)=>n+r.n,0));
  const closeAt=start+beat.reach+beat.rest,full=closeAt+beat.close+Math.ceil(edge.need/draw*beat.draw)-1;
  return {key,tape,rows,commands:hash(rows),base:p.commands,start,end:start+length-1,
    changedRows:[changed,changed+length-1,length],
    // Body step counts. closes: the grip button goes down. full: the first
    // step whose ray pose is the whole 0.15 m aside. opens: the button is up.
    steps:{reach:start,closes:closeAt,draws:closeAt+beat.close,full,opens:closeAt+beat.close+beat.draw+beat.hold,back:start+length-1}};
}
