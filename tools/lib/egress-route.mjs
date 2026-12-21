// R498. The first job is already broken by the time the guard reaches
// the cupboard. No state, actors, goal positions or time codes are sent
// to the game. This is an open loop: controller packets from the title.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Quaternion,Vector3,Euler} from 'three';
import {map,nav,world,rules,hz,per,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {approach,clearPlan} from './doorway-peek.mjs';
import {expanded,fade} from './doorway-route.mjs';
import {eye} from './van-xr-route.mjs';
import {repair} from './egress-case.mjs';

const eq=assert.deepEqual,f=Math.fround,copy=structuredClone,up=new Vector3(0,1,0);
const {offset,seed}=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
const body=makeBody({nav,map,sight:world.sight,rules,free:new Uint8Array(read('data/free.u8'))});
const door=body.hides[7],job=body.jobs[6],first=approach({brake:2048,pull:2280});
const original=clearPlan(first.brake,first.pull);
eq(original.commands,'11cbc89f5d51369aa31151ef3957500e417beb810f51da0c0ea49c055ba8ad28');
eq(expanded(first.payload.rows),expanded(original.payload.rows));
eq([door.code,job.code,seed,hz,per,eye],['H8','J7',1,60,15,320]);
export const prefix=first.payload.rows.length,opening=44*hz,reach=52*hz,press=reach+13,push=reach+25;
export const begin=Math.ceil(push/per)*per+1,until=130*hz;
export const free=begin+(Math.ceil(rules.player.hideExit/rules.dt)-1)*per;
export const modes=['stay','run','sneak'];
const west=Math.PI/2,east=3*west,south=Math.PI;
const out=Math.atan2(door.x-door.lx,door.z-door.lz),rig=body.state.yaw+out;
const face=(yaw,pitch=0)=>new Quaternion().setFromEuler(new Euler(pitch,yaw-rig,0,'YXZ'));
const mix=(u,v,k)=>u.map((x,i)=>x+k*(v[i]-x));
const offsetBy=(v,yaw)=>new Vector3(...v).applyAxisAngle(up,yaw).toArray();
const hold=first.payload.rows.at(-1);
const half=.5;
assert(half*Math.sin(Math.PI/10)>XR.stick.dead&&half<XR.stick.walkAt);
// The stand-in exit bar is specified in the sight line, not on the
// outside door. Reach it from the actual final grip, not the entry pull.
const inside=XR.way.inside,handY=Math.max(XR.hide.handFloor+inside.least,door.eye-inside.under);
const edge=offsetBy([-inside.aside,handY,-inside.far],out);
const end=offsetBy([-inside.aside,handY,-inside.far-inside.push-.001],out);
const from=offsetBy(new Vector3(...offset).applyQuaternion(new Quaternion(...hold.left.rot))
  .add(new Vector3(...hold.left.pos)).toArray(),rig);
eq([inside.push,reach,begin,free],[.15,3120,3151,3196]);
export const gripAt=[door.x+edge[0],edge[1],door.z+edge[2]];
const tabletPose=offsetBy([-.08,rules.hand.eye-.21,-.4],out);
const hands=(yaw,left)=>offsetBy(left?[-.19,1.12,-.23]:[.215,1.32,-.27],yaw);
function pose(p,grip,q){
  p.rot=q.toArray().map(f);
  p.pos=new Vector3(...grip).applyAxisAngle(up,-rig)
    .sub(new Vector3(...offset).applyQuaternion(new Quaternion(...p.rot))).toArray().map(f);
}
function packet({yaw=out,pitch=-.15,left=hands(yaw,true),q=face(yaw,pitch),
    grab=false,tablet=false,light=false,heading=null,pace='sneak',click=false}={}){
  const row=copy(hold);
  row.head=[0,f(rules.hand.eye),0,...face(yaw,pitch).toArray().map(f)];
  pose(row.left,left,q);
  pose(row.right,hands(yaw,false),face(yaw,pitch*.64));
  row.left.buttons[1]=+grab;row.left.buttons[3]=+click;row.left.buttons[4]=+tablet;
  row.right.buttons[0]=+light;
  if(heading!==null){
    const axis=x=>{if(Math.abs(x)<1e-9)return 0;assert(Math.abs(x)>=XR.stick.dead);return f(x);};
    const d=yaw-heading,tilt=pace==='sneak'?half:1;
    row.left.axes=[null,null,axis(tilt*Math.sin(d)),axis(-tilt*Math.cos(d))];
  }
  return row;
}

// The bends follow open lanes of the 10 cm grid. The door is in the
// middle of the east passage. No waypoints are written into a body.
const legs=[
  ['passage',east,41],['door',south,6.8],['cases',east,4.6],
  ['statues',south,3.6],['wall',east,2.4],['cabinet',south,1.4]
];
const speed=rules.player;
export function line(pace){
  assert(['run','sneak'].includes(pace));
  let x=door.ex,z=door.ez;
  const path=legs.map(([label,heading,metres])=>{
    const n=Math.round(metres*hz/speed[pace]);
    assert(Math.abs(n*speed[pace]/hz-metres)<1e-9);
    const start=[x,z];
    for(let i=0;i<n;i++){
      const dx=-Math.sin(heading)*speed[pace]/hz,dz=-Math.cos(heading)*speed[pace]/hz;
      assert(body.ok(x+dx/2,z+dz/2)&&body.ok(x+dx,z+dz),label+' blocked at '+i);
      x+=dx;z+=dz;
    }
    return {label,heading,metres,n,start,target:[x,z]};
  });
  assert(Math.hypot(x-job.x,z-job.z)<.051);
  return path;
}

export function route(mode,{direction='east',grip=mode!=='stay',at=reach,attempt=true}={}){
  assert(modes.includes(mode));assert(['east','west','still'].includes(direction));
  assert(Number.isInteger(at)&&at>=50*hz&&at<=reach&&at%per===0);
  const rows=copy(first.payload.rows),timeline=copy(first.timeline),marks=[],track=[];
  let k=opening,caseAt=null;
  eq(timeline.at(-1).k,k);
  for(const item of timeline)item.sample=false;
  function mark(){timeline.at(-1).sample=true;marks.push(k);}
  function send(n,label,r){
    assert(n>0&&n<=hz&&Number.isInteger(n));k+=n;
    rows.push({...r,n});timeline.push({k,label,sample:false});
  }
  function sendTo(t,label,r){
    assert(Number.isInteger(t)&&t>=k,label+' '+t+' at '+k);
    while(k<t)send(Math.min(t-k,hz),label,r);
  }
  // No peeking at the search in order to end the wait. Check the
  // tablet in the cupboard on all three paths and put it down again.
  sendTo(46*hz+3*per+1,'listen',hold);
  if(mode==='stay')mark();
  sendTo(47*hz,'wait',hold);
  const slate={yaw:out,pitch:-14*Math.PI/180,left:tabletPose};
  for(let i=1;i<=5;i++)send(3,'raise',packet({...slate,left:mix(from,tabletPose,i/5)}));
  send(1,'read',packet({...slate,tablet:true}));
  sendTo(48*hz,'alert',packet(slate));mark();
  sendTo(49*hz,'check',packet(slate));
  send(1,'fold',packet({...slate,tablet:true}));
  for(let i=1;i<=5;i++)send(3,'lower',packet({...slate,left:mix(tabletPose,from,i/5)}));
  sendTo(50*hz,'watch',hold);if(mode==='stay')mark();
  sendTo(at,'listen',hold);
  const trigger=at+25,leaving=begin+at-reach,ready=free+at-reach;
  for(let i=1;i<=25;i++){
    const u=Math.min(1,i/12),t=Math.max(0,(i-13)/12);
    send(1,i<13?'reach':i===13?'squeeze':'push',packet({pitch:-.15-.44*u,grab:grip&&i>=13,
      left:i<13?mix(from,edge,u):mix(edge,end,t)}));
    if(i===13||i===25||mode==='sneak'&&i===24)mark();
  }
  // The same motion with fingers open is the in-cover control.
  for(let i=1;i<=12;i++)send(1,'withdraw',packet({pitch:-.59+.44*i/12,yaw:out+(west-out)*i/12,
    left:mix(end,hands(west,true),i/12)}));
  const turnToWest=packet({yaw:west});
  if(mode==='stay')sendTo(ready,'no-exit',turnToWest);
  else while(k<ready)send(1,'exit',turnToWest);
  if(mode!=='run')mark();
  const start=k;
  if(mode==='stay'||direction==='still'){
    sendTo(60*hz,'inside',turnToWest);if(mode==='stay')mark();
    sendTo(until,'wait-inside',turnToWest);mark();
  }else{
    // Forward west for a separate reproduction of the old 4 m test;
    // back east with the same gaze for the playable route to J7.
    const travel=direction==='west'?[{label:'west',heading:west,n:4*hz/speed[mode]}]:line(mode);
    const rate=hz/speed[mode];
    let yaw=west;
    function look(to){
      const n=Math.round(Math.abs(to-yaw)*10/Math.PI),from=yaw;
      for(let j=1;j<=n;j++)send(3,'look',packet({yaw:from+(to-from)*j/n}));
      yaw=to;
    }
    for(const [index,leg] of travel.entries()){
      const {label,heading,n}=leg,before=k;
      if(index)look(heading);
      const foot=k;
      const advance=(until,yaw,click=false)=>sendTo(foot+until,label,
        packet({yaw,pace:mode,heading,click}));
      if(!index){
        advance(1,west,mode==='run');
        for(let z=2;z<=fade;z++){
          advance(z,west);
          if(z===rate)mark();
        }
        if(mode==='sneak'){mark();advance(rate,west);}
        advance(4*rate,west);mark();
        if(direction==='east'){
          // Look over the shoulder while backing away; the left stick
          // compensates through ten evenly spaced headset poses.
          for(let j=1;j<=10;j++){
            yaw=west+j*Math.PI/10;advance(4*rate+6*j,yaw);
          }
          mark();
          for(const m of [10,20]){advance(m*rate,yaw);mark();}
          // The second look back has a fixed place, not a monster
          // trigger. Both paces use the same ten poses per second of
          // travel here. The survivor turns forward for the door.
          for(const [start,sign] of [[22,-1],[33,1]]){
            advance(start*rate,yaw);
            const before=yaw;
            for(let j=1;j<=10;j++){
              yaw=before+sign*j*Math.PI/10;
              advance(start*rate+j*6,yaw);
            }
            if(start===22){
              for(const m of [26,28,30,31]){advance(m*rate,yaw);if(mode==='run')mark();}
              if(mode==='run'){
                for(let j=1;j<=rate;j++){
                  advance(31*rate+j,yaw);
                  if(j===rate-1)mark();
                }
              }else advance(32*rate,yaw);
            }
          }
          advance(40*rate,yaw);mark();
        }
      }
      advance(n,yaw);
      if(index||direction==='east')mark();
      track.push({...leg,before,foot,end:k});
    }
    if(direction==='east'){
      look(east);
      send(3,'step-up',packet({yaw:east,heading:east,pace:'sneak'}));
      send(1,'torch',packet({yaw:east,pitch:-.42,light:true}));
      send(2*per,'at-job',packet({yaw:east,pitch:-.42}));mark();
      if(attempt)caseAt=repair({k,east,rig,face,packet,send,mark,mix,hands,here:[job.x,job.z]});
    }else sendTo(60*hz,'stop',turnToWest);
  }
  const payload=JSON.parse(JSON.stringify({rows,marks,eye,handsAndFloor:true,
    after:[3,9,18,33,54,72,84,85,120,179,180]}));
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  eq(payload.rows.slice(0,prefix),first.payload.rows);
  const held=expanded(payload.rows);
  eq(held.length,k);eq(held.slice(0,opening),expanded(original.payload.rows));
  return {mode,start,track,end:k,trigger,leaving,ready,at,caseAt,payload,timeline,
    commands:hash(payload.rows),held:hash(held),direction,grip};
}
