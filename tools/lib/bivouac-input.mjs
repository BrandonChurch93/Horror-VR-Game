// R761. Both ways out of the Armour hall keypad, on the same
// continuous Night 1. Nothing here reads a player or a creature.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {map,hash,rules,hz,per} from './listener-walk.mjs';
import {out} from './sally-input.mjs';
import {tape} from './tins-input.mjs';
import {stops} from './ward-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,H=map.hides.slice(10,12),W=XR.way;
const room=JSON.parse(readFileSync('data/rooms.json')).armour.own_things;
const handles=H.map(a=>room.find(o=>o.code===a.code).grip);
eq(H.map(h=>[h.code,h.group,h.ex,h.ey]),[['H11','p2',.9,15.05],['H12','p2',12.5,28]]);
eq(handles,[[.9,1.05,14.5],[13,1.05,28]]);
eq([hz,per,XR.turn.mode,XR.turn.smooth,W.pull,W.aside,rules.player.run],[60,15,'smooth',90,.2,.18,4]);
export const dawn=rules.night*hz-per+1;
const V=(...v)=>new T.Vector3(...v),Q=(...v)=>new T.Quaternion(...v),half=Math.PI/2;
const aim=(y,p=0)=>Q().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const grip=p=>V(...p.pos).add(V(...tape.offset).applyQuaternion(Q(...p.rot)));
const ease=t=>T.MathUtils.smoothstep(t,0,1);
const pins={
  left:['03eca0ba289e8fd7d6502a729fd120069f652de67267888c97f6b3b51fe25c83',
    '67cd715faa45a29ebc266a89d4c5c3cff6cbee199b88e1a40f2d5c22f73b1e95',
    'df916a0bc5e3a8b2556dd7738fad3651e62d25bb56feaf9a7b052f5ed01da4bc',
    '45407e156dfa3b8796acf48fdca112e75280724a8e3f7cbc947a7f593c0d919f'],
  right:['644981b1f3df9fb89effc21b8f393d52cc19e2baced1b8075c99db5c50796bc2',
    '4fe3180a28d035de630a4cf69a59351cf20affc865d51e8dbbf29c49654c34ff',
    '4c8f0372923d392411f91f302018042b87604a622dd66883ce351ea1bd30bc4a',
    '1d8825f8cc18accbb2f0ee92f3dff9a5f921bad79beff03e242af3d3795c335e']
};
export function leave(hand,{tent=false,check=false,omit=false,shallow=false,pace='run',
  draw='full',delay=0,glance=0,returnAfter=null}={}){
  assert(['left','right'].includes(hand)&&['run','walk','sneak'].includes(pace));
  assert(['full','short','open'].includes(draw)&&(!omit||check));
  assert(Number.isSafeInteger(delay)&&delay>=0&&Number.isSafeInteger(glance)&&glance>=0);
  const again=returnAfter!==null;
  if(again)assert((tent||draw!=='full')&&Number.isInteger(returnAfter)&&returnAfter>=0&&!glance);
  const base=out(hand,{wait:570,shallow}),m=base.marks;
  eq([m.rest,m.resultUp,m.resultDown,m.end,dawn],[33445,33470,33531,33676,43186]);
  let k=check?m.resultDown+25:m.rest;
  const rows=base.rows.slice(0,base.rows.length-(m.end-k));
  const prefix={k,count:rows.length,hash:hash(rows)};
  eq([prefix.hash,rows.slice(2).reduce((v,r)=>v+r.n,0)],[pins[hand][2*shallow+Number(check)],k]);
  if(omit)for(const a of [m.resultUp,m.resultDown]){
    const q=rows[rows.length-1-(k-a)];eq([q.n,q.left.buttons[4]],[1,1]);q.left.buttons[4]=0;
  }
  const low=rows.at(-1),rest=grip(low.left),side=hand==='left'?1:-1;
  const spot=H[+tent],handle=handles[+tent];
  const covers={...stops,next:{...stops.next,next:{after:m.rest,code:again?'H11':spot.code}}};
  const marks={fork:k},hit=name=>marks[name]=k,legs=[];
  let rig=-3*half,x=.95,z=23.3,pos=rest,pitch=-.18;
  function send({n=1,dx=0,dz=0,tx=0,hold=false,click=false}={}){
    const r=structuredClone(low);
    r.n=n;r.head.splice(3,4,...aim(0,pitch).toArray());
    r.left.pos=pos.clone().sub(V(...tape.offset).applyQuaternion(Q(...r.left.rot))).toArray();
    r.left.buttons[1]=+hold;r.left.buttons[3]=+click;
    r.right.axes[2]=tx;rig-=tx*half/hz;
    const c=Math.cos(rig),s=Math.sin(rig);
    r.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    rows.push(r);k+=n;
  }
  function still(n,rate=per){
    assert(n>=0&&Number.isInteger(n));
    while(n){const t=Math.min(n,rate);send({n:t});n-=t;}
  }
  function turn(n){
    const before=rig;
    for(let j=1;j<=n*hz+4;j++)send({tx:Math.min(1,j/5,(n*hz+5-j)/5)});
    assert(Math.abs(rig-before+n*half)<1e-9);
  }
  function leg(name,right,south,start=false){
    // Distances in full running strides. Match the path at all three
    // paces; one click starts a continuous sprint, not one per corner.
    const n=Math.hypot(right,south)*rules.player.run/rules.player[pace];
    const tilt=pace==='sneak'?.42:.9,dx=Math.sign(right)*tilt,dz=Math.sign(south)*tilt;
    const u=x+right*rules.player.run/hz,v=z+south*rules.player.run/hz;
    assert(Number.isSafeInteger(n)&&Math.abs(dx)+Math.abs(dz)===tilt);
    const click=pace==='run'&&(start||!legs.length);
    legs.push({name,x,z,u,v,start:k+1,end:k+n,pace,click});
    for(let j=0;j<n;j++)send({dx,dz,click:!j&&click});
    hit(name);x=u;z=v;
  }
  still(delay);hit('ready');turn(tent?2:1);hit('face');
  if(tent){
    leg('cross',113,0);leg('cases',0,70);leg('stop',60,0);
  }else{
    leg('clear',18,0);leg('suits',0,-124);leg('stop',-18,0);
  }
  assert(Math.hypot(x-spot.ex,z-spot.ey)<.06);
  function take(cloth,how,prefix=''){
    const mark=s=>hit(prefix+s),edge=d=>{
      const r=2*W.aside,arc=r-Math.sqrt(r*r-d*d),[a,b,c]=handles[+cloth];
      // A door travels on a hinge. The two hands slide a cloth in
      // opposite directions. Do the real gesture even if it's shut.
      return V(a-x+(cloth?0:side*arc),b,c-z+(cloth?-side*d:d)).applyQuaternion(aim(-rig));
    };
    reach(edge(0),-.74);mark('contact');
    const hold=how!=='open';
    send({hold});mark('close');
    for(let j=1;j<=18;j++){pos=edge(.199*ease(j/18));send({hold});}
    mark('under');pos=edge(how==='short'?.199:.201);send({hold});mark('pull');
    pos=edge(.199);send();mark('release');reach(rest,-.18);mark('rest');
  }
  function reach(to,tilt){
    const from=pos,up=pitch;
    for(let t=1;t<=30;t++){
      const f=ease(t/30);pos=from.clone().lerp(to,f);pitch=up+f*(tilt-up);send();
    }
  }
  take(tent,draw);
  if(again){
    still(returnAfter);hit('reconsider');
    if(tent){
      // Retrace the two aisles to the northbound lane. Keep the
      // room's corners: no diagonal through the glass or the cannon.
      turn(2);hit('behind');
      leg('backCases',-60,0,true);leg('backCross',0,-70);leg('west',-95,0);
      turn(1);hit('north');leg('backSuits',0,-124,true);leg('backStop',-18,0);
    }
    assert(Math.hypot(x-H[0].ex,z-H[0].ey)<.06);
    take(false,'full','re');
  }
  if(glance){still(glance,1);turn(2);hit('behind');}
  still(900,1);hit('watch');
  // Each final approach and the close patrol have a display per tick.
  // Preserve the original wait cadence elsewhere, including entry.
  for(const [a,b] of [[35260,35416],[35640,35986],[38415,38670],[40380,40530]]){
    if(k>=b)continue;
    if(k<a)still(a-k);
    still(b-k,1);
  }
  still(dawn-1-k);hit('last');send();hit('end');
  return {hand,tent,check,omit,shallow,pace,draw,delay,glance,returnAfter,cover:spot.code,index:10+Number(tent),
    handle,covers,marks,legs,rows,prefix,commands:hash(rows),keypad:{
      marks:m,read:true,when:base.when,push:base.push,shallow
    }};
}
