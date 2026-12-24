// R661. All inputs are authored before the title loads. There is no
// navigation, actor or job readback in this controller recording.
import assert from 'node:assert/strict';
import {Vector3,Quaternion,Euler} from 'three';
import {hz,per,map,rules,hash} from './listener-walk.mjs';
import {schedule as previous} from './glass-live.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {repair} from './egress-case.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=v=>Math.fround(v)||0;
const door=map.hides.find(q=>q.code==='H22'),job=map.jobs.find(q=>q.code==='J7');
const {inside}=XR.way,eye=rules.hand.eye;
const up=new Vector3(0,1,0),east=-Math.PI/2;
const rotate=(v,a)=>new Vector3(...v).applyAxisAngle(up,a).toArray();
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const off=gripOffset('left');
const grip=[-inside.aside,eye-inside.under,-inside.far];
export const prefix='18a6ae7d31e8eb83ee10bb8a9fbb307d4110fd09a2f7473322d6d03b9a80f33a';
eq([door.x,door.y,door.ex,door.ey,job.x,job.y,job.secs],[21.2,39.5,21.2,38.7,58.5,23.2,3]);
eq([hz,per,XR.turn.smooth,XR.turn.mode,inside.push,eye],[60,15,90,'smooth',.15,1.62]);
eq([rules.player.sneak,rules.player.walk,rules.player.run],[1,2,4]);
export function route(opts={}){
  const p=previous('locker');
  eq([p.last,p.timeline.at(-1).k,p.rows.length,p.commands,hash(p.rows),p.rows.at(-1).left.rot,p.query.seed],
    [32282,32282,937,prefix,prefix,[0,0,0,1],1180]);
  return toCase(p,opts);
}
// The path after the H22 exit is shared by two nights. All timings are
// relative to the packet which ends the tablet check, not the night seed.
export function toCase(p,{pace='run',miss=false,wait=0}={}){
  assert(['sneak','walk','run'].includes(pace)&&Number.isSafeInteger(wait)&&wait>=0);
  const {rows,timeline}=p,labels={...p.labels},count=rows.length,pin=hash(rows);
  const base=rows.at(-1),home=base.left.pos.map((x,i)=>x+off[i]);
  eq([timeline.at(-1).k,p.commands,base.left.rot],[p.last,pin,[0,0,0,1]]);
  let k=p.last,run=false,caseAt=null;
  const samples=[],mark=()=>samples.push(k);
  function send(n,name,row){
    assert(n>0&&Number.isInteger(n)&&n<=hz);
    k+=n;
    const label=name?'J7-'+name:'';
    if(label)labels[label]=k;
    timeline.push({i:rows.length,k,label});rows.push({...row,n});
  }
  function pad(n,tag='',{hand=home,pitch=-8,grab=false,x=0,z=0,click=false,turn=0}={}){
    assert(n>0&&Number.isInteger(n));
    const r=structuredClone(base),a=pitch*Math.PI/360;
    r.head.splice(3,4,f(Math.sin(a)),0,0,f(Math.cos(a)));
    r.left.pos=hand.map((v,i)=>f(v-off[i]));
    r.left.axes.splice(2,2,f(x),f(z));r.right.axes[2]=f(turn);
    r.left.buttons[1]=+grab;r.left.buttons[3]=+click;
    while(n>0){
      const m=Math.min(n,hz);n-=m;send(m,n?'':tag,structuredClone(r));
    }
  }
  function turn(sign,name){
    for(let j=1;j<=6;j++)pad(10,j===6?name:j===3?name+'-half':'',{turn:sign});
    run=false;
  }
  // Distances are numbers of stick steps at one metre per second. A
  // click is a single rising edge. Every turn releases the stick first.
  function go(ticks,x,z,tag,gait=pace){
    const m=rules.player[gait],tilt=m===1?.55:1,stick={x:x*tilt,z:z*tilt};
    const click=m===4&&!run;
    if(click)pad(1,tag+'-click',{...stick,click:true});
    pad(ticks/m-Number(click),tag,stick);run=m===4;
  }
  function plan(){
    eq(hash(rows.slice(0,count)),pin);
    return {...p,rows,timeline,labels,pace,wait,miss,mode:miss?'miss':pace,watchCase:true,
      glass:false,chase:false,commands:hash(rows),last:k,caseAt,samples};
  }
  if(wait)pad(wait,'listen',{pitch:0});
  const push=d=>[grip[0],grip[1],grip[2]-d];
  for(let i=1;i<=6;i++)pad(5,i===6?'reach':'',{hand:mix(home,grip,i/6),pitch:-6*i});
  const hold=(n,tag,d,grab=true)=>pad(n,tag,{hand:push(d),grab,pitch:-36});
  hold(1,'squeeze',0);
  for(const mm of [40,80,120,149])hold(6,'push-'+mm,mm/1000);
  hold(6,'steady',.149);
  const d=inside.push+(miss?-.001:.001);
  hold(1,'limit',d);hold(2,'held',d);hold(1,'release',d,false);
  hold(per-k%per,'before',d,false);hold(1,'leaving',d,false);
  for(let j=1;j<=6;j++)pad(5,j===6?'mid-slide':'',{hand:mix(push(d),home,j/6),pitch:-36+6*j});
  pad(per,'outside',{pitch:0});pad(2*per,'wait',{pitch:0});
  go(72,0,-1,'aisle','sneak');
  if(miss)return plan();
  turn(1,'east');go(384,0,-1,'office-door');
  turn(-1,'north');go(396,0,-1,'settee');
  turn(1,'gallery');go(360,0,-1,'around');go(96,1,0,'arch');
  go(516,0,-1,'paintings');go(96,-1,0,'partition');go(552,0,-1,'gallery-end');
  turn(-1,'antiquities');go(456,0,-1,'case-aisle');
  pad(1,'brake');run=false;go(6,0,-1,'align','sneak');
  turn(1,'east-wall');go(420,0,-1,'approach');
  pad(1,'stop');run=false;go(6,0,-1,'stand','sneak');
  // The two ordinary controller poses are expressed relative to the
  // last right-stick turn. Track the arc and the key with a free wrist.
  const rig=east,face=(y,pitch)=>new Quaternion().setFromEuler(new Euler(pitch,y-rig,0,'YXZ'));
  const hands=(yaw,left)=>rotate(left?[-.19,1.12,-.23]:[.215,1.32,-.27],yaw);
  function packet({yaw,pitch,left=hands(yaw,true),q=face(yaw,pitch),grab=false,tablet=false,light=false}){
    const r=structuredClone(base);
    r.head.splice(3,4,...face(yaw,pitch).toArray().map(f));
    for(const [side,hand,rot] of [['left',left,q],['right',hands(yaw,false),face(yaw,pitch*.64)]]){
      const c=r[side];c.rot=rot.toArray().map(f);
      const delta=new Vector3(...gripOffset(side)).applyQuaternion(new Quaternion(...c.rot));
      c.pos=new Vector3(...hand).applyAxisAngle(up,-rig).sub(delta).toArray().map(f);
    }
    r.left.buttons[1]=+grab;r.left.buttons[4]=+tablet;r.right.buttons[0]=+light;
    return r;
  }
  send(1,'light',packet({yaw:east,pitch:-.42,light:true}));
  send(2*per,'at-case',packet({yaw:east,pitch:-.42}));mark();
  caseAt=repair({k,east,rig,face,packet,send,mark,mix,hands,here:[job.x,job.y]});
  return plan();
}
