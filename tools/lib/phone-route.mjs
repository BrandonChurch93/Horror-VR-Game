// R518. An open-loop run from the Security office to the Staff phone.
// No game state, readback, save or correction is used to drive the stick.
// The position of a controller is a head-space pose, not a body position.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {readTape} from './night-xr-tape.mjs';

export const query={mode:'live',tier:'quest',seed:44,sound:0,xrlight:'right'},eye=640;
export const modes=['release','pose','absent'];
const eq=assert.deepEqual,f=Math.fround;
const {tape:{offset},rows:opening}=readTape();
export {offset};
const body=makeBody({map,nav,sight:world.sight,free:read('data/free.u8'),rules});
const job=body.jobs.find(q=>q.code==='J2'),{x,z,yaw}=body.state,heading=yaw*180/Math.PI;
const room=JSON.parse(read('data/rooms/staff.json')).own_things.find(p=>p.code==='J2');
const props=JSON.parse(read('data/props.json')).phone_handset;
eq([x,z,job.i,job.x,job.z,job.wx,job.wz,job.secs],[23,37.4,1,42.9,2.2,42.15,2.2,4]);
eq([hz,per,rules.dt,rules.player.run,rules.player.walk,XR.turn.mode,XR.turn.smooth],[60,15,.25,4,2,'smooth',90]);
eq(room.move,[{axis:'x',back:true,body:'phone_handset',from:0,grip:[0,.1,-.25],kind:'turn',to:45}]);
eq(props.place,[{code:'J2',room:'staff',rot:90,x:42.476,y:1.2,z:2.2}]);
eq([room.face,room.tell,XR.fix.ear],[[1,0],[42.162,1.12,2.2],.25]);

// Rotate the handset's local grip around its hinge, then mount the
// assembly on the west wall. Do not aim at the alert light (1.12 m).
export function arc(q){
  const a=q*Math.PI/4,c=Math.cos(a),s=Math.sin(a);
  return [42.476+.1*s-.25*c,1.2+.1*c+.25*s,2.2];
}

export function route(mode){
  assert(modes.includes(mode)||mode==='fallback'||mode==='lit');
  const rows=structuredClone(opening.slice(0,3)),labels=['enter','title','start'],photos=[];
  eq(rows.map(r=>r.n),[0,hz,0]);
  const k=[-hz,0,0],poses=structuredClone(rows[0]);
  let at=0;
  function send(n,label='',photo=false){
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    assert(!label||(!labels.includes(label)&&/^[a-z0-9-]+$/.test(label)));
    rows.push({...structuredClone(poses),n});labels.push(label);k.push(at+=n);
    if(photo){assert(label);photos.push(label);}
  }
  function until(step,label='',photo=false){
    assert(step>at);
    while(step-at>hz)send(hz);
    send(step-at,label,photo);
  }
  const L=poses.left,R=poses.right;
  function tablet(label){L.buttons[4]=1;send(1,label);L.buttons[4]=0;}
  function pitch(deg){
    const h=deg*Math.PI/360;
    poses.head.splice(3,4,f(Math.sin(h)),0,0,f(Math.cos(h)));
  }
  function turn(angle,label){
    const n=Math.ceil(Math.abs(angle)*hz/XR.turn.smooth-1e-7);
    R.axes[2]=f(-angle*hz/(n*XR.turn.smooth));
    assert(Math.abs(R.axes[2])>=XR.stick.dead&&Math.abs(R.axes[2])<=1);
    until(at+n,label);R.axes[2]=0;
  }
  function run(n,x,y,label='',photo=false,click=false){
    L.axes[2]=x;L.axes[3]=y;
    if(click){L.buttons[3]=1;send(2);L.buttons[3]=0;n-=2;}
    until(at+n,label,photo);
    L.axes[2]=L.axes[3]=0;
  }
  send(20,'office',true);
  until(1575,'before');send(1,'break');
  // The lit control takes the same route; it is caught at the phone.
  // Tap the right trigger after lowering the tablet, then once more as
  // the guard turns toward the handset. Neither touch is a use request.
  const toggle=Number(mode!=='lit');
  tablet('raise');send(30,'alert',true);tablet('lower');
  R.buttons[0]=toggle;send(30,'down');R.buttons[0]=0;
  turn(270-heading,'east');
  run(44,0,-1,'threshold',false,true);run(22,0,-1,'lobby');
  turn(90,'north');
  run(99,0,-1,'settee',false,true);run(39,1,0,'arch');
  run(57,0,-1,'mammoth',true);run(60,-1,0,'aisle');
  run(138,0,-1,'past-mammoth');run(60,1,0,'centre');run(96,0,-1,'corridor');
  turn(-90,'back-rooms');
  run(240,0,-1,'door',true,true);
  turn(90,'staff');
  run(57,0,-1,'table',false,true);run(30,-1,0,'beside');run(81,0,-1,'past-table');
  R.buttons[0]=toggle;turn(90,'west');R.buttons[0]=0;
  run(33,0,-1,'stand'); // walk the last 1.10 m
  pitch(-24);
  // Flashlight in the right hand, aimed across the work from the side.
  R.rot=[0,f(Math.sin(.22)),0,f(Math.cos(.22))];
  until(at+per-(at-1)%per,'phone',true);
  const home=L.pos,point=([a,b,c])=>{L.pos=[2.2-c,b,a-42.9].map((v,i)=>f(v-offset[i]));};
  const ear=[42.83,1.60,2.35],hook=[42.35,1.30,2.2];
  function grip(value){L.buttons[1]=value;}
  if(mode==='fallback'){
    // Separate offline control. Where props are missing, actually take
    // the plain handset, lift, pause away from the ear, listen and return.
    point(hook);send(per,'hook');grip(1);send(per,'take');
    point(ear);send(3*per,'lift');point(hook);send(2*per,'mute');
    point(ear);until(at+8*per,'listen');send(2*per,'wait');
    point(hook);send(4*per,'hang');grip(0);send(per,'off');
  }else{
    // A squeeze near the ear, away from the phone, cannot take the part.
    point(ear);grip(1);send(2*per,'ear-only');
    grip(0);point(arc(0));send(per,'reach',true);
    grip(1);send(1,'take',true);send(per-1,'lift-1');
    for(let i=2;i<=8;i++){point(arc(i/16));send(per,'lift-'+i,i===4||i===8);}
    // One matched half-second interruption, sampled on both sides of
    // the first rules update. In "pose" both spaces go away but the
    // squeeze is still readable. In "absent" no left source is present.
    if(mode==='release'||mode==='lit')grip(0);else poses.loss=mode;
    send(1,'drop',true);send(per-1,'stop',true);send(per,'rest',true);
    // Return to the base, not to the half-way mark. A closed return
    // and a new squeeze are different, even in the very same place.
    delete poses.loss;point(arc(0));
    send(1,'back',true);send(2*per-1,'waiting',true);
    grip(0);send(per,'open',true);
    grip(1);send(1,'squeeze',true);send(2*per-1,'still',true);
    point(arc(3/16));send(per,'short');
    point(arc(8/16));send(1,'caught-up',true);send(per-1,'lift-9',true);
    for(let i=10;i<=16;i++){
      point(arc(i/16));
      if(i===16)send(per-1,'last',true);
      send(i===16?1:per,'lift-'+i,i===12||i===16);
    }
    send(1,'freed');send(per-1,'spring');
    grip(0);L.pos=home;send(per,'green',true);
    pitch(0);R.rot=[0,0,0,1];tablet('verify');send(2*per,'clear',true);
    tablet('put-down');send(2*per,'finish');
  }
  return {mode,rows,k,labels,photos,commands:hash(rows)};
}
