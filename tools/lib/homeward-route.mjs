// R702. Keep the actual controllers from the title through the 640 s
// departure. No actor positions, simulation state or camera cuts as inputs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Quaternion,Euler} from 'three';
import {append,trim} from './crossing-route.mjs';
import {route as parting} from './parting-route.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {dawn} from './recess-route.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0,deg=Math.PI/180;
const rot=(yaw,up)=>new Quaternion().setFromEuler(new Euler(up*deg,yaw*deg,0,'YXZ'));
const pose=r=>r.toArray().map(f),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const start=38626,count=1146,trigger=start+hz;
export const prefix='441e7f3a8e2292cdf4fa455874771ed10299faaaf99dc328084d18a6b275e3f0';
export const control=parting('clear');
const {rows,timeline}=control,base=rows.at(-1),level=rot(3,6);
const from=new Quaternion().fromArray(base.right.rot).normalize(),offset=shift('left');
const {way,stick}=XR,spot=map.hides[21];
const handle=JSON.parse(readFileSync('data/rooms.json')).office.own_things.find(q=>q.code===spot.code).grip;
eq([control.seed,control.last,rows.length,hash(rows),timeline.at(-1).k],[9,start,count,prefix,start]);
eq([base.right.rot,base.left.rot,base.head.slice(3)],[pose(rot(24,46)),[0,0,0,1],[0,0,0,1]]);
eq([hz,per,dawn,XR.turn.mode,XR.turn.smooth,stick.dead,rules.player.run],[60,15,43186,'smooth',90,.15,4]);
eq([spot.code,spot.kind,spot.ex,spot.ey,handle,way.pull,way.aside],
  ['H22','shut',21.2,38.7,[21.38,1.02,39.15],.2,.18]);
const sorted=items=>[...new Set(items)].sort((a,b)=>a-b);
const sweep=a=>Array.from({length:13},(_,i)=>a+5*i);
const amount=(k,at)=>Math.max(0,Math.min(1,Math.floor((k-at)/5)/12));

// Yaw is the tracked orientation, independent of the rig's smooth turn.
// Cancel it in the stick vector, not in the body. Use 11.25 degree stops
// to keep both nonzero axes out of the device dead band on every stride.
function glance(row,yaw){
  const a=yaw*deg,c=Math.cos(a),s=Math.sin(a),[x,z]=row.left.axes.slice(2);
  const axis=v=>Math.abs(v)<1e-8?0:f(v);
  const axes=[axis(c*x-s*z),axis(s*x+c*z)];
  assert(axes.every(v=>v===0||Math.abs(v)>stick.dead));
  assert(Math.abs(Math.hypot(...axes)-Math.hypot(x,z))<1e-7);
  row.head.splice(3,4,...pose(rot(yaw,0)));row.left.axes.splice(2,2,...axes);
}

export function plan({locker=false,lit=true,look=true,aim=false,off=0,release=39352,bearing=-150,mm=201,
  keep=false,swing=39135,hold=-161,side=0}={}){
  const {send:emit,now,finish,rest}=append(control);
  const send=(n,label,opts)=>emit(n,label?'home_'+label:'',opts);
  send(hz,'faceWest',{stick:-1});
  send(1,'runWest',{axes:[0,-1],click:true});
  const run=(metres,label,axes)=>send(Math.round(hz*metres/rules.player.run),label,{axes});
  send(134,'pastCurtain',{axes:[0,-1]});
  run(5.8,'betweenScreens',[1,0]);run(12.6,'acrossArch',[0,-1]);
  run(5,'pastCoats',[-1,0]);
  if(locker&&side){
    run(6.6,'officeDoor',[0,-1]);run(side,'angleIn',[-1,0]);
    run(4.2,'acrossOffice',[0,-1]);run(1.2-side,'byLocker',[-1,0]);
  }else{
    run(locker?10.8:2,locker?'acrossOffice':'underDoorLight',[0,-1]);
    run(locker?1.2:1,locker?'byLocker':'byChain',[-1,0]);
  }
  const arrived=now();eq(arrived,locker?39352:39217);
  send(hz,'faceSouth',{stick:-1});
  if(locker){
    // Same swinging arc as the existing H22 test. Do not count a step
    // toward the door, a head turn or the grip offset as a pull.
    const span=2*way.aside;
    const reach=d=>[spot.ex-handle[0]+span-Math.sqrt(span*span-d*d),
      handle[1],spot.ey-handle[2]+d].map((x,i)=>x-offset[i]);
    for(let i=1;i<=6;i++)send(5,i===6?'atHandle':'',{pos:mix(rest,reach(0),i/6),pitch:-46*i/6});
    for(const d of [0,25,50,75,100,125,150,175,199,201])
      send(1,'pull'+d,{grab:true,pitch:-46,pos:reach(Math.min(mm,d)/1000)});
    send(1,'openGrip',{pos:reach(mm/1000),pitch:-46});
    send(per-now()%per+1,'askLocker',{pos:reach(mm/1000),pitch:-46});
    for(let i=1;i<=6;i++)send(5,i===6?'lowerHand':'',{pos:mix(reach(mm/1000),rest,i/6),pitch:-46*(1-i/6)});
    send(60,'insideOffice');
  }
  send(dawn-now()-1,'lastNight');send(1,'sixAM');
  const draft=finish(),cuts=sorted([...sweep(start),trigger-1,...sweep(39060),...sweep(39240),
    ...sweep(release),...(off?[off-1,off]:[]),
    ...(locker?[39351,39352,39527,39528,39541]:[]),
    ...(keep?[...sweep(swing),...sweep(swing+hz),...sweep(arrived),...sweep(39541)]:[])]);
  const q=markPackets(draft,cuts);
  for(const {k,i} of q.timeline.slice(count)){
    const row=q.rows[i]=structuredClone(q.rows[i]);
    const back=amount(k,39060);
    if(look&&k>39060&&k<=39300)glance(row,-135*(back-amount(k,39240)));
    // In the second grip test, lead the beam round the shoulder, then
    // counter-rotate as the rig turns south. Bring it down after entry.
    const bearingNow=keep?3+(bearing-3)*amount(k,swing)+(hold-bearing)*amount(k,swing+hz)
        -90*amount(k,arrived)-(hold+267)*amount(k,39541):
        3+(aim?(bearing-3)*(back-amount(k,release)):0);
    row.right.rot=k<=trigger?pose(from.clone().slerp(level,(k-start)/hz)):pose(rot(bearingNow,6));
    if((lit&&k===trigger)||k===off){eq(row.n,1);row.right.buttons[0]=1;}
  }
  const tail=q.rows.slice(count);
  eq(new Set(tail.map(r=>r.right.buttons)).size,tail.length);
  eq(q.timeline.slice(count).filter(t=>q.rows[t.i].right.buttons[0]).map(t=>t.k),
    [...(lit?[trigger]:[]),...(off?[off]:[])]);
  eq(tail.filter(r=>r.left.buttons[3]).length,1);
  eq(hash(q.rows.slice(0,count)),prefix);
  const {hands,watch,caught,mode,...p}=q;
  return {...p,commands:hash(p.rows),last:dawn,arrived,fifth:'H22',locker};
}

export function sample(options,last,marks){
  const q=trim(plan(options),last,marks);
  eq(hash(q.rows.slice(0,count)),prefix);
  return {...q,last};
}

export const order=['dark','lit','locker'];
export const choices={dark:{lit:false},lit:{lit:true},locker:{locker:true,keep:true,off:39528,bearing:-135,side:.4}};
export const ends={dark:39136,lit:39241,locker:dawn};
const common=[start,trigger,38821,38908,38985,39060,39097,39120,39135];
export const points={
  dark:[...common,39136],
  lit:[...common,39150,39165,39195,39217,39240,39241],
  locker:[...common,39150,39165,39180,39195,39225,39270,39352,39412,39443,39451,
    39452,39466,39528,39541,39571,39721,39751,39811,40471,43185,dawn]
};
export function route(mode){
  assert(order.includes(mode));
  const p=sample(choices[mode],ends[mode],points[mode]);
  eq(p.timeline.at(-2).k,p.last-1);
  return {...p,mode,chase:false,caught:p.last!==dawn};
}
