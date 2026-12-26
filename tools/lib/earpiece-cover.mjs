// R719. Rehearse the next action with controls only. No new images,
// save states, place/pose shortcuts or changes to the night. In both
// visits check the entire R719 hand-and-screen approach before the run.
// node tools/lib/earpiece-cover.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {schedule} from './earpiece-live.mjs';
import {playCover} from './earpiece-replay.mjs';
import {append} from './crossing-route.mjs';
import {door,depths} from './bolt-route.mjs';
import {shift} from './tree-xr-device.mjs';
const eq=assert.deepStrictEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
export const panelDown=21707,packets=553;
const prefix='050001e663614f89b29ad80f92d970e2e88d896fb90c848014f5dc2df53137d3';
const path='0018908696ed3bbd6a91b2cce05ed5ad12d2d08e01e9d8c6a2e4400f308df0c6';
const clock='5454c4b1994a5efb7499f9ab743a5e78d838e8e2cc40c7cc824f420373af3640';
const stride=rules.player.run/hz,w=XR.way;
const mix=(a,b,u)=>a.map((x,i)=>x+u*(b[i]-x));
eq([hz,per,w.pull,door.code,XR.turn.smooth,rules.player.run],[60,15,.2,'H6',90,4]);
export const attempts=['pull','short'];
export function approach(mode){
  assert(attempts.includes(mode));
  const {rows,seed,eye,hand,cover,labels,opts,timeline,query}=schedule('wait');
  eq([rows.length,hash(rows),labels.afterCall,timeline.at(-1).k],[packets,prefix,panelDown,panelDown]);
  const {send,now,rest,finish}=append({mode,seed,eye,hand,cover,labels,opts,rows,timeline,query});
  // A quarter turn with the foot still, then a strafe along the north
  // wall. Face the door throughout the reach. No target tracking.
  const [x,z]=opts.pos,dx=door.ex-x,dz=door.ey-z;
  const east=Math.round(dx/stride),north=Math.round(-dz/stride);
  const stand=[x+east*stride,z-north*stride];
  send(hz,'lookNorth',{stick:1});
  send(1,'pushEast',{axes:[1,0],click:true});
  send(east-1,'besideLocker',{axes:[1,0]});
  send(north,'stopH6',{axes:[0,-1]});
  const offset=shift('left'),width=2*w.aside;
  const grab=d=>[door.ex+w.aside-Math.sqrt(width**2-d**2)-stand[0],1.05,1+d-stand[1]].map((v,j)=>v-offset[j]);
  const end=mode==='short'?w.pull-.001:depths.at(-1);
  for(let j=1;j<=6;j++)send(4,j===6?'readyH6':'',{pos:mix(rest,grab(0),j/6),pitch:-33*j/6});
  send(1,'takeH6',{pos:grab(0),pitch:-33,grab:true});
  for(const [j,d] of depths.entries())send(1,'drawH6_'+(j+1),{pos:grab(Math.min(d,end)),pitch:-33,grab:true});
  send(1,'unclaspH6',{pos:grab(end),pitch:-33});
  for(let j=1;j<=6;j++)send(4,j===6?'lowH6':'',{pos:mix(grab(end),rest,j/6),pitch:-33*(1-j/6)});
  // Observe rather than order a hide. Neither outcome can influence
  // upcoming commands. Wait beyond the last possible scheduled break.
  const last=(rules.night-rules.jobs.tail+rules.jobs.jitter+1)*hz+1;
  send(last-now(),'listenH6');
  send(1,'liftH6',{x:true});send(20);send(20);send(hz-41,'listH6');
  send(1,'dropH6',{x:true});send(30,'endH6');
  return {...finish({stand,east,north,end}),next:'H6',last:now()};
}
export function comparePlans(){
  const [a,b]=attempts.map(approach);
  eq(a.timeline,b.timeline);eq(a.labels,b.labels);
  const diff=[];
  for(const [i,q] of a.rows.entries()){
    const z=structuredClone(b.rows[i]);
    if(hash(q)!==hash(z)){
      const k=a.timeline[i].k;
      assert(k>=a.labels.drawH6_6&&k<a.labels.lowH6);
      diff.push(k);z.left.pos=q.left.pos;
    }
    eq(q,z);
  }
  eq(diff,[21904,21905,21909,21913,21917,21921,21925]);
  eq(diff[0],a.labels.drawH6_6);
  return {plans:[a,b],diff};
}
export function review({plan:p,steps,events,beats,frames,summary:s}){
  eq(hash(steps.slice(0,panelDown)),path);
  eq(hash(beats.filter(q=>q.step<panelDown)),clock);
  eq(hash(p.rows.slice(0,packets)),prefix);
  const l=p.labels,match=k=>frames.find(f=>f.k===k);
  eq([events.filter(e=>e.type==='fixed').map(q=>[q.job,q.t]),match(panelDown).tablet],
    [[['J9',314.5],['J2',359.5]],false]);
  const track=steps.slice(panelDown,l.takeH6);
  eq(track.length,l.takeH6-panelDown);
  for(const [i,q] of track.entries()){
    const a=steps[panelDown+i-1],k=panelDown+i+1,moving=k>=l.pushEast&&k<=l.stopH6;
    eq([q[4],q[5],q[7],q[8]],[moving?'run':'still','free',false,false]);
    near(Math.hypot(q[0]-a[0],q[1]-a[1]),moving?stride:0);
  }
  const grip=match(l.takeH6);
  near(grip.x,p.opts.stand[0]);near(grip.z,p.opts.stand[1]);eq(grip.focus,'H6');
  const action=frames.filter(q=>q.k>=l.readyH6&&q.k<=l.unclaspH6).map(f=>[f.k,f.t,f.focus,f.cur?.held,f.cur?.spent]);
  const history=events.filter(q=>q.step>=panelDown).map(q=>[q.step,q.t,q.type,q.job??q.hide??q.who??q.what]);
  const shifts=s.changes.filter(q=>q[0]>=panelDown);
  const last=frames.at(-1);
  // Check the consequences of the pull, not just the recorded
  // trajectory. A near miss releases the handle without entry. The
  // next tablet press in that input tape must never be reached.
  const inside=p.mode==='pull';
  eq([p.rows.length,p.opts.end,l.takeH6,l.unclaspH6],[755,inside ? .202 : .199,21898,21905]);
  eq(action,Array.from({length:9},(_,j)=>{
    const k=l.readyH6+j;
    return [k,k<=21900?364.75:365,'H6',k>=l.takeH6&&k<l.unclaspH6,inside&&k===l.drawH6_6];
  }));
  const stop=[last.phase,s.result?.caughtBy??null,last.tablet];
  const heard=[23370,389.5,'aware','lamp'];
  if(inside){
    eq(shifts,[[21916,365.25,'entering'],[21991,366.5,'hidden']]);
    eq(history,[[21990,366.5,'hide','H6'],heard,[28860,481,'aware','lamp'],
      [30600,510,'wake','listener'],[30975,516.25,'aware','lamp'],[31695,528.25,'break','J7']]);
    eq(events.find(e=>e.step===21990&&e.type==='hide').forced,false);
    eq([s.steps,s.t,stop],[32252,537.5,['hidden',null,false]]);
    eq([l.listenH6,l.liftH6,l.listH6,l.dropH6,l.endH6].map(k=>match(k).tablet),
      [false,true,true,false,false]);
  }else{
    eq(shifts,[]);eq(history,[heard,[24015,400.25,'hunt','lamp'],[24075,401.25,'caught','lamp']]);
    eq([s.steps,s.t,stop],[24076,401.25,['free','lamp',false]]);
    eq(match(l.liftH6),undefined);
  }
  return {mode:p.mode,count:p.rows.length,commands:p.commands,steps:s.steps,t:s.t,body:s.body,rules:s.rules,
    end:p.opts.end,stand:p.opts.stand,action,shifts,history,stop};
}
export async function run(verbose=false){
  const {plans,diff}=comparePlans(),{api}=await engine(),results=[];
  for(const p of plans){
    const ref=await playCover(api,p);
    if(verbose)console.log('After phone',JSON.stringify(ref.events.filter(e=>e.step>=panelDown)));
    const q=review(ref);results.push(q);
    if(verbose)console.log('Locker',JSON.stringify(q));
  }
  return {diff,results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await run(true);
  console.log('Controller only',hash(proof),JSON.stringify(proof.diff));
}
