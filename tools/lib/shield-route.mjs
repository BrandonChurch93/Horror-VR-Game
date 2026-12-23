// R636. Office to the north wall, then a single uninterrupted sprint.
// Two mirrored one-step corrections, not a toggle on the noise maker.
// node tools/lib/shield-route.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {pathTo,hz,per,rules,nav,map,hash,blank,play} from './listener-walk.mjs';
import {tape} from './court-crate.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const D=map.doors.find(d=>d.code==='D20'),H=map.hides.find(h=>h.code==='H11');
const initial=Math.atan2(map.start.x-D.x,map.start.y-D.y);
const q=(p,y)=>new Quaternion().setFromEuler(new Euler(p*rad,y*rad,0,'YXZ'));
export const seed=1,at=[8.5,15.3],shield=16,box=10;
export const modes=['miss','knock'];
export const start=2430;
export function route(mode,go=start){
  const knock=mode==='knock',side=knock?-1:1;
  assert(modes.includes(mode));
  eq([map.noise[shield].code,nav.noise[shield].node,H.ex,H.ey,rules.hand.bump,rules.noise.next],
    ['N17',2705,.9,15.05,.45,25]);
  const {send:emit,rows,timeline,labels,query}=tape(seed);
  const moves=[],look=[],actions=[],keys=[],target=pathTo(at);
  let k=2,yaw=initial,tilt=0,light=false;
  // Centre the rig to the north before the first step. All subsequent
  // controller motions are relative to this same fixed rig.
  const n=62;emit(n,'north',{stick:initial/(n*XR.turn.smooth*rad/hz)});
  look.push([k,k+n,0,-initial/n,0,0]);k+=n;yaw=0;
  function move(n,x,z,label='',pace='walk',y=0,p=0,beam=[-9,4],extra={}){
    assert(n>0&&Number.isInteger(n));
    const a=y*rad;
    if(x||z)moves.push([k,k+n,x,z,pace]);
    if(yaw!==a||tilt!==p*rad)look.push([k,k+1,a,a-yaw,p*rad,p*rad-tilt]);
    yaw=a;tilt=p*rad;
    // Head-relative left stick. A click starts the run; it stays in
    // effect until the stick returns to neutral at the sentry box.
    const c=Math.cos(a),s=Math.sin(a);
    emit(n,label,{axes:[c*x-s*z,s*x+c*z],pitch:p,glance:y,beam:q(...beam),...extra});
    if(extra.trigger)light=!light;
    if(label)keys.push([label,k+n,light]);
    k+=n;
  }
  for(const [a,b,x,z] of target.moves)move(b-a,x,z);
  const arrive=k;
  move(18,0,1);move(54,-1,0,'wall','walk',0,-27,[-22,6]);
  move(1,0,0,'lit','walk',0,-27,[-22,6],{trigger:true});
  move(30,0,0,'front','walk',0,-27,[-22,6]);
  move(54,1,0);move(18,0,-1);
  move(go-k-58,0,0,'wait');
  move(23,0,0,'approach','walk',45,-26,[-20,55]);
  move(13,0,0,'lane');
  move(22,0,-1,'split');
  eq(k,go);
  move(1,0,side,'click','run',0,0,[-9,4],{click:true});
  move(27,-1,0,'closest','run',0,-48,[-38,3]);
  // Each stick axis has its own dead zone. At seven degrees the
  // short axis was ignored, shifting the eventual grip by 16 mm.
  move(2,-1,0,'beforeRule','run',-10,-59,[-53,-5]);
  move(1,-1,0,'afterRule','run',-10,-59,[-53,-7]);
  move(9,-1,0,'passed','run',-36,-45,[-48,-45]);
  move(15,-1,0,'across','run',-67,-37,[-35,-69]);
  move(1,0,-side,'even','run',-67,-37,[-35,-69]);
  move(8,0,1,'back','run',-56,-32,[-32,-61]);
  move(10,-1,0,'overShoulder','run',-62,-25,[-23,-62]);
  move(15,-1,0,'away','run',-36,-13,[-12,-39]);
  move(35,-1,0,'door','run',0,-16);
  const stand=[at[0]-114*rules.player.run/hz,at[1]-22*rules.player.walk/hz+8*rules.player.run/hz];
  assert(Math.hypot(stand[0]-H.ex,stand[1]-H.ey)<.06);
  const reach=k;
  move(1,0,0,'off','walk',0,-19,[-9,4],{trigger:true});
  const hand=[-.2,1.21,-.24],r=2*XR.way.aside;
  const grip=d=>[H.ex-stand[0]+r-Math.sqrt(r*r-d*d),XR.way.high,14.5+d-stand[1]];
  const mix=(a,b,f)=>a.map((x,i)=>x+(b[i]-x)*f);
  const handAt=(n,label,pitch,grip,grab=false)=>move(n,0,0,label,'walk',0,pitch,[-9,4],{grip,grab});
  for(let j=1;j<=6;j++)handAt(3,j===6?'readyGrip':'',-19-4*j,mix(hand,grip(0),j/6));
  for(const mm of [0,20,40,60,80,100,120,140,160,180,199,201]){
    handAt(1,({0:'take',100:'half',199:'short',201:'pull'})[mm]??'',-43,grip(mm/1000),true);
  }
  actions.push([k-1,'use']);
  handAt(1,'let',-43,grip(.201));
  for(let j=1;j<=6;j++)handAt(4,'',-43*(1-j/6),mix(grip(.201),hand,j/6));
  move(60,0,0,'inside');
  move(go+6*hz-k-30,0,0,'approaching');
  move(30,0,0,'listen','walk',0,-18);
  move(15,0,0,'near','walk',0,-25);
  move(60,0,0,'passing','walk',0,-22);
  move(45,0,0,'search','walk',0,-12);
  move(10*hz,0,0,'safe');
  for(let f=labels.lit-1;f<labels.off-1;f++)actions.push([f,'flashlight']);
  const p={seed,moves,look,actions,arrive,at,end:k,blank,off:1};
  const commands=hash(rows);
  return {p,rows,timeline,labels,commands,query,seed,mode,keys,go,reach,stand};
}
export function rehearse(mode,go=start){
  const plan=route(mode,go),changes=[],trace=[],nearest={d:1e6},bumps=[];
  let state='',last,active,first;
  const {b,c,n,s,seq}=play(plan.p,({s,b,n,c,cues,told})=>{
    const signal=n.sounds.filter(e=>e.loud&&!e.self);
    const row={k:b.steps,t:n.t,mode:c.mode,last:c.last,heard:c.heardAt,loud:c.loud,at:n.posOf(c),
      phase:b.phase,guard:[b.x,b.z],node:n.P.node,dist:c.dP,hidden:n.P.hidden,signal};
    trace.push(row);
    const event=cues.filter(q=>q.thing);
    if(event.length)bumps.push({...row,event,told});
    const signature=[c.mode,b.phase,c.loud].join();
    if(b.steps>=go-15&&(!last||signature!==state||event.length))changes.push(row);
    state=signature;last=row;
    if(c.awake&&b.steps>=go&&(!active||active.dist>row.dist))active=row;
  },({b,k})=>{
    const d=Math.hypot(b.x-6.7,b.z-14.1);
    if(d<nearest.d)Object.assign(nearest,{k:k+1,d,guard:[b.x,b.z]});
    if(d<=rules.hand.bump)first??=k+1;
  });
  return {plan,seq,changes,trace,nearest,first,active,bumps,
    end:{phase:b.phase,at:[b.x,b.z],open:n.hideOpen[box],actor:c.mode,over:s.over}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const mode of modes){
    const r=rehearse(mode);
    console.log(mode,r.plan.commands,JSON.stringify(r.plan.labels),r.nearest,r.first,r.end);
    console.log('Changes',JSON.stringify(r.changes),'Impact',JSON.stringify(r.bumps),'Closest',r.active);
  }
}
