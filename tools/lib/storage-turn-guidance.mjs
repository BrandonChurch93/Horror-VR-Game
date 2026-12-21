// R544. Check the play guide against the actual movement request, separate
// from the measured path through Storage. No browser, physics or enemy AI.
// node tools/lib/storage-turn-guidance.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {makeInput} from '../../src/xr/input.js';
import {makeBody} from '../../src/xr/body.js';
import {XR} from '../../src/xr/numbers.js';
import {BODY_DT} from '../../src/core/time.js';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual,near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-9,x+' vs '+y);
const {hand,player}=JSON.parse(read('config/rules.json'));
const grid=JSON.parse(read('data/nav.json')),free=read('data/free.u8'),sight=read('data/sight.u8');
const source=()=>({buttons:Array.from({length:7},()=>({value:0,pressed:false})),axes:[0,0,0,0]});
const left=source(),right=source(),sources={inputSources:[{handedness:'left',gamepad:left},{handedness:'right',gamepad:right}]};
const controls=makeInput();
const rig=makeBody({free,sight,grid,speeds:player,share:hand.crouch/hand.eye});
const p={x:16.35,z:.95,yaw:-Math.PI/2,pitch:0,phase:'free'};
eq(free[Math.floor(p.z/grid.res)*grid.NX+Math.floor(p.x/grid.res)],1);
rig.setHead(0,hand.eye,0,0,0);rig.place(p.x,p.z,p.yaw);
const reads=[];
function press(deg,x,y,click,pace,vector){
  rig.setHead(0,hand.eye,0,deg*Math.PI/180,0);
  left.axes[2]=x;left.axes[3]=y;left.buttons[3]={value:+click,pressed:click};
  const wish=controls.read(sources,null,null,BODY_DT);
  eq(wish.pace,pace);eq(wish.turn,0);eq(wish.crouch,false);
  rig.ask(wish,p);
  const s=rig.state;
  eq(s.following,false);eq(s.pace,pace);
  const a=s.asked;
  if(vector){
    near(a.wx,vector[0]*player[pace]*BODY_DT);
    near(a.wz,vector[1]*player[pace]*BODY_DT);
    near(a.sx,a.wx);near(a.sz,a.wz);
  }else eq(a,null);
  reads.push([deg,x,y,click,pace,a?.wx??0,a?.wz??0]);
}
eq([XR.stick.dead,XR.stick.walkAt],[.15,.7]);
for(const sign of [1,-1]){
  controls.reset();
  press(0,0,0,false,'still',null);
  press(0,0,-1,true,'run',[1,0]);
  // Do not click again; take the stick from forward through the side
  // to backward, check both signs, and never cross its dead band.
  for(let i=10;i<=180;i+=10){
    const deg=i*sign,a=deg*Math.PI/180;
    press(deg,Math.sin(a),-Math.cos(a),false,'run',[1,0]);
  }
  // Forward by itself follows the head, it does not lock to the aisle.
  press(sign*180,0,-1,false,'run',[-1,0]);
  press(sign*90,0,-1,false,'run',[0,-sign]);
  press(sign*90,0,0,false,'still',null);
  press(sign*90,sign,0,false,'walk',[1,0]);
  press(sign*90,sign,0,true,'run',[1,0]);
  press(sign*90,sign*.14,0,false,'still',null);
  press(sign*90,sign*.5,0,false,'sneak',[1,0]);
  press(sign*90,sign,0,false,'walk',[1,0]);
}
eq(reads.length,56);
console.log('GUIDE',reads.length,'requests',digest(reads),'both directions, held tilt, neutral, walk, fresh click, dead band, sneak');
