// R501. Pose and button recordings from the office, never a saved state.
// The first 545 samples of the crouching route are already in R488.
// Rejoin its small cue/pose delta and prove the two original tape hashes.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Vector3,Quaternion,Euler} from 'three';
import {hz,per,hash,pathTo} from './listener-walk.mjs';
import {readTape,expand} from './night-xr-tape.mjs';
import {XR} from '../../src/xr/numbers.js';
// JSON controller recordings have a single zero, including for
// untouched quaternion axes when looking down at the Workshop panel.
const eq=assert.deepEqual,copy=structuredClone,f=x=>x===0?0:Math.fround(x),rad=d=>d*Math.PI/180;
const {tape,rows}=readTape(),tail=JSON.parse(read('tools/lib/wrist-tap.json'));
const input=[...rows.slice(0,tail.join),...expand(tail)],labels=new Map(tail.labels);
const src=input.map(({n,head,left,right},i)=>({n,label:labels.get(i)??'',head,left,right}));
eq([tail.source,tail.join,src.length,hz,per,XR.turn.smooth,XR.fix.behind,XR.hands.light],
   ['234e899f3854446a69f3364995257d49a20f7ac74975eb3c7376781486ff4b21',545,580,60,15,90,8,'right']);
eq(hash(src),'03b3c9c5c9b6a6538b0c08a757bb85978a0c0d7658c59631997f5c5dbb801051');
eq(hash(src.slice(0,551)),'b8751822beeebd12d4d44a68655ec775dd80903862779ed954f59e447a27e0bf');
export const {offset}=tape;
export const parts={J1:['breaker_lever@J1'],J12:['tap_handle@J12'],
  J3:['climate_reset@J3','climate_dial@J3'],J8:['window_leaf@J8','window_latch@J8']};
export const codes=['J12','J3','J8'];
const north=input[5],axis=new Vector3(0,1,0),roll=new Vector3(0,0,1);
const grip=h=>new Vector3(...offset).applyQuaternion(new Quaternion(...h.rot)).add(new Vector3(...h.pos));
const localA=(q,at)=>{
  const rot=q.toArray().map(f);
  const pos=at.clone().sub(new Vector3(...offset).applyQuaternion(new Quaternion(...rot))).toArray().map(f);
  return {pos,rot};
};
const face=pitch=>new Quaternion().setFromAxisAngle(new Vector3(1,0,0),rad(pitch));
export function first(code,seed){
  assert(codes.includes(code));
  if(code==='J12'){
    assert(!seed||seed===32);
    const approach=input.slice(0,551),original=input.slice(551,576);
    eq([labels.get(550),labels.get(551),labels.get(573),labels.get(575)],
      ['tap-contact','tap-grip',undefined,'tap-done']);
    return {code,seed:32,approach,turn:22450,span:8*per,degrees:90,original,after:input.slice(576)};
  }
  const dial=code==='J3';
  seed??=dial?127:61;
  const goal=dial?[40.2,1]:[58,39.2],path=pathTo(goal),approach=copy(input.slice(0,6));
  const blank=copy(north);blank.right.axes[2]=0;
  let k=82;
  function send(n,r=blank){
    assert(n>0&&n<=hz);approach.push({...copy(r),n});k+=n;
  }
  function wait(count,what=blank){
    for(let i=0;i<count;i+=hz)send(Math.min(hz,count-i),what);
  }
  const departure=({79:51,127:34,61:27})[seed]*hz;
  assert(Number.isSafeInteger(departure));wait(departure-k);
  for(const [start,end,x,z] of path.moves){
    const r=copy(blank);r.left.axes=[null,null,x,z];wait(end-start,r);
  }
  eq(k,departure+path.arrive);
  if(!dial){
    const r=copy(blank);r.right.axes[2]=1;
    for(let j=0;j<8;j++)send(per,r);
  }
  wait(per-k%per);
  const arrived=k;
  // Look at the panel / upper window, aiming the other hand's torch.
  // All poses here are fixed inputs. In particular, nobody reads a
  // handle's drawn or logical position back from the test session.
  const panel=copy(blank),plain=new Quaternion();
  panel.head.splice(3,4,...face(dial?-29:18).toArray().map(f));
  panel.right.rot=new Quaternion().setFromEuler(new Euler(rad(dial?-5:46),rad(24),0,'YXZ')).toArray().map(f);
  function aim(x,y,z){
    return new Vector3(x-goal[0],y,z-goal[1]).applyAxisAngle(axis,dial?0:Math.PI);
  }
  function hand(at,closed=false){
    const v=copy(panel);
    Object.assign(v.left,localA(plain,at));v.left.buttons[1]=Number(closed);
    return v;
  }
  let at;
  if(dial){
    // A fingertip first stands clear, then presses the reset for its
    // three seconds. Open hand off it again before reaching for the dial.
    const tip=new Vector3(...XR.fix.tipGlove);
    const push=hand(aim(40.13,1.22,.33).sub(tip));
    const clear=hand(aim(40.13,1.22,.4).sub(tip));
    send(per,clear);
    for(let i=0;i<12;i++)send(per,push);
    send(per,clear);at=aim(40.27,1.22,.35);
  }else{
    // Swing the free edge of the leaf around its upright hinge, then
    // release it and reach up to the separate latch. No drag on latch.
    const hub=aim(58.76,1.262,39.904);
    const arm=aim(58.304,1.7,39.3232).sub(hub);
    const swing=t=>arm.clone().applyAxisAngle(axis,rad(50*t)).add(hub);
    send(per,hand(swing(0)));
    for(let i=0;i<24;i++)send(5,hand(swing(i/23),true));
    send(per,hand(swing(1)));at=aim(57.9892,1.8931,39.889);
  }
  send(per,hand(at));
  const p={code,seed,approach,turn:k,arrived,span:(dial?8:4)*per,degrees:dial?90:75};
  p.original=motion(p);
  return p;
}

// For comparison rows only, rotate about the actual part's axis in the
// seated rig, compensating for the different ray and grip origins.
export function wrist(p,n,angle=0,close=true,loss=null){
  const r=copy(p.approach.at(-1));r.n=n;r.left.buttons[1]=Number(close);
  if(angle!==0){
    const a=p.code==='J12'?-angle:angle;
    const q=new Quaternion().setFromAxisAngle(p.code==='J12'?axis:roll,rad(a))
      .multiply(new Quaternion(...r.left.rot));
    Object.assign(r.left,localA(q,grip(r.left)));
  }
  if(loss)r.loss=loss;
  return r;
}
export function group(p,count,repeat){
  assert(per%count===0);
  const tail=[];
  for(let j=0;j<2*p.span;j+=count)tail.push(wrist(p,count,0,repeat?j%(2*per)<per:j<p.span));
  eq(tail.reduce((s,row)=>s+row.left.buttons[1]*row.n,0),p.span);
  return tail;
}
export function motion(p){
  const rows=[wrist(p,1)];
  for(let i=5;i<=p.span;i+=5)rows.push(wrist(p,5,p.degrees*i/p.span));
  rows.push(wrist(p,1,p.degrees,false),wrist(p,2*per,0,false));
  return rows;
}
