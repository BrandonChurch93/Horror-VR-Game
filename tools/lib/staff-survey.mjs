// R620 planning only. Predict windows by walking the body and replaying
// its rule packets. Recheck EVERY packet from the real WebXR controller
// run; do not substitute this approximation for the game in the browser.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {tape} from './staff-escape.mjs';
import {blank,hz,per,dt,sim,map,rules,nav,world,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {openSession} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,free=Uint8Array.from(readFileSync('data/free.u8'));
const turn=-XR.turn.smooth*Math.PI/(180*hz);
const fixed=x=>Math.round(x*1000)/1000;
const keys=['hide','unhide','found','thrown','hunt','giveup','caught'];
export function sketch(options){
  const cfg=tape(options),body=makeBody({map,rules,nav,sight:world.sight,free}),b=body.state;
  let row,light=true,face=false;
  const read=v=>{
    const {axes:[x,z],pace,pitch,steer,label}=row;
    if(row.light)light=false;
    if(b.phase==='hidden'&&!face){light=false;face=true;}
    const len=Math.hypot(x,z)||1;
    const yaw=face?-Math.PI:v.yaw+steer*turn,a=Math.cos(yaw),s=Math.sin(yaw);
    const [u,y,w]=row.pose,hand=[v.x+a*u+s*w,y,v.z-s*u+a*w];
    const h={...blank,flashlight:light,pace,move:[x/len,-z/len],
      turn:[yaw-v.yaw,pitch-v.pitch],hand,held:[hand[0],hand[1]-.30,hand[2]]};
    if(label==='take'){h.grab=true;h.want=9;}
    if(label==='swing4'&&cfg.drop)h.throw={dir:[-4.8,1.2,0],speed:Math.hypot(4.8,1.2)};
    if(label==='inpull5'||label==='outpull5')h.use=true;
    return h;
  };
  const sess=openSession({sim,map,nav,rules,body,seed:cfg.seed,source:{read}});
  const n=sess.night,at=[];
  eq(n.C.map(c=>c.wakeAt),[510,270,30]);eq(n.hideOpen[5],1);
  for(row of cfg.rows){
    while(b.steps<row.step&&!sess.over)sess.step();
    if(sess.over)break;
    if(row.step===1014)eq([b.holding,fixed(b.x),fixed(b.z)],[9,45.35,6.25]);
    if(row.label==='stand')eq([fixed(b.x),fixed(b.z),b.holding],[49.15,1.45,cfg.drop?-1:9]);
    if(row.label==='inclose')eq([b.focus?.kind,b.focus?.i],['hide',5]);
    if(row.label==='inarrive')eq([b.phase,b.hidden],['hidden',5]);
    if(row.label==='outarrive')eq([b.phase,b.hidden],['free',-1]);
    if(['swing4','stand','instart','inarrive','outstart','outarrive'].includes(row.label)){
      at.push([b.steps,b.holding,fixed(b.x),fixed(b.z),b.phase]);
    }
  }
  return {cfg,inputs:sess.inputs,at,events:sess.story.filter(q=>keys.includes(q.type))};
}
export function readRule(n){
  return n.C.map(c=>{
    const [x,z]=n.posOf(c);
    return [c.mode,c.awake,c.sees,c.knowsHide,c.heardHide,c.heardAt,c.last,c.node,fixed(x),fixed(z),fixed(c.dP)];
  });
}
// Look for an actor crossing one of the three Staff room doors (or
// approaching the locker). Record unsuccessful runs and actual losses.
export function play(inputs,seed,depart=1050,until=Infinity,observe=null){
  const r=structuredClone(rules);delete r._from;
  const n=sim.openNight(r,null,seed,{tell:true,wish:false});
  const change=[],route=[],doors=[],min=[Infinity,Infinity,Infinity],first=[],hide=[];
  let was,heard,prior;
  const prefix=1050/per,skip=(depart-1050)/per;
  assert(skip>=0&&Number.isInteger(skip));
  for(let i=0;!n.done&&i*dt<=until;i++){
    const k=i<prefix?i:i<prefix+skip?prefix-1:i-skip;
    const input=inputs[Math.min(k,inputs.length-1)];
    n.tick(input);
    const t=n.t,[,lamp,ear]=n.C;
    if(observe)observe(n,t,i);
    if(t<depart/hz-.25)continue;
    for(const e of n.told)if(keys.includes(e.type))change.push([t,e.type,e.who??e.hide??e.what]);
    if(ear.heardAt===t&&heard===undefined)heard=[t,ear.heardHide];
    if(n.told.some(q=>q.type==='hide'))hide.push([t,ear.heardAt===t&&ear.heardHide===5,lamp.sees,lamp.knowsHide]);
    for(let j=0;j<3;j++){
      const c=n.C[j];
      if(c.awake&&c.dP<min[j]){
        min[j]=c.dP;first[j]=[t,fixed(c.dP),...n.posOf(c).map(fixed)];
      }
    }
    if(!lamp.awake)continue;
    const [x,z]=n.posOf(lamp),staff=x>=42&&x<=50&&z<=10&&z>=0;
    const room=nav.rooms[nav.room[lamp.node]].id;
    if(staff!==was||prior!==room){
      if(staff||was||room==='staff'||prior==='staff')doors.push([t,room,staff,fixed(x),fixed(z),lamp.mode]);
      was=staff;prior=room;
    }
    if(x>40&&x<52&&z<12)route.push([t,fixed(x),fixed(z),lamp.mode,lamp.sees]);
  }
  return {end:n.t,why:n.done?n.result.reason:null,change,heard,first,hide,doors,route};
}
export function sample(pace,drop,dark=false){
  return sketch({pace,drop,dark,leave:null,watch:45*hz});
}
export function grid(start,stop,step=1,dark=false){
  const modes=['run','sneak'].flatMap(pace=>[false,true].map(drop=>sample(pace,drop,dark)));
  const a=[];
  for(let t=start;t<=stop;t+=step){
    const f=modes.map(({inputs,cfg})=>{
      const r=play(inputs,cfg.seed,t*hz,t+27);
      return {end:r.why?r.end:null,who:r.change.filter(q=>q[1]==='caught').at(-1)?.[2]??null,
        hide:r.hide[0]?.slice(0,4)??null,heard:r.heard??null,near:r.first[2]??null,
        lamp:r.first[1]??null,doors:r.doors};
    });
    a.push([t,...f]);
  }
  return a;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,x,y,z,opt]=process.argv.slice(2);
  if(mode==='grid'){
    const a=grid(+x,+y,+z,opt==='dark');console.log(hash(a),a.length);
    for(const [t,...list] of a){
      const end=list.map(r=>r.end);
      if(new Set(end).size>1||list.some(r=>r.doors.length))console.log(t,JSON.stringify(list.map(q=>[q.end,q.hide?.[1],q.heard?.[0],q.near?.[1],q.lamp?.[1],q.doors.length])));
    }
  }else if(mode==='scout'){
    for(const pace of ['run','sneak'])for(const drop of [false,true]){
      const {cfg,inputs,at,events}=sample(pace,drop);
      const {route,...r}=play(inputs,cfg.seed,1050,719);
      console.log(pace,drop,hash(inputs),JSON.stringify(at),JSON.stringify(events),JSON.stringify(r),'near staff',route.length);
    }
  }else if(mode==='view'){
    const {cfg,inputs}=sample(x,y==='throw',opt==='dark');
    const {route,...r}=play(inputs,cfg.seed,+z*hz,719);
    console.log(JSON.stringify(r));for(const q of route)console.log(...q);
  }else throw Error('scout, grid, or view');
}
