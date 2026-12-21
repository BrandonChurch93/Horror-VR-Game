// R521–523. Three title-to-dock visits using only IWER controller inputs.
// No game readback, position corrections or interaction triggers.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {readTape} from './night-xr-tape.mjs';

export const query={mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},eye=640;
export const modes=['hold','lift','shallow'];
const eq=assert.deepEqual,f=Math.fround;
const {tape:{offset},rows:opening}=readTape();
export {offset};
const body=makeBody({map,nav,sight:world.sight,free:read('data/free.u8'),rules});
const job=body.jobs.find(q=>q.code==='J5'),{x,z,yaw}=body.state,heading=yaw*180/Math.PI;
const room=JSON.parse(read('data/rooms/dock.json')).own_things.find(p=>p.code==='J5');
const props=JSON.parse(read('data/props.json')).hoist_button;
eq([x,z,job.i,job.x,job.z,job.wx,job.wz,job.secs],[23,37.4,4,.9,7.7,.15,7.7,6]);
eq([hz,per,rules.dt,rules.player.run,rules.player.walk,XR.turn.mode,XR.turn.smooth],[60,15,.25,4,2,'smooth',90]);
eq(room.move,[{axis:'z',body:'hoist_button',from:0,grip:[0,0,.028],kind:'slide',to:-.005}]);
eq(props.place,[{code:'J5',room:'dock',rot:90,x:.24,y:1.25,z:7.7}]);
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
  until(1590,'before');send(1,'break');
  tablet('raise');send(30,'alert',true);tablet('lower');
  R.buttons[0]=1;send(30,'down');R.buttons[0]=0;
  turn(270-heading,'east');
  run(44,0,-1,'threshold',false,true);run(22,0,-1,'lobby');
  turn(90,'north');
  run(99,0,-1,'settee',false,true);run(39,1,0,'arch');
  run(57,0,-1,'mammoth',true);run(60,-1,0,'aisle');
  run(138,0,-1,'past-mammoth');run(60,1,0,'centre');run(96,0,-1,'corridor');
  turn(90,'west');
  run(360,0,-1,'door',true,true);run(54,1,0,'lane',true);run(54,0,-1,'bracket');
  send(1,'slow');run(3,1,0,'sightline');
  // View the beacon, then the station from one metre. No lighting
  // commands to the game: the right trigger is the flashlight toggle.
  pitch(27);
  until(at+per-(at-1)%per,'look');
  for(let i=1;i<=4;i++)send(per,'beacon-'+i,true);
  pitch(-19);run(34,0,-1,'metre');
  until(at+per-(at-1)%per,'aim');
  for(let l=0;l<2;l++){
    if(l){
      R.rot=[0,f(Math.sin(.16)),0,f(Math.cos(.16))];
      R.buttons[0]=1;
    }
    for(let i=1;i<=4;i++){
      send(per,(l?'beam-':'dark-')+i,true);R.buttons[0]=0;
    }
  }
  run(11,0,-1,'stand');
  pitch(-31);
  R.rot=[0,f(Math.sin(.25)),0,f(Math.cos(.25))];
  until(at+per-(at-1)%per,'panel',true);
  // Facing west, the controller's -z points toward the wall. Stay
  // fixed relative to the station; never follow the spring's travel.
  const home=L.pos;
  function finger(depth){
    L.pos=[0,1.25,.268-depth-.9].map((d,i)=>f(d-XR.fix.tipGlove[i]-offset[i]));
  }
  finger(-.030);send(per,'hover',true);
  finger(.005);send(per,'short',true);
  const shallow=mode==='shallow',depth=shallow?.008:.012;
  finger(depth);
  // Same packet boundaries up through tick 28. Give the old 8 mm
  // control three extra seconds so even intermittent presses finish.
  for(let i=1;i<=(shallow?40:28);i++){
    // At the halfway point only the left finger moves. Both visits
    // have the same four extra ticks, including a hold after completion.
    if(i===13&&mode==='lift')finger(-.030);
    if(i===17)finger(depth);
    const edge={1:'touch',13:'away',17:'back'}[i];
    if(edge)send(1,edge,true);
    const last=i===24||i===28;
    if(last)send(per-1,'last-'+i,true);
    send(last?1:edge?per-1:per,'tick-'+i,[1,12,13,16,17,24,28].includes(i));
  }
  L.pos=home;send(per,'off',true);
  pitch(0);R.rot=[0,0,0,1];tablet('verify');send(2*per,'clear',true);
  tablet('put-down');send(2*per,'finish');
  const save=shallow?['panel','short','touch','tick-1','tick-11','tick-12','tick-13',
    'tick-16','last-24','tick-24','tick-28','tick-36','tick-37','tick-38','off','clear']:photos;
  eq(labels.filter(label=>save.includes(label)),save);
  return {mode,rows,k,labels,photos:save,commands:hash(rows)};
}
