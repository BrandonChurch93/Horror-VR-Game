// R795. Build the entire input before starting the night. From the
// title through H23, J3, H10 and J6 keep the previous controller tape,
// including the keypad retry and the smooth turn out into Armour hall.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Vector3,Quaternion,Euler,MathUtils} from 'three';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {input} from './warder-check.mjs';
import {tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,quarter=Math.PI/2;
const v=(...x)=>new Vector3(...x),offset=v(...tape.offset);
const rot=(yaw,pitch=0)=>new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ'));
const ease=t=>MathUtils.smoothstep(t,0,1);
export const box=map.hides[10],grip=JSON.parse(readFileSync('data/rooms.json')).armour.own_things.find(t=>t.code===box.code).grip;
eq([box.code,box.ex,box.ey,box.kind,grip,map.hides[11].code],['H11',.9,15.05,'shut',[.9,1.05,14.5],'H12']);
eq([hz,per,XR.turn.smooth,XR.turn.mode,XR.way.pull,XR.way.aside,rules.player.run,rules.player.walk,rules.player.sneak],
  [60,15,90,'smooth',.2,.18,4,2,1]);
// SHA-256 of the unmodified inputs through the end of the turn, not
// the eight seconds of standing still used for the earlier comparison.
const prefixes={
  off:{right:['c50c685485e994835d2c000319d4fe81933b666963ee4501dfa67e993295c8de',
    '569de43bbdb186a25f5c40a97ccb0a72c79d7c4bcb5d7f501abf5fbde66b3de3'],
    left:['59a442e0f3944bf5b2ece32e7d4b04877e44111141dfe1894b59097925ff5708',
    'd753753261379fe239f06b063bdd7f418d82d183745ecc8fb2bd46b0de83c2d7']},
  later:{right:['25a1761cf47bfb8423be23cc49c7b02986eb9d23b52f5ccbaeb5b4fbfa18e9dd',
    '09f477e651267df4dcd45d602dc34a0ad4618a408dfa4b9f0d81e436fd8fc281'],
    left:['aa0f15f7c4a382bf1438b65b7dbf98b582ef9a03c29e3e9e9908c611170703c7',
    '683ee51c8f5ecc97f85115d7061747a517ea99dee53a7c6a4b5ba190614e7526']}
};

export function escape({hand='right',action='same',prior='off',speed='run',bearing='east',
  delay=0,attempt='full',show=true,peek=false,burn=0,glance=false}={}){
  assert(['off','later'].includes(prior)&&['same','switch'].includes(action));
  assert(['east','north','south'].includes(bearing)&&['run','walk','sneak'].includes(speed));
  assert(['short','open','full','retry'].includes(attempt)&&Number.isSafeInteger(delay)&&delay>=0);
  assert(Number.isInteger(burn)&&(burn===-1||burn===0||burn>=2&&burn<=274));
  assert([true,false,'raw'].includes(glance));
  if(glance||burn)eq([bearing,speed],['east','run']);
  if(glance===true)eq(delay,12);
  if(glance==='raw')eq(delay,0);
  const pre=glance===true?-.20:0;
  const p=input(prior,hand,action),{out,next,rows}=p;
  eq(next.end-next.facing,8*hz);
  const cut=rows.splice(-8*hz);
  assert(cut.every(r=>r.n===1&&r.left.axes[2]===0&&r.right.axes[2]===0));
  const anchor={step:next.facing,count:rows.length,hash:hash(rows)};
  eq([anchor.step,anchor.count],prior==='off'?[20860,10512]:[23575,12219]);
  eq(anchor.hash,prefixes[prior][hand][+(action==='switch')]);
  // The turn ends on a 0.2 stick sample. Retain it in the prefix
  // and start moving from the first neutral pad, not the previous one.
  eq(rows.at(-1).right.axes[2],.2);
  const base=cut[0],rest=v(...base[out].pos).add(offset),height=base.head[1];
  for(const h of ['left','right'])eq([base[h].axes.slice(2),base[h].buttons.some(Boolean)],[[0,0],false]);
  eq(base[out].rot,[0,0,0,1]);
  const mark={start:anchor.step},legs=[],contacts=[];
  let k=mark.start,x=.95,z=23.3,angle=-quarter,pan=0,pitch=-.18,at=rest;
  const hit=id=>{assert(!Object.hasOwn(mark,id));mark[id]=k;};
  function send({n=1,turn=0,dx=0,dz=0,click=false,hold=false,tablet=false,cam=false}={}){
    assert(n>0&&n<=per&&Number.isInteger(n));
    assert(!turn||n===1&&!dx&&!dz&&Math.abs(turn)>=XR.stick.dead&&Math.abs(turn)<=1);
    const r=structuredClone(base);
    angle-=turn*quarter/hz;
    r.n=n;r.head.splice(3,4,...rot(pan,pitch).toArray());
    r[out].pos=at.clone().sub(offset).toArray();
    r[out].buttons[1]=+hold;r[out].buttons[4]=+tablet;r[out].buttons[5]=+cam;
    // A one-sample trigger on the actual lamp controller, not a change
    // to the rules' light flag. -1 means do not squeeze a second time.
    if(burn&&(k===anchor.step+delay||burn>0&&k===anchor.step+delay+burn)){
      eq(n,1);r[out==='right'?'left':'right'].buttons[0]=1;
    }
    // Sticks and stick clicks stay on the physical controllers. A
    // swapped torch only moves the interaction to the other hand.
    r.left.buttons[3]=+click;r.right.axes[2]=turn;
    const c=Math.cos(angle+pan),s=Math.sin(angle+pan);
    r.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    if(glance!=='raw')assert(r.left.axes.slice(2).every(u=>Math.abs(u)<1e-9||Math.abs(u)>=XR.stick.dead));
    rows.push(r);k+=n;
  }
  function wait(n,chunk=1){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const size=Math.min(n,chunk);send({n:size});n-=size;}
  }
  function turn(dir,to){
    const from=pitch,a=angle,startPan=pan;
    for(let j=1;j<=hz+4;j++){
      if(startPan)pan=startPan*(1-ease(j/12));
      pitch=from+(to-from)*ease(j/(hz+4));
      send({turn:dir*Math.min(1,j/5,(hz+5-j)/5)});
    }
    assert(Math.abs(angle-a+dir*quarter)<1e-9);
  }
  function reach(target,tilt,n=30){
    const from=at,before=pitch;
    for(let i=1;i<=n;i++){
      const t=ease(i/n);at=from.clone().lerp(target,t);pitch=before+(tilt-before)*t;send();
    }
  }
  function move(name,east,south){
    const n=Math.hypot(east,south)*rules.player.run/rules.player[speed];
    const tilt=speed==='sneak'?.42:.9,dx=tilt*Math.sign(east),dz=tilt*Math.sign(south);
    const u=x+east*rules.player.run/hz,w=z+south*rules.player.run/hz;
    const click=!legs.length&&speed==='run';
    assert(Number.isSafeInteger(n)&&Math.abs(dx)+Math.abs(dz)===tilt&&pan===pre);
    legs.push({name,x,z,u,v:w,start:k+1,end:k+n,speed,click});
    for(let i=0;i<n;i++){
      // Look over the right shoulder, then back toward the door.
      // The left stick is relative to the headset. Counter-rotate
      // it in send() so the run follows the original three legs.
      if(glance&&name==='suits'){
        const u=ease(Math.min(i+1,n-i-1)/42);
        pan=pre+(-1.13-pre)*u;pitch=-.18+.09*u;
      }
      send({dx,dz,click:click&&!i});
    }
    assert(pan===pre);
    x=u;z=w;hit(name);
  }
  // Near neutral, one axis would be silently dropped by the game
  // while the head turns. Start and finish that part on planted feet.
  // 'raw' reproduces the rejected run; never use it as a matched pair.
  if(pre)for(let j=1;j<=delay;j++){pan=pre*ease(j/delay);send();}
  else wait(delay);
  hit('ready');
  if(bearing!=='east')turn(bearing==='north'?-1:1,-.55);
  hit('leave');
  move('aisle',18,0);move('suits',0,-124);move('stop',-18,0);
  assert(Math.hypot(x-box.ex,z-box.ey)<.06);
  if(bearing==='south')turn(-1,-.36);
  if(bearing!=='north')turn(-1,-.18);
  assert(Math.abs(angle)<1e-8);hit('facing');
  const edge=length=>{
    const side=out==='right'?-1:1,r=2*XR.way.aside,arc=r-Math.sqrt(r*r-length*length);
    return v(grip[0]-x+side*arc,grip[1],grip[2]-z+length).applyQuaternion(rot(-angle));
  };
  function pull(kind){
    const held=kind!=='open',d=kind==='short'?.199:.201;
    reach(edge(0),-.74);
    const contact=k;send({hold:held});
    for(let i=1;i<=18;i++){at=edge(.199*ease(i/18));send({hold:held});}
    at=edge(d);send({hold:held});
    contacts.push({kind,contact,squeeze:contact+1,under:k-1,pull:k,release:k+1});
    at=edge(.199);send();reach(rest,-.18);
  }
  if(attempt==='retry')pull('short');
  pull(attempt==='retry'?'full':attempt);hit('rest');
  // Only look back after the hand is clear. A failed grip still
  // leaves the guard exposed to exactly the same night.
  if(peek){turn(1,-.36);turn(1,-.48);}
  hit('turned');wait(15*hz);hit('watch');
  // No seek: send the idle controllers through every intervening
  // step. Resume single samples in time for the next tablet check.
  wait(529*hz-k,per);hit('listen');
  reach(v(out==='right'?.04:-.04,height-XR.tablet.up-.045,-.42),-.1,24);
  send({tablet:show});hit('up');
  wait(hz-1);send({cam:show&&prior==='off'});hit('second');
  wait(per-1);send({cam:show&&prior==='off'});hit('third');
  wait(3*hz);send({tablet:show});hit('down');reach(rest,-.18,24);wait(hz);hit('end');
  eq(rows.slice(2).reduce((s,r)=>s+r.n,0),mark.end);
  eq(hash(rows.slice(0,anchor.count)),anchor.hash);
  return {...p,prior,speed,bearing,delay,attempt,show,peek,burn,glance,anchor,mark,contacts,travel:legs,
    legs:[...p.legs,...legs],marks:{...p.marks,end:mark.end},rows,inputs:hash(rows)};
}
