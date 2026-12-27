// R785. Cross D21 and D22 from the title. Match the last two millimetres
// with opposite slanting strides, not a change to the body or to the map.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {hz,per,map,nav,rules} from './listener-walk.mjs';
import {crossing} from './swivel-input.mjs';
import {tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const bin=nav.noise[32],stall=nav.hides[22];
export const grip=JSON.parse(read('data/rooms.json')).rest.own_things.find(o=>o.code===stall.code).grip;
eq([bin.code,bin.kind,bin.name,bin.node,bin.x,bin.y,bin.throw,bin.room,bin.reach],
  ['N33','clang','Bin',7287,34.5,36.2,false,'rest','room']);
eq([stall.code,stall.ex,stall.ey,stall.kind],['H23',36.5,37.95,'shut']);
eq([grip,XR.way.pull,XR.turn.mode,XR.turn.smooth],[[36.705,1.015,38.407],.2,'smooth',90]);
eq(map.doors.filter(d=>['D21','D22'].includes(d.code)).map(d=>[d.x,d.y,d.w]),[[26,37.5,1.4],[34,37.5,1.4]]);
eq([hz,per,rules.player.sneak,rules.player.walk,rules.player.run,rules.hand.bump,XR.stick.dead,XR.stick.walkAt],
  [60,15,1,2,4,.45,.15,.7]);
export const paths={
  clear:{mm:451},brush:{mm:449},quiet:{mm:449,pace:'sneak'},
  early:{mm:449,at:3165},late:{mm:449,at:3166},sprint:{mm:451,pace:'run'}
};
const V=(...p)=>new T.Vector3(...p),Q=(pitch,yaw=0)=>new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
function place(p,grip,q){
  p.rot=q.toArray();
  p.pos=grip.clone().sub(V(...tape.offset).applyQuaternion(q)).toArray();
}
export function visit(key,hand='left',{travel,delay=0,pull=200,arc=false,aim=grip}={}){
  assert(Object.hasOwn(paths,key)&&['left','right'].includes(hand));
  assert(typeof arc==='boolean'&&(!arc||travel));
  // R786: aim for a different physical pull, before sending the first
  // pose. No sampling the simulated hand or moving it after readback.
  assert(aim.length===3&&aim.every(Number.isFinite));
  const width=2*XR.way.aside;
  eq(width,.36);
  const {mm,pace='walk',at=3180}=paths[key],sign=hand==='left'?1:-1;
  const input=crossing('brush',hand).rows,rows=input.slice(0,6),base=input[6],eye=base.head[1];
  let k=rows.slice(2).reduce((n,p)=>n+p.n,0),pitch=0,look=0;
  eq(k,63);
  const marks={rule:Math.ceil(at/per)*per};
  // Stick axes are physical even when the gloves swap. A run is a click.
  function add(n=1,x=0,z=0,speed='sneak',spin=0,reach=0,closed=false,draw=0){
    assert(Number.isInteger(n)&&n>=1&&n<=30);
    const r=structuredClone(base),t=speed==='sneak'?.52:.9;
    r.n=n;r.left.axes[2]=x*t;r.left.axes[3]=z*t;r.left.buttons[3]=Number(speed==='run');
    for(const v of [x*t,z*t])assert(!v||Math.abs(v)>XR.stick.dead);
    assert(Math.hypot(x,z)<=1+1e-10);
    r.head=[0,eye,0,...Q(pitch,look).toArray()];
    r.right.axes[2]=spin;
    const rot=Q(0,look),near=V(-sign*.255,eye-.42,-.22);
    if(reach){
      // H23 faces the guard at the end of a half turn. The off-centre
      // pull is on the same jamb for either hand. Follow a fixed-radius
      // arc in controller space, computed without sampling the game's bar.
      const d=draw/1000,side=arc?width-Math.sqrt(width*width-d*d):0;
      near.lerp(V(marks.x-aim[0]+side,aim[1],marks.z-aim[2]+d),reach);
    }
    place(r.left,near.applyQuaternion(rot),Q(-.42,look));
    r.left.buttons[1]=Number(closed);
    place(r.right,V(sign*.245,eye-.31,-.245).applyQuaternion(rot),Q(pitch,look));
    rows.push(r);k+=n;
  }
  function wait(to){
    assert(k<=to);
    while(k<to)add(Math.min(30,to-k));
  }
  const start=39*hz;
  wait(start);marks.start=k;
  for(let i=0;i<23;i++)add(30,1,0);
  marks.turn=k;
  eq([map.start.x+(k-start)*rules.player.sneak/hz,map.start.y],[bin.x,37.4]);
  for(let j=1;j<=60;j++){pitch=-1.08*T.MathUtils.smoothstep(j,0,60);add();}
  // The tip of a run covers the last two walk steps with one click.
  // In the quiet control every stride takes exactly twice as long.
  const soft=pace==='sneak',dash=pace==='run';
  wait(at-(soft?46:dash?22:23));marks.begin=k;
  const stride=rules.player.walk/hz,z=(map.start.y-bin.y-mm/1000-21*stride)/(2*stride);
  const x=Math.sqrt(1-z*z);
  function foot(x,z){for(let j=0;j<(soft?2:1);j++)add(1,x,z,soft?'sneak':'walk');}
  foot(x,-z);foot(-x,-z);
  for(let j=0;j<(dash?19:21);j++)foot(0,-1);
  if(dash)add(1,0,-1,'run');
  eq(k,at);marks.pass=k;
  // Hold both sides of the 3165/3166 boundary here. Leave at 3181
  // even for the early knock, so every control from then on matches.
  do add();while(k<3181);
  eq(k,3181);marks.depart=rows.length;
  if(travel){
    // Follow a fixed diagonal during a 108 degree stick turn and 72 degree glance.
    // Compute the reach from the sticks alone. Never read the simulation.
    assert(['sneak','walk','run'].includes(travel)&&[199,200].includes(pull));
    assert(Number.isInteger(delay)&&delay>=0&&delay<=hz*3);
    for(let i=0;i<delay;i++)add();
    marks.leave=k;
    const dist=2.4,u=(stall.ex-bin.x)/dist,v=Math.sqrt(1-u*u);
    const spin=72,n=Math.round(hz*dist/rules.player[travel]);
    const tilt=travel==='sneak'?.52:.9;
    const clip=a=>Math.abs(a)*tilt<XR.stick.dead?0:a;
    let px=bin.x,pz=bin.y+mm/1000;
    for(let i=1;i<=Math.max(spin,n);i++){
      const phase=T.MathUtils.smoothstep(i,0,spin);
      look=-.4*Math.PI*phase;pitch=-1.08+.44*phase;
      const yaw=look-Math.min(i,spin)*XR.turn.smooth*Math.PI/(180*hz);
      const c=Math.cos(yaw),s=Math.sin(yaw);
      let a=0,b=0;
      if(i<=n){
        a=clip(c*u-s*v);b=clip(s*u+c*v);
        const m=Math.hypot(a,b);a/=m;b/=m;
        px+=(c*a+s*b)*dist/n;pz+=(c*b-s*a)*dist/n;
      }
      add(1,a,b,i<=n?travel:'sneak',Number(i<=spin));
      if(i===n)marks.stop=k;
    }
    marks.x=px;marks.z=pz;marks.turnEnd=k;
    assert(Math.hypot(px-stall.ex,pz-stall.ey)<.1);
    for(let i=1;i<=15;i++)add(1,0,0,'sneak',0,T.MathUtils.smoothstep(i,0,15));
    function edge(mm,closed=true){add(1,0,0,'sneak',0,1,closed,mm);}
    edge(0);marks.grab=k;
    for(let i=1;i<=12;i++)edge(199*T.MathUtils.smoothstep(i,0,12));
    edge(pull);marks.pull=k;
    edge(pull,false);
    for(let i=14;i>=0;i--)add(1,0,0,'sneak',0,T.MathUtils.smoothstep(i,0,15),false,pull);
    for(let i=0;i<2*hz;i++){pitch=-.64+.58*T.MathUtils.smoothstep(i,0,hz);add();}
  }else for(let j=0;j<per;j++)add();
  wait(3180+(travel?17:10)*hz);marks.end=k;
  return {key,hand,rows,marks,pace,mm,travel,delay,pull,arc};
}
