// R482. A route check for both stretches of floor. Not evidence of a repair
// or of hiding: those have to come from the actual controllers in the page.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {blank,world,sim,map,nav,rules,hz,per} from './listener-walk.mjs';
import {openSession} from '../../src/game/session.js';
import {makeBody} from '../../src/game/body.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeInput} from '../../src/xr/input.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,deg=x=>x*180/Math.PI;
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<.00001,a+' vs '+b);
export const seed=32,eye=640,query={mode:'live',tier:'quest',seed,sound:0,xrlight:'right'};
class Stopped extends Error{
  constructor(result){super('Caught before reaching the wall');this.result=result;}
}
export function walk(wait='corridor'){
  try{return steps(wait);}
  catch(e){if(e instanceof Stopped)return e.result;throw e;}
}
function steps(wait){
  assert(['office','corridor','rush'].includes(wait));
  const free=read('data/free.u8'),sight=world.sight,body=makeBody({nav,sight,map,free,rules});
  const b=body.state,J=body.jobs.find(j=>j.code==='J1'),H=body.hides.find(h=>h.code==='H7');
  const {run}=rules.player,{eye:height}=rules.hand;
  const speed=XR.turn.smooth;
  eq([hz,per,rules.dt,run,height,XR.turn.mode,speed,XR.words.startAfter],[60,15,.25,4,1.62,'smooth',90,1]);
  eq([J.i,J.wx,J.wz,J.secs,H.i,H.ex,H.ez,H.x,H.z,H.kind],[0,59.85,2.6,3,6,53.6,3.5,53.6,1.5,'soft']);
  eq([XR.way.on,XR.way.pull,XR.fix.slack],[true,.2,.03]);
  const start=[b.x,b.z,deg(b.yaw)],rig=makeRig({grid:nav,free,sight,speeds:rules.player,share:rules.hand.crouch/height});
  // Initialise a separate mathematical rig at the body's own spawn, once.
  // The browser gets stick requests only, never the model rig or session.
  rig.setHead(0,height,0,0,0);rig.place(b.x,b.z,b.yaw);
  const input=makeInput(),pad=handedness=>({handedness,gamepad:{
    axes:[0,0,0,0],buttons:Array.from({length:6},()=>({pressed:false,value:0}))}});
  const L=pad('left'),R=pad('right'),pads={inputSources:[L,R]};
  let wish;
  const source={read:()=>({...blank,...rig.ask(wish,b),flashlight:true,tablet:wish.tablet})};
  const night=openSession({sim,nav,map,rules,body,source,seed});
  const out=[],back=[];
  let rows=out;
  function add(label,n,x=0,y=0,turn=0,click=false,button=false){
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    L.gamepad.axes=[0,0,x,y];R.gamepad.axes=[0,0,turn,0];
    L.gamepad.buttons[3]={pressed:click,value:+click};
    L.gamepad.buttons[4]={pressed:button,value:+button};
    wish=input.read(pads,null,null,n/hz);
    for(let i=0;i<n;i++){
      const a=b.x,z=b.z;
      night.step();rig.after(b,false);
      near(Math.hypot(b.x-a,b.z-z),x||y?run/hz:0);
      eq([b.phase,b.pace],['free',x||y?'run':'still']);
      assert(body.ok(b.x,b.z));
      if(night.over){
        const {t,player,result}=night.state();
        eq(result.reason,'caught');
        throw new Stopped({wait,alert,stopped:{t,room:player.room,who:result.caughtBy,step:b.steps}});
      }
    }
    rows.push({label,n,axes:[x,y],turn,click,button,stop:[b.x,b.z,deg(b.yaw)],pace:b.pace});
  }
  function face(label,heading){
    const from=deg(rig.state.look),n=Math.ceil(Math.abs(from-heading)*hz/speed-1e-9);
    const turn=Math.min(1,Math.abs(from-heading)*hz/(speed*n))*Math.sign(from-heading);
    for(let i=n;i>0;i-=hz)add(i>hz?'':label,Math.min(i,hz),0,0,turn);
    near(deg(rig.state.look),heading);
  }
  function runTo(tx,tz,label='',click=false){
    const dx=tx-b.x,dz=tz-b.z,c=Math.cos(b.yaw),s=Math.sin(b.yaw);
    const sign=v=>Math.abs(v)<.00001?0:Math.sign(v);
    const x=sign(c*dx-s*dz),y=sign(s*dx+c*dz);
    eq(Math.abs(x)+Math.abs(y),1);
    let remain=Math.round(Math.hypot(dx,dz)*hz/run);
    if(click){add('',2,x,y,0,true);remain-=2;}
    for(let i=remain;i>0;i-=hz)add(i>hz?'':label,Math.min(i,hz),x,y);
    near(b.x,tx);near(b.z,tz);
  }
  // The rules exclude nearby jobs. Compare the impatient trip with waiting
  // for the alarm at the office or on the way, all at the same seed.
  const alarm=Math.ceil(night.night.jobTimes[0]/rules.dt)*per+1;
  let alert;
  function watch(){
    add('open-tablet',1,0,0,0,false,true);
    while(b.steps<alarm-per){
      const left=alarm-per-b.steps;
      add(left>hz?'':'watch',Math.min(hz,left));
    }
    eq([b.steps,b.tablet,night.night.jobs.length],[alarm-per,true,0]);
    add('alarm',per);
    const first=night.state();
    eq([b.steps,first.faults.length],[alarm,1]);
    alert={where:first.player.room,job:first.faults[0].code,at:first.t,walk:night.night.jobs[0].walk};
    add('alert',40);add('close-tablet',1,0,0,0,false,true);add('lower',20);
    eq(b.tablet,false);
  }
  add('office',20);if(wait==='office')watch();face('north',0);
  runTo(27.4,37.4,'',true);runTo(27.4,30.6,'lobby');runTo(29.4,30.6);
  runTo(29.4,24.6,'hall');runTo(26,24.6);runTo(26,15.6,'mammoth');
  runTo(30,15.6);runTo(30,11.8);face('corridor',-90);
  if(wait==='corridor')watch();
  runTo(55,11.8,'plant-door',true);face('threshold',0);
  runTo(55,3.8,'plant',true);face('cabinet',-90);
  runTo(59,3.8,'',true);runTo(59,2.6);add('at-wall',3);
  const arrival=b.steps;
  if(wait==='rush')watch();
  const first=night.state();
  eq(first.player.room,'plant');
  if(wait==='rush'||alert.job!=='J1')return {wait,alert,arrival,minWalk:rules.jobs.minWalk};
  eq([first.faults[0]?.code,first.effects.dark,b.focus?.kind,b.focus?.i],['J1',true,'job',J.i]);
  assert(first.hides.open.includes('H7'));
  // Only prove the second route is walkable. The model never takes the
  // lever, so this leg is relative to release, not a forecast of its time.
  rows=back;face('away',0);
  runTo(59,3.6,'clear',true);runTo(53.6,3.6);add('boilers',3);
  eq([b.focus?.kind,b.focus?.i,b.focus?.open],['hide',H.i,true]);
  const steps=a=>a.reduce((n,r)=>n+r.n,0),running=a=>steps(a.filter(r=>r.pace==='run'));
  return {wait,alert,start,hz,per,height,run,seed,arrival,alarm,predicted:first.faults[0].brokeAt,
    repair:J.secs,enter:rules.player.hideEnter,slide:XR.way.pull,slack:XR.fix.slack,
    out,back,runSteps:[running(out),running(back)],totalMetres:(running(out)+running(back))*run/hz};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  for(const wait of ['rush','office','corridor']){
    const {out,back,...summary}=walk(wait);
    console.log('R482 route model only',summary);
    if(wait==='corridor'){
      assert(out&&back,'stick route incomplete');
      console.table([...out,...back].filter(k=>k.label).map(k=>[k.label,...k.stop.map(x=>+x.toFixed(4)),k.pace]));
    }
  }
}
