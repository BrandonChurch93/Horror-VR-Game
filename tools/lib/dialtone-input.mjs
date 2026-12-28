// R796. Start at the title. Continue the unmodified sentry-box escape.
// Follow the same D15 and D20 path as reboot-input, on physical pads.
// Construct the whole take before opening a game. No position writes,
// simulation peeks, scripted encounters or forced changes of camera.
import assert from 'node:assert/strict';
import {Euler,MathUtils,Quaternion,Vector3} from 'three';
import {map,hash,hz,per,rules} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {input as escape} from './bastion-check.mjs';
import {XR} from '../../src/xr/numbers.js';
export const start=32105;
const seals={
  'early:right:same':'96f56f65c13454af5c22439683e0ef0f2ea45bd45ac4a5eb3b9ad82f5abba910',
  'early:left:same':'eff84420c74c068dc320fff37a52aaf6f9d659de76bfa2f33b02cbaf20111e9d',
  'early:right:switch':'0ea9a7b4983ac5585ab23d0766422c7df8e32989c7ef5a06237c2db45990bac1',
  'early:left:switch':'b81edadd647eca04ae06657ee5455e59bed373472e7bfb163b11bcf86cee8b70',
  'dark:right:same':'5767c4bec2f1ffc5b9e670a24905dd22c46f479760d31e57485a5bcaf5c74154',
  'dark:left:same':'89d699c952a0517123d12630af9a844d27be5620207d1ff45ed56c810d36b245',
  'dark:right:switch':'517cbaae0939edf8a86f41fa0b5ea44fdddbe1cbc69d9bc54d71c502aefcc95a',
  'dark:left:switch':'444c6be026c0f7bd4e2f07a45c67499b0da8a39ef43d9e8d337212180fa10e2a'
};
const eq=assert.deepStrictEqual,half=Math.PI/2,rad=Math.PI/180,smooth=f=>MathUtils.smoothstep(f,0,1);
const V=(...v)=>new Vector3(...v),offset=V(...tape.offset);
const H=map.hides[10],J=map.jobs.find(j=>j.code==='J11'),way=XR.way.inside;
eq([hz,per,XR.turn.mode,XR.turn.smooth,rules.player.run,rules.player.walk,rules.player.sneak],
   [60,15,'smooth',90,4,2,1]);
eq([H.code,H.x,H.y,H.ex,H.ey,H.kind,way.push,way.aside,way.far,way.under],
   ['H11',.9,13.9,.9,15.05,'shut',.15,.15,.35,.30]);
eq([J.room,J.wx,J.wy,J.secs,XR.fix.in],['office',25.4,36.2,8,.006]);

export function record({hand='right',action='same',prior='early',delay=0,pace='run',
  exit='full',press='full',look=0,back=false}={}){
  const seal=seals[[prior,hand,action].join(':')];
  assert(seal&&['run','walk','sneak'].includes(pace));
  assert(Number.isSafeInteger(delay)&&delay>=0&&delay%per===0);
  assert([0,60,90].includes(look));
  if(back)assert(['statue','listener'].includes(back)&&pace==='run'&&!look&&exit==='full');
  assert(['full','short','open'].includes(exit)&&['short','full','retry','early'].includes(press));
  const p=escape(prior,hand,action),{rows,out}=p;
  const prefix=[p.mark.end,rows.length,hash(rows)];
  eq(prefix,[start,12727,seal]);eq([p.contacts[0].pull,p.mark.down],[21134,32021]);
  const base=rows.at(-1),sign=out==='left'?1:-1,rest=V(...base[out].pos).add(offset);
  for(const pad of [base.left,base.right])eq([pad.axes.slice(2),pad.buttons.some(Boolean)],[[0,0],false]);
  eq(base[out].rot,[0,0,0,1]);
  const marks={start},legs=[],presses=[];
  // Local input space: the same physical left stick moves in both
  // cases. The controller carrying the flashlight trades places.
  let k=start,at=rest,pitch=-.18,rig=Math.PI,x=H.ex,z=H.ey,pan=0;
  const tilt=back==='listener'?-.43:.09;
  function hit(name){assert(!Object.hasOwn(marks,name),name);marks[name]=k;}
  function send({n=1,hold=false,tx=0,dx=0,dz=0,click=false,screen=false,cam=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=per);
    assert(!tx||n===1&&!dx&&!dz&&Math.abs(tx)>=XR.stick.dead&&Math.abs(tx)<=1);
    const row=structuredClone(base);row.n=n;
    // On the failed sprint the guard can turn toward the sound during
    // the press. This is head tracking, not a turn or move on a stick.
    const f=look&&marks.stop?smooth((k+1-marks.stop)/90):0;
    const yaw=pan-look*rad*f;
    row.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch-6*rad*f,yaw,0,'YXZ')).toArray());
    row[out].pos=at.clone().sub(offset).toArray();
    row[out].buttons[1]=+hold;row.left.buttons[3]=+click;
    row[out].buttons[4]=+screen;row[out].buttons[5]=+cam;
    row.right.axes[2]=tx;rig-=tx*XR.turn.smooth*rad/hz;
    // Movement is relative to the headset, regardless of which
    // controller is carrying the light. Keep both components outside
    // the stick dead zone or exactly neutral on every walking step.
    const c=Math.cos(rig+yaw),s=Math.sin(rig+yaw);
    row.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    assert(row.left.axes.slice(2).every(a=>Math.abs(a)<1e-9||Math.abs(a)>=XR.stick.dead));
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
    const r=rig,sign=back?1:-1,a=pan,b=pitch;
    for(let j=1;j<=hz+4;j++){
      if(back){
        const t=smooth(j/(hz+4));
        pan=a+((name==='east'?-1.16:1.32)-a)*t;
        pitch=b+(tilt-b)*t;
      }
      send({tx:sign*Math.min(1,j/5,(hz+5-j)/5)});
    }
    assert(Math.abs(rig-r+sign*half)<1e-9);hit(name);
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
      // Turn to face west instead of east at the plinth. Back up
      // through D20 and follow a fixed arc toward the office door.
      // No tracking or aiming by the simulator, even on a miss.
      if(back&&marks.east&&!marks.north)
        pan=-1.16+.93*smooth((k+1-marks.east-36)/184);
      send({dx,dz,click:click&&i===1});
    }
    x=u;z=v;hit(name);
  }
  function finish(){
    hit('end');eq(hash(rows.slice(0,prefix[1])),prefix[2]);
    eq(rows.slice(2).reduce((sum,r)=>sum+r.n,0),k);
    return {...p,delay,pace,prior,exit,press,look,back,times:marks,travel:legs,presses,prefix,rows,
      marks:{...p.marks,end:k},legs:[...p.legs,...legs],inputs:hash(rows)};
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
  assert(Math.abs(rig-(back?0:4*half))<1e-9&&Math.hypot(x-25.3,z-(37.45-44/hz))<1e-9);
  // Aim at the uncompressed button plane. A mirrored glove has a
  // mirrored tip. No trigger or grip is used to request a repair.
  const finger=V(...XR.fix.tipGlove);finger.x*=sign;
  const point=mm=>V(J.wx-x,1.25,J.wy-z-mm/1000).sub(finger);
  const hover=point(-30);reach(hover,back?tilt:-32*rad,36);hit('hover');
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
