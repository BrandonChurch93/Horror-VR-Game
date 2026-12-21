// R508. Two open-loop controller tapes. Start at the real first title,
// not at a "restored" cabinet. Neither the approach nor the glance
// reads the Listener. The sole difference until the first stop is L3.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Quaternion,Euler} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {makeBody} from '../../src/game/body.js';
import {hz,per,rules,map,nav,world,hash} from './listener-walk.mjs';
import {expanded,fade,duration} from './doorway-route.mjs';
import {plan} from './tablet-motion-live.mjs';
import {pins} from './tablet-guard-target.mjs';

const eq=assert.deepEqual,up=new Vector3(0,1,0),f=Math.fround;
const before=plan('early'),last=before.payload.rows.at(-1),copy=structuredClone;
export const count=before.payload.rows.length,base=before.end;
eq([count,base,hz,per,before.commands,before.payload.eye],[596,7444,60,15,pins.early.inputs[0],320]);
const {offset}=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const body=makeBody({nav,map,sight:world.sight,rules,free:new Uint8Array(read('data/free.u8'))});
const h=body.hides[16],palm=JSON.parse(read('data/rooms.json')).antiq.own_things.find(d=>d.code===h.code).grip;
eq([h.code,h.ex,h.ez,palm],['H17',46.8,28.3,[46.8,1.05,28.8]]);
export const start=[58.5,23.2],goal=[h.ex,h.ez],handle=palm;
const [dx,dz]=goal.map((x,i)=>x-start[i]);
export const distance=Math.hypot(dx,dz),course=Math.atan2(-dx,-dz);
const caseYaw=3*Math.PI/2-.36; // final J7 posture in egress-case
const rig=caseYaw-new Euler().setFromQuaternion(new Quaternion(...last.head.slice(3)),'YXZ').y;
const turn=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch,yaw-rig,0,'YXZ'));
const at=(v,yaw)=>new Vector3(...v).applyAxisAngle(up,yaw).toArray();
const carry=yaw=>at([-.19,1.12,-.23],yaw);
function hand(p,v,q){
  p.rot=q.toArray().map(f);
  p.pos=new Vector3(...v).applyAxisAngle(up,-rig)
    .sub(new Vector3(...offset).applyQuaternion(new Quaternion(...p.rot))).toArray().map(f);
}
export function packet(yaw,pitch,{left=carry(yaw),grip=false,move=false,click=false}={}){
  const p=copy(last);
  p.head=[0,f(rules.hand.eye),0,...turn(yaw,pitch).toArray().map(f)];
  hand(p.left,left,turn(yaw,pitch));
  hand(p.right,at([.215,1.32,-.27],yaw),turn(yaw,pitch*.64));
  p.left.buttons[1]=+grip;p.left.buttons[3]=+click;
  if(move){
    const a=yaw-course,axis=v=>{
      if(Math.abs(v)<1e-10)return 0;
      assert(Math.abs(v)>=XR.stick.dead);return f(v);
    };
    p.left.axes=[null,null,axis(.5*Math.sin(a)),axis(-.5*Math.cos(a))];
    assert(Math.hypot(...p.left.axes.slice(2))<XR.stick.walkAt);
  }
  return p;
}

export const modes=['dash','hush'];
export function route(mode){
  assert(modes.includes(mode));
  const rows=copy(before.payload.rows),timeline=before.timeline.map(t=>({...t,sample:t.k===base}));
  const marks=[base],pace=mode==='dash'?'run':'sneak',rate=hz/rules.player[pace];
  const n=Math.round(distance*rate),arrive=base+n,endXY=start.map((x,j)=>x+[dx,dz][j]*n/rate/distance);
  for(let i=0;i<=2*n;i++)assert(body.ok(...start.map((x,j)=>x+[dx,dz][j]*i/(2*rate*distance))));
  let k=base;
  function send(n,label,pose,sample=false){
    assert(n>=1&&n<=hz&&Number.isInteger(n),n+' at '+label);
    rows.push({...pose,n});timeline.push({k:k+=n,label,sample});
    if(sample)marks.push(k);
  }
  function to(end,label,pose,sample=true){
    assert(end>k);
    while(k<end)send(Math.min(hz,end-k),label,pose,sample&&end-k<=hz);
  }
  // Left stick stays at half tilt. Change its bearing during the glance
  // so the guard keeps travelling on one straight diagonal across the room.
  const gaze=(j,pitch=-.18,click=false)=>packet(course+j*Math.PI/10,pitch,{move:true,click});
  send(1,'depart',gaze(7,-.3,pace==='run'));
  for(let j=7;j>=0;j--)to(base+4*(8-j),'look-back',gaze(j,-.16-.02*j),[5,2,0].includes(j));
  for(const t of [42,50,56,57,65,71,86,101,121,162])to(base+t,'diagonal',gaze(0,-.22),t<=57||t===121);
  if(n>5*hz){
    // Check over the shoulder while moving. No controller seek, no
    // collision bypass, no extra rule clock. Return to the door.
    to(base+4*hz,'cross',gaze(0,-.14));
    for(let j=1;j<=6;j++)send(6,'check-right',gaze(j,-.14),j===3||j===6);
    to(base+6*hz,'watch',gaze(6,-.14));
    for(let j=5;j>=0;j--)send(6,'return',gaze(j,-.14),j===0);
    to(base+9*hz,'close',gaze(0,-.14));
    to(base+11*hz,'pass-glass',gaze(0,-.14));
  }
  to(arrive,'arrive',gaze(0,-.14));
  const south=Math.PI;
  for(let j=1;j<=6;j++)send(4,'face-lid',packet(course+(south-course)*j/6,-.18-.37*j/6),j===6);
  // The actual room grip is on the centre line, not the stand-in's
  // offset grip. Pull 1 mm past the threshold to allow Float32 rounding.
  const edge=[palm[0]-endXY[0],palm[1],palm[2]-endXY[1]];
  const pull=[edge[0],edge[1],edge[2]-XR.way.pull-.001];
  const mix=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x));
  const reach=k;
  for(let j=1;j<=12;j++)send(1,'reach',packet(south,-.55-.16*j/12,{left:mix(carry(south),edge,j/12)}),j===12);
  send(1,'take',packet(south,-.71,{left:edge,grip:true}),true);
  const grasp=k;
  for(let j=1;j<=12;j++)send(1,'pull',packet(south,-.71,{left:mix(edge,pull,j/12),grip:true}),[6,11,12].includes(j));
  const request=k,begin=Math.ceil(request/per)*per+1,hidden=begin+duration;
  for(let j=1;j<=12;j++)send(1,'release',packet(south,-.71+.6*j/12,{left:mix(pull,carry(south),j/12)}),[begin-1,begin].includes(k+1));
  const still=packet(south,-.11);
  while(k<hidden)send(1,'into-cover',still,[begin+fade,hidden-1,hidden].includes(k+1));
  while(k<hidden+fade+1)send(1,'fade',still,[hidden+1,hidden+9,hidden+fade].includes(k+1));
  to(hidden+hz,'eye-slits',still);
  to(hidden+5*hz,'listen',still);
  const after=[3,9,18,33,54,72,84,85,120,179,180];
  const payload={...before.payload,marks,rows,after,handsAndFloor:true};
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq(rows.slice(0,count),before.payload.rows);
  eq(expanded(rows).length,k);
  return {mode,pace,commands:hash(rows),query:before.query,payload,timeline,arrive,endXY,reach,grasp,request,begin,hidden,end:k};
}

export function paired(){
  const [run,slow]=modes.map(route);
  const a=copy(run.payload.rows.slice(0,count+1)),b=slow.payload.rows.slice(0,count+1);
  eq([a.at(-1).left.buttons[3],b.at(-1).left.buttons[3]],[1,0]);
  a.at(-1).left.buttons[3]=0;eq(a,b);
  const length=run.arrive-base;
  const common=e=>expanded(e.payload.rows).slice(base+1,base+length);
  const x=common(run),y=common(slow);
  eq(x.length,y.length);
  for(const [i,row] of x.entries())eq(row,y[i],'common movement at '+(base+2+i));
  eq(run.query,slow.query);
  return [run,slow];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const {payload,timeline,...v} of paired())console.log('Tape',JSON.stringify(v),timeline.length,payload.marks);
}
