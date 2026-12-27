// R771. Continue the seed 19 guard, including the unsuccessful grips
// at the Riser cupboard. No body, AI, camera, timer or simulation edits.
// The inputs for a whole branch are fixed before opening its session.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,rules,hash,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {record} from './grille-input.mjs';
import {faces} from './sally-input.mjs';
import {tape} from './tins-input.mjs';

const eq=assert.deepStrictEqual,half=Math.PI/2,turnRate=XR.turn.smooth*Math.PI/(180*hz);
const V=(...a)=>new T.Vector3(...a),Q=(...a)=>new T.Quaternion(...a);
const tilt=a=>Q().setFromAxisAngle(V(1,0,0),a),offset=V(...tape.offset);
const ease=u=>T.MathUtils.smoothstep(u,0,1);
const H=map.hides[9],J=map.jobs.find(j=>j.code==='J6'),D=map.doors.find(d=>d.code==='D10');
export const start=17385,heading=Math.atan2(H.x-H.look[0],H.y-H.look[1]);
const seals={
  left:'07b911177aa8c865d431f2fcd743af66aed24aff0db76206c28085409da9b79c',
  right:'63b3dc66aecd9ed67c2fd861c33999752054fdb092132a637ad2657fa5b4b0f5'
};
eq([H.code,H.ex,H.ey,H.look,D.x,D.y,J.y,J.secs,XR.fix.in],['H10',48.95,11.65,[56.95,11.5],8.5,13,23.3,4,.006]);
eq([hz,per,XR.turn.mode,XR.turn.smooth,rules.player.run,rules.player.walk,rules.player.sneak],[60,15,'smooth',90,4,2,1]);

// The first turn begins at the oblique bearing actually left by H10.
// Ease the right stick in and out, staying outside the dead zone.
function swing(by){
  const exact=Math.abs(by)/turnRate,n=Math.ceil(exact-1e-10)+4;
  const a=Array.from({length:n},(_,i)=>-Math.sign(by)*Math.min(1,exact/(n-4))*Math.min(1,(i+1)/5,(n-i)/5));
  assert(a.every(x=>Math.abs(x)>=XR.stick.dead&&Math.abs(x)<=1));
  assert(Math.abs(a.reduce((v,x)=>v-x*turnRate,0)-by)<1e-10);
  return a;
}
export function walk(hand,{pace='run',wait=0,look=null,enter='retry',hall=pace,burst=null,read=true,reverse=false,watch=null,dip=false}={}){
  assert(Object.hasOwn(seals,hand)&&[pace,hall].every(s=>['run','walk','sneak'].includes(s)));
  assert(['retry','short','full','miss'].includes(enter));
  assert(Number.isSafeInteger(wait)&&wait>=0);
  assert([null,'hold','back'].includes(look));
  assert([null,'panel','search'].includes(watch));
  assert(!dip||pace==='run'&&!reverse&&wait===0);
  assert(burst===null||hall==='run'&&Number.isInteger(burst)&&burst>=0&&burst<=75);
  const prior=record(hand,{east:'run',look:true,brake:300,alarm:true});
  const {rows,marks:before}=prior,prefix={steps:before.end,rows:rows.length,hash:hash(rows)};
  eq(prefix,{steps:start,rows:7529,hash:seals[hand]});
  eq([prior.before.turned,prior.before.resultRead,before.secondPull,before.pushOut],[8041,8118,9904,17275]);
  const base=rows.at(-1),height=base.head[1],side=hand==='left'?-1:1;
  for(const p of [base.left,base.right])eq([p.axes.slice(2),p.buttons.some(Boolean)],[[0,0],false]);
  const rest=V(.22*side,1.19,-.31),marks={start},legs=[],touches=[];
  let rig=heading,at=rest,pitch=-.18,k=start,x=H.ex,z=H.ey;
  const hit=name=>{assert(!Object.hasOwn(marks,name));marks[name]=k;};
  function send({n=1,turn=0,dx=0,dz=0,click=false,screen=false,cam=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=per);
    assert(!turn||n===1);
    rig-=turn*turnRate;
    const row=structuredClone(base),c=Math.cos(rig),s=Math.sin(rig);
    row.n=n;row.head=[0,height,0,...tilt(pitch).toArray()];
    row.left.pos=at.clone().sub(offset).toArray();
    row.left.buttons[3]=+click;row.left.buttons[4]=+screen;row.left.buttons[5]=+cam;
    row.right.axes[2]=turn;
    // Keep movement on the physical left stick. Turn on planted
    // feet so the two axes never drift through their dead zones.
    assert(!turn||!dx&&!dz);
    row.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    rows.push(row);k+=n;
  }
  function still(n,chunk=1){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const d=Math.min(n,chunk);send({n:d});n-=d;}
  }
  function reach(n,dest,p){
    const a=at,b=pitch;
    for(let i=1;i<=n;i++){
      const t=ease(i/n);at=a.clone().lerp(dest,t);pitch=b+(p-b)*t;send();
    }
  }
  function leg(name,u,v,speed){
    const prev=legs.at(-1);
    if(prev?.end===k&&prev.speed==='run'&&speed!=='run')send();
    const n=Math.round(Math.hypot(u-x,v-z)*hz/rules.player[speed]);
    assert(n>0&&Math.abs(n*rules.player[speed]/hz-Math.hypot(u-x,v-z))<1e-7);
    const d=speed==='sneak'?.42:.9,dx=d*Math.sign(u-x),dz=d*Math.sign(v-z);
    eq(Math.abs(dx)+Math.abs(dz),d);
    const click=speed==='run'&&(prev?.end!==k||prev.speed!=='run');
    legs.push({name,start:k+1,end:k+n,x,z,u,v,speed});
    for(let i=0;i<n;i++){
      // Optional recorded head tilt. Look down from metre 16 to 19
      // and back up by metre 22. Feet and both controllers are unchanged.
      if(dip&&name==='lane'){
        const along=(i+1)*rules.player.run/hz;
        pitch=-.18-.66*ease(1-Math.abs(along-19)/3);
      }
      send({dx,dz,click:!i&&click});
    }
    x=u;z=v;hit(name);
  }
  still(wait,per);hit('leave');
  // Face either way on the straight, using the same departure time.
  // Match the longer turn by waiting with both sticks centred.
  const forward=swing(half-heading),turns=reverse?swing(-half-heading):forward;
  for(const turn of turns)send({turn});
  still(forward.length-turns.length);
  hit('west');
  leg('lane',D.x+.05,z,pace);
  assert(Math.abs(rig-(reverse?-half:half))<1e-9);
  for(const turn of swing(reverse?-half:half))send({turn});
  hit('south');
  leg('horse',x,18.25,hall);leg('cannon',5.95,z,hall);
  // Isolate the last five metres south past the cannon. A release
  // costs one real step. The next run would need a new click.
  if(burst)leg('burst',x,z+burst*rules.player.run/hz,'run');
  const last=burst===null?hall:'walk';
  if(burst!==75)leg('clear',x,23.25,last);
  leg('align',x,J.y,'sneak');
  for(const turn of swing(-half))send({turn});
  leg('wall',.95,z,last);send();hit('stop');
  // Both alternatives let go of the movement stick and lower the
  // gaze for exactly as long. Only the right stick differs.
  function check(by,from,to,rotate){
    const a=swing(by);
    for(const [i,turn] of a.entries()){
      pitch=from+(to-from)*ease((i+1)/a.length);
      send({turn:rotate?turn:0});
    }
  }
  if(look){
    check(-Math.PI,-.18,-.60,look==='back');hit('glance');still(hz);
    check(Math.PI,-.60,-.18,look==='back');hit('return');
  }
  hit('ready');
  assert(Math.abs(rig-(reverse?-3*half:half))<1e-9);
  // Four registered GLB faces, not the approximate centre of J6.
  // A short fourth hold returns all the way out before a new press.
  const tip=V(...XR.fix.tipGlove);tip.x*=-side;
  function press(i,mm){
    const [a,b,c]=faces[i],aim=d=>V(a-x-d/1000,b,c-z).applyAxisAngle(V(0,1,0),-rig).sub(tip);
    reach(i?12:36,aim(-22),-.48);const hover=k;
    still((per-1-k%per+per)%per);
    at=aim(5);send();const short=k;
    at=aim(mm);send();const touch=k;
    still(hz-1);const last=k;
    at=aim(-22);send();const lift=k;
    touches.push({i,hover,short,touch,last,lift,d:mm});
  }
  for(const i of [0,1,2])press(i,10);
  if(watch){
    // Set the hand down after 9, then inspect the floor to the left.
    // Turn back to the panel and reach again. No targeting by actor
    // position; the controls know only the keypad and the wall.
    reach(14,rest,-.48);hit('away');
    check(half,-.48,-1.04,watch==='search');hit('side');still(hz);
    check(-half,-1.04,-.48,watch==='search');hit('resume');
  }
  press(3,enter==='full'?10:5);
  if(enter==='retry'||enter==='miss')press(3,enter==='retry'?10:5);
  reach(24,rest,-.18);hit('rest');
  reach(24,V(.04*side,height-XR.tablet.up-.045,-.42),-.1);
  send({screen:read});hit('up');still(hz);
  for(const c of [2,3]){send({cam:read});hit('cam'+c);still(14);}
  still(hz);send({screen:read});hit('down');
  reach(25,rest,-.18);still(hz);hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.hash);
  return {hand,pace,hall,look,wait,enter,burst,read,reverse,watch,marks,legs,touches,prefix,rows,commands:hash(rows)};
}
