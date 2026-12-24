// R657. Continue the repaired night with a preset stick and hand
// recording. No session reads, waypoint snaps or supplied use events.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,Quaternion} from 'three';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {flood} from './flood-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const rotation=(y,p)=>new Quaternion().setFromEuler(new Euler(p*rad,y*rad,0,'YXZ')).toArray().map(f);
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const spot=map.hides.find(h=>h.code==='H4');
const cloth=JSON.parse(readFileSync('data/rooms.json')).storage.own_things.find(o=>o.code==='H4').grip;
eq([hz,per,rules.player.sneak,rules.player.walk,rules.player.run,XR.stick.dead,XR.stick.walkAt],
   [60,15,1,2,4,.15,.7]);
eq([spot.room,spot.ex,spot.ey,spot.entry,spot.kind,cloth],
   ['storage',28.4,2.75,'quiet','among',[28.4,1.05,2.3]]);
export const repaired='6c9414080eb2e61557a5a3c342488e12d56a4bc221ea7608405c148b40160606';

export function refuge({speed=4,wait=0,retry=false,open=false,rest=12,lead=0,back=false}={}){
  const p=flood({east:true,walk:4,lit:true,quick:7});
  const {rows,timeline,labels}=p,prefix=rows.length,base=rows.at(-1);
  let k=timeline.at(-1).k;
  eq([p.commands,prefix,k,p.query.seed,p.hand,p.watchRail,p.trackedTurn],
     [repaired,335,7833,1180,'left',true,true]);
  eq([base.left.rot,base.left.buttons,base.right.buttons],[[0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  const offset=gripOffset('left'),home=base.left.pos.map((x,j)=>x+offset[j]);
  const grip=[cloth[0]-spot.ex,cloth[1],cloth[2]-spot.ey];
  function pad(n,label,{yaw=-90,pitch=-9,aim=yaw,down=-10,x=0,z=0,click=false,hand=home,closed=false}={}){
    const tag='H4-'+label;
    assert(Number.isSafeInteger(n)&&n>0&&!Object.hasOwn(labels,tag),tag);
    const q=structuredClone(base);
    q.head.splice(3,4,...rotation(yaw,pitch));
    q.left.axes.splice(2,2,f(x),f(z));q.left.buttons[3]=+click;q.left.buttons[1]=+closed;
    q.left.pos=hand.map((a,j)=>f(a-offset[j]));
    q.right.rot=rotation(aim,down);
    while(n){
      const m=Math.min(n,hz);n-=m;k+=m;
      timeline.push({i:rows.length,k,label:n?'':tag});rows.push({...structuredClone(q),n:m});
    }
    labels[tag]=k;
  }
  assert([1,2,4].includes(speed)&&Number.isInteger(wait)&&wait>=0);
  if(wait)pad(wait,'wait',{yaw:-144,pitch:-20,aim:6,down:-7});
  for(let j=1;j<=6;j++)pad(4,'turn'+j,{yaw:-144+9*j,pitch:-20+11*j/6,aim:6-16*j});
  // Count the legs in sneak steps. The three times are integral at
  // all paces. Round the north end of the rack, then strafe south.
  const tilt=speed===1?.55:1;
  const east={z:-tilt},south={x:tilt};
  assert(Number.isInteger(lead)&&lead>=0&&lead<=624&&lead%speed===0);
  if(back){
    // Sprint along exactly the same three legs. Look over the right
    // shoulder at the end of the rack. Counter-rotate the stick so a
    // head turn does not steer, and let the torch follow the turn.
    eq([speed,lead,wait,retry,open],[4,0,0,false,false]);
    pad(1,'start',{...east,click:true});pad(95,'straight',east);
    function glance(ticks,label,yaw,pitch,side=false){
      const a=(yaw+90)*rad;
      pad(ticks,label,{yaw,pitch,down:pitch,x:Math.sin(a+Number(side)*Math.PI/2),z:-Math.cos(a+Number(side)*Math.PI/2)});
    }
    for(let j=1;j<=12;j++)glance(5,'back'+j,-90-14*j,-9-j);
    for(const [n,j,y] of [[6,1,93],[6,2,79],[6,3,62],[6,4,46],[5,5,32]])
      glance(n,'side'+j,y,-21-3*j,true);
    for(let j=1;j<=4;j++)glance(6,'end'+j,32+3*j,-36-2*j);
    for(let j=1;j<=4;j++)pad(5,'watch'+j,{yaw:44+10*j,pitch:-44-3*j,down:-44-3*j});
    eq(k,8086);
    return done();
  }
  if(lead)pad(lead,'soft',{z:-.55});
  if(lead<624){
    pad(1,'start',{...east,click:speed===4});
    pad((624-lead)/speed-1,'corner',east);
  }
  if(lead===624&&speed===4){
    pad(1,'later',{...south,click:true});pad(116/speed-1,'endRack',south);
  }else
  pad(116/speed,'endRack',south);
  pad(96/speed,'figures',east);
  for(let j=1;j<=6;j++)pad(5,'look'+j,{yaw:-90+15*j,pitch:-9-4*j,down:-10-5*j});
  const low={yaw:0,pitch:-35,down:-40};
  for(let j=1;j<=6;j++)pad(4,'extend'+j,{...low,hand:mix(home,grip,j/6)});
  if(retry){
    // Same first squeeze as the uncorrected route. The rack costs a
    // little travel. Don't move the grasp target to make it line up.
    pad(1,'miss',{...low,hand:grip,closed:true});
    pad(9,'shift',{...low,hand:grip,x:.55,closed:true});
    pad(5,'stillClosed',{...low,hand:grip,closed:true});
    pad(1,'open',{...low,hand:grip});
  }
  pad(1,'take',{...low,hand:grip,closed:!open});
  const edge=Math.ceil(k/per)*per;
  if(edge>k)pad(edge-k,'queue',{...low,hand:grip,closed:!open});
  pad(1,'begin',{...low,hand:grip,closed:!open});
  for(let j=1;j<=6;j++)pad(5,'lift'+j,{yaw:0,pitch:-35+4*j,hand:mix(grip,home,j/6)});
  const level={yaw:0,pitch:-11};
  pad(Math.ceil(rules.player.hideEnter*hz/per)*per-31,'pending',level);
  pad(1,'inside',level);
  for(const n of [1,5,6,6,12,15,15])pad(n,'settle'+k,level);
  // Split a constant hold to sample the pass more closely. Look
  // straight out as placed by the ordinary headset turn on entry.
  if(rest===12){
    for(const t of [30,285,75,15,30,15,15,30,45,180])pad(t,'rest'+k,level);
  }else pad(rest*hz,'last',level);
  return done();
  function done(){
    eq(hash(rows.slice(0,prefix)),repaired);
    return {...p,prefix,watchSheets:true,speed,wait,retry,open,lead,back,commands:hash(rows)};
  }
}
