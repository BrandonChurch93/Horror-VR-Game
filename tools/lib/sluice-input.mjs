// R758. The successful confessional run, then stick travel to the burst
// pipe. Make all pad samples BEFORE playing, including the turns at J4.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {hz,per,map,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
import {approach} from './pew-input.mjs';

const eq=assert.deepStrictEqual,H=map.hides.find(h=>h.code==='H20'),I=XR.way.inside;
const job=map.jobs.find(j=>j.code==='J4'),half=Math.PI/2,rad=half/90;
const wheel=JSON.parse(read('data/props.json')).valve_wheel;
const hub=wheel.place.find(o=>o.code===job.code);
const rim=JSON.parse(read('data/rooms.json')).storage.own_things.find(o=>o.code===job.code).move[0];
export const radius=-rim.grip[0],arc=rim.from-rim.to,centre=[hub.x,hub.y,hub.z];
eq([job.room,job.x,job.y,job.secs,job.loud,rim.axis,rim.grip,arc,centre],
  ['storage',16.4,.9,6,true,'z',[-.146,0,0],120,[16.4,1.25,.39]]);
eq([H.kind,H.ex,H.ey,hz,per,I.push,XR.fix.rim,rules.player.sneak,rules.player.run],
  ['shut',58.1,32.2,60,15,.15,.1,1,4]);
const V=(...v)=>new T.Vector3(...v),Q=(...v)=>new T.Quaternion(...v);
const rot=(yaw,pitch=0)=>Q().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const offset=V(...tape.offset),smooth=t=>T.MathUtils.smoothstep(t,0,1);
const point=p=>V(...p.pos).add(offset.clone().applyQuaternion(Q(...p.rot)));
function set(p,v,q){
  p.pos=v.clone().sub(offset.clone().applyQuaternion(q)).toArray();
  p.rot=q.toArray();
}

// First go around the NORTH end of partition 3. Do not try to pass
// straight through its centre. The last tenth on each axis is at a
// shallow tilt so whole stick samples can reach the same station.
const path=[
  ['partition',58.1,31],['arch',51.5,31],['plinth',51.5,23.6],
  ['aisle',49.5,23.6],['relief',49.5,18.6],['jackals',51.5,18.6],
  ['junction',51.5,11.6],['door',21.1,11.6],['inside',21.1,9.2],
  ['racks',19.1,9.2],['crates',19.1,5.2],['turn',16.5,5.2],
  ['line',job.x,5.2],['pipe',job.x,1],['standValve',job.x,job.y]
];

export function back(hand,{pace='run',wait=0,miss=false,retake=false,inside=false}={}){
  assert(['left','right'].includes(hand)&&['run','sneak','brake','late'].includes(pace));
  if(retake||inside)assert(miss&&!(retake&&inside));
  assert(Number.isSafeInteger(wait)&&wait>=0);
  const p=approach(hand,'run',{wait:165}),{rows}=p,side=hand==='left'?-1:1;
  let k=p.marks.end;
  const prefix={commands:p.commands,last:k,rows:rows.length};
  eq([k,p.marks.camera8,p.marks.down],[17215,17068,17130]);
  const m={start:k},legs=[],hit=key=>m[key]=k;
  const base=rows.at(-1),height=base.head[1];
  for(const a of [base.left,base.right])eq([a.axes.slice(2),a.buttons.some(Boolean)],[[0,0],false]);
  let yaw=0,pitch=-.13,grip=point(base.left),lamp=point(base.right);
  let wrist=Q(...base.left.rot),beam=Q(...base.right.rot);
  const low=y=>V(side*.22,1.22,-.32).applyQuaternion(rot(y));
  const torch=y=>V(-side*.27,1.32,-.35).applyQuaternion(rot(y));
  const send=({hold=false,tablet=false,x=0,z=0,click=false,n=1}={})=>{
    const row=structuredClone(base);
    row.head=[0,height,0,...rot(yaw,pitch).toArray()];
    set(row.left,grip,wrist);set(row.right,lamp,beam);
    row.left.buttons[1]=+hold;row.left.buttons[3]=+click;row.left.buttons[4]=+tablet;
    // Rig yaw after H20 is +90 degrees. The axes stay physical left
    // even when the free hand is on the right controller.
    const a=half+yaw,c=Math.cos(a),s=Math.sin(a);
    row.left.axes[2]=x*c-z*s;row.left.axes[3]=x*s+z*c;
    rows.push({...row,n});k+=n;
  };
  const pause=n=>{while(n){const j=Math.min(per,n);send({n:j});n-=j;}};
  function reach(n,y=yaw,p=-.22,target=low(y),hold=false){
    assert(n>0);
    const from=grip,light=lamp,a=yaw,b=pitch,left=wrist,right=beam;
    for(let j=1;j<=n;j++){
      const u=smooth(j/n);
      yaw=a+(y-a)*u;pitch=b+(p-b)*u;
      grip=from.clone().lerp(target,u);lamp=light.clone().lerp(torch(y),u);
      wrist=left.clone().slerp(rot(y,-.15),u);beam=right.clone().slerp(rot(y,-.25),u);
      send({hold});
    }
  }
  pause(wait);hit('ready');
  const edge=mm=>V(side*I.aside,height-I.under,-I.far-mm/1000);
  reach(24,0,-.49,edge(0));hit('reach');send({hold:true});hit('press');
  reach(12,0,-.49,edge(149),true);hit('under');
  grip=edge(151);send({hold:true});hit('push');send();hit('release');
  const exit=Math.ceil(m.push/per)*per+1;
  const free=exit+(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
  reach(free-k);hit('free');
  let x=H.ex,z=H.ey;
  const mixed=pace==='brake'||pace==='late',steps=pace==='brake'?29:44;
  const legsToWalk=path.slice();
  if(mixed)legsToWalk.splice(6,0,['slacken',51.5,18.6-steps*rules.player.run/hz]);
  for(const [name,u,v] of legsToWalk){
    if(name==='plinth'||name==='inside')reach(42,-half);
    if(name==='door')reach(42,0);
    const speed=mixed?(m.slacken?'sneak':'run'):['line','standValve'].includes(name)?'sneak':pace;
    const prev=legs.at(-1);
    if(prev&&prev.speed!==speed&&prev.end===k)send();
    const dx=Math.sign(u-x),dz=Math.sign(v-z),length=Math.hypot(u-x,v-z);
    const tilt=speed==='sneak'?.42:.9,n=Math.round(length*hz/rules.player[speed]);
    eq(Math.abs(dx)+Math.abs(dz),1);
    assert(Math.abs(n*rules.player[speed]/hz-length)<1e-7);
    const click=speed==='run'&&(prev?.speed!=='run'||prev.end!==k);
    legs.push({name,start:k+1,end:k+n,x,z,u,v,speed,click});
    for(let i=0;i<n;i++)send({x:dx*tilt,z:dz*tilt,click:i===0&&click});
    x=u;z=v;hit(name);
  }
  // A near miss is 101 mm in front of the rim. Move all the way
  // into it still squeezed. The successful control closes ON the
  // rim. Both hands follow the same clockwise sweep from then on.
  const aim=(degrees,gap=0)=>{
    const a=(side*90+degrees)*rad;
    return V(radius*Math.sin(a),hub.y+radius*Math.cos(a),hub.z-job.y+gap).applyQuaternion(rot(-half));
  };
  const gap=miss?XR.fix.rim+.001:0;
  reach(36,-half,-35*rad,aim(0,gap));hit('rim');
  // Boundary pair: the single closing sample is two millimetres
  // closer. All samples before and after that instant are identical.
  if(inside)grip=aim(0,XR.fix.rim-.001);
  send({hold:true});hit('take');
  grip=aim(0,gap);
  reach(9,-half,-35*rad,aim(0),true);hit('contact');
  // Retry pair: one open pad sample, not a new position or a rewind.
  if(retake)rows.at(-2).left.buttons[1]=0;
  for(let j=1;j<=job.secs*hz;j++){
    grip=aim(arc*j/(job.secs*hz));send({hold:true});
    if(j===job.secs*hz/2)hit('half');
  }
  hit('turned');
  for(let j=0;j<2*per;j++)send({hold:true});
  send();hit('open');
  reach(28,-half,-.1,V(side*.04,height-XR.tablet.up-.045,-.42).applyQuaternion(rot(-half)));
  send({tablet:true});hit('raise');
  for(let j=0;j<hz;j++)send();
  send({tablet:true});hit('lower');reach(25,-half,-.2);hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.commands);
  return {marks:m,legs,rows,hand,pace,miss,retake,inside,wait,prefix,commands:hash(rows)};
}

// A second recording at the racks. Face north with the neck straight
// first, then look back over the right shoulder four steps after the
// sting. This is timed on the tape, not by a live sound, actor or hit.
// Stick travel is head-relative. Aim at the next mark, accounting for
// the dead zone on each axis, without ever changing the guard's pose.
export function lookBack(hand){
  const p=back(hand,{pace:'brake'}),{rows,marks:m}=p,normal=p.commands;
  eq([XR.turn.mode,XR.turn.smooth,XR.stick.dead,XR.stick.walkAt],['smooth',90,.15,.7]);
  const start=m.racks,check=start+211,hold=check+76,finish=hold+128;
  const ramp=(j,n)=>j<1||j>n?0:Math.min(1,j/5,(n+1-j)/5);
  const ease=(k,a,b)=>T.MathUtils.smoothstep(k,a,b);
  const axis=v=>Math.abs(v)<.075?0:Math.sign(v)*Math.max(.150001,Math.abs(v));
  let k=0,rig=half,x=19.1,z=9.2;
  const original=rows.slice(),samples=[];
  for(let i=2;i<rows.length;i++){
    k+=rows[i].n;if(k<=start||k>finish)continue;
    const r=structuredClone(rows[i]),leg=p.legs.find(l=>k>=l.start&&k<=l.end);
    eq([r.n,leg.speed,r.right.axes.slice(2)],[1,'sneak',[0,0]]);
    const tx=ramp(k-start,64)+ramp(k-check,64)-ramp(k-hold,64)-ramp(k-hold-64,64);
    rig-=tx*XR.turn.smooth*rad/hz;
    const u=ease(k,check,check+29)-ease(k,hold,hold+48);
    const dip=ease(k,check,check+48)-ease(k,hold,hold+48);
    const neck=k<=start+64||k>hold+64?-rig:-65*rad*u;
    const pitch=-.22-(33*rad-.22)*dip,angle=rig+neck;
    const a=(k-leg.start+1)/(leg.end-leg.start+1);
    const ax=leg.x+(leg.u-leg.x)*a,az=leg.z+(leg.v-leg.z)*a;
    let dx=ax-x,dz=az-z;
    if(k===m.crates){
      // Two ordinary sneak strides around the corner. The two circles
      // meet at two points; use the one nearest the original corner.
      const step=rules.player.sneak/hz,X=leg.u-step-x,Z=leg.v-z;
      const h=Math.sqrt(step*step/(X*X+Z*Z)-.25);
      dx=X/2-Z*h;dz=Z/2+X*h;
    }
    const c=Math.cos(angle),s=Math.sin(angle),scale=.67/Math.hypot(dx,dz);
    const l=axis((dx*c-dz*s)*scale),v=axis((dx*s+dz*c)*scale),len=Math.hypot(l,v);
    assert(len>.6&&len<XR.stick.walkAt);
    x+=(c*l+s*v)*rules.player.sneak/hz/len;z+=(c*v-s*l)*rules.player.sneak/hz/len;
    if(k>m.crates&&k<=hold)assert(Math.hypot(x-ax,z-az)<1e-9);
    r.left.axes.splice(2,2,l,v);r.right.axes[2]=tx;
    r.head.splice(3,4,...rot(neck,pitch).toArray());
    rows[i]=r;samples.push({k,rig,x,z,angle,pitch});
    // Restore only the three input channels above. Both buttons,
    // both grip poses, the physical eye position and timing must match.
    const t=structuredClone(r),o=original[i];
    t.left.axes.splice(2,2,...o.left.axes.slice(2));t.right.axes[2]=o.right.axes[2];
    t.head.splice(3,4,...o.head.slice(3));eq(t,o);
  }
  eq(hash(original),normal);eq(samples.length,finish-start);
  assert(Math.abs(rig-half)<1e-10);
  return {...p,normal,samples,check,start,commands:hash(rows)};
}
