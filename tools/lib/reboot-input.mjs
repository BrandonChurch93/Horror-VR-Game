// R773. The guard is inside the H11 sentry box when Camera 3 goes down.
// Construct the whole take before opening a game. No position writes,
// simulation peeks, scripted encounters or forced changes of camera.
import assert from 'node:assert/strict';
import {Euler,MathUtils,Quaternion,Vector3} from 'three';
import {map,hash,hz,per,rules} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {record as watch,second} from './picket-input.mjs';
import {XR} from '../../src/xr/numbers.js';
export {second};
export const start=32090,seed=19;
const seals={
  left:'ab79e4d15572607059f7f88f7fe95ddc80a4b6c7348419ac9e7eb4f8190e9b11',
  right:'78a9ca833912be1a7c4d3fb6bfb4c3354ac3cdf29db08e0a292a8dec63fe81fb'
};
const eq=assert.deepStrictEqual,half=Math.PI/2,rad=Math.PI/180,smooth=f=>MathUtils.smoothstep(f,0,1);
const V=(...v)=>new Vector3(...v),offset=V(...tape.offset);
const H=map.hides[10],J=map.jobs.find(j=>j.code==='J11'),way=XR.way.inside;
eq([hz,per,XR.turn.mode,XR.turn.smooth,rules.player.run,rules.player.walk,rules.player.sneak],
   [60,15,'smooth',90,4,2,1]);
eq([H.code,H.x,H.y,H.ex,H.ey,H.kind,way.push,way.aside,way.far,way.under],
   ['H11',.9,13.9,.9,15.05,'shut',.15,.15,.35,.30]);
eq([J.room,J.wx,J.wy,J.secs,XR.fix.in],['office',25.4,36.2,8,.006]);

export function record(hand,{delay=0,pace='run',exit='full',press='full',look=0}={}){
  assert(Object.hasOwn(seals,hand)&&['run','walk','sneak'].includes(pace));
  assert(Number.isSafeInteger(delay)&&delay>=0&&delay%per===0);
  assert([0,60,90].includes(look));
  assert(['full','short','open'].includes(exit)&&['short','full','retry','early'].includes(press));
  const before=watch(hand,{delay:337,pause:3,mode:'watch'}),{rows}=before;
  const prefix=[before.marks.end,rows.length,hash(rows)];
  eq(prefix,[start,12051,seals[hand]]);eq(before.marks.pull,21915);
  const base=rows.at(-1),sign=hand==='left'?1:-1,rest=V(...base.left.pos).add(offset);
  for(const pad of [base.left,base.right])eq([pad.axes.slice(2),pad.buttons.some(Boolean)],[[0,0],false]);
  eq(base.left.rot,[0,0,0,1]);
  const marks={start},legs=[],presses=[];
  // Local input space: the same physical left stick moves in both
  // cases. The controller carrying the flashlight trades places.
  let k=start,at=rest,pitch=-.18,rig=Math.PI,x=H.ex,z=H.ey;
  function hit(name){assert(!Object.hasOwn(marks,name),name);marks[name]=k;}
  function send({n=1,hold=false,tx=0,dx=0,dz=0,click=false,screen=false,cam=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=per);
    assert(!tx||n===1&&!dx&&!dz&&Math.abs(tx)>=XR.stick.dead&&Math.abs(tx)<=1);
    const row=structuredClone(base);row.n=n;
    // On the failed sprint the guard can turn toward the sound during
    // the press. This is head tracking, not a turn or move on a stick.
    const f=look&&marks.stop?smooth((k+1-marks.stop)/90):0;
    row.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch-6*rad*f,-look*rad*f,0,'YXZ')).toArray());
    row.left.pos=at.clone().sub(offset).toArray();
    row.left.buttons[1]=+hold;row.left.buttons[3]=+click;
    row.left.buttons[4]=+screen;row.left.buttons[5]=+cam;
    row.right.axes[2]=tx;rig-=tx*XR.turn.smooth*rad/hz;
    const c=Math.cos(rig),s=Math.sin(rig);
    row.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    rows.push(row);k+=n;
  }
  function wait(n,chunk=per,hold=false){
    assert(Number.isInteger(n)&&n>=0);
    while(n){const d=Math.min(n,chunk);send({n:d,hold});n-=d;}
  }
  function reach(to,p,len=30){
    const a=at,b=pitch;
    for(let j=1;j<=len;j++){
      const t=smooth(j/len);at=a.clone().lerp(to,t);pitch=b+(p-b)*t;send();
    }
  }
  function turn(name){
    const r=rig;
    for(let j=1;j<=hz+4;j++)send({tx:-Math.min(1,j/5,(hz+5-j)/5)});
    assert(Math.abs(rig-r-half)<1e-9);hit(name);
  }
  // Distances in 1/60 metre units, following the old H11 > D15 > D20
  // route. Use today's stick limits, acceleration of gaze and gloves.
  function go(name,east,south){
    const d=Math.hypot(east,south),n=d/rules.player[pace];
    assert(Number.isInteger(n)&&d>0&&!(east&&south));
    const dx=Math.sign(east)*(pace==='sneak'?.42:.9),dz=Math.sign(south)*(pace==='sneak'?.42:.9);
    const click=pace==='run'&&k!==legs.at(-1)?.end;
    const u=x+east/hz,v=z+south/hz;
    legs.push({name,x,z,u,v,start:k+1,end:k+n,pace,click});
    for(let i=1;i<=n;i++){
      send({dx,dz,click:click&&i===1});
    }
    x=u;z=v;hit(name);
  }
  function finish(){
    hit('end');eq(hash(rows.slice(0,prefix[1])),prefix[2]);
    return {hand,delay,pace,exit,press,look,marks,legs,presses,prefix,rows,commands:hash(rows)};
  }

  wait(delay);hit('wait');
  const edge=d=>V(-sign*way.aside,rules.hand.eye-way.under,-way.far-d);
  const hold=exit!=='open';
  reach(edge(0),-40*rad);hit('reach');send({hold});hit('grip');
  for(let j=1;j<=18;j++){at=edge(.149*smooth(j/18));send({hold});}
  hit('short');wait(per-k%per+3,1,hold);hit('still');
  at=edge(exit==='short'?.149:.151);send({hold});hit('push');send();hit('release');
  wait(per-k%per,1);hit('last');send();hit('out');
  reach(rest,-.18);wait(14,1);hit('opening');send();hit('free');wait(per,1);hit('outside');
  if(exit!=='full')return finish();
  go('side',72,0);go('suits',0,396);go('niche',0,180);go('case',0,216);
  go('endcase',192,0);go('arch',192,0);go('court',0,156);go('casts',0,180);
  go('plinth',0,156);turn('east');
  go('across',156,0);go('bust',204,0);go('wall',192,0);go('line',0,60);
  go('office',180,0);go('desk',120,0);go('beyond',156,0);turn('north');
  go('button',0,-44);send();hit('stop');
  assert(Math.abs(rig-4*half)<1e-9&&Math.hypot(x-25.3,z-(37.45-44/hz))<1e-9);
  // Aim at the uncompressed button plane. A mirrored glove has a
  // mirrored tip. No trigger or grip is used to request a repair.
  const finger=V(...XR.fix.tipGlove);finger.x*=sign;
  const point=mm=>V(J.wx-x,1.25,J.wy-z-mm/1000).sub(finger);
  const hover=point(-30);reach(hover,-32*rad,36);hit('hover');
  wait((per-1-k%per+per)%per,1);at=point(5);send();hit('touch');
  function push(mm,count,label){
    at=point(mm);const start=k+1;
    wait(count*per,1);presses.push({mm,count,start,end:k});hit(label);
  }
  if(press==='retry'||press==='early'){
    push(8,31,'almost');at=hover;send();hit('lift');wait(hz-1,1);
    if(press==='retry')push(8,1,'finish');
  }else push(press==='short'?5:8,32,'finish');
  at=hover;send();hit('off');wait(per,1);
  const raised=V(-.04*sign,base.head[1]-XR.tablet.up-.045,-.42);
  reach(raised,-.1);send({screen:true});hit('up');wait(hz,1);hit('camera3');
  send({cam:true});hit('change');wait(hz,1);hit('camera4');
  send({screen:true});hit('down');reach(rest,-.18);wait(hz,1);
  return finish();
}
