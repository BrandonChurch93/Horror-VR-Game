// R757. Continue the complete, successful R756 input, including its
// dwell after the repair. No state, adaptive steering or game clock here.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,map,nav,hash,rules,sim} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
import {take} from './shoulder-input.mjs';

const eq=assert.deepStrictEqual,H=map.hides.find(h=>h.code==='H20'),W=XR.way;
const J=map.jobs.find(v=>v.code==='J8'),half=Math.PI/2;
const V=(...p)=>new T.Vector3(...p),Q=(...p)=>new T.Quaternion(...p);
const euler=(yaw,pitch)=>Q().setFromEuler(new T.Euler(pitch,yaw,0,'YXZ'));
const mix=(a,b,u)=>a+(b-a)*u,offset=V(...tape.offset);
const point=p=>V(...p.pos).add(offset.clone().applyQuaternion(Q(...p.rot)));
function set(p,grip,q){
  p.pos=grip.clone().sub(offset.clone().applyQuaternion(q)).toArray();
  p.rot=q.toArray();
}
export const second={code:H.code,after:6512};
// A second user tape, not a camera change in the game. Start after
// the fade, ease towards the fixed opening and return before the alert.
export const leanAt=k=>.18*T.MathUtils.smoothstep(k,7025,7073)*
  (1-T.MathUtils.smoothstep(k,7145,7193));
export const jobsAt=[35.72634261101484,283.5129831847735,521.7985833901912];
export function gallery(){
  const night=sim.openNight(rules,null,tape.seed,{tell:true});
  const choices=nav.hides.flatMap((o,i)=>o.room==='paintings'?[[o.code,i,night.hideOpen[i]]]:[]);
  eq(choices,[['H19',18,0],['H20',19,1]]);eq(night.jobTimes,jobsAt);
  return choices;
}

// A left-hand grip in this logical recording is mirrored at the hinge
// for a right-handed guard. The game receives the corresponding physical
// pad via tins-route. The left STICK never changes hands.
export function approach(hand,pace,{short=false,wait=0,nudge=false,lean=false}={}){
  assert(['left','right'].includes(hand)&&['run','sneak'].includes(pace));
  assert(Number.isSafeInteger(wait)&&wait>=0);
  if(nudge)assert(short&&pace==='run'&&wait===165);
  if(lean)assert(!short&&pace==='run'&&wait===165&&XR.hide.leanFrom>.18);
  eq([hz,per,J.x,J.y,H.x,H.y,H.ex,H.ey,H.entry,H.kind,H.posture],
     [60,15,58,39.2,59.2,32.2,58.1,32.2,'quiet','shut','stand']);
  eq([W.aside,W.in,W.high,W.grip,W.pull],[.18,.45,1.05,.14,.2]);
  const {p}=take('after',hand,'low'),{rows,marks:m}=p;
  let k=m.end;
  eq([k,m.turned,m.release,m.rest,rows.slice(2).reduce((s,o)=>s+o.n,0)],[second.after,5941,5942,5972,k]);
  const prefix={rows:rows.length,commands:hash(rows),last:k};
  const r=rows.at(-1),s=hand==='left'?1:-1,head=r.head[1];
  eq([r.left,r.right].map(o=>[o.axes.slice(2),o.buttons.some(Boolean)]),[[[0,0],false],[[0,0],false]]);
  const hit=name=>m[name]=k;
  function send(o,n=1){
    assert(n>0&&n<=per&&Number.isInteger(n));
    rows.push({...o,n});k+=n;
  }
  function rest(n){
    assert(Number.isInteger(n)&&n>=0);
    while(n){const j=Math.min(n,per);send(rows.at(-1),j);n-=j;}
  }
  const idle=V(-s*.22,1.22,-.32),lamp=V(s*.27,1.32,-.35);
  // The previous rig looks east. Local -Z is east, +X is south.
  // Swing the handle around the opposite post, not back in a line.
  function hinge(mm){
    const d=mm/1000,w=2*W.aside,arc=w-Math.sqrt(w*w-d*d);
    return V(s*(arc-W.aside),W.high,J.x-H.ex-W.in+d);
  }
  const make=(yaw,pitch,grip,torch,wrist,beam)=>{
    const v=structuredClone(r);
    v.head.splice(3,4,...euler(yaw,pitch).toArray());
    set(v.left,grip,wrist);set(v.right,torch,beam);
    return v;
  };
  function turn(n,y0,y1,x0,x1,target){
    const from=rows.at(-1),g=point(from.left),l=point(from.right);
    const a=Q(...from.left.rot),b=Q(...from.right.rot);
    for(let j=1;j<=n;j++){
      const u=T.MathUtils.smoothstep(j/n,0,1),y=mix(y0,y1,u);
      const grip=g.clone().lerp(target,u);
      const t=lamp.clone().applyQuaternion(euler(y1,0));
      send(make(y,mix(x0,x1,u),grip,l.clone().lerp(t,u),
        a.clone().slerp(euler(y1,-.15),u),b.clone().slerp(euler(y1,-.25),u)));
    }
  }
  rest(wait);hit('depart');
  turn(84,-half,half,Math.PI/10,-.19,idle.clone().applyQuaternion(euler(half,0)));
  hit('north');
  const distance=J.y-H.ey,n=Math.round(distance*hz/rules.player[pace]);
  assert(Math.abs(n*rules.player[pace]/hz-distance)<1e-8);
  const north=rows.at(-1);
  for(let i=0;i<n;i++){
    const row=structuredClone(north);row.left.axes[3]=pace==='run'?-.9:-.42;
    row.left.buttons[3]=+(pace==='run'&&i===0);send(row);
  }
  hit('stand');
  turn(42,half,0,-.19,-.68,hinge(0));hit('handle');
  const base=rows.at(-1);
  function pull(mm,hold){
    const row=structuredClone(base);
    row.left.buttons[1]=+hold;set(row.left,hinge(mm),euler(0,-.15));send(row);
  }
  pull(0,true);hit('grasp');
  for(let j=1;j<=12;j++)pull(199*T.MathUtils.smoothstep(j/12,0,1),true);
  hit('under');pull(short?199:201,true);hit('draw');
  pull(short?199:201,false);hit('open');
  turn(32,0,0,-.68,-.13,idle);hit('handsDown');
  // One display per body step for entry and the initial search.
  const still=rows.at(-1);
  for(let j=0;j<14*hz;j++){
    if(lean&&leanAt(k+1)>0){
      const row=structuredClone(still);eq(row.head[2],0);
      row.head[2]=-leanAt(k+1);send(row);
    }else if(nudge&&k+1===7064){
      const step=structuredClone(still);step.left.axes[3]=-.42;
      send(step);hit('nudge');
    }else send(still);
  }
  hit('watch');
  // Leave the long quiet stretch as neutral packets. No skipped ticks.
  // Lift before the normal second break and go from Camera 6 to 8.
  rest(16905-k);hit('raise');
  const read=V(-s*.04,head-XR.tablet.up-.045,-.42);
  turn(24,0,0,-.13,-.1,read);
  const scan=rows.at(-1);
  function key(button,name){
    const row=structuredClone(scan);row.left.buttons[button]=1;
    send(row);hit(name);send(scan);
  }
  key(4,'up');
  for(let j=2;j<=6;j++){rest(10);key(5,'camera'+j);}
  while(k<17055)send(scan);
  key(5,'camera7');rest(10);key(5,'camera8');rest(hz);
  key(4,'down');turn(24,0,0,-.1,-.13,idle);hit('rested');
  rest(hz);hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.commands);
  return {...p,pace,hand,short,wait,prefix,commands:hash(rows)};
}
