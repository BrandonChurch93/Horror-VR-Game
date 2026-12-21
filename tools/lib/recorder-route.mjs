// R525. Walk to Restart after the camera cuts out. All inputs fixed in advance.
// No game readback, position corrections or interaction triggers.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {readTape} from './night-xr-tape.mjs';

export const query={mode:'live',tier:'quest',seed:132,sound:0,xrlight:'right'},eye=640;
export const modes=['hold','lift'];
const eq=assert.deepEqual,f=Math.fround;
const {tape:{offset},rows:opening}=readTape();
export {offset};
const body=makeBody({map,nav,sight:world.sight,free:read('data/free.u8'),rules});
const job=body.jobs.find(q=>q.code==='J11'),{x,z,yaw}=body.state,heading=yaw*180/Math.PI;
const room=JSON.parse(read('data/rooms/office.json')).own_things.find(p=>p.code==='J11');
const props=JSON.parse(read('data/props.json')).recorder_restart;
eq([x,z,job.i,job.x,job.z,job.wx,job.wz,job.secs],[23,37.4,10,25.4,36.75,25.4,36.2,8]);
eq([hz,per,rules.dt,rules.player.run,rules.player.walk,XR.turn.mode,XR.turn.smooth],[60,15,.25,4,2,'smooth',90]);
eq(room.move,[{axis:'z',body:'recorder_restart',from:0,grip:[0,0,.02],kind:'slide',to:-.002}]);
eq(props.place,[{code:'J11',room:'office',rot:0,x:25.4,y:1.25,z:36.18}]);
eq([XR.fix.in,XR.fix.press,XR.fix.tipGlove],[.006,.05,[.021,.032,-.11]]);

export function route(mode){
  assert(modes.includes(mode));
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
  function press(key,label,photo=false){L.buttons[key]=1;send(1,label,photo);L.buttons[key]=0;}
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
  function move(n,x,y,label,photo=false,click=false){
    L.axes[2]=x;L.axes[3]=y;
    if(click){L.buttons[3]=1;send(2);L.buttons[3]=0;n-=2;}
    until(at+n,label,photo);
    L.axes[2]=L.axes[3]=0;
  }
  send(20,'office',true);
  // The director prefers work at least 25 m away. A stationary guard
  // gets the case (J7) on this seed, not the recorder. A real run to
  // the Service corridor puts the office back in the candidate set.
  eq(rules.jobs.minWalk,25);
  turn(270-heading,'east');
  move(44,0,-1,'threshold',false,true);move(22,0,-1,'lobby');
  turn(90,'north');
  move(99,0,-1,'settee',false,true);move(39,1,0,'arch');
  move(57,0,-1,'mammoth',true);move(60,-1,0,'aisle');
  move(138,0,-1,'past-mammoth');move(60,1,0,'centre');move(96,0,-1,'corridor',true);
  // Use Y three times to distinguish a restored selection from the default.
  until(22*hz,'ready');press(4,'raise');send(20,'first',true);
  for(let i=2;i<=4;i++){press(5,'next-'+i);send(per,'view-'+i,i===4);}
  until(1530,'before',true);send(1,'break',true);send(30,'alert',true);
  press(4,'lower');send(2*per,'down');
  turn(-180,'south');
  move(96,0,-1,'hall',true,true);move(60,1,0,'return-aisle');
  move(138,0,-1,'return-mammoth',true);move(60,-1,0,'return-centre');
  move(57,0,-1,'return-arch');move(39,1,0,'return-settee');
  move(99,0,-1,'return-lobby');
  turn(-90,'west');move(60,0,-1,'return-office',true);
  turn(-90,'rack');
  pitch(-20);
  R.rot=[0,f(Math.sin(.17)),0,f(Math.cos(.17))];
  move(6,0,-1,'metre',true);
  move(12,0,-1,'stand');
  pitch(-31);
  R.rot=[0,f(Math.sin(.25)),0,f(Math.cos(.25))];
  until(at+per-(at-1)%per,'panel',true);
  const home=L.pos;
  function finger(depth){
    // Left glove aimed straight toward -Z. Only the resting face of
    // the real cap is used, never a sampled position from a game run.
    L.pos=[0,1.25,36.2-depth-36.8].map((d,i)=>f(d-XR.fix.tipGlove[i]-offset[i]));
  }
  finger(-.030);send(per,'hover',true);
  finger(.005);send(per,'short',true);
  finger(.008);
  for(let i=1;i<=36;i++){
    // The same 36 quarter seconds in both visits. The only difference is
    // four quarters with the fingertip clear of the face after 4 s.
    if(i===17&&mode==='lift')finger(-.030);
    if(i===21)finger(.008);
    const edge={1:'touch',17:'away',21:'back'}[i];
    if(edge)send(1,edge,true);
    const last=i===32||i===36;
    if(last)send(per-1,'last-'+i,true);
    send(last?1:edge?per-1:per,'tick-'+i,[1,2,15,16,17,18,20,21,31,32,35,36].includes(i));
  }
  L.pos=home;send(per,'off',true);
  pitch(0);R.rot=[0,0,0,1];press(4,'verify',true);send(2*per,'clear',true);
  press(5,'switch',true);send(2*per,'next',true);press(4,'put-down');send(2*per,'finish');
  eq(labels.filter(label=>photos.includes(label)),photos);
  return {mode,rows,k,labels,photos,commands:hash(rows)};
}
