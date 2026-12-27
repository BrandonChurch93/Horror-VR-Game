// R760. One night from the title. Branch only after the player is
// inside the wardrobe. The entire recording precedes the simulation.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {map,rules,hz,per,hash} from './listener-walk.mjs';
import {depart,watch} from './ward-input.mjs';
import {tape} from './tins-input.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,H=map.hides.find(o=>o.code==='H3');
const [D2,D10]=['D2','D10'].map(k=>map.doors.find(d=>d.code===k));
const J=map.jobs.find(o=>o.code==='J6'),I=XR.way.inside;
const parts=JSON.parse(read('data/props.json'));
export const keys=['1','5','9','enter'].map(n=>'reset_key_'+n);
export const faces=keys.map(k=>{
  // The rest face is 32 mm forward of the GLB origin (trolley-keys).
  const [v]=parts[k].place;eq([v.code,v.rot],['J6',90]);return [v.x+.032,v.y,v.z];
});
eq([hz,per,XR.turn.mode,XR.turn.smooth,XR.fix.in,I.push,H.ex,H.ey,J.secs,J.loud],
  [60,15,'smooth',90,.006,.15,13.75,7.6,4,false]);
eq([D2.x,D2.y,D10.x,D10.y,rules.player.run,rules.player.walk,rules.player.sneak],
  [21,10,8.5,13,4,2,1]);
const V=(...v)=>new T.Vector3(...v),Q=(...v)=>new T.Quaternion(...v);
const turn=(y,p=0)=>Q().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const offset=V(...tape.offset),ease=t=>T.MathUtils.smoothstep(t,0,1);
const point=p=>V(...p.pos).add(offset.clone().applyQuaternion(Q(...p.rot)));
function put(p,v,q){
  p.pos=v.clone().sub(offset.clone().applyQuaternion(q)).toArray();p.rot=q.toArray();
}
const half=Math.PI/2;
export const start=23100,alarm=31320;
const pins={
  left:['69f3b43794b449be6ec1bdcb397bd57f91104c7f13b8bf9f98de0ab044f6a2ad',
    '0d2e908e8a77424b75b04e5cc0f813c0d0c3cb1208f4407d24c1dd508d222db9'],
  right:['e222f4b0c806e1bf1d8e709db88cf153d54dde4fcaebcee0ec17a0b80442b7f4',
    '5aad32c7cc4c963281126a287468131dc836cc9f9adbee54fb3c5963b3de9755']
};
const [before,after]=[23415,24015];
export function out(hand,{when='alarm',wait=0,pace='run',push='full',shallow=false,read=true,look=false}={}){
  assert(['left','right'].includes(hand)&&['alarm','search','patrol'].includes(when));
  assert(['sneak','walk','run'].includes(pace)&&Number.isSafeInteger(wait)&&wait>=0);
  assert(['full','short','open'].includes(push));
  const prior=depart(hand,{}),rows=prior.rows.slice(0,prior.rows.length-(watch-start));
  const prefix={last:start,rows:rows.length,commands:hash(rows)};
  eq([prior.commands,prefix.commands],pins[hand]);
  eq([prefix.rows,rows.slice(2).reduce((s,r)=>s+r.n,0)],[10311,start]);
  const base=rows.at(-1),side=hand==='left'?-1:1,height=base.head[1];
  const low=V(side*.22,1.22,-.32),rest=turn(0,-.15);
  for(const a of [base.left,base.right])eq([a.buttons.some(Boolean),a.axes.slice(2)],[false,[0,0]]);
  let k=start,rig=-half,pitch=-.18,grip=point(base.left),wrist=Q(...base.left.rot);
  const marks={start},legs=[],touches=[],hit=name=>marks[name]=k;
  function send({n=1,hold=false,screen=false,cam=false,tx=0,dx=0,dz=0,click=false}={}){
    const r=structuredClone(base);
    r.head=[0,height,0,...turn(0,pitch).toArray()];
    r.n=n;put(r.left,grip,wrist);
    r.left.buttons[1]=+hold;r.left.buttons[3]=+click;
    r.left.buttons[4]=+screen;r.left.buttons[5]=+cam;
    r.right.axes[2]=tx;
    rig-=tx*XR.turn.smooth*half/(90*hz);
    const c=Math.cos(rig),s=Math.sin(rig);
    r.left.axes.splice(2,2,dx*c-dz*s,dx*s+dz*c);
    rows.push(r);k+=n;
  }
  function still(n,rate=per){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const len=Math.min(n,rate);send({n:len});n-=len;}
  }
  function reach(n,dest,p,to=rest,hold=false){
    const a=grip,b=pitch,w=wrist;
    for(let j=1;j<=n;j++){
      const u=ease(j/n);
      grip=a.clone().lerp(dest,u);pitch=b+(p-b)*u;wrist=w.clone().slerp(to,u);
      send({hold});
    }
  }
  function quarter(dir){
    const was=rig;
    for(let j=1;j<=64;j++)send({tx:dir*Math.min(1,j/5,(65-j)/5)});
    assert(Math.abs(rig-(was-dir*half))<1e-10);
  }
  function check(label,rotate){
    reach(24,V(side*.04,height-XR.tablet.up-.045,-.42),-.1);
    send({screen:read});hit(label+'Up');
    still(hz,1);
    if(rotate){
      // Cycle 8 -> 9 -> 1 -> 2 -> 3. Same hand, no teleport to a camera.
      for(const c of [9,1,2,3]){send({cam:read});hit('cam'+c);still(14,1);}
      still(hz,1);
    }
    send({screen:read});hit(label+'Down');
    reach(25,low,-.18);
  }
  if(when==='alarm'){
    still(alarm-2*per-k);check('cover',true);
  }else still((when==='search'?before:after)-k);
  still(wait);hit('ready');
  const edge=d=>V(side*I.aside,height-I.under,-I.far-d);
  const hold=push!=='open';
  reach(24,edge(0),-.49);hit('edge');
  send({hold});hit('press');
  reach(12,edge(.149),-.49,rest,hold);hit('under');
  grip=edge(push==='short'?.149:.151);send({hold});hit('push');
  // Lift at the same point on both pushes. Only one grip position
  // differs in the full/short pair, even on the way back to rest.
  grip=edge(.149);send();hit('release');
  const exit=Math.ceil(marks.push/per)*per+1;
  const free=exit+(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
  reach(free-k,low,-.18);hit('free');
  let x=H.ex,z=H.ey;
  function leg(name,u,v,speed=pace){
    const prev=legs.at(-1);
    if(prev&&prev.end===k&&prev.speed!==speed)send();
    const d=Math.hypot(u-x,v-z),n=Math.round(d*hz/rules.player[speed]);
    assert(Math.abs(n*rules.player[speed]/hz-d)<1e-8);
    const tilt=speed==='sneak'?.42:.9,dx=Math.sign(u-x)*tilt,dz=Math.sign(v-z)*tilt;
    eq(Math.abs(dx)+Math.abs(dz),tilt);
    const click=speed==='run'&&prev?.end!==k;
    legs.push({name,start:k+1,end:k+n,x,z,u,v,speed,click});
    for(let i=0;i<n;i++)send({dx,dz,click:!i&&click});
    hit(name);x=u;z=v;
  }
  // Clear the row of racks first, then turn right through D2 and
  // again along the corridor. Face south through D10, strafe to the
  // far side of the mounted horse, pass the cannon, turn to the wall.
  leg('rack',x,9.2);leg('aisle',D2.x+.15,z);
  quarter(1);leg('cross',x,11.6);
  // The second turn can also be to the left. Then move backwards
  // along the exact same corridor and turn right to face south.
  const sideTurn=look?-1:1;
  quarter(sideTurn);hit('facing');leg('hall',D10.x+.05,z);
  quarter(-sideTurn);leg('horse',x,18.2);leg('cannon',5.95,z);
  leg('clear',x,23.2);leg('align',x,J.y,'sneak');
  quarter(1);leg('wall',.95,z);send();hit('stop');
  assert(Math.abs(rig+3*half)<1e-8);
  // A guard who left before the fault doesn't start pressing keys
  // in advance. Wait out the same night, including any patrol here.
  if(k<=alarm)still(alarm+1-k);
  const tip=V(...XR.fix.tipGlove);tip.x*=-side;
  for(const [i,[a,b,c]] of faces.entries()){
    const aim=mm=>V(a-x-mm/1000,b,c-z).applyQuaternion(turn(-rig)).sub(tip);
    const d=shallow&&i===3?5:10;
    reach(i?12:36,aim(-22),-.48,Q());const hover=k;
    // Align the initial shallow press with a rules sample. Each
    // subsequent hold covers four separate quarter-second ticks.
    still((per-1-k%per+per)%per,1);
    grip=aim(5);send();const short=k;
    grip=aim(d);send();const touch=k;
    still(hz-1,1);const last=k;
    grip=aim(-22);send();const lift=k;
    touches.push({i,hover,short,touch,last,lift,d});
  }
  reach(24,low,-.18);hit('rest');check('result',false);
  still(2*hz,1);hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.commands);
  return {hand,when,pace,push,wait,shallow,read,look,rows,marks,legs,touches,prefix,commands:hash(rows)};
}
