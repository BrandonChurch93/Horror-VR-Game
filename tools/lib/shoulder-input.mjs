// R756. A recorded shoulder check, NOT an instruction to the game to
// turn the player. The same inputs are used whether or not anyone gives
// chase. Only a headset rotation and the two thumbsticks can change.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plan} from './strips-route.mjs';
import {options} from './strips-check.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const vec=(pitch,yaw)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const angles=r=>new T.Euler().setFromQuaternion(new T.Quaternion(...r.head.slice(3)),'YXZ');
const ease=(j,a,b)=>T.MathUtils.smoothstep(j,a,b);
const mix=(a,b,t)=>a+(b-a)*t;
export const turns=['run','before','after'];
const unwind=94;
export const finish=unwind+60;
const stride=rules.player.run/hz;
const ramp=j=>j<1||j>60?0:Math.min(1,j/5,(61-j)/5);
const right=j=>ramp(j)-ramp(j-unwind);

// Replay one fixed route. The physical head turns to the right and
// dips as the guard passes the cart. The right stick holds its turn
// for the look down the lane and gives back exactly what it took.
// Never use the guard's outcome, a creature position or a sight test.
function look(j,start,end){
  const yaw=j<=43?mix(start.y,-93*rad,ease(j,0,43)):
    j<=76?mix(-93*rad,-46*rad,ease(j,43,76)):mix(-46*rad,end.y,ease(j,105,finish));
  const pitch=j<=30?mix(start.x,-75*rad,ease(j,0,30)):
    j<=70?mix(-75*rad,-15*rad,ease(j,30,70)):mix(-15*rad,end.x,ease(j,105,finish));
  return {pitch,yaw};
}

// Keep the aisle above the falling wheels. Move less with the neck
// and let the same smooth stick turn bring the far doorway across.
// Rejoin the deep look before the second corner on the long route.
function higher(j,start,end){
  if(j>=80)return look(j,start,end);
  const yaw=mix(start.y,-26*rad,ease(j,0,24))
    -rad*(5*ease(j,27,41)+23*ease(j,46,64)-8*ease(j,64,80));
  const pitch=mix(start.x,-54*rad,ease(j,0,28))
    -rad*(5*ease(j,28,38)-4*ease(j,38,51)-40*ease(j,54,80));
  return {pitch,yaw};
}

// The game's dead zone is per *axis*. Use the nearer legal value
// beside a cardinal heading, then aim the next tilt at the next mark.
// Integrate the nominal stick path here, before loading a game. The
// replay later measures the real drift instead of assuming it is zero.
function tilt(v){
  const d=XR.stick.dead;
  if(Math.abs(v)>=d)return v;
  return Math.abs(v)<d/2?0:Math.sign(v)*(d+1e-6);
}
// Rejoin the original line with two ordinary full-length strides.
// At a right-angle bend there are two points a stride from here and
// from the second mark. Aim for the one nearest the original corner.
// This computes a stick direction, never a write to the player's pose.
function bend(x,z,leg,next){
  eq(next.start,leg.end+1);
  const a=leg.u+Math.sign(next.u-leg.u)*stride-x;
  const b=leg.v+Math.sign(next.v-leg.v)*stride-z;
  const d=Math.hypot(a,b),h=Math.sqrt(stride**2-d**2/4)/d;
  assert(h>0);
  const gap=([u,v])=>Math.hypot(x+u-leg.u,z+v-leg.v);
  const [aim]=[1,-1].map(s=>[a/2+s*b*h,b/2-s*a*h]).sort((u,v)=>gap(u)-gap(v));
  assert(gap(aim)<.006);return aim;
}
function strip(r){
  const a=structuredClone(r);
  a.head.length=3;a.left.axes.length=2;a.right.axes[2]=0;
  return a;
}
export function take(key,hand,style='low'){
  assert(turns.includes(key)&&['left','right'].includes(hand));
  assert(['low','high'].includes(style));
  const aim=style==='high'?higher:look;
  eq([XR.turn.mode,XR.turn.smooth,XR.stick.dead,hz,rules.player.run],['smooth',90,.15,60,4]);
  const o=options(key,hand),p=plan(o),{rows,legs,marks:m}=p;
  eq(legs.slice(0,3).map(l=>[l.key,l.speed]),[['door','run'],['lane','run'],['east','run']]);
  let k=0,at=-1;
  for(let i=2;i<rows.length;i++){
    k+=rows[i].n;
    if(k===m.free){at=i;break;}
  }
  assert(at>0);
  const start=angles(rows[at]),end=angles(rows[at+finish]);
  const normal=hash(rows),tape=[],cache=[];
  let x=legs[0].x,z=legs[0].z,rig=-Math.PI/2;
  for(let j=1;j<=finish;j++){
    const i=at+j,raw=rows[i],row=structuredClone(raw),step=m.free+j;
    const leg=legs.find(l=>step>=l.start&&step<=l.end);
    eq([row.n,leg.speed,row.right.axes.slice(2)],[1,'run',[0,0]]);
    const {pitch,yaw}=aim(j,start,end),tx=right(j);
    const prior=rig;
    rig-=tx*XR.turn.smooth*rad/hz;
    const theta=rig+yaw;
    const a=(step-leg.start+1)/(leg.end-leg.start+1);
    const [dx,dz]=step===leg.end?bend(x,z,leg,legs[legs.indexOf(leg)+1]):
      [mix(leg.x,leg.u,a)-x,mix(leg.z,leg.v,a)-z];
    const c=Math.cos(theta),s=Math.sin(theta),r=.9/Math.hypot(dx,dz);
    const u=tilt((c*dx-s*dz)*r),v=tilt((s*dx+c*dz)*r),speed=Math.hypot(u,v);
    assert(speed>.85&&speed<1&&[u,v,tx].every(i=>!i||Math.abs(i)>=XR.stick.dead));
    x+=(c*u+s*v)/speed*stride;z+=(c*v-s*u)/speed*stride;
    if(step===leg.start&&j>1)assert(Math.hypot(x-mix(leg.x,leg.u,a),z-mix(leg.z,leg.v,a))<1e-9);
    row.head.splice(3,4,...vec(pitch,yaw).toArray());
    row.left.axes.splice(2,2,u,v);row.right.axes[2]=tx;
    eq(strip(raw),strip(row));rows[i]=row;
    tape.push([pitch,yaw,u,v,tx]);cache.push({j,step,prior,rig,pitch,yaw,x,z});
  }
  assert(Math.abs(rig+Math.PI/2)<1e-10);
  eq(rows[at+finish].head.slice(0,3),rows[at].head.slice(0,3));
  return {o,p,cache,normal,input:hash(tape)};
}
