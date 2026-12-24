// R651. A replay of two tracked controllers from the title. Do not
// redirect a player, a creature or a grip based on any game readout.
import assert from 'node:assert/strict';
import {Euler,Quaternion,Vector3} from 'three';
import {tape,original} from './lobby-chase-route.mjs';
import {gripOffset,hands} from './tree-xr-route.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const rad=Math.PI/180,flat=x=>Math.fround(x)||0;
const turn=(pitch,yaw)=>new Quaternion().setFromEuler(new Euler(rad*pitch,rad*yaw,0,'YXZ'));
const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const points={gap:[32.9,1.05,35.85],coat:[33.04,1.05,35.595]};
const H=map.hides.find(x=>x.code==='H21');
eq([H.ex,H.ey,H.kind,hz,per,rules.player.run,XR.way.grip,XR.way.hold,XR.way.pull],
   [32.4,35.85,'soft',60,15,4,.14,.3,.2]);
const src=tape('straight');eq(src.commands,original);
eq([src.timeline[70].k,src.timeline[70].label],[2640,'turn9']);
function prefix(hand){
  const rows=structuredClone(src.rows.slice(0,71));
  if(hand==='right')for(const row of rows){
    // Exchange physical poses and reflect them, but not stick roles. The
    // right trigger starts either night. X/A follows the tablet hand.
    const {left:l,right:r}=row;
    for(const k of ['rot','pos'])[l[k],r[k]]=[r[k],l[k]];
    for(const p of [l,r]){
      p.pos[0]*=-1;p.rot[1]=flat(-p.rot[1]);p.rot[2]=flat(-p.rot[2]);
    }
    [l.buttons[4],r.buttons[4]]=[r.buttons[4],l.buttons[4]];
  }
  return rows;
}
function setPad(p,name,grip,q){
  const offset=new Vector3(...gripOffset(name)).applyQuaternion(q).toArray();
  p.pos=grip.map((x,i)=>flat(x-offset[i]));p.rot=q.toArray().map(flat);
}
export function route({seed=1180,hand='left',stand='entry',target='coat',sign=1,attempt='full',inside=false,
  wait=0,finish=3540,look=false,beam=true,delay=0}={}){
  assert([621,666,1180].includes(seed)&&hands.includes(hand)&&['entry','near'].includes(stand));
  assert(Object.hasOwn(points,target)&&[-1,1].includes(sign));
  assert(['miss','retry','short','full','still'].includes(attempt));
  assert([wait,delay].every(x=>Number.isInteger(x)&&x>=0));
  const lamp=hand==='left'?'right':'left',side=hand==='left'?1:-1;
  const rows=prefix(hand),timeline=structuredClone(src.timeline.slice(0,71));
  const query={...src.query,seed,xrlight:lamp};
  let k=2640;
  if(wait){
    const insert=[];
    for(let n=wait;n>0;n-=hz)insert.push({...rows[5],n:Math.min(n,hz)});
    rows.splice(9,0,...insert);timeline.splice(9,0,...insert.map(()=>({label:''})));
    k=0;rows.forEach(({n},i)=>Object.assign(timeline[i],{i,k:k+=i>2?n:0}));
  }
  const labels={rail:k},base=rows.at(-1);
  const close=stand==='near',east=close?8:6,north=close?3:0;
  const start=[-.2*side,1.21,-.24],torch=[.24*side,1.31,-.30];
  // Also try a shorter reach within the existing spherical catchment:
  // 80 mm back and 90 mm higher. Do not relocate the bar to match.
  const aim=points[target].map((x,i)=>x+(inside?[-.08,.09,0][i]:0));
  const handAt=aim.map((x,i)=>x-[32+east/15,0,35+5/6-north/15][i]);
  const pitch=close?-46:-38;
  const wrong=['miss','retry'].includes(attempt);
  const reach=handAt.map((x,i)=>i===0&&wrong?x-.15:x);
  function send(n,label,{x=0,z=0,grip=start,hold=false,angle=0,yaw=-90,down=0}={}){
    assert(n>0&&Number.isInteger(n)&&!Object.hasOwn(labels,label));
    const r=structuredClone(base);
    r.left.axes.splice(2,2,z,-x);
    r[hand].buttons[1]=+hold;
    r.head.splice(3,4,...turn(down,yaw).toArray().map(flat));
    setPad(r[hand],hand,grip,turn(0,0));
    // Turn the torch with the wrist, not with the head. The tip stays in
    // tracking space. No game call sets the flashlight or player pose.
    const t=beam?angle:0;
    setPad(r[lamp],lamp,lerp(torch,[.25,1.33,.19*side],t),turn(-7-10*t,6*side*(1-t)-85*t));
    while(n){
      const m=Math.min(n,hz);k+=m;n-=m;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push({...r,n:m});
    }
    labels[label]=k;
  }
  send(east,'east',{x:1});if(north)send(north,'north',{z:-1});
  if(delay)send(delay,'hesitate');
  for(let j=1;j<=6;j++)send(3,'reach'+j,{grip:lerp(start,reach,j/6),angle:j/6,down:pitch*j/6});
  const at=(grip,hold=true)=>({grip,hold,angle:1,down:pitch});
  send(1,'close',at(reach));send(3,'still',at(reach));
  if(wrong){
    for(let j=1;j<=3;j++)send(2,'recover'+j,at(lerp(reach,handAt,j/3)));
    if(attempt==='retry'){
      send(1,'letGo',at(handAt,false));send(1,'fresh',at(handAt));
    }
  }
  let last=handAt;
  if(attempt!=='still')for(const mm of [50,100,150,199,205]){
    if(mm===205&&attempt==='short')break;
    last=handAt.map((x,i)=>i===2?x+sign*mm/1000:x);
    send(mm>=199?1:3,'draw'+mm,at(last));
  }
  send(1,'release',at(last,false));
  for(let j=1;j<=6;j++)send(3,'lift'+j,{grip:lerp(last,start,j/6),angle:1-j/6,
    yaw:-90+(look?60:0)*j/6,down:pitch*(1-j/6)-(look?18:0)*j/6});
  if(look)for(let j=1;j<=5;j++)send(3,'turnBack'+j,{yaw:-30+10*j,down:-18});
  const rest=look?{yaw:20,down:-18}:{};
  // Exact callback boundaries and the following game step at the rail.
  const stop=finish+wait;
  for(const end of [2699,2700,2701,2705,2710,2715,2716,2720,2730,2731,2745,2746,2760,2761,
    2775,2776,2790,2791,2805,2820,2835,2850,2865,2880,2910,2940,2970,3000,3060,3120,
    3180,3240,3300,3360,3420,3480,3540]){
    if(end+wait>k&&end+wait<=stop)send(end+wait-k,'t'+end,rest);
  }
  if(stop>k)send(stop-k,'end',rest);
  return {hand,stand,target,sign,attempt,wait,delay,look,inside,aim,trackedTurn:true,watchRail:true,chase:true,
    query,commands:hash(rows),rows,timeline,labels};
}
