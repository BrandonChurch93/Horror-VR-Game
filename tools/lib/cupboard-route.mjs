// R496. Inputs only. Plan the walk on the collision grid, not by changing
// a body. Each night, including each open-hand control, starts at the title.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Euler,Quaternion,Vector3} from 'three';
import {map,nav,world,hz,per,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {decode} from './dock-throw-replay.mjs';
import {points} from './xr-walk-grid.mjs';
import {eye} from './van-xr-route.mjs';

const eq=assert.deepEqual,copy=structuredClone,f=Math.fround;
const fixture=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const title=decode(fixture,'swing').slice(0,4);
const body=makeBody({map,nav,sight:world.sight,rules,free:new Uint8Array(read('data/free.u8'))});
const yaw0=body.state.yaw,west=Math.PI/2;
const jar=body.makers[2],door=body.hides[7],take=[10.6,8.5],start=[6,9.5],stop=[10.4,11.5];
eq([jar.code,door.code,door.kind,fixture.seed,hz,per],['N3','H8','shut',1,60,15]);
const toJar=points(body,nav,take);
const toRun=points({state:{x:take[0],z:take[1]},ok:body.ok},nav,start);
const walk=hz*nav.res/rules.player.walk;
eq([toJar.length,toRun.length,walk],[525,66,3]);
const turn=(yaw,pitch=0)=>new Quaternion().setFromEuler(new Euler(pitch,yaw-yaw0,0,'YXZ'));
const local=(x,y,z)=>new Vector3(x,y,z).applyAxisAngle(new Vector3(0,1,0),-yaw0);
const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
const unit=t=>Math.max(0,Math.min(t,1));
const low=[.18,1.25,-.24],high=[.492,1.43,-.656],carry=[-.2,1.2,-.3];
const handle=[10.27-stop[0],1.05,10.95-stop[1]];
const offer=[jar.x-take[0],1.05,jar.z-take[1]];

// The headset reports target rays; the game takes the *grip*. Undo the
// measured Quest controller offset after rotating it, before Float32 input.
function pose(pad,grip,q){
  pad.rot=q.toArray().map(f);
  pad.pos=local(...grip).sub(new Vector3(...fixture.offset)
    .applyQuaternion(new Quaternion(...pad.rot))).toArray().map(f);
}
export function route({wait=29,depart=33,release=true,press=true,extra=.001}={}){
  assert(Number.isSafeInteger(wait)&&wait>=0&&wait<=hz&&[33,35.5].includes(depart));
  assert([release,press].every(v=>typeof v==='boolean'));
  assert([0,.001].includes(extra));
  const rows=copy(title.slice(0,3)),labels=['title','ready','start'];
  let step=0;
  function send(n,label,{yaw=west,pitch=0,grip=carry,closed=false,trigger=false,
    dx=0,dz=0,run=false,aim=pitch*.64}={}){
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz);
    const row=copy(title[3]),{left,right}=row;
    row.n=n;row.head=[0,f(rules.hand.eye),0,...turn(yaw,pitch).toArray().map(f)];
    const c=Math.cos(yaw),s=Math.sin(yaw);
    // Head-relative left stick. Never let a requested component disappear
    // into the dead zone on a turn. No right-stick snap, no body writes.
    const axis=v=>{if(Math.abs(v)<1e-12)return 0;assert(Math.abs(v)>=XR.stick.dead);return f(v);};
    left.axes=[null,null,axis(c*dx-s*dz),axis(s*dx+c*dz)];
    left.buttons[0]=+trigger;left.buttons[1]=+closed;left.buttons[3]=+run;
    pose(left,grip,turn(yaw,pitch));
    pose(right,[.215*c-.27*s,1.32,-.215*s-.27*c],turn(yaw,aim));
    rows.push(row);labels.push(label);step+=n;
  }
  const still=(until,label,args)=>{
    assert(until>=step);while(step<until)send(Math.min(hz,until-step),label,args);
  };
  function aisle(from,points,closed){
    let prev=from,last;
    for(const [i,p] of points.entries()){
      const [dx,dz]=p.map((v,j)=>Math.round((v-prev[j])/nav.res));
      eq(Math.abs(dx)+Math.abs(dz),1);prev=p;
      // Look down and east at the crate as it comes up. Follow the return
      // aisle west again. The stick still walks the same cardinal cells.
      const u=closed?unit(1-Math.floor(i/3)/12):unit(Math.floor((i-476)/3)/12);
      const yaw=west-2*west*u,pitch=-.80*u;
      const reach=closed?unit(1-(i+1)/6):unit((i+1-points.length+6)/6);
      const grip=mix(carry,offer,reach);
      const key=JSON.stringify([dx,dz,u,reach]);
      if(key===last&&rows.at(-1).n+walk<=hz){
        rows.at(-1).n+=walk;step+=walk;
      }else send(walk,closed?'carry':'approach',{dx,dz,yaw,pitch,grip,closed});
      last=key;
    }
  }
  aisle([body.state.x,body.state.z],toJar,false);
  const pick={grip:offer,yaw:-west,pitch:-.80};
  send(3,'offered',pick);send(3,'taken',{...pick,closed:true});
  aisle(take,toRun,true);
  eq(step,1779);
  const cast=-Math.atan2(.6,.8);
  for(let i=1;i<=8;i++)send(9,'turn',{yaw:west+(cast-west)*i/8,grip:mix(carry,low,i/8),closed:true});
  const winding={yaw:cast,pitch:-.19,grip:low,closed:true};
  still((rules.wakes[0]+2)*hz-6,'wind',winding);
  send(3,'wind',winding);send(3,'ready-to-throw',winding);
  const raised={...winding,grip:high,closed:!release};
  send(3,'release',raised);
  send(12,'flight',raised);send(15,'over-pallet',raised);
  send(15,'landing',raised);
  // Lower the hand on the way out. The body waits until the prescribed
  // departure, including in the control still carrying the jar.
  for(let i=1;i<=5;i++)send(3,'glance',{yaw:cast+(west-cast)*i/5,
    pitch:-.19,grip:mix(high,carry,i/5),closed:!release});
  const level={pitch:-.19,closed:!release};
  still(depart*hz,'linger',level);
  const leave=step;
  for(const [dx,dz,length] of [[0,1,2],[1,0,4.4]]){
    const steps=Math.round(length*hz/rules.player.run);
    assert(Math.abs(steps*rules.player.run/hz-length)<1e-9);
    for(let n=0;n<steps;){
      const run=step===leave,batch=run?1:Math.min(6,steps-n);
      send(batch,run?'click':dz?'threshold':'sprint',{...level,dx,dz,run});n+=batch;
    }
  }
  const arrived=step;
  eq(arrived,leave+96);
  if(wait)send(wait,'wait',level);
  // One 12-step reach, one close, twelve more samples to pull the leaf.
  // Keep the trajectory identical for open hand and held-jar trigger.
  for(let n=1;n<=25;n++){
    const u=unit(n/12),held=press&&n>=13,grip=mix(carry,handle,u);
    // Preserve the nominal 200 mm control. At exactly that input its
    // Float32 grip falls just short. Move only the final sample 1 mm
    // farther in the comparison; never change the game's comparison.
    grip[2]+=unit((n-13)/12)*XR.way.pull+(n===25?extra:0);
    send(1,n<13?'reach':n===13?'grasp':n===25?'pull':'draw',{
      yaw:west*(1-u),pitch:-.19-.44*u,grip,closed:!release||held,trigger:!release&&held});
  }
  const pull=step;
  for(let i=1;i<=6;i++)send(3,'lower',{yaw:0,pitch:-.63+.48*i/6,
    grip:mix([handle[0],handle[1],handle[2]+XR.way.pull+extra],[-.19,1.12,-.23],i/6),closed:!release});
  const rest={yaw:0,pitch:-.15,grip:[-.19,1.12,-.23],closed:!release};
  // Observe the step of each rule read in the doorway. Never synthesize
  // a hide or an interruption; repeat that cadence on the short control.
  for(let t=Math.ceil(pull/per)*per+1;t<=Math.min(pull+210,44*hz);t+=per){
    if(t>step)still(t,'doorway',rest);
  }
  still(44*hz,'watch',rest);
  let k=-hz;
  const timeline=rows.map(({n},i)=>({k:k+=n,label:labels[i],sample:false}));
  eq(k,44*hz);
  // Match the wire format (in particular canonical zero on quaternions).
  return {commands:hash(rows),timeline,leave,arrived,pull,payload:{rows:JSON.parse(JSON.stringify(rows)),eye}};
}

export const pair={
  early:{wait:29,pin:'cebc947adb833e7454c43c2095c934eddf6e2ae04514bd11580c477873731f01'},
  late:{wait:30,pin:'a2b6a17041422c36bfa54648bac04236da027517f7668644123c5d2fd1a8257c'}
};

export function visitPlan(name){
  assert(Object.hasOwn(pair,name));
  const {wait,pin}=pair[name],p=route({wait});
  eq(p.commands,pin);
  const early=name==='early';
  const marks=[
    ...(early?[1578,1581,1920,1923,1935,1965,1999,2040]:[1935,1999]),
    2076,2076+wait,p.pull-12,p.pull-6,p.pull-1,p.pull,p.pull+15,
    2161,2176,2191,2206,
    ...(early?[2221,2236,2251,2266,2281,2311,2386,2506,2640]:[])
  ];
  for(const item of p.timeline)item.sample=marks.includes(item.k);
  eq(p.timeline.filter(q=>q.sample).map(q=>q.k),marks);
  const {turn,face,black}=rules.stage.catch;
  const last=Math.round(hz*(turn+face)),title=Math.round(hz*(turn+face+black));
  eq([last,title],[84,180]);
  p.payload={...p.payload,marks,after:[3,6,12,18,24,36,54,72,last,last+1,120,title-1,title],handsAndFloor:true};
  return p;
}
