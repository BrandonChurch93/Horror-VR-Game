// R654. Inputs only. Start at the same title as R653, choose a less
// noisy path at the aisle, take the same grip and look back. The game
// decides whether the guard gets in and how the headset faces on entry.
import assert from 'node:assert/strict';
import {Quaternion,Euler,Vector3} from 'three';
import {route} from './coat-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const rot=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ'));
const inside=XR.way.inside,home=[-.2,1.21,-.24];
eq([hz,per,rules.player.walk,rules.player.run,rules.hand.eye,inside.aside,inside.far,inside.under,inside.push],
   [60,15,2,4,1.62,.15,.35,.3,.15]);
const source=route({look:true});
const {rows:old,timeline:clock}=source;
eq([clock[47].k,clock[51].k,clock[55].k,clock[56].label,clock[57].label,clock[58].label],
   [2274,2355,2387,'cross','line','south']);
// In tracking space, west through the opening is still a 20-degree
// physical head turn after the game's own change of heading at cover.
const grip=d=>new Vector3(-inside.aside-d,rules.hand.eye-inside.under,-inside.far)
  .applyQuaternion(rot(20,0)).toArray();
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);

export function slip({early=0,leave=3690,speed=1,lower=0,open=false}={}){
  assert([0,150].includes(early)&&[.5,1].includes(speed)&&[0,.08].includes(lower));
  assert(Number.isInteger(leave)&&leave>=2790&&leave%per===0);
  const rows=[],timeline=[],labels={};
  let k=0;
  function add(r,n,label=''){
    assert(Number.isInteger(n)&&n>=0&&(n>0||rows.length<=2));
    do{
      const m=Math.min(hz,n),i=rows.length;
      n-=m;if(i>2)k+=m;
      rows.push({...structuredClone(r),n:m});timeline.push({i,k,label:n?'':label});
    }while(n);
    if(label)labels[label]=k;
  }
  // The two comparison starts differ only in the stationary wait.
  for(let i=0,skip=early;i<=47;i++){
    const a=old[i],cut=i>=5?Math.min(a.n,skip):0;
    if(cut)eq(a,old[5]);
    skip-=cut;
    if(i<3||cut<a.n)add(a,a.n-cut,clock[i].label);
  }
  // Do not walk the last 64 steps north then run 32 steps back.
  // Spend those 96 steps walking east and south before clicking in.
  add(old[48],17,'cut');
  add(old[56],120,'cross');
  add(old[57],14,'line');
  add(old[58],58,'walk');
  const press=structuredClone(old[58]);press.left.buttons[3]=1;
  add(press,1,'click');add(old[58],30,'south');
  eq(k,clock[58].k-early);
  for(let i=59;clock[i].k<=2761;i++)add(old[i],old[i].n,clock[i].label);
  eq(k,2761-early);labels.rail=labels.turn9;
  const base=rows.at(-1);
  function step(n,label,yaw=20,pitch=-18,{hand=home,held=false,move=0,dip=0}={}){
    const a=structuredClone(base);
    a.head[1]=f(rules.hand.eye-dip);
    a.head.splice(3,4,...rot(yaw,pitch).toArray().map(f));
    a.left.pos=hand.map((x,j)=>f(x-gripOffset('left')[j]));
    a.left.buttons[1]=+held;a.left.axes.splice(2,2,0,-move);
    add(a,n,label);
  }
  // A preset sweep, not tracking the actor from its state. Pause or
  // turn back between passes. All hands are open until a fresh grip.
  const sweep=[
    [2764,14,-19],[2768,5,-21],[2772,-3,-23],[2775,-5,-24],[2778,-3,-25],
    [2781,0,-26],[2784,4,-27],[2787,9,-28],[2790,14,-29],[2791,15,-29],
    [2796,22,-30],[2800,26,-30],[2805,32,-30],[2810,38,-30],[2815,44,-30],
    [2820,49,-30],[2835,63,-29],[2850,72,-25],[2880,81,-20],[2910,82,-17],
    [2940,78,-17],[2970,61,-19],[3000,45,-21],[3030,28,-22],[3045,21,-22],
    [3060,14,-21],[3075,11,-21],[3090,6,-21],[3105,-1,-22],[3120,-9,-22],
    [3150,-23,-23],[3180,-43,-22],[3210,-60,-18],[3240,-70,-17],
    [3270,-63,-16],[3300,-51,-15],[3330,-40,-14],[3360,-31,-12],
    [3390,-23,-12],[3420,-27,-17],[3450,-32,-21],[3510,-33,-21],
    [3570,-34,-19],[3630,-42,-15],[3660,-49,-12]
  ];
  let y=20,p=-18,d=0;
  for(const [t,yaw,pitch] of sweep){
    if(t>leave)break;
    d=lower*Math.min(1,(t-2761)/30,Math.max(0,(3105-t)/30));
    step(t-early-k,'see'+t,y=yaw,p=pitch,{dip:d});
  }
  if(k<leave-early)step(leave-early-k,'wait',y,p,{dip:d});
  labels.listen=k;
  for(let j=1;j<=8;j++){
    const u=j/8;
    step(4,'reachOut'+j,y+(40-y)*u,p+(-36-p)*u,{hand:mix(home,grip(0),u),dip:d*(1-u)});
  }
  const hold=mm=>({held:!open,hand:grip(mm/1000)});
  step(1,'take',40,-36,hold(0));step(2,'hold',40,-36,hold(0));
  for(const mm of [30,60,90,120,149,151])step(mm>=149?1:2,'out'+mm,40,-36,hold(mm));
  eq(k,leave-early+45);
  step(1,'letGo',40,-36,{hand:grip(.151)});
  for(let j=1;j<=8;j++)step(4,'return'+j,40-20*j/8,-36+28*j/8,{hand:mix(grip(.151),home,j/8)});
  step(12,'threshold',20,-8);step(1,'outside',20,-8);
  step(18,'clear',20,-8);
  // Stand still through the fade, then walk straight away from the
  // coats. Do not teleport, set a location, or reorient the game.
  step(12,'stride',20,-8,{move:speed});
  for(let j=1;j<=5;j++)step(30/speed-(j===1?12:0),'metre'+j,20,-8,{move:speed});
  step(1,'rest',20,-8);
  // Turn physically after stopping. A single choreography for every
  // outcome, including the empty patch of floor when nothing follows.
  for(let j=1;j<=14;j++)step(4,'over'+j,20-168*j/14,-8-18*j/14);
  step(3,'stopped',-148,-26);
  step(11,'closing',-148,-30);step(15,'lastLook',-148,-32);
  step(1,'behind',-148,-32);
  // Watch long enough to catch a new hunt after leaving the rail.
  // The longer wait leaves the guard still for eleven seconds in all,
  // including the preset look back. A catch can end the night earlier.
  step(573,'end',-148,-32);
  return {...source,early,leave,speed,lower,open,rows,timeline,labels,commands:hash(rows)};
}
