// R675. Every route goes back to the title. A packet is a sampled
// headset and two Touch Plus controllers, never a world transform.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler,Vector3} from 'three';
import {managed} from './hasp-live.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {map,rules,hz,per,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {casework} from './spill-replay.mjs';

const eq=assert.deepStrictEqual,pi=Math.PI,up=new Vector3(0,1,0),f=x=>Math.fround(x)||0;
export const split=36259,packets=1229,dawn=(rules.night-rules.dt)*hz+1;
export const prefix='9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43';
export const pins=['7dedb7eb814fc9a6e9a4405c714eb00ee5c4bb30dc1d1310014e90354729fe88',
  '923b10d5a2ed26cd53ef6b2562f08cde7b81b4c581d9a478e1ce09c855ea8ee8',
  '1ea70434415fc00869d088b961659104eb22c3f0da2cab5e13f179a5431e7fde'];
const door=map.hides[16],job=map.jobs.find(o=>o.code==='J7');
export const bar=JSON.parse(read('data/rooms.json')).antiq.own_things.find(d=>d.code===door.code).grip;
eq([door.code,door.kind,door.ex,door.ey,bar,job.x,job.y],['H17','shut',46.8,28.3,[46.8,1.05,28.8],58.5,23.2]);
eq([XR.turn.mode,XR.turn.smooth,XR.way.pull,hz,per,dawn],['smooth',90,.2,60,15,43186]);
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const orientation=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ'));
const spin=(v,yaw)=>new Vector3(...v).applyAxisAngle(up,yaw).toArray();
const left=[-.19,1.12,-.23],right=[.215,1.32,-.27];
const round=n=>+n.toFixed(5);

export function cross({pace='sneak',light=false,wait=0,aim=[54.86,23.55],pull=201,stop=0,cut=191}={}){
  const prior=managed('secure'),{rows,timeline}=prior,labels={...prior.labels};
  eq([prior.query.seed,prior.hand,rows.length,hash(rows),timeline.at(-1).k],[12,'left',packets,prefix,split]);
  const home=rows.at(-1);
  let k=split;
  function send(n,label='',{yaw=0,pitch=-.09,point=yaw,wrist=pitch*.64,l=spin(left,yaw),
    r=spin(right,yaw),turn=0,stick=[0,0],click=false,hold=false,torch=false}={}){
    assert(Number.isSafeInteger(n)&&n>0);
    const row=structuredClone(home);
    row.head.splice(3,4,...orientation(yaw,pitch).toArray().map(f));
    for(const [side,pos,q] of [['left',l,orientation(yaw,pitch)],['right',r,orientation(point,wrist)]]){
      const hand=row[side];hand.rot=q.toArray().map(f);
      const off=new Vector3(...gripOffset(side)).applyQuaternion(new Quaternion(...hand.rot));
      hand.pos=new Vector3(...pos).sub(off).toArray().map(f);
    }
    row.left.axes.splice(2,2,...stick.map(f));row.right.axes[2]=turn;
    row.left.buttons[1]=+hold;row.left.buttons[3]=+click;row.right.buttons[0]=+torch;
    if(label){label='H17-'+label;assert(!Object.hasOwn(labels,label));}
    while(n){
      const dt=Math.min(n,hz);n-=dt;k+=dt;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push({...structuredClone(row),n:dt});
    }
    if(label)labels[label]=k;
  }
  // Lift from the actual case posture. Continue the rightward glance
  // with the smooth stick, keeping both hands in headset floor space.
  for(let i=1;i<=12;i++){
    const u=Math.min(1,i/3);
    send(10,i===6?'south':i===12?'west':'',{turn:1,yaw:-.36*(1-u),pitch:-.32+.23*u});
  }
  const west=k;
  if(light){send(1,'beam',{torch:true});send(14,'hold');}
  if(wait)send(wait,'wait');
  const begin=k;
  // One diagonal across the aisle. This stick tilt sneaks unless L3
  // is pressed. No position or distance is read back to steer it.
  const delta=[door.ex-job.x,door.ey-job.y],distance=Math.hypot(...delta);
  const rate=rules.player[pace]/hz,steps=Math.round(distance/rate);
  const dir=delta.map(x=>x/distance),at=j=>[job.x+j*rate*dir[0],job.y+j*rate*dir[1]];
  const stick=[-dir[1]*.6,dir[0]*.6];
  assert(stick.every(a=>Math.abs(a)>XR.stick.dead)&&Math.hypot(...stick)<XR.stick.walkAt);
  // Track the figure with the head as we pass, ending up walking
  // backwards. Mirror both halves about a pure sidestep so the stick's
  // axial dead zone removes equal and opposite sideways error.
  const axis=-Math.atan2(-stick[1],-stick[0]);
  const bearing=j=>2*axis*Math.min(1,Math.max(0,(j-86)/240));
  const beam=j=>{
    const [x,z]=at(j);
    return Math.atan2(aim[1]-z,x-aim[0]);
  };
  for(let i=0;i<steps;){
    const n=Math.min(i===0?1:light?5:per,steps-i);
    const yaw=light?bearing(i+(n-1)/2):0,c=Math.cos(yaw),s=Math.sin(yaw);
    const [x,y]=stick,axes=[c*x-s*y,s*x+c*y];
    send(n,i===0?'move':i+n===steps?'arrive':'',{stick:axes,click:!i&&pace==='run',yaw,
      point:light?beam(i+n/2):0,pitch:light?.19*Math.exp(-(((i-206)/112)**2))-.035:-.09,wrist:0});
    i+=n;
  }
  const arrive=k,[x,z]=at(steps);
  // No rig turn during the reach. Look between the edge and the
  // pursuer. Keep the flashlight out to the side and reach with the
  // other hand. The trigger changes once, never the game light flag.
  const face=-1.5*pi+.57,point=beam(steps),start=light?bearing(steps):0;
  const torchArm=spin([.08,1.32,-.39],point);
  const pose={yaw:face,point,wrist:0,r:torchArm};
  send(1,cut===1?'off':'stopped',{yaw:start,pitch:-.035,point,wrist:0,torch:light&&cut===1});
  for(let i=1;i<=12;i++){
    const u=i/12;
    send(5,i===12?'lid':'',{yaw:start+(face-start)*u,pitch:-.035-.505*u,
      point,wrist:0,r:mix(spin(right,start),torchArm,u)});
  }
  const edge=[x-bar[0],bar[1],z-bar[2]],span=2*XR.way.aside;
  const hand=d=>spin([edge[0]+span-Math.sqrt(span*span-d*d),bar[1],edge[2]+d],pi/2);
  const palm=spin(left,face);
  for(let i=1;i<=6;i++)send(5,i===6?'ready':'',{...pose,l:mix(palm,hand(0),i/6),pitch:-.54-.20*i/6});
  const grip={...pose,pitch:-.74,hold:true};
  send(1,'grasp',{...grip,l:hand(0)});
  for(const mm of [50,100,150,199])send(6,'pull'+mm,{...grip,l:hand(mm/1000)});
  if(stop)send(stop,'pause',{...grip,l:hand(.199)});
  const end=hand(pull/1000);
  send(1,'limit',{...grip,l:end});send(2,'held',{...grip,l:end});
  send(1,'release',{...pose,l:end,pitch:-.74});
  for(let i=1;i<=6;i++)send(5,i===6?'up':'',{...pose,l:mix(end,palm,i/6),pitch:-.74+.65*i/6});
  if(cut>1&&light){
    send(arrive+cut-k-1,'beforeOff',pose);
    send(1,'off',{...pose,torch:true});
  }
  for(let i=1;i<=12;i++)send(5,i===12?'rest':'',{yaw:face,
    point:point+(face-point)*i/12,r:mix(torchArm,spin(right,face),i/12)});
  send(hz*2,'watch',{yaw:face});send(dawn-k,'last',{yaw:face});
  eq(hash(rows.slice(0,packets)),prefix);
  const {query,seed,hand:side,watchRail,cover,next,third,opts,slide,caseAt,depart,legs}=prior;
  return {query,seed,hand:side,watchRail,cover,next,third,opts,slide,caseAt,depart,legs,
    rows,timeline,labels,commands:hash(rows),last:k,fourth:door.code,west,begin,arrive,pace,wait,
    light,pull,stop,aim,cut,expected:[x,z],chase:false,lattice:false,watchCase:true};
}

export function history(ref){
  eq([hash(ref.steps.slice(0,split)),hash(ref.beats.filter(b=>b.step<split)),
    hash(ref.events.filter(b=>b.step<split))],pins);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const s of process.argv.slice(2)){
    const p=cross(JSON.parse(s)),v=await casework(api,p);
    history(v);
    const {summary:a}=v;
    console.log('Path',s,p.west,p.begin,p.arrive,'to',a.steps,a.t,a.result?.reason,a.result?.caughtBy,
      v.steps.at(-1).slice(0,2).map(round),a.body,a.rules);
    console.log('Events',JSON.stringify(v.events.filter(e=>e.step>split&&!['aware','warn'].includes(e.type))),
      'changes',JSON.stringify(a.changes.filter(([k])=>k>split)));
    for(const b of v.beats)if(b.step>split&&(b.step<split+225||b.step<a.steps&&b.step+135>=a.steps||b.step%60===0&&b.step<p.arrive+180))
      console.log('Tick',b.step,b.phase,...b.guard.map(round),...b.actors.filter(a=>a.id!=='lamp').flatMap(a=>[a.mode,...a.at.map(round),round(a.direct),a.knows]));
    for(const r of v.frames)if(r.k>split&&r.label)
      console.log('Step',r.k,r.label,r.phase,...[r.x,r.z,r.yaw].map(round),r.pulses,r.cur?.held,r.cur?.d,r.prompt);
  }
}
