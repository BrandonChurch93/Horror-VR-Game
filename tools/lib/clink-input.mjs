// R777. Controller-only route: recorder -> shelf -> window -> H22.
// Nothing in the generator reads an actor or the result of a run.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,Quaternion,Vector3,MathUtils} from 'three';
import {map,hash,hz,per,rules} from './listener-walk.mjs';
import {tape} from './tins-input.mjs';
import {take,start,dawn,H,seed,second} from './matins-input.mjs';
import {begin,shift,cue} from './portent-input.mjs';
import {XR} from '../../src/xr/numbers.js';
export {start,dawn,H,seed,second,begin,shift,cue};
const eq=assert.deepStrictEqual,rad=Math.PI/180,W=XR.way;
const V=(...a)=>new Vector3(...a),offset=V(...tape.offset);
const read=p=>JSON.parse(readFileSync('data/'+p+'.json'));
const handle=read('rooms').office.own_things.find(o=>o.code===H.code).grip;
const mugs=read('props').mugs,shelf=mugs.place.find(p=>p.code==='N31'),M=map.noise[30];
eq([M.code,M.x,M.y,M.kind,M.throw,H.code,handle,hz,per,seed],
   ['N31',shelf.x,shelf.z,'shatter','mugs','H22',[21.38,1.02,39.15],60,15,19]);
eq([rules.player.run,rules.player.walk,rules.player.sneak,W.pull,XR.turn.smooth,
  XR.turn.mode,XR.stick.walkAt,XR.swing.gain,XR.swing.over],[4,2,1,.2,90,'smooth',.7,1,.06]);
const smooth=(i,n)=>MathUtils.smoothstep(i,0,n);
export const routes={
  cast:{},keep:{mug:'keep'},empty:{mug:'empty'},soft:{mug:'empty',pace:'sneak'},
  short:{vx:6},edge:{vx:8.5},last:{delay:60},late:{delay:61},still:{pull:false},
  loft:{vx:10.2,vy:4.65,delay:0}
};
export function plan(hand,key,options=routes[key]){
  assert(options,key);
  const {mug='cast',pace='run',go=41760,vx=12.4,vy=3.45,vz=0,pull=true,delay=25}=options;
  assert(['cast','keep','empty'].includes(mug)&&['run','walk','sneak'].includes(pace));
  assert(Math.hypot(vx,vy,vz)<rules.hand.throwMax&&Number.isInteger(delay)&&delay>=0);
  const p=take(hand,'escape'),[first,count,seal]=p.prefix;
  const rows=p.rows.slice(0,count),base=rows.at(-1);
  eq([first,count,hash(rows),base.left.rot],[start,13901,seal,[0,0,0,1]]);
  const origin=V(...base.left.pos).add(offset),ready=V(-.17,1.22,-.37);
  const marks={start},mark=name=>{assert(!(name in marks));marks[name]=k;};
  let k=start,pos=origin.clone(),closed=false,pressed=false,tilt=-.18,look=0;
  function frame({n=1,turn=0,x=0,z=0,run=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=per);
    const row=structuredClone(base);row.n=n;
    row.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt,look,0,'YXZ')).toArray());
    row.left.pos=pos.clone().sub(offset).toArray();
    row.left.buttons[0]=+pressed;row.left.buttons[1]=+closed;row.left.buttons[3]=+run;
    row.left.axes.splice(2,2,x,z);row.right.axes[2]=turn;
    assert(Math.hypot(x,z)<=1&&Math.abs(turn)<=1);
    rows.push(row);k+=n;
  }
  function rest(to,chunk=per){
    assert(Number.isSafeInteger(to)&&to>=k,'rest until '+to+' from '+k);
    while(k<to)frame({n:Math.min(chunk,to-k)});
  }
  function reach(n,end,pitch=tilt,yaw=look){
    const a=pos.clone(),b=tilt,c=look;
    for(let i=1;i<=n;i++){
      const f=smooth(i,n);
      pos.lerpVectors(a,end,f);tilt=b+(pitch-b)*f;look=c+(yaw-c)*f;frame();
    }
  }
  function quarter(sign,reset=false){
    const l=look,t=tilt;
    for(let i=1;i<=64;i++){
      if(reset){const f=smooth(i,64);look=l*(1-f);tilt=t+(-.2-t)*f;}
      frame({turn:sign*Math.min(1,i/5,(65-i)/5)});
    }
  }
  // Take the same round trip on the empty-hand control. Close the
  // carrying grip once, at the rim of the stack on its real shelf.
  rest(40700);mark('out');
  quarter(-1);quarter(-1);
  for(let i=0;i<115;i++)frame({z:-.42});
  mark('shelf');
  const z0=37.45-44/hz,x0=25.3;
  reach(28,V(x0-shelf.x,shelf.y+mugs.box[1][1],z0+115/hz-shelf.z+.1),-.55);
  mark('offer');closed=mug!=='empty';frame();mark('grab');
  reach(30,ready,-.18);mark('lift');quarter(1);quarter(1);
  for(let i=0;i<115;i++)frame({z:-.42});
  mark('home');rest(begin);mark('move');
  for(let i=0;i<shift;i++)frame({x:-.42});
  mark('window');
  const wind=V(.47,1.34,-.22),stroke=V(vx,vy,vz).divideScalar(hz);
  const prep=wind.clone().addScaledVector(stroke,-5);
  reach(30,prep,-.18,-35*rad);mark('glance');rest(go,1);mark('go');
  // Sprint backwards while keeping the voluntary 35 degree glance.
  // The axis pair compensates for head-relative walking, not a turn
  // of the player by the game. One metre on every branch.
  const len=hz/rules.player[pace],amount=pace==='sneak'?.42:.9;
  for(let i=0;i<len;i++)frame({x:-amount*Math.sin(look),z:amount*Math.cos(look),run:i===0&&pace==='run'});
  mark('brake');
  // Turn to the right as the hunt starts. A longer delay changes
  // neither the glance nor the angle or speed of the hand on release.
  const n=Math.min(delay,25);
  if(n)reach(n,prep,-.135,-78*rad);
  mark('aim');rest(k+delay-n,1);mark('swing');
  for(let i=1;i<=5;i++){
    pos.copy(prep).addScaledVector(stroke,i);
    if(i===5&&mug==='cast')closed=false;
    frame();
  }
  mark('release');
  reach(16,V(.55,1.38,-.22),-.17,-71*rad);mark('follow');
  reach(18,ready,-.19,-71*rad);
  // A quarter turn right, back toward the west end of the desk,
  // then a second quarter turn right and forward to the locker.
  quarter(1,true);mark('east');
  for(let i=0;i<64;i++)frame({z:.42});
  mark('across');quarter(1);mark('south');
  for(let i=1;i<=hz;i++){tilt=-.2+(-30*rad+.2)*smooth(i,hz);frame({z:-.42});}
  mark('stop');frame();mark('locker');
  const x=x0-(shift+64)/hz,z=z0+2,w=2*W.aside;
  assert(Math.hypot(x-H.ex,z-H.ey)<.04);
  const grip=d=>V(x-handle[0]+w-Math.sqrt(w*w-d*d),handle[1],z-handle[2]+d);
  reach(30,grip(0),-50*rad);mark('touch');
  // The game's trigger takes the edge when the grip is full.
  pressed=closed;closed=true;frame();mark('take');
  for(let j=1;j<=30;j++){
    pos.copy(grip((W.pull-.001)*smooth(j,30)));frame();
    if(j===15)mark('half');
  }
  mark('edge');rest(k+per-k%per+3,1);mark('short');
  pos.copy(grip(W.pull+(pull?.001:-.001)));frame();mark('pull');
  rest(k+2,1);closed=mug==='keep';pressed=false;frame();mark('letGo');
  rest(k+per-k%per,1);frame();mark('enter');
  reach(30,origin,-.18);rest(k+44,1);mark('inside');frame();mark('hidden');
  rest(k+hz,1);mark('outlook');
  rest(dawn-1,per);mark('before');frame();mark('end');
  eq([k,hash(rows.slice(0,count))],[dawn,seal]);
  return {hand,key,marks,rows,commands:hash(rows),prefix:p.prefix,press:'full',
    spec:{mug,pace,go,vx,vy,vz,pull,delay}};
}
