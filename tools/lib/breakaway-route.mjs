// R706. One recorded night and one stick route. Choose the departure
// time before launch. No room, actor, camera or result feeds the inputs.
import assert from 'node:assert/strict';
import {Quaternion,Euler} from 'three';
import {route as home,choices,points,start} from './homeward-route.mjs';
import {append,trim} from './crossing-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {dawn} from './recess-route.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0,deg=Math.PI/180;
const h=map.hides[21],G=XR.way.inside,offset=shift('left');
const d21=map.doors.find(o=>o.code==='D21');
const mix=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const hand=mm=>[-G.aside,rules.hand.eye-G.under,-G.far-mm/1000].map((x,i)=>x-offset[i]);
const keep=home('locker');
export const split=39811;
const part=trim(keep,split,points.locker.filter(k=>k<=split));
export const prefix='f3dbd51648dd14a716cda0bd9c9716f3d9483281612f09f58a9df2eaecfc082a',count=1284;
eq([part.commands,part.rows.length],[prefix,count]);
eq([keep.seed,h.code,h.ex,h.ey,d21.x,d21.y,choices.locker.off,G.push],[9,'H22',21.2,38.7,26,37.5,39528,.15]);
eq([hz,per,dawn,rules.player.run,rules.player.hideExit,XR.stick.dead],[60,15,43186,4,.8,.15]);
eq(keep.rows.slice(0,count),part.rows);
eq(part.rows.at(-1).left.rot,[0,0,0,1]);

// Head-relative locomotion: express the requested axis in the player's
// *new* bearing. Never overwrite a body transform, or turn the rig for
// the player. 11.25 degree stops leave every live axis above dead band.
function turn(r,yaw,pitch){
  const a=deg*yaw,c=Math.cos(a),s=Math.sin(a),[x,z]=r.left.axes.slice(2);
  const clean=x=>Math.abs(x)<1e-8?0:f(x);
  const axes=[clean(c*x-s*z),clean(s*x+c*z)];
  assert(axes.every(v=>v===0||Math.abs(v)>XR.stick.dead));
  assert(Math.abs(Math.hypot(...axes)-Math.hypot(x,z))<1e-7);
  r.left.axes.splice(2,2,...axes);
  r.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch*deg,a,0,'YXZ')).toArray().map(f));
}

export const push=[0,40,80,120,149,151];
export function plan(t,{look=true,grip=true,depth=151}={}){
  const {send:emit,now,finish,rest}=append(part);
  const send=(n,name,opts)=>emit(n,name?'escape_'+name:'',opts);
  // Put the last grip reading two steps before the exit begins. Prescribe
  // integer rule beats, never a move started by the sight of a hunter.
  const exit=t*hz+1,free=exit+per*(Math.ceil(rules.player.hideExit/rules.dt)-1);
  assert(Number.isSafeInteger(exit)&&(exit-1)%per===0&&[149,151].includes(depth));
  send(exit-58-now(),'wait');
  for(let i=1;i<=6;i++)send(5,i===6?'reach':'',{pitch:-6*i,pos:mix(rest,hand(0),i/6)});
  for(const mm of push)send(mm===0||mm===151?1:6,'push'+mm,
    {grab:grip,pitch:-36,pos:hand(Math.min(mm,depth))});
  eq(now(),exit-2);
  send(1,'letGo',{pitch:-36,pos:hand(depth)});
  send(1,'exit',{pitch:-36,pos:hand(depth)});
  for(let i=1;i<=6;i++)send(5,i===6?'down':'',{pitch:-36+6*i,pos:mix(hand(depth),rest,i/6)});
  send(free-1-now(),'lastInside');send(1,'free');
  const step=rules.player.run/hz;
  const aisles=[h.ey-d21.y,30-h.ex,38.5-d21.y].map(d=>Math.round(d/step));
  eq(aisles,[18,132,15]);
  // Sprint north, strafe east through D21, and turn south to the chain.
  // A single click, no second running start, room change or braking warp.
  const run=(n,axes,name,click=false)=>send(n,name,{axes,click});
  run(1,[0,-1],'click',true);run(aisles[0]-1,[0,-1],'aisle');
  run(aisles[1],[1,0],'lobby');run(aisles[2],[0,1],'chain');
  const arrival=now();
  assert(arrival<dawn);
  send(1,'stop');if(now()<dawn-1)send(dawn-1-now(),'beforeSix');send(1,'six');
  const p=finish({t,look,grip,depth});
  // First look down the run, turn across the left shoulder while moving,
  // then bring the front doors into view. No sightline drives the move.
  // After a clear view of the doors, look back into the hall and down
  // a little. This is the same head movement even if nobody follows.
  const turns=[[0,0],[32,-90],[44,-90],[108,90],[124,90],[156,180],[176,180],[240,0]];
  const yaw=k=>{
    const j=turns.findIndex(a=>k<=a[0]);
    if(j<0)return 0;
    if(!j)return 0;
    const [a,b]=turns[j-1],[x,y]=turns[j];
    return b+(y-b)*Math.floor((k-a)/4)/((x-a)/4);
  };
  const cuts=Array.from({length:60},(_,i)=>free+(i+1)*4).filter(k=>k<dawn);
  const q=trim(p,dawn,[...cuts,dawn]);
  for(const {k,i} of q.timeline.slice(count))if(k>free){
    const r=q.rows[i]=structuredClone(q.rows[i]);
    const tilt=Math.max(0,Math.min(8,Math.floor((k-free-208)/4)));
    if(look)turn(r,yaw(k-free),-1.5*tilt);
  }
  eq(hash(q.rows.slice(0,count)),prefix);
  const tail=q.rows.slice(count);
  eq(tail.filter(r=>r.left.buttons[3]).length,1);
  for(const r of tail){
    eq(r.right,part.rows.at(-1).right);
    eq(r.head.slice(0,3),part.rows.at(-1).head.slice(0,3));
    eq(r.left.rot,[0,0,0,1]);
    eq(r.left.buttons.map((v,i)=>i===1||i===3?0:v),[0,0,0,0,0,0,0]);
  }
  return {...q,last:dawn,exit,free,arrival,commands:hash(q.rows)};
}

export const times={rush:713.5,beat:713.75},order=Object.keys(times);
export const ends={rush:43156,beat:dawn};
// Every point in the run has a mate at the same step after the push.
// The last pre-dawn observation is additional; the game picks the end.
export const places=[0,18,36,74,90,108,122,150,165,208,240,254,269,284,293,299];
export function route(mode,photos=true){
  assert(order.includes(mode));
  const p=plan(times[mode]),{free,exit}=p,last=ends[mode];
  const shots=[start,39452,39528,39541,split,exit-27,exit-3,exit-2,exit,free-1,
    ...places.map(k=>free+k),last-1,last];
  const marks=[...new Set(photos?shots:[last-1,last])];
  const q=trim(p,last,marks);
  eq([q.timeline.at(-2).k,hash(q.rows.slice(0,count))],[last-1,prefix]);
  return {...q,last,mode,caught:last!==dawn};
}
