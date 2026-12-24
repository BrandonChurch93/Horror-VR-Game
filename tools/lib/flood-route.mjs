// R656. The entire successful visit from the title, then a second trip
// through the hall. Only preset head and pad inputs. No reads from play.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Quaternion,Euler} from 'three';
import {slip} from './slip-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,F=a=>a.map(x=>Math.fround(x)||0);
const mix=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const job=map.jobs.find(j=>j.code==='J4');
const hub=JSON.parse(read('data/props.json')).valve_wheel.place.find(g=>g.code===job.code);
const rim=JSON.parse(read('data/rooms.json')).storage.own_things.find(o=>o.code===job.code).move[0];
const radius=-rim.grip[0],arc=rim.from-rim.to;
eq([hz,per,rules.player.sneak,rules.player.walk,rules.player.run,XR.turn.smooth,XR.stick.walkAt],
   [60,15,1,2,4,90,.7]);
eq([job.x,job.y,job.secs,job.loud,hub.x,hub.y,hub.z,rim.axis,radius,arc],
   [16.4,.9,6,true,16.4,1.25,.39,'z',.146,120]);
export const escaped='864d0462ee0b4c963f366925cbb9c3865a9fdc8f66193ac62e0c56deb7aadb4c';
// Each duration here is counted in 1 m/s steps. North beside the
// desk, across its far edge to D16, then the west aisle of the mammoth.
const legs=[
  [300,0,-1,'desk'],[156,1,0,'arch'],[152,0,-1,'hall'],[240,-1,0,'aisle'],
  [768,0,-1,'north'],[240,1,0,'D11'],[240,0,-1,'corridor'],[540,-1,0,'D2'],
  [144,0,-1,'storage'],[120,-1,0,'racks'],[240,0,-1,'crate'],[156,-1,0,'pipe'],
  [256,0,-1,'valve']
];
// The other side of the mammoth is narrower. Keep the same doorway
// crossings and the same distance from the wall when reaching the rim.
const eastLegs=[...legs.slice(0,2),[200,0,-1,'hall'],[232,1,0,'aisle'],
  [720,0,-1,'north'],[232,-1,0,'D11'],...legs.slice(6)];
export function flood({pace=1,fast=0,pause=0,waitAt=0,lit=false,miss=false,east=false,
                      walk=0,quick=13,late=2,lookBack=false}={}){
  const p=slip(),{rows,timeline,labels}=p,prefix=rows.length,base=rows.at(-1);
  eq([p.commands,prefix,labels.end,p.hand,p.query.seed,p.trackedTurn,p.watchRail],
     [escaped,211,4609,'left',1180,true,true]);
  eq(base.left.rot,[0,0,0,1]);
  const offset=gripOffset('left'),home=base.left.pos.map((x,i)=>x+offset[i]);
  const aim=a=>[radius*Math.sin((a-90)*rad),hub.y+radius*Math.cos((a-90)*rad),hub.z-job.y];
  let k=labels.end;
  function pad(n,label='',{x=0,z=0,right=0,yaw=0,pitch=-8,click=false,light=false,
                          tablet=false,grip=false,hand=home}={}){
    if(label)label='J4-'+label;
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(base);
    const rot=new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ'));
    q.head.splice(3,4,...F(rot.toArray()));
    q.left.pos=F(hand.map((v,j)=>v-offset[j]));
    q.left.axes.splice(2,2,...F([x,z]));q.right.axes[2]=Math.fround(right);
    q.left.buttons[3]=+click;q.left.buttons[1]=+grip;q.left.buttons[4]=+tablet;
    q.right.buttons[0]=+light;
    while(n){
      const m=Math.min(n,hz);k+=m;n-=m;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push({...structuredClone(q),n:m});
    }
    if(label)labels[label]=k;
  }
  // Reverse the look back and turn the 70 degree rig heading with
  // the ordinary smooth stick. The game, not the tape, rotates the rig.
  for(let j=1;j<=12;j++)pad(5,'face'+j,{right:70/XR.turn.smooth,yaw:-148*(1-j/12),pitch:-32+2*j});
  // The feed is due every six ticks but shown no more often than once
  // per three displays. Give it those displays before measuring the
  // tablet, without changing even one tick of the neutral input.
  const checkTablet=(press,report)=>{
    const {every,pictures}=rules.stage.feed;
    eq([every,pictures],[6,3]);
    pad(1,press,{tablet:true});
    for(let j=1;j<pictures;j++)pad(every);
    pad(hz-1-(pictures-1)*every,report);
  };
  checkTablet('raise','alert');pad(1,'lowerMap',{tablet:true});pad(15,'read');
  assert([1,2,4].includes(pace)&&Number.isInteger(fast)&&fast>=0&&fast<=legs.length);
  let running=false;
  for(const [i,[ticks,x,z,label]] of (east?eastLegs:legs).entries()){
    const speed=i<fast?4:i<walk?2:i>=quick?late:pace;
    if(running&&speed!==4)pad(1,'ease');
    if(i===waitAt&&pause)pad(pause,'listenHere');
    const half=speed===1?.5:1;
    const axes={x:x*half,z:z*half};
    const start=speed===4&&(!running||i===waitAt&&pause>0);
    running=speed===4;
    if(start)pad(1,'sprint'+i,{...axes,click:true});
    // A second sprint, looking over the right shoulder on the last
    // straight. Rotate the stick with the head: north changes from
    // forward to left to back. No target tracking or change of pace.
    if(label==='valve'&&lookBack){
      eq([speed,ticks,start],[4,256,false]);
      for(let j=1;j<=11;j++){
        const yaw=-15*j;
        pad(5,'shoulder'+j,{yaw,pitch:-8-j,x:Math.sin(yaw*rad),z:-Math.cos(yaw*rad)});
      }
      pad(9,label,{yaw:-165,pitch:-19,x:Math.sin(-165*rad),z:-Math.cos(-165*rad)});
      pad(1,'stopFeet',{light:lit,yaw:-165,pitch:-19});
      for(let j=1;j<=4;j++)pad(5,'watch'+j,{yaw:-165-3*j,pitch:-19-4*j});
      eq(k,6766);
      return done();
    }
    pad(ticks/speed-Number(start),label,axes);
  }
  pad(1,'stopFeet',{light:lit});
  const hold=(a,grip=true)=>({pitch:-35,hand:aim(a),grip:grip&&!miss});
  for(let j=1;j<=6;j++)pad(5,'extend'+j,{pitch:-8-27*j/6,hand:mix(home,aim(0),j/6)});
  pad(per,'ready',hold(0,false));pad(1,'takeRim',hold(0));
  const turns=job.secs*hz/per;
  for(let j=1;j<=turns;j++)pad(per,'turnRim'+j,hold(arc*j/turns));
  pad(per,'full',hold(arc));pad(per,'steady',hold(arc));pad(1,'releaseRim',hold(arc,false));
  for(let j=1;j<=6;j++)pad(5,'away'+j,{pitch:-35+27*j/6,hand:mix(aim(arc),home,j/6)});
  checkTablet('reopen','report');pad(1,'dropMap',{tablet:true});pad(15,'free');
  for(let i=1;i<=12;i++)pad(5,'glance'+i,{yaw:-12*i,pitch:-8-i});
  pad(2*hz,'finish',{yaw:-144,pitch:-20});
  return done();
  function done(){
    eq(hash(rows.slice(0,prefix)),escaped);
    return {...p,pace,fast,pause,waitAt,lit,miss,east,walk,quick,late,prefix,lookBack,commands:hash(rows),chase:false};
  }
}
