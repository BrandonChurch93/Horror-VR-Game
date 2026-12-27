// R774. Continue the two delayed returns from the title to 6 AM.
// The only inputs are the original controllers, sticks and head poses.
// Do not read a pursuer, a body, an outcome or a saved state to steer.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,MathUtils,Quaternion,Vector3} from 'three';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {record as recorder,seed,second as prior} from './reboot-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,smooth=f=>MathUtils.smoothstep(f,0,1);
const V=(...a)=>new Vector3(...a),offset=V(...tape.offset);
export const start=35284,dawn=rules.night*hz-per+1,H=map.hides[21];
export {seed};
export const second={...prior,next:{...prior.next,next:{after:start,code:H.code}}};
const W=XR.way,rooms=JSON.parse(readFileSync('data/rooms.json'));
const grip=rooms.office.own_things.find(o=>o.code===H.code).grip;
eq([seed,hz,per,dawn,H.code,H.x,H.y,H.ex,H.ey,H.kind,grip],
  [19,60,15,43186,'H22',21.2,39.5,21.2,38.7,'shut',[21.38,1.02,39.15]]);
eq([XR.turn.mode,XR.turn.smooth,XR.stick.walkAt,W.grip,W.pull,W.aside,rules.player.run,rules.player.walk,rules.player.sneak],
  ['smooth',90,.7,.14,.2,.18,4,2,1]);
const seals={
  left:{full:'36d8f497103b65167b8b3223c972b6db8504c76ab0b21925f877db6bc696f9bc',
    short:'892fe36c00d090acad535601141b899582d0b55d925cc3ae92be2af667f21560'},
  right:{full:'04a10945cf873ee622a6c3b65d3cc3695e128d687293148a15f4902bf52cd8cf',
    short:'77f0bcff51bb5ae57784334b70a0e71b2ddbe38804ec0d4ddaef8cb27dafe4ac'}
};

// Fixed recipes shared between two separate processes. The caller must
// make a new input sequence for every outing, including negative cases.
export const plans={
  run:{},lost:{press:'short'},walk:{pace:'walk'},quiet:{pace:'sneak'},
  miss:{pull:'short'},open:{pull:'open'},again:{pull:'retry'},
  late:{delay:6600},turn:{delay:6600,counter:90},back:{delay:6600,counter:105},
  escape:{delay:6600,pace:'sneak'},dark:{delay:6600,pace:'sneak',press:'short'}
};
export function take(hand,name){
  assert(Object.hasOwn(plans,name),name);
  return record(hand,plans[name]);
}

export function record(hand,{press='full',pace='run',pull='full',delay=0,read=true,looks=[],counter=0}={}){
  assert(['left','right'].includes(hand)&&['full','short'].includes(press));
  assert(['run','walk','sneak'].includes(pace)&&['full','short','open','retry'].includes(pull));
  assert(Number.isInteger(delay)&&delay>=0&&delay%per===0);
  assert([0,90,105].includes(counter)&&(!counter||pace==='run'));
  const p=recorder(hand,{delay:24*hz,press}),{rows}=p,base=rows.at(-1);
  const prefix=[p.marks.end,rows.length,p.commands];
  eq(prefix,[start,13901,seals[hand][press]]);
  eq([p.marks.finish,p.marks.camera3,p.marks.camera4],[35025,35132,35193]);
  for(const pad of [base.left,base.right])eq([pad.axes.slice(2),pad.buttons.some(Boolean)],[[0,0],false]);
  eq(base.left.rot,[0,0,0,1]);
  const origin=V(...base.left.pos).add(offset),side=hand==='left'?1:-1;
  const marks={start},legs=[],reach=[],gazes=[];
  let at=origin,k=start,pitch=-.18,yaw=0,x=25.3,z=37.45-44/hz;
  const mark=key=>{assert(!Object.hasOwn(marks,key));marks[key]=k;};
  // The swap in tins-route exchanges physical controllers, never sticks.
  // All motion, tilts, finger travel and button edges are single steps.
  function send({n=1,tx=0,move=0,click=false,hold=false,show=false}={}){
    assert(Number.isSafeInteger(n)&&n>0&&n<=per);
    assert(!(tx&&move)&&Math.abs(tx)<=1&&Math.abs(move)<=1);
    const row=structuredClone(base);row.n=n;
    row.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ')).toArray());
    row.left.pos=at.clone().sub(offset).toArray();
    row.left.buttons[1]=+hold;row.left.buttons[3]=+click;row.left.buttons[4]=+show;
    row.left.axes[3]=move;row.right.axes[2]=tx;
    rows.push(row);k+=n;
  }
  function wait(len,chunk=per,hold=false){
    assert(Number.isInteger(len)&&len>=0,'idle span '+len+' at '+k);
    while(len){const n=Math.min(len,chunk);send({n,hold});len-=n;}
  }
  function aim(to,tilt,n=30,angle=0){
    const a=at,b=pitch,c=yaw;
    for(let i=1;i<=n;i++){
      const f=smooth(i/n);
      at=a.clone().lerp(to,f);pitch=b+(tilt-b)*f;yaw=c+(angle-c)*f;
      send();
    }
  }
  function turn(key){
    let degrees=0;
    for(let j=1;j<=hz+4;j++){
      const tx=-Math.min(1,j/5,(hz+5-j)/5);
      // Optional look back over the right shoulder during the first
      // left stick-turn. No additional steps or changes to the turn.
      if(counter&&key==='west'){
        const f=smooth(j/hz);
        yaw=-rad*counter*f;pitch=-rad*(8+19*f);
      }
      assert(-tx>=XR.stick.dead);degrees-=tx*XR.turn.smooth/hz;send({tx});
    }
    assert(Math.abs(degrees-90)<1e-9);mark(key);
  }
  function walk(name,west,south,tilt){
    const d=Math.hypot(west,south),n=d/rules.player[pace],u=x-west/hz,v=z+south/hz;
    const move=(name==='back'?1:-1)*(pace==='sneak'?.42:.9),a=pitch;
    assert(Number.isInteger(n)&&n>0&&!(west&&south));
    legs.push({name,start:k+1,end:k+n,x,z,u,v,pace});
    for(let i=1;i<=n;i++){
      pitch=a+(tilt-a)*smooth(i/n);
      if(counter&&name==='desk')yaw=-rad*counter*(1-smooth(i/n));
      send({move,click:i===1&&pace==='run'});
      // Movement is head-relative. If the guard reaches this leg,
      // ease the head home and keep moving west by strafing.
      if(yaw)rows.at(-1).left.axes.splice(2,2,-move*Math.sin(yaw),move*Math.cos(yaw));
    }
    x=u;z=v;mark(name);
  }
  wait(delay);mark('leave');
  walk('back',0,60,-8*rad);turn('west');
  walk('desk',244,0,-8*rad);turn('south');
  walk('stop',0,60,-30*rad);send();mark('locker');
  assert(Math.hypot(x-H.ex,z-H.ey)<.04);

  // Follow the outside handle around its hinge. Stop deliberately
  // 1 mm short before the final pull, with the opposite hand resting.
  const w=2*W.aside;
  const handle=d=>V(x-grip[0]+w-Math.sqrt(w*w-d*d),grip[1],z-grip[2]+d);
  const take=handle(0),tilt=-50*rad;
  if(pull==='retry'){
    const outside=take.clone();outside.x-=W.grip+.001;
    aim(outside,tilt);send({hold:true});mark('miss');
    for(let i=1;i<=18;i++){at=outside.clone().lerp(take,smooth(i/18));send({hold:true});}
    mark('closed');send();wait(5,1);mark('again');
  }else aim(take,tilt);
  const hold=pull!=='open';send({hold});mark('take');
  for(let i=1;i<=30;i++){
    const d=(W.pull-.001)*smooth(i/30);at=handle(d);send({hold});reach.push([k,d]);
    if(i===15)mark('half');
  }
  mark('edge');wait(per-k%per+3,1,hold);mark('short');
  const end=W.pull+(pull==='short'?-.001:.001);at=handle(end);send({hold});mark('pull');
  wait(2,1,hold);send();mark('release');wait(per-k%per,1);mark('pending');
  send();mark('enter');aim(origin,-.18);wait(44,1);mark('inside');send();mark('hidden');
  wait(hz,1);mark('outlook');
  // Predetermined head motion, never an aim-at-actor correction.
  for(const [key,step,angle,pit,len,linger] of looks){
    assert(Math.abs(angle)<=180&&Math.abs(pit)<80&&len>=1&&linger>=0);
    wait(step-len-k);aim(origin,pit*rad,len,angle*rad);mark(key);
    wait(linger,1);aim(origin,-.18,len);gazes.push([key,step,angle,pit,len,linger]);
  }
  wait(42960-k);mark('raise');
  aim(V(-.04*side,base.head[1]-XR.tablet.up-.045,-.42),-.1);
  send({show:read});mark('up');wait(60,1);mark('page');
  wait(60,1);mark('last');send({show:read});mark('down');
  aim(origin,-.18);wait(dawn-k-1,1);mark('before');send();mark('end');
  eq([k,hash(rows.slice(0,prefix[1]))],[dawn,prefix[2]]);
  return {hand,press,pace,pull,delay,read,counter,gazes,marks,legs,reach,rows,prefix,commands:hash(rows)};
}
