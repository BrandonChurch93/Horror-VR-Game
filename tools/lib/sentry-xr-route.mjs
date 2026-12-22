// R580: armour-xr-route('pass') to the sentry box. Only poses, axes
// and button events. Neither the game clock nor a world snapshot is an input.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {Euler,Quaternion} from 'three';
import {itinerary as repaired,eye,seed} from './armour-xr-route.mjs';
import {run} from './sentry-xr-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {shift} from './tree-xr-device.mjs';
import {mount} from './tree-xr-armour.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

export {eye,seed};
export const modes=['dash','quiet','wall','dark'],visits=['wall','dash'];
const tapes={
  dash:'111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313',
  quiet:'a57d9362368b7c2f08739571ef1e6c3483b8de0bf4bd0e5ea931a1b7de574f4b',
  wall:'ae15ca6dd8bbd1837ff10a7d5192a42406c51ab402e1f08214b8959c9ef7e5bc',
  dark:'b1168829a01dca266edb762529ae7310f9874dd9716facd76e3a3e18e5e396f3'
};
export const prefix='8068676b8ff95f4caf437da551f13d8dd4ffc983685bfdc68d5afe75de67f67c';
const eq=assert.deepEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const H=map.hides.find(o=>o.code==='H11'),W=XR.way;
const {grip}=JSON.parse(read('data/rooms/armour.json')).own_things.find(o=>o.code===H.code);
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function itinerary(mode){
  assert(modes.includes(mode));
  const p=repaired('pass'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  let k=L['after-pad'];
  eq([p.commands,hash(rows),cut,k,hz,per,dt,seed],[prefix,prefix,664,20827,60,15,.25,19]);
  eq([H.x,H.y,H.ex,H.ey,H.kind,H.view,W.pull,W.aside,W.grip,grip],
    [.9,13.9,.9,15.05,'shut','slit window',.2,.18,.14,[.9,1.05,14.5]]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons,XR.turn.smooth,XR.stick.walkAt],
    [[0,0,0,1],Array(7).fill(0),Array(7).fill(0),90,.7]);
  const off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  function send(n,label='',{at,hold,tilt=0,look=0,axes=[0,0],turn=0,click,tablet,camera}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label);
    do{
      const a=structuredClone(rest);a.n=Math.min(hz,n);
      a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
      a.left.buttons[1]=+!!hold;a.left.buttons[3]=+!!click;
      a.left.buttons[4]=+!!tablet;a.left.buttons[5]=+!!camera;
      if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
      a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*rad,look*rad,0,'YXZ')).toArray().map(f));
      k+=a.n;n-=a.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  // Turn north first. Each length is in sixtieths of a metre.
  // Wall is a direct approach, without clearing the three suits.
  for(let j=1;j<=6;j++)send(10,j===6?'face-box':'',{turn:1,tilt:-8});
  const fast=mode!=='quiet',speed=fast?rules.player.run:rules.player.sneak;
  const wall=mode==='wall'||mode==='dark';
  const move=(length,x,y,label,start=false)=>{
    const lean=fast?1:.5,axes=[x*lean,y*lean],n=length/speed;
    if(start)send(1,label+'-start',{axes,tilt:-8,click:fast});
    send(n-Number(start),label,{axes,tilt:-8});
  };
  if(!wall)move(72,1,0,'clear-suits',true);
  move(144,0,-1,'near-cannon',wall);
  move(144,0,-1,'between-suits');move(144,0,-1,'sword-case');move(68,0,-1,'aisle-end');
  if(!wall)move(72,-1,0,'at-box');
  send(1,'stop-h11',{tilt:-12});send(9,'door-h11',{tilt:-25});
  // Follow the hinge around its fixed right post with the left hand.
  // Take it, pull partway, release without entering and let it swing back.
  const radius=2*W.aside,here=[.95,23.35-500/hz];
  const along=d=>[grip[0]-here[0]+radius-Math.sqrt(radius**2-d**2),grip[1],grip[2]+d-here[1]];
  const restGrip=along(0),down=-45;
  for(let j=1;j<=6;j++)send(3,j===6?'reach-h11':'',{at:mix(hand,restGrip,j/6),tilt:-25-20*j/6});
  const pull=(n,d,label,hold=true)=>send(n,label,{at:along(d),hold,tilt:down});
  pull(1,0,'close-h11');pull(5,.05,'quarter-h11');pull(5,.1,'half-h11');
  pull(1,.1,'loose-h11',false);pull(6,.05,'fall-h11',false);pull(30,0,'rest-h11',false);
  pull(1,0,'again-h11');pull(6,.05,'first-h11');pull(6,.1,'swing-h11');pull(6,.15,'swing-more-h11');
  pull(4,.199,'under-h11');pull(1,.199,'hold-h11');
  // Land the actual use between callbacks so the full leaf remains observable.
  pull(per-k%per+3,.199,'before-h11');pull(1,.201,'pulse-h11');
  pull(2,.201,'spent-h11');pull(1,.201,'let-go-h11',false);
  send(per-k%per,'at-rule-h11',{at:restGrip,tilt:down});
  send(1,'start-h11',{at:restGrip,tilt:down});
  for(let j=1;j<=6;j++)send(5,j===6?'between-h11':'',{at:mix(restGrip,hand,j/6),tilt:down*(1-j/6)});
  send(41,'end-slide');send(3,'end-h11');send(1,'inside-h11');send(19,'slit');
  if(wall){
    // Retain the missed approach and the long wait OUTSIDE cover. No
    // corrective move, no made-up prompt. Turn to face the pursuit.
    send(530*hz+1-k,'wake-late');send(540*hz+1-k,'past-alert');
    const tablet=mode==='wall';
    send(1,'screen-h11',{tablet});send(hz,'page-h11');
    send(1,'lower-h11',{tablet});send(hz,'last-h11');
    for(let j=1;j<=9;j++)send(10,j===6?'turn-wall':j===9?'watch-wall':'',{turn:1,tilt:j});
    send(544*hz+1-k,'chase-wall',{tilt:10});send(hz,'closer-wall',{tilt:13});
    send(2*per,'lunge-wall',{turn:1,tilt:22});send(29,'before-wall',{tilt:32});
    send(1,'contact-wall',{tilt:32});
  }else{
    send(510*hz-k,'before-wake-box');send(1,'wake-box');send(hz,'seen-box');
    send(6*hz,'across-box');send(529*hz+1-k,'before-alert');
    // Open the tablet before the fault. The feed, not a camera script,
    // has to show the outage on the same view that was working.
    send(1,'screen-h11',{tablet:true});send(hz,'page-h11');
    send(1,'hall-switch',{camera:true});send(2*per,'hall-feed');
    send(1,'armour-switch',{camera:true});send(hz,'armour-feed');
    send(532*hz+per-k,'live-last');send(1,'lost-feed');send(2*per,'recorder');
    send(1,'court-switch',{camera:true});send(hz,'court-feed');
    send(1,'lower-h11',{tablet:true});send(hz,'slit-again');
    send(537*hz+1-k,'return-box');
    for(let j=1;j<=6;j++)send(hz/2,'patrol-'+j);
    send(hz,'cross-box');send(hz/2,'close-box');send(hz/2,'last-h11');
  }
  eq(hash(rows.slice(0,cut)),prefix);
  const names=wall?['near-cannon','reach-h11','page-h11','watch-wall','chase-wall','closer-wall','lunge-wall','before-wall']:
    ['face-box','clear-suits','near-cannon','sword-case','at-box','door-h11','close-h11',
      'half-h11','rest-h11','swing-h11','before-h11','pulse-h11','between-h11','slit','seen-box',
      'across-box','page-h11','armour-feed','lost-feed','recorder','court-feed','slit-again',
      'return-box','patrol-2','patrol-4','patrol-6','cross-box','close-box','last-h11'];
  const marks=names.map(l=>L[l]);
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  const commands=hash(rows);
  eq(commands,tapes[mode]);
  return {...p,cut,mode,commands,late:wall,payload:{rows,marks,after,eye,handsAndFloor:true}};
}
export async function play(api,p){
  const group=await mount(api,['climate_reset','climate_dial']);
  return run({...api,makeFix(args){args.scene.add(group);return api.makeFix(args);}},p);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of process.argv.length>2?process.argv.slice(2):modes){
    const p=itinerary(mode),v=await play(api,p),{summary:s,beats,frames,events,creatures}=v;
    const begin=p.labels['after-pad'];
    console.log(mode,p.rows.length,p.commands,s.steps,s.t,s.body,s.changes,s.result?.caughtBy,s.result?.catchWhile);
    console.log('Additional actions',s.uses.filter(a=>a[0]>begin));
    for(const a of frames.filter(r=>r.k>begin&&r.label)){
      const b=beats[a.t*4];
      console.log(a.label,a.k,a.t,...[a.x,a.z,a.yaw/rad].map(x=>+x.toFixed(5)),a.pace,a.phase,a.tablet,
        a.pulses,a.near,a.focus,a.prompt,b.mode,+b.dist.toFixed(2),a.cur?.held,a.cur?.d,a.panel?.turn);
    }
    console.log('Events',JSON.stringify(events.filter(e=>e.t>347)));
    console.log('Jobs',JSON.stringify(beats.at(-1).jobs),'last actors',JSON.stringify(creatures.at(-1)));
    for(const j of [0,1,2]){
      const near=creatures.flatMap((C,i)=>{
        const [id,awake,mode,,[x,z]]=C[j],t=beats[i].t;
        if(!awake||t<=347)return [];
        return [[t,id,mode,x,z,Math.hypot(x-H.x,z-H.y),Math.atan2(x-H.x,z-H.y)/rad]];
      }).sort((a,b)=>a[5]-b[5]);
      console.log('Closest to H11',near[0],near.find(a=>Math.abs(a[6])<39));
    }
  }
}
