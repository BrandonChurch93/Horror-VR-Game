// R767. A stand knocked by the guard, not a throw. Construct the whole
// tape before starting the night. Never read an actor to steer the head.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,pathTo,rules,nav} from './listener-walk.mjs';
import {pair,tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),half=Math.PI/2;
const Q=(yaw,pitch=0)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const approach=pathTo([35.6,34]),stand=nav.noise[27],coat=nav.hides[20];
eq([stand.code,stand.x,stand.y,stand.throw,stand.node,coat.code,coat.ex,coat.ey],
   ['N28',34.55,34.5,false,6985,'H21',32.4,35.85]);
eq([hz,per,approach.arrive,rules.player.sneak,rules.player.walk,rules.player.run,XR.way.pull],
   [60,15,480,1,2,4,.2]);
export const seed=19;
export const trials={
  sprint:{start:2700,run:true},late:{start:3015,run:true},
  walk:{start:3015,run:false},later:{start:3030,run:false}
};
export function crossing(which,hit,{hand='left',look=true,reach=.215}={}){
  const {start,run}=trials[which],rows=structuredClone(pair.tins.slice(0,6)),base=rows[3];
  const sign=hand==='left'?1:-1,off=V(...tape.offset),mark={};
  const height=base.head[1],toward=hit?4:3,over=run?48:96;
  let step=rows.slice(2).reduce((n,r)=>n+r.n,0),yaw=0,pitch=0,grip=false;
  const mid=V(-.21*sign,height-.39,-.29),free=mid.clone();
  // The pad suppresses small axes independently. Steer with the
  // nearest available tilt rather than losing an axis for a whole turn.
  const stick=v=>Math.abs(v)>=XR.stick.dead?v:
    Math.abs(v)<XR.stick.dead/2?0:Math.sign(v)*(XR.stick.dead+.001);
  function pose(p,at,q){
    p.rot=q.toArray();p.pos=at.clone().sub(off.clone().applyQuaternion(q)).toArray();
  }
  function add(n=1,x=0,z=0,click=false){
    assert(Number.isInteger(n)&&n>0&&n<=30);
    const r=structuredClone(base);r.n=n;
    r.head=[0,height,0,...Q(yaw,pitch).toArray()];
    pose(r.left,free,Q(yaw));
    pose(r.right,V(.24*sign,height-.28,-.24).applyQuaternion(Q(yaw)),Q(yaw+.16*sign,pitch));
    // Countersteer a voluntary look. A fixed direction in the room,
    // not a fixed stick relative to the headset.
    const c=Math.cos(yaw),s=Math.sin(yaw);
    r.left.axes[2]=stick(c*x-s*z);r.left.axes[3]=stick(s*x+c*z);
    assert(Math.hypot(...r.left.axes.slice(2))<1);
    r.left.buttons[3]=Number(click);
    r.left.buttons[0]=r.left.buttons[1]=Number(grip);
    rows.push(r);step+=n;
  }
  function still(n){assert(n>=0);while(n){const k=Math.min(n,30);add(k);n-=k;}}
  function turn(n,y,p,to){
    const a=yaw,b=pitch,u=free.clone();
    for(let j=1;j<=n;j++){
      const t=T.MathUtils.smoothstep(j/n,0,1);
      yaw=a+(y-a)*t;pitch=b+(p-b)*t;free.lerpVectors(u,to,t);add();
    }
  }
  eq(step,63);
  for(const [a,b,x,z] of approach.moves)for(let k=a;k<b;k++)add(1,.9*x,.9*z);
  eq(step,543);mark.at=step;
  for(let j=0;j<toward;j++)add(1,0,.44);
  still(start-step-72);
  const from=look?2.00:half;
  turn(72,from,look?-.59:-.18,mid.clone().applyQuaternion(Q(from)));
  mark.go=step;
  for(let j=0;j<over;j++){
    const f=j/over;
    if(look){
      yaw=from+2.37*T.MathUtils.smoothstep(f,0,.94);
      pitch=-.59-.46*T.MathUtils.smoothstep(f,0,.34)+.60*T.MathUtils.smoothstep(f,.34,.85);
    }
    free.copy(mid).applyQuaternion(Q(yaw));add(1,-.9,0,j===0&&run);
  }
  mark.brake=step;add();
  const a=yaw,b=pitch,north=look?2*Math.PI:0,face=north+(look?.46:0);
  for(let j=1;j<=111-toward;j++){
    const f=T.MathUtils.smoothstep(j,0,look?42:60);
    yaw=a+(face-a)*f;
    pitch=b+(-.32-b)*f-(look?.39:0)*T.MathUtils.smoothstep(j,12,40)*(1-T.MathUtils.smoothstep(j,40,68));
    free.copy(mid).applyQuaternion(Q(yaw));add(1,0,.65);
  }
  mark.stop=step;
  const edge=V(33.04-coat.ex,XR.way.high,35.595-coat.ey);
  turn(30,north-half+.25,-.62,edge);mark.edge=step;
  grip=true;add();mark.pinch=step;
  turn(12,yaw,pitch,edge.clone().add(V(0,0,reach)));mark.slide=step;
  grip=false;add();
  turn(25,yaw,-.23,V(.32,1.13,-.21));
  for(let j=0;j<135;j++)add();
  still(300);mark.end=step;
  return {rows,mark};
}
