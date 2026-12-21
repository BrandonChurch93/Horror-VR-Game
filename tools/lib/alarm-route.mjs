// R516. From the title, with no feedback from the running game. Both
// visits include the very same wrong-key and shallow-contact controls.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {readTape} from './night-xr-tape.mjs';

export const query={mode:'live',tier:'quest',seed:425,sound:0,xrlight:'right'},eye=640;
export const modes=['hold','retake'];
const eq=assert.deepEqual,f=Math.fround;
const {tape:{offset},rows:opening}=readTape();
export {offset};
const body=makeBody({map,nav,sight:world.sight,free:read('data/free.u8'),rules});
const job=body.jobs.find(q=>q.code==='J10');
const device=JSON.parse(read('data/rooms/lobby.json')).own_things.find(p=>p.code==='J10');
const {x,z,yaw}=body.state,heading=yaw*180/Math.PI;
eq([x,z,job.i,job.wx,job.wz,job.secs],[23,37.4,9,26.15,39,5]);
eq([hz,per,rules.dt,rules.player.run,XR.turn.mode,XR.turn.smooth],[60,15,.25,4,'smooth',90]);
eq(device.move.map(m=>[m.body,m.kind,m.to]),[['fire_silence','slide',-.003],['fire_reset','slide',-.003]]);
eq([device.face,device.tell,XR.fix.tipGlove],[[1,0],[26.21,1.25,39],[.021,.032,-.110]]);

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
  // J10 is only 4.45 rules metres from the desk, so a guard who just
  // waits there gets J6 instead. Patrol to D11. A click starts a run
  // until the stick re-centres. Each leg is on a cardinal heading.
  function run(n,x,y,label='',photo=false,click=false){
    L.axes[2]=x;L.axes[3]=y;
    if(click){L.buttons[3]=1;send(2);L.buttons[3]=0;n-=2;}
    until(at+n,label,photo);
    L.axes[2]=L.axes[3]=0;
  }
  send(20,'office',true);
  turn(270-heading,'east');
  run(44,0,-1,'threshold',true,true);run(22,0,-1,'past-door');
  turn(90,'north');
  run(99,0,-1,'settee',false,true);run(39,1,0,'arch');
  run(57,0,-1,'mammoth',true);run(60,-1,0,'aisle');
  run(138,0,-1,'past-mammoth');run(60,1,0,'centre');run(45,0,-1,'d11');
  until(1575,'before',true);
  send(1,'break',true);send(36,'closing',true);send(36,'closed',true);
  tablet('raise');send(30,'alert',true);tablet('lower');send(29,'down');
  turn(-180,'south');
  run(45,0,-1,'away',false,true);run(60,1,0,'return-aisle',true);
  run(138,0,-1,'return-mammoth');run(60,-1,0,'return-centre');
  run(57,0,-1,'return-arch',true);run(39,1,0,'return-settee');
  run(123,0,-1,'return-lobby');run(9,1,0,'stand');
  turn(-90,'west');
  pitch(-30);until(at+per-(at-1)%per,'panel',true);

  // Headset coordinates, facing west. Take the measured IWER grip
  // translation and the glove's first fingertip out of the desired tip.
  // No automatic following of the buttons as their caps move in by 3 mm.
  const home=L.pos;
  function finger(index,depth){
    L.pos=[index?.035:-.035,1.25,26.230-depth-26.8]
      .map((d,i)=>f(d-XR.fix.tipGlove[i]-offset[i]));
  }
  finger(1,.012);send(2*per,'wrong-reset',true);
  finger(1,-.030);send(per,'withdraw-wrong');
  for(const [index,name] of ['silence','reset'].entries()){
    finger(index,-.022);send(per,name+'-hover',true);
    finger(index,.005);send(per,name+'-short');
    finger(index,.012);
    for(let i=1;i<=10;i++){
      // First physical press and first credited quarter are not the
      // same event. Sample both, and both sides of each hand-off.
      const touch=i===1||(i===5&&mode==='retake');
      if(touch)send(1,name+(i===1?'-press':'-return'),true);
      if(i===10)send(per-1,name+'-last',true);
      send(i===10?1:touch?per-1:per,name+'-'+i,i===4||i===10);
      if(i===4&&mode==='retake'){
        finger(index,-.030);
        send(1,name+'-away',true);send(per-1,name+'-stopped');
        send(2*per,name+'-held');send(per,name+'-banked',true);
        finger(index,.012);
      }
    }
    // The first key remains held for two more rules updates after
    // the change. It must not be able to earn time on the second.
    if(!index)send(2*per,'wrong-silence',true);
    L.pos=home;send(per,name+'-off',true);
  }
  send(per,'opening');pitch(0);send(hz,'restored',true);
  tablet('verify');send(2*per,'clear',true);tablet('put-down');send(2*per,'finish');
  return {mode,rows,k,labels,photos,commands:hash(rows)};
}
