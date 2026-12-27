// R759. Take either aisle from the fixed pipe. No live queries, saved
// state, player placements or patrol edits. The tape starts at the title.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {hz,per,map,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';
import {second} from './pew-input.mjs';
import {back} from './sluice-input.mjs';

const eq=assert.deepStrictEqual,half=Math.PI/2,W=XR.way;
const V=(...a)=>new T.Vector3(...a),Q=(...a)=>new T.Quaternion(...a);
const rot=(y,p=0)=>Q().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const mix=(a,b,u)=>a+(b-a)*u,ease=t=>T.MathUtils.smoothstep(t,0,1);
const offset=V(...tape.offset),point=p=>V(...p.pos).add(offset.clone().applyQuaternion(Q(...p.rot)));
function put(p,v,q){
  p.pos=v.clone().sub(offset.clone().applyQuaternion(q)).toArray();p.rot=q.toArray();
}
const [oak,cloth]=map.hides.filter(h=>h.room==='storage');
const sheet=JSON.parse(read('data/rooms.json')).storage.own_things.find(o=>o.code===cloth.code).grip;
const pipe=map.jobs.find(j=>j.code==='J4');
eq([oak.code,oak.ex,oak.ey,oak.entry,oak.kind],['H3',13.75,7.6,'noisy','shut']);
eq([cloth.code,cloth.ex,cloth.ey,cloth.entry,cloth.blocked,sheet],
  ['H4',28.4,2.75,'quiet','boarded off',[28.4,1.05,2.3]]);
eq([pipe.x,pipe.y,hz,per,rules.player.run,rules.player.sneak,W.grip,W.aside,W.in,W.high,W.pull],
  [16.4,.9,60,15,4,1,.14,.18,.45,1.05,.2]);
const inputs={
  left:['2ccd797af77bd51afbd0d222b4a774b9697594f97049d02d94c729c77291b0f0',
    '45b43f151f0860d814776c2daed851adb683154dfe1c7e4c23c83905054be6c7'],
  right:['6212e767d4b0af517a459f5634d11d6a280d21b06c7747af15e0d32e18d1491d',
    'b72ad7bb7e29bfcca38628c06b606cbb7e6f606f1addcc054e446ea1f7d4c630']
};
export const green=22441;
export const stops={...second,next:{code:oak.code,after:green}};
export const watch=24120;

export function depart(hand,{east=false,check=false,pace='run',take='full',wait=0,
  omit=false,glance=false,lean=false}={}){
  assert(['left','right'].includes(hand)&&['run','sneak'].includes(pace));
  const pair=take==='early'||take==='late';
  assert(pair||['full','miss','retry','near','short'].includes(take));
  assert(!pair||(!east&&!check&&wait===135&&pace==='sneak'));
  assert(!omit||check);
  assert(!glance||(east&&!check&&pace==='run'&&!wait));
  assert(!lean||(!east&&check&&pace==='sneak'&&!wait));
  assert(!east||take!=='short');
  assert(Number.isSafeInteger(wait)&&wait>=0);
  const prior=back(hand,{pace:'sneak'}),side=hand==='left'?1:-1;
  eq([prior.commands,prior.marks.end,prior.rows.length],[inputs[hand][1],22609,9820]);
  let k=check?prior.marks.end:green;
  const rows=prior.rows.slice(0,prior.rows.length-(prior.marks.end-k));
  const prefix={last:k,commands:hash(rows),rows:rows.length};
  eq([prefix.commands,rows.slice(2).reduce((s,r)=>s+r.n,0)],[inputs[hand][+check],k]);
  const base=rows.at(-1),height=base.head[1],m={fork:k},legs=[],hit=name=>m[name]=k;
  const start=new T.Euler().setFromQuaternion(Q(...base.head.slice(3)),'YXZ');
  assert(Math.abs(start.y+half)<1e-9);
  eq([base.left.buttons[1],base.right.buttons.some(Boolean)],[+!check,false]);
  let yaw=-half,pitch=start.x,grip=point(base.left),beam=point(base.right);
  let wrist=Q(...base.left.rot),torch=Q(...base.right.rot);
  const low=y=>V(-side*.22,1.22,-.32).applyQuaternion(rot(y));
  const lamp=y=>V(side*.27,1.32,-.35).applyQuaternion(rot(y));
  function send({hold=false,n=1,x=0,z=0,click=false}={}){
    const r=structuredClone(base);
    r.head=[0,height,0,...rot(yaw,pitch).toArray()];
    put(r.left,grip,wrist);put(r.right,beam,torch);
    r.left.buttons[1]=+hold;r.left.buttons[3]=+click;
    // The rig left the confessional facing west. The physical left
    // stick remains head-relative, even with a right working hand.
    const c=Math.cos(half+yaw),s=Math.sin(half+yaw);
    r.left.axes.splice(2,2,x*c-z*s,x*s+z*c);
    rows.push({...r,n});k+=n;
  }
  function still(n){
    while(n){const t=Math.min(per,n);send({n:t});n-=t;}
  }
  function reach(n,y,p,dest=low(y),hold=false){
    const a=yaw,b=pitch,g=grip,l=beam,w=wrist,t=torch;
    for(let j=1;j<=n;j++){
      const u=ease(j/n);
      yaw=mix(a,y,u);pitch=mix(b,p,u);
      grip=g.clone().lerp(dest,u);beam=l.clone().lerp(lamp(y),u);
      wrist=w.clone().slerp(rot(y,-.15),u);torch=t.clone().slerp(rot(y,-.25),u);
      send({hold});
    }
  }
  still(wait);hit('ready');
  reach(36,east?-Math.PI:0,-.21);hit('turned');
  let x=pipe.x,z=pipe.y;
  // Lengths in running strides. The only clear full-stride line
  // between the end rack and the first figure is x=26.6.
  const path=east?[['rack',153,0],['aisle',0,28],['front',27,0]]:
    [['rack',-40,0],['front',0,100]];
  for(const [name,dx,dz] of path){
    const speed=rules.player[pace],stride=rules.player.run/hz;
    const u=x+dx*stride,v=z+dz*stride,n=Math.hypot(dx,dz)*rules.player.run/speed;
    const tilt=pace==='run'?.9:.42;
    legs.push({name,x,z,u,v,start:k+1,end:k+n,pace});
    for(let j=0;j<n;j++)send({x:Math.sign(dx)*tilt,z:Math.sign(dz)*tilt,
      click:pace==='run'&&name==='rack'&&j===0});
    x=u;z=v;hit(name);
  }
  const face=east?-half:0;
  // Project the bar on its actual circular hinge. H4 has a fixed fold
  // instead. Neither target comes from the player's current hand.
  function edge(d=0,gap=0){
    const wide=2*W.aside,arc=wide-Math.sqrt(wide*wide-d*d);
    const [a,b,c]=east?sheet:[oak.ex-W.in+d,W.high,oak.ey+side*(W.aside-arc)];
    return V(a-x+(east?0:gap),b,c-z+(east?gap:0)).applyQuaternion(rot(-half));
  }
  const miss=['miss','retry','near'].includes(take),gap=miss?W.grip+.001:0;
  reach(east?36:24,face,-.74,edge(0,gap));hit('reach');
  if(take==='near')grip=edge(0,W.grip-.001);
  send({hold:true});hit('close');
  grip=edge(0,gap);
  reach(10,face,-.74,edge(),true);hit('contact');
  // Retry changes only the preceding squeeze sample. The wrist,
  // position and all later steps stay identical to the missed pull.
  if(take==='retry')rows.at(-2).left.buttons[1]=0;
  if(!east){
    for(let j=1;j<=12;j++){grip=edge(.199*ease(j/12));send({hold:true});}
    hit('under');
    // Both narrow-margin pulls dwell for two samples. Only the hand
    // position on the first sample differs. The second is identical.
    if(pair){
      grip=edge(take==='early'?.201:.199);send({hold:true});hit('boundary');
    }
    grip=edge(take==='short'?.199:.201);send({hold:true});hit('draw');
  }
  send();hit('release');
  reach(28,face,-.18);hit('rest');
  // Common observation window. Give the Listener time to finish a
  // search on *both* departures. A catch ends the actual visit sooner.
  assert(k<watch);
  while(k<watch)send();
  hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.commands);
  const normal=hash(rows);
  if(omit){
    // Same time, same two wrists, same stick and head. Just skip
    // both X presses to separate the time cost from the tablet itself.
    for(const t of [prior.marks.raise,prior.marks.lower]){
      const r=rows[prefix.rows-1-(m.fork-t)];
      eq([r.n,r.left.buttons[4]],[1,1]);r.left.buttons[4]=0;
    }
  }
  if(glance){
    // From the blocked fold turn back into the aisle. One continuous
    // right-stick movement; no tracking a target or moving the eyes.
    eq([XR.turn.mode,XR.turn.smooth,XR.stick.dead],['smooth',90,.15]);
    for(let j=1;j<=100;j++){
      const r=rows[rows.length-1-(watch-m.release-j)];
      eq([r.n,r.right.axes.slice(2)],[1,[0,0]]);
      r.right.axes[2]=Math.min(1,j/5,(101-j)/5);
    }
    m.faced=m.release+100;
  }
  if(lean){
    // A separate head-only recording after getting inside the
    // wardrobe. No change to the opening or the resting head height.
    assert(XR.hide.leanFrom>.18);
    for(let j=23360;j<=watch;j++){
      const r=rows[rows.length-1-(watch-j)];
      eq([r.n,r.head[2]],[1,0]);
      r.head[2]=-.18*T.MathUtils.smoothstep(j,23360,23408);
    }
  }
  return {hand,east,check,take,pace,wait,omit,glance,lean,legs,marks:m,rows,normal,commands:hash(rows),prefix};
}
