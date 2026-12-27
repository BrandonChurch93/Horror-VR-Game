// R772. From the title, via the Workshop dial and the J6 keypad, to
// the sentry box. No sim or creature state is read to steer a take.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,MathUtils,Quaternion,Vector3} from 'three';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
import {input} from './sabre-route.mjs';

const eq=assert.deepStrictEqual,H=map.hides[10],W=XR.way,half=Math.PI/2;
const handle=JSON.parse(readFileSync('data/rooms.json')).armour.own_things.find(i=>i.code===H.code).grip;
const V=(...v)=>new Vector3(...v),aim=(y,p=0)=>new Quaternion().setFromEuler(new Euler(p,y,0,'YXZ'));
const ease=t=>MathUtils.smoothstep(t,0,1),offset=V(...tape.offset);
const seals={
  left:'a25d85d602e43843495bddd0ac3b9a098d4ec96a088f3d4430aef34591ec7fa7',
  right:'c097f08f2a59e69c66737c53baea61196fe6ba9ec3dd390648b7f5f8aba17095'
};
export const start=21301,second={after:8259,code:'H10',next:{after:start,code:'H11'}};
eq([hz,per,XR.turn.mode,XR.turn.smooth,W.pull,W.aside,rules.player.run,rules.player.walk,rules.player.sneak],
  [60,15,'smooth',90,.2,.18,4,2,1]);
eq([H.code,H.ex,H.ey,H.kind,handle],['H11',.9,15.05,'shut',[.9,1.05,14.5]]);

export function record(hand,{pace='run',delay=0,grip='full',pause=0,read=true,mode='plain',posture='still'}={}){
  assert(Object.hasOwn(seals,hand)&&['run','walk','sneak'].includes(pace));
  assert(['open','short','retry','full'].includes(grip));
  assert(['plain','chase','turn','watch'].includes(mode));
  const shift=.18;
  if(posture!=='still'){
    assert(mode==='watch'&&['forward','lower'].includes(posture));
    assert(shift<XR.hide.leanFrom&&shift<XR.hide.riseFrom);
  }
  if(mode==='chase')assert(pace==='run'&&!delay);
  if(mode==='turn')assert(['short','open'].includes(grip));
  assert([delay,pause].every(n=>Number.isSafeInteger(n)&&n>=0));
  const pre=input(hand,'search'),{rows,marks:before}=pre;
  const prefix=[before.end,rows.length,hash(rows)];
  eq(prefix,[start,9765,seals[hand]]);
  const base=rows.at(-1),height=base.head[1],sign=hand==='left'?1:-1;
  eq([base.left.rot,base.left.buttons.some(Boolean),base.right.buttons.some(Boolean)],[[0,0,0,1],false,false]);
  const rest=V(...base.left.pos).add(offset),marks={start},legs=[];
  let at=rest,k=start,rig=5*half,pitch=-.18,yaw=0,x=.95,z=23.3;
  const hit=name=>{assert(!Object.hasOwn(marks,name));marks[name]=k;};
  function send({n=1,dx=0,dz=0,tx=0,hold=false,click=false,show=false}={}){
    const pad=structuredClone(base);
    assert(Number.isSafeInteger(n)&&n>0&&n<=per);
    assert(!tx||n===1&&Math.abs(tx)>=XR.stick.dead&&Math.abs(tx)<=1&&!dx&&!dz);
    pad.n=n;pad.head.splice(3,4,...aim(yaw,pitch).toArray());
    // A head sample in local tracking space, never a change to the
    // player's world position or the running stick. Start inside H11.
    if(posture!=='still'&&k+n>=21994&&k<22185){
      eq(n,1);
      const f=ease(Math.min((k+n-21994)/45,(22185-k-n)/45));
      pad.head[posture==='lower'?1:2]-=shift*f;
    }
    pad.left.pos=at.clone().sub(offset).toArray();
    pad.left.buttons[1]=+hold;pad.left.buttons[3]=+click;pad.left.buttons[4]=+show;
    pad.right.axes[2]=tx;rig-=tx*half/hz;
    const c=Math.cos(rig+yaw),s=Math.sin(rig+yaw);
    pad.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    rows.push(pad);k+=n;
  }
  function wait(n,chunk=per){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const d=Math.min(chunk,n);send({n:d});n-=d;}
  }
  function turn(side){
    const from=rig;
    for(let j=1;j<=hz+4;j++)send({tx:side*Math.min(1,j/5,(hz+5-j)/5)});
    assert(Math.abs(rig-from+side*half)<1e-9);
  }
  function reach(to,tilt,n=30){
    const from=at,a=pitch;
    for(let i=1;i<=n;i++){
      const f=ease(i/n);at=from.clone().lerp(to,f);pitch=a+(tilt-a)*f;send();
    }
  }
  function glance(n,to,tilt){
    const a=yaw,b=pitch;
    for(let j=1;j<=n;j++){
      const u=ease(j/n);yaw=a+(to-a)*u;pitch=b+(tilt-b)*u;send();
    }
  }
  function walk(name,right,south){
    // Three straight segments around the exhibits. One stick click
    // sustains the sprint across both corners, none on the quiet takes.
    const n=Math.hypot(right,south)*rules.player.run/rules.player[pace];
    const tilt=pace==='sneak'?.42:.9,dx=Math.sign(right)*tilt,dz=Math.sign(south)*tilt;
    const u=x+right*rules.player.run/hz,v=z+south*rules.player.run/hz;
    assert(Number.isSafeInteger(n)&&Math.abs(dx)+Math.abs(dz)===tilt);
    const click=!legs.length&&pace==='run';
    legs.push({name,x,z,u,v,start:k+1,end:k+n,pace,click});
    for(let j=0;j<n;j++){
      // Look down, keeping the head's heading fixed. A sideways sweep
      // would cross the independent stick dead zones and change the run.
      if(mode==='chase'&&name==='suits'){
        const u=ease(Math.min((j+1)/36,(n-j-1)/36));
        pitch=-.18-.53*u;
      }
      send({dx,dz,click:!j&&click});
    }
    x=u;z=v;hit(name);
  }
  wait(delay);hit('leave');turn(1);hit('face');
  walk('clear',18,0);walk('suits',0,-124);walk('stop',-18,0);
  assert(Math.hypot(x-H.ex,z-H.ey)<.06);
  wait(pause,1);hit('ready');
  function take(prefix,how){
    const mark=s=>hit(prefix+s),hold=how!=='open';
    const edge=d=>{
      const r=2*W.aside,arc=r-Math.sqrt(r*r-d*d),[a,b,c]=handle;
      return V(a-x+sign*arc,b,c-z+d).applyQuaternion(aim(-rig));
    };
    reach(edge(0),-.74);mark('contact');send({hold});mark('grip');
    for(let j=1;j<=18;j++){at=edge(.199*ease(j/18));send({hold});}
    mark('under');at=edge(how==='short'?.199:.201);send({hold});mark('pull');
    at=edge(.199);send();mark('release');reach(rest,-.18);mark('rest');
  }
  take('',grip==='retry'?'short':grip);
  if(grip==='retry')take('re','full');
  const watch=k+15*hz;
  if(mode==='watch'){
    wait(hz,1);glance(24,.21,-.56);hit('peek');
    wait(3*hz,1);glance(24,0,-.18);
  }
  wait(watch-k,1);hit('watch');
  // After a failed pull, give the player a choice: face the wood or
  // turn in place with the right stick before checking the tablet.
  wait(527*hz-k);
  if(mode==='turn'){turn(1);turn(1);}else wait(2*(hz+4),1);
  wait(530*hz-k,1);hit('listen');
  const raised=V(-.04*sign,height-XR.tablet.up-.045,-.42);
  reach(raised,-.1,24);send({show:read});hit('up');wait(3*hz,1);
  hit('read');send({show:read});hit('down');reach(rest,-.18,24);wait(hz,1);hit('end');
  eq(hash(rows.slice(0,prefix[1])),prefix[2]);
  return {hand,pace,delay,grip,pause,read,mode,posture,marks,legs,prefix,rows,commands:hash(rows)};
}
