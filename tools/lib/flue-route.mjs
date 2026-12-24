// R671. No save, selected spawn, path follower, use key or simulation
// callback. One recorded lift, then a new stick click and a second grip.
// The second route runs down the OTHER side of the chiller.
import assert from 'node:assert/strict';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {route as fuse} from './fuse-route.mjs';
import {tape} from './court-crate.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {edge,corner} from './trolley-cover.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const H=map.hides[6],rest=[-.2,1.21,-.24],mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const release=7043,pause=77,origin=[59+1/30,2.6],join=release+pause;
const normal=[corner,[H.ex,H.ey]],around=[[origin[0],7.25],[55.2,7.25],[55.2,H.ey],[H.ex,H.ey]];
export function plan({path=normal,late=false,read=false,off=31,grab=true,look=150,keep=660}={}){
  const base=fuse('hold'),cut=base.timeline.find(t=>t.k===release).i+1;
  eq([base.labels.letGo,base.labels.beamOff,base.labels.checkList,base.labels.report,base.hand],
    [release,7074,7089,7119,'left']);
  eq([H.code,H.x,H.y,H.ex,H.ey,edge.rest,edge.need,XR.turn.smooth,hz,per,rules.player.run],
    ['H7',53.6,1.5,53.6,3.5,[53.78,1.05,3.05],.2,90,60,15,4]);
  assert([0,1,31].includes(off)&&(!read||late));
  const {send,rows,timeline}=tape(12),now=()=>timeline.at(-1).k;
  send(release-now());const offset=rows.length;
  if(late){
    for(let j=1;j<=6;j++){
      const q={grip:mix(base.hi,rest,j/6),pitch:-8*(1-j/6)};
      if(j===1&&off===1){send(1,'douse',{...q,trigger:true});send(4,'',q);}
      else send(5,j===6?'back':'',q);
    }
    send(1,'beamOff',{trigger:off===31});send(14);
    send(1,'checkList',{tablet:read});send(30,'report');send(1,'shut',{tablet:read});
    eq(now(),join);
  }
  const depart=now(),stride=rules.player.run/hz,rate=XR.turn.smooth/hz,legs=[];
  let [x,z]=origin,yaw=-90,count=0;
  // Stick axes are relative to the headset. Aim along the prescribed
  // segments using only the nominal speed and a sum of the inputs.
  // Dead-zone axes are dropped. No actual position is read back.
  for(const [j,[tx,tz]] of path.entries()){
    const dx=tx-x,dz=tz-z,d=Math.hypot(dx,dz),steps=Math.round(d/stride);
    assert(steps>0);
    for(let left=steps;left>0;){
      const n=Math.min(left,3,...[1,30,31,60,120,180].filter(s=>s>count).map(s=>s-count));
      const k=count+n,stick=k<=180?1:0;
      const glance=-look*Math.min(1,k/30,Math.max(0,(120-k)/54));
      const angle=(yaw+glance-stick*rate*(n+1)/2)*rad;
      const c=Math.cos(angle),s=Math.sin(angle);
      const axes=[(c*dx-s*dz)/d,(s*dx+c*dz)/d].map(Math.fround);
      const [u,v]=axes.map(a=>Math.abs(a)<XR.stick.dead?0:a),len=Math.hypot(u,v);
      assert(len>=XR.stick.walkAt);
      const grip=late?rest:mix(base.hi,rest,Math.min(1,k/30));
      const pitch=late?0:-8*Math.max(0,1-k/30);
      const label=count===0?'startRun':left===n?'leg'+j:'';
      send(n,label,{axes,click:count===0,stick,glance,grip,pitch,trigger:!late&&off===k});
      for(let i=0;i<n;i++){
        yaw-=stick*rate;
        const a=(yaw+glance)*rad,cs=Math.cos(a),sn=Math.sin(a);
        x+=stride*(cs*u+sn*v)/len;z+=stride*(cs*v-sn*u)/len;
      }
      left-=n;count=k;
    }
    legs.push([now(),x,z]);
  }
  if(yaw>-360)send(Math.round((yaw+360)/rate),'northGap',{stick:1});
  const hand=mm=>[edge.rest[0]-x-mm/1000,edge.rest[1],edge.rest[2]-z];
  for(let j=1;j<=6;j++)send(3,j===6?'edge':'',{grip:mix(rest,hand(0),j/6),pitch:-7*j});
  for(const mm of [0,20,40,60,80,100,120,140,160,180,199,201])
    send(1,({0:'takeGap',100:'halfGap',199:'underGap',201:'pullGap'})[mm],{grab,grip:hand(mm),pitch:-42});
  send(1,'letGap',{grip:hand(201),pitch:-42});
  for(let j=1;j<=6;j++)send(4,j===6?'home':'',{grip:mix(hand(201),rest,j/6),pitch:-42+7*j});
  send(keep,'endGap');
  const all=base.rows.slice(0,cut).concat(rows.slice(offset));
  const seq=base.timeline.slice(0,cut).concat(timeline.slice(offset).map((q,i)=>({...q,i:cut+i})));
  const labels=Object.fromEntries(seq.filter(t=>t.label).map(t=>[t.label,t.k]));
  eq(all.slice(0,cut),base.rows.slice(0,cut));
  if(read&&off===31)eq(all.slice(0,base.rows.length),base.rows);
  return {...base,mode:'flue',rows:all,timeline:seq,labels,commands:hash(all),cut,next:'H7',depart,legs,count,
    opts:{...base.opts,late,read,off,grab,look,until:now()}};
}
const check={path:around,late:true,read:true};
export const attempts={direct:{},pause:{late:true},read:{late:true,read:true},dark:{off:1},torch:{off:0},
  sprint:{path:around},wait:{...check,read:false},check,lit:{...check,off:0},miss:{...check,grab:false}};
export function route(mode,cuts=[]){
  assert(Object.hasOwn(attempts,mode),mode);
  const p=plan(attempts[mode]);
  return {...markPackets(p,cuts),mode};
}
