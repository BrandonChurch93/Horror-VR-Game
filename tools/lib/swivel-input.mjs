// R783. The guard turns from the court to the Security office desk,
// steps left, then passes the back of N30. No reading the guard,
// the Listener, sound events or the outcome to steer either stick.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,map,nav,rules} from './listener-walk.mjs';
import {pair,tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,chair=nav.noise[29],door=map.doors.find(d=>d.code==='D20');
const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y);
const turn=XR.turn.smooth*Math.PI/(180*hz);
const V=(...p)=>new T.Vector3(...p),height=pair.tins[3].head[1];
eq([map.start.x,map.start.y,chair.code,chair.x,chair.y,chair.node],[23,37.4,'N30',23,36.55,7384]);
eq([hz,per,rules.player.walk,rules.player.sneak,XR.turn.mode,XR.turn.smooth],[60,15,2,1,'smooth',90]);
eq([rules.hand.bump,XR.stick.dead,XR.stick.walkAt],[.45,.15,.7]);
export const seed=19;
export const tests={
  clear:{step:3180,mm:451},brush:{step:3180,mm:449},
  sneak:{step:3180,mm:449,soft:true},early:{step:3165,mm:449},
  edge:{step:360,mm:449,again:true},
  repeat:{step:360,mm:449,again:true,delay:per}
};

export function crossing(key,hand='left'){
  assert(Object.hasOwn(tests,key)&&['left','right'].includes(hand));
  const {step,mm,soft=false,again=false,delay=0}=tests[key],sign=hand==='left'?1:-1;
  const rows=structuredClone(pair.tins.slice(0,6)),base=rows[3],mark={};
  let k=rows.slice(2).reduce((n,r)=>n+r.n,0),pitch=0;
  eq(k,63);
  // The opening sequence already turns from the court to face the desk.
  assert(Math.abs(rows.slice(2).reduce((a,r)=>a-r.n*r.right.axes[2]*turn,yaw))<1e-12);
  function add(n=1,x=0,z=0,rx=0){
    assert(Number.isInteger(n)&&n>0&&n<=30);
    const row=structuredClone(base);row.n=n;
    const q=a=>new T.Quaternion().setFromAxisAngle(V(1,0,0),a);
    row.head=[0,height,0,...q(pitch).toArray()];
    function handAt(p,grip,rotation){
      p.rot=rotation.toArray();
      p.pos=grip.sub(V(...tape.offset).applyQuaternion(rotation)).toArray();
    }
    handAt(row.left,V(-sign*.255,height-.42,-.22),q(-.42));
    handAt(row.right,V(sign*.245,height-.31,-.245),q(pitch));
    for(const v of [x,z,rx])assert(!v||Math.abs(v)>=XR.stick.dead);
    assert(Math.hypot(x,z)<=1&&Math.abs(rx)<=1);
    row.left.axes[2]=x;row.left.axes[3]=z;row.right.axes[2]=rx;
    rows.push(row);k+=n;
  }
  function wait(to){
    // Keep every displayed step through both returns. A grouped
    // stationary wait can otherwise skip an intermediate chair pose.
    assert(to>=k);while(k<to)add(again&&k>=step?1:Math.min(30,to-k));
  }
  const mult=soft?2:1,tilt=soft?.52:.9;
  const move=(x,z)=>{for(let j=0;j<mult;j++)add(1,tilt*x,tilt*z);};
  const begin=step-43*mult;
  wait(begin-74);
  for(let j=0;j<62;j++){
    pitch=-.88*T.MathUtils.smoothstep(j,0,61);
    add();
  }
  wait(begin);mark.begin=k;
  // Set the depth with two oblique footfalls. Their horizontal
  // components cancel. At half tilt every footfall takes two steps.
  const stride=rules.player.walk/hz;
  const z=(map.start.y-chair.y-mm/1000-11*stride)/(2*stride);
  const x=Math.sqrt(1-z*z);
  for(let i=0;i<15;i++)move(-1,0);
  move(-x,-z);move(x,-z);
  for(let i=0;i<11;i++)move(0,-1);
  mark.lane=k;
  const passes=again?3:1;
  for(let p=0;p<passes;p++){
    const at=step+p*3*hz+(p===2?delay:0);
    wait(at-15*mult);
    for(let j=0;j<30;j++)move(p%2?-1:1,0);
    eq(k,at+15*mult);
    for(let j=0;j<46;j++)add();
  }
  mark.last=k;
  if(!again){
    // Look up and toward the Lobby door, even in the quiet recording.
    for(let j=0;j<70;j++){
      pitch=-.88+.49*T.MathUtils.smoothstep(j,0,63);
      add(1,0,0,1);
    }
  }
  wait(again?step+8*hz+per+1:3690);
  mark.end=k;
  return {rows,mark};
}
