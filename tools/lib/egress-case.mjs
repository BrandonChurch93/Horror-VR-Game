// R498. An attempted repair, not a macro that polls until it succeeds.
// Calibrated against the real hinge and lock in the R453 stereo record
// (lead 957). The only payload sent to IWER consists of poses and buttons.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Vector3,Quaternion} from 'three';
import {hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual,rad=x=>x*Math.PI/180,up=new Vector3(0,1,0);
const part=JSON.parse(read('data/rooms.json')).antiq.own_things.find(q=>q.code==='J7');
const [door,key]=part.move;
eq([part.face,part.lens,door.kind,door.body,door.axis,door.from,door.to,door.grip],
   [[-1,0],[59.2,1.25,22.88],'turn','case_door','y',-50,0,[.3761,.368,.4389]]);
eq([key.kind,key.body,key.axis,key.from,key.to,key.grip],
   ['turn','case_key','z',0,90,[0,0,.0312]]);
eq([hz,per],[60,15]);
// The room-local positive x points toward increasing map z. The initial
// grip and the centre of the key are measured, not player waypoints.
const hinge=new Vector3(59.194,1.25,22.9);
const lever=new Vector3(-door.grip[2],0,door.grip[0]);
export const atDoor=u=>lever.clone().applyAxisAngle(up,rad(u*(door.to-door.from))).add(hinge).toArray();
export const lock=[part.tell[0]-key.grip[2],part.tell[1],part.tell[2]];
export const onKey=[lock[0]-.03,lock[1],lock[2]];
const unit=u=>Math.min(1,Math.max(0,u));
const span=6*per;
export function repair({k,east,rig,face,packet,send,mark,mix,hands,here}){
  // Absolute time comes only from counting the inputs already written.
  const ready=Math.floor(k/per)*per+2*per,turn=ready+span+per,stop=turn+span;
  const yaw=east-.36,pitch=-.68;
  const local=p=>[p[0]-here[0],p[1],p[2]-here[1]];
  const held=(left,grab=false,roll=0,extra={})=>{
    const axis=new Vector3(-1,0,0).applyAxisAngle(up,-rig);
    const q=new Quaternion().setFromAxisAngle(axis,rad(roll)).multiply(face(yaw,-.25));
    return packet({yaw,pitch,left:local(left),q,grab,...extra});
  };
  const palm=hands(east,true),open=atDoor(0);
  const rest=[here[0]+palm[0],palm[1],here[1]+palm[2]];
  for(let j=k;j<ready;){
    const n=Math.min(4,ready-j);j+=n;
    const u=(j-k)/(ready-k);
    send(n,'approach-grip',held(mix(rest,open,u),false,0,
      {yaw:east-.36*u,pitch:-.42-.26*u}));
  }
  function drive(stage,hand){
    send(1,stage+'-take',hand(0));mark();
    for(let j=1;j<span;){
      const n=Math.min(5,span-j);j+=n;
      send(n,stage,hand(unit(j/span)));
      if(j===46||j===span)mark();
    }
  }
  drive('shut',u=>held(atDoor(u),true));
  for(let j=1;j<=5;j++)send(3,'release-handle',held(mix(atDoor(1),onKey,j/5)));
  mark();
  drive('lock',u=>held(onKey,true,key.to*u));
  send(1,'release-key',held(onKey,false,90));
  for(let j=1;j<=5;j++)send(3,'step-back-from-key',
    held(mix(onKey,rest,j/5),false,90*(1-j/5)));
  send(per,'read-light',packet({yaw,pitch:-.5}));mark();
  send(1,'extinguish',packet({yaw,pitch:-.5,light:true}));
  const upAt=new Vector3(-.08,rules.hand.eye-.21,-.4).applyAxisAngle(up,yaw).toArray();
  const slate={yaw,pitch:rad(-14),left:upAt};
  for(let j=1;j<=5;j++)send(3,'raise-list',packet({...slate,left:mix(palm,upAt,j/5)}));
  send(1,'open-list',packet({...slate,tablet:true}));
  send(2*per,'read-list',packet(slate));mark();
  send(1,'close-list',packet({...slate,tablet:true}));
  for(let j=1;j<=5;j++)send(3,'lower-list',packet({...slate,left:mix(upAt,palm,j/5)}));
  send(2*per,'watch-aisle',packet({yaw,pitch:-.32}));mark();
  return {ready,turn,stop};
}
