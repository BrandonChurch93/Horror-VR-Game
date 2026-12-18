// Lead QA 16. A stick route, not a player placement. Replay the actual
// two stick readers, XR rig and game body at every step before opening XR.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {blank,world,sim,map,nav,rules,hz,per} from './listener-walk.mjs';
import {openSession} from '../../src/game/session.js';
import {makeBody} from '../../src/game/body.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

export const game='8ecbec4b6e2a602e7b6b7004517f0bd011d29b61';
export const script='9ea3fde9a5f0eab9fcae31549ddb1899a27aa925804a6592d36c22c253ac0232';
export const n=800;
export const setup={seed:1,head:1.7,left:[-.2,1,-.1],right:[.2,1.3,-.25],id:4,code:'H5',
  x:31.3,z:8.9,eye:rules.hand.eye,dim:rules.stage.hide.dim,hz,per,turn:XR.turn.smooth};
export const names=['statue','lamp','listener'];
export const near=(x,y,eps=.0001)=>assert(Number.isFinite(x)&&Math.abs(x-y)<eps,x+' vs '+y);

// The XR-only fixture specifies x,z and yaw, but not the root's *height*.
// Do not mix that control with the normal, facing, floor-level idle pose.
const home=map.creatures.find(c=>c.id==='statue').wake;
export const plinth=Math.max(0,...map.furn.filter(f=>f.shape==='rect' &&
  f.x0<=home.x && home.x<=f.x1 && f.y0<=home.y && home.y<=f.y1).map(f=>f.h));
export function schedule(lit) {
  const rows=[];
  for(const d of [3,6]) {
    rows.push({kind:'xr',i:0,d,lit});
    // No body steps within this trio. Isolate the elevation, then the yaw.
    if(!lit) for(const kind of ['lower','face'])rows.push({kind,i:0,d,lit});
  }
  for(const d of [3,6])for(const i of [0,1,2])rows.push({kind:'idle',i,d,lit});
  return rows;
}

export function route() {
  const free=read('data/free.u8'),sight=world.sight;
  const body=makeBody({nav,map,free,sight,rules}),b=body.state,spot=body.hides[setup.id];
  assert.deepEqual([spot.code,spot.x,spot.z,spot.ex,spot.ez,spot.lx,spot.lz,spot.eye,spot.kind],
    ['H5',setup.x,setup.z,31.3,7.4,31.3,7.4,1.62,'soft']);
  assert.deepEqual([hz,per,rules.player.run,XR.turn.mode,setup.turn,setup.dim,plinth],[60,15,4,'smooth',90,.25,.5]);
  const rects=map.rooms.find(r=>r.id==='workshop').rects;
  const {x,z}=setup;
  for(let j=0;j<=120;j++){
    const y=z-6*j/120;
    assert(rects.some(([l,t,r,b])=>l<x&&x<r&&t<y&&y<b));
    if(y<=spot.ez){assert(body.ok(x,y));assert.equal(sight[Math.floor(y/nav.res)*nav.NX+Math.floor(x/nav.res)],0);}
  }
  const rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const input=makeInput(),initial=b.yaw*180/Math.PI;
  rig.setHead(0,setup.head,0,0,0);rig.place(b.x,b.z,b.yaw);
  const pad=handedness=>({handedness,gamepad:{axes:[0,0,0,0],buttons:Array.from({length:6},()=>({pressed:false,value:0}))}});
  const left=pad('left'),right=pad('right'),pads={inputSources:[left,right]};
  let wish;
  const source={read:()=>({...blank,...rig.ask(wish,b),flashlight:true})};
  const session=openSession({sim,nav,map,rules,body,seed:setup.seed,source});
  const steps=[],start=[b.x,b.z];
  const add=(count,dx=0,dz=0,turn=0,click=false,shot=null)=>{
    assert(count>0&&Number.isInteger(count));
    const x0=b.x,z0=b.z;
    left.gamepad.axes=[0,0,dx,dz];right.gamepad.axes=[0,0,turn,0];
    left.gamepad.buttons[3]={pressed:click,value:+click};
    wish=input.read(pads,null,null,count/hz);
    for(let k=1;k<=count;k++){
      session.step();rig.after(b,false);
      near(b.x,x0+dx*k*rules.player.run/hz);near(b.z,z0+dz*k*rules.player.run/hz);
      assert.equal(b.phase,'free');assert.equal(b.pace,dx||dz?'run':'still');
    }
    steps.push({count,dx,dz,turn,click,shot,x:b.x,z:b.z,step:b.steps,pace:b.pace,look:rig.state.look*180/Math.PI});
  };
  // Smoothly turn to face north. Left click starts the run and is
  // released while still moving. The corridor past the mammoth is x=26.
  const aimSteps=Math.ceil(initial*hz/setup.turn);
  add(aimSteps,0,0,initial*hz/(aimSteps*setup.turn));
  near(rig.state.look,0);
  add(2,1,0,0,true);
  for(const [tx,tz,shot] of [[27.4,37.4],[27.4,30.6],[29.4,30.6,'hall'],[29.4,24.6],[26,24.6],[26,15.6],
    [30,15.6],[30,11.8],[36,11.8],[36,7.2],[31+1/3,7.2]]){
    const dx=tx-b.x,dz=tz-b.z,sign=v=>Math.abs(v)<1e-6?0:Math.sign(v);
    assert.equal(Math.abs(sign(dx))+Math.abs(sign(dz)),1);
    add(Math.round(Math.hypot(dx,dz)*hz/rules.player.run),sign(dx),sign(dz),0,false,shot);
    near(b.x,tx);near(b.z,tz);
  }
  add(180*hz/setup.turn,0,0,-1);
  add(2,0,0,0,false,'booth');
  assert.deepEqual([b.focus?.kind,b.focus?.i,b.focus?.open],['hide',setup.id,true]);
  const last=session.state();
  assert.equal(last.player.room,'workshop');assert(!last.faults.length && !last.creatures.some(c=>c.awake));
  assert(last.t+6<Math.min(...rules.wakes));
  const runSteps=steps.filter(s=>s.pace==='run').reduce((a,s)=>a+s.count,0);
  return {initial,start,steps,runSteps,runMetres:runSteps*rules.player.run/hz,end:b.steps};
}
