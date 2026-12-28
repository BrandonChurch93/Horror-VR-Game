// R787. Approach the automatic dryer from D21 and D22 without crossing
// the bin. Meet the detector at the same time at three different speeds,
// then turn back for the middle stall. Plan both sticks before play.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hz,per,nav,map,rules,hash} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {crossing} from './swivel-input.mjs';
import {stall,grip} from './bin-route.mjs';
import {mm,near} from './stile-contact.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const Q=a=>new T.Quaternion().setFromAxisAngle(V(1,0,0),a);
export const index=31,unit=nav.noise[index],paces=['sneak','walk','run'];
eq(unit,{code:'N32',room:'rest',x:39.8,y:36.2,name:'Hand dryer',kind:'auto',reach:'next',throw:false,node:7297});
eq([hz,per,rules.hand.auto,rules.noise[unit.reach],map.start.x,map.start.y,
  XR.stick.dead,XR.stick.walkAt,XR.turn.mode,XR.turn.smooth],[60,15,.9,25,23,37.4,.15,.7,'smooth',90]);
eq(paces.map(p=>rules.player[p]),[1,2,4]);eq([stall.ex,stall.ey,grip],[36.5,37.95,[36.705,1.015,38.407]]);
export const tests=paces.flatMap(p=>[3165,3166].flatMap(k=>[899,901].map(d=>[p,k,d])));
const turn=Math.PI/(2*hz),tilt=p=>p==='sneak'?.52:.9,clip=(a,t)=>Math.abs(a*t)<=XR.stick.dead?0:a;
function place(p,grip,rot){
  p.rot=rot.toArray();p.pos=grip.sub(V(...tape.offset).applyQuaternion(rot)).toArray();
}
// At the last corner aim the physical grip at the *existing* handle.
// Do not move a glove onto a mesh. Keep the simulation and its hints
// completely out of this file.
export function escape(hand,[pace,at,range,back='walk',delay=0,pull=200]){
  assert(['left','right'].includes(hand)&&paces.includes(pace)&&paces.includes(back));
  assert([899,901].includes(range)&&Number.isSafeInteger(at)&&at>1500);
  assert([199,200,201].includes(pull)&&Number.isSafeInteger(delay)&&delay>=0&&delay<=3*hz);
  const rows=crossing('brush',hand).rows.slice(0,6),base=rows[3],eye=base.head[1],side=hand==='left'?1:-1;
  const marks={},path=[];
  let k=rows.slice(2).reduce((n,r)=>n+r.n,0),x=map.start.x,z=map.start.y,angle=0,pitch=0;
  eq(k,63);
  function add(n=1,a=0,b=0,speed='sneak',spin=0,reach=0,hold=false,draw=0){
    assert(Number.isSafeInteger(n)&&n>0&&n<=30&&(!spin||n===1));
    const row=structuredClone(base),s=tilt(speed),moving=a!==0||b!==0;
    row.head=[0,eye,0,...Q(pitch).toArray()];row.n=n;
    row.left.axes[2]=a*s;row.left.axes[3]=b*s;
    row.right.axes[2]=spin;row.left.buttons[3]=Number(speed==='run');row.left.buttons[1]=Number(hold);
    if(moving)near(Math.hypot(a,b),1);
    for(const v of [a*s,b*s])assert(!v||Math.abs(v)>XR.stick.dead);
    const glove=V(-side*.255,eye-.42,-.22);
    if(reach){
      near(angle,-Math.PI);
      glove.lerp(V(x-grip[0],grip[1],z-grip[2]+draw/1000),reach);
    }
    place(row.left,glove,Q(-.42));
    place(row.right,V(side*.245,eye-.31,-.245),Q(pitch));
    rows.push(row);
    for(let j=0;j<n;j++){
      k++;angle-=turn*spin;
      const c=Math.cos(angle),t=Math.sin(angle),d=rules.player[speed]/hz;
      x+=(c*a+t*b)*d;z+=(c*b-t*a)*d;
      if(marks.start!==undefined&&marks.stop===undefined)path.push([k,x,z,angle,moving?speed:'still']);
    }
  }
  function many(n,a=0,b=0){assert(Number.isInteger(n)&&n>=0);for(;n>0;n-=30)add(Math.min(30,n),a,b);}
  const v=rules.player[pace],last=24/v;
  // The title and room crossings are the only batched input. Record
  // every separate pose from the turn toward the east wall onward.
  const corridor=14.5*hz,basins=1.2*hz;
  many(at-k-corridor-basins-hz-61-last);marks.start=k;
  many(corridor,1,0);marks.crossed=k;near(x,37.5);
  many(basins,0,-1);near(z,unit.y);
  for(let i=1;i<=hz;i++){
    pitch=-.46*T.MathUtils.smoothstep(i,0,hz);add(1,0,0,'sneak',1);
  }
  near(angle,-Math.PI/2);marks.face=k;
  const u=((unit.x-range/1000-37.5)*hz-24-59)/2,h=Math.sqrt(1-u*u);
  add(1,h,-u);add(1,-h,-u);
  for(let j=0;j<59;j++)add(1,0,-1);
  marks.final=k;
  for(let j=0;j<last;j++)add(1,0,-1,pace);
  eq([k,mm(unit.x-x),mm(unit.y-z)],[at,range,0]);marks.edge=k;
  // Wait for both adjacent rule beats before leaving, so the earlier
  // and later approaches have an identical last leg.
  while(k<Math.ceil((at+Number(at%per===0))/per)*per+1+delay)add();
  marks.leave=k;
  const n=176/rules.player[back],dx=-.82,dz=Math.sqrt(1-dx*dx);
  for(let j=1;j<=Math.max(n,hz);j++){
    const spin=Number(j<=hz),yaw=angle-turn*spin;
    pitch=-.46-.18*T.MathUtils.smoothstep(j,0,hz);
    const c=Math.cos(yaw),t=Math.sin(yaw),s=tilt(back);
    let a=0,b=0;
    if(j<=n){
      a=clip(c*dx-t*dz,s);b=clip(t*dx+c*dz,s);
      const d=Math.hypot(a,b);a/=d;b/=d;
    }
    add(1,a,b,j<=n?back:'sneak',spin);
    if(j===n)marks.arrive=k;
  }
  marks.stop=k;marks.x=x;marks.z=z;
  assert(Math.hypot(x-stall.ex,z-stall.ey)<.125);
  near(angle,-Math.PI);
  for(let i=1;i<=15;i++)add(1,0,0,'sneak',0,T.MathUtils.smoothstep(i,0,15));
  const handle=(d,held=true)=>add(1,0,0,'sneak',0,1,held,d);
  handle(0);marks.grab=k;
  for(let j=1;j<=12;j++)handle(199*T.MathUtils.smoothstep(j,0,12));
  handle(pull);marks.pull=k;handle(pull,false);
  for(let i=14;i>=0;i--)add(1,0,0,'sneak',0,T.MathUtils.smoothstep(i,0,15),false,pull);
  for(let j=1;j<=2*hz;j++){pitch=-.64+.58*T.MathUtils.smoothstep(j,0,hz);add();}
  many(at+15*hz-k);marks.end=k;
  const on=path.filter(([,x,z,,p])=>['walk','run'].includes(p)&&Math.hypot(x-unit.x,z-unit.y)<=rules.hand.auto);
  const first=on[0]?.[0]??null;eq(first,pace==='sneak'||range===901?null:at);
  const sound=first===null?null:Math.ceil(first/per)*per;
  return {rows,marks,path,hand,range,pace,back,delay,pull,first,sound};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const list=[];
  for(const route of tests)for(const back of paces){
    const job=[...route,back],a=escape('left',job),b=escape('right',job);
    eq(a.path,b.path);eq(a.marks,b.marks);assert(hash(a.rows)!==hash(b.rows));
    eq(a.path.length,a.marks.stop-a.marks.start);
    list.push([job,a.marks,a.first,a.sound,hash(a.rows),hash(b.rows),hash(a.path)]);
  }
  console.log('Dryer routes',hash(list),list.length,'matched left and right pairs');
}
