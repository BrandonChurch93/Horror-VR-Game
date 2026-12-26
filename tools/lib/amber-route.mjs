// R714. From the office with the sticks. No position feedback or
// steering by an actor. A timed head dip at the grip, no head yaw.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {map,nav,rules,hz,per,hash} from './listener-walk.mjs';
import {first} from './lamp-restart-route.mjs';
import {tape} from './court-crate.mjs';
import {loadingBay,markPackets} from './trolley-pass-play.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual;
const H=map.hides[1],T=map.moments.find(m=>m.code==='T5');
const edge=JSON.parse(read('data/rooms.json')).dock.own_things.find(x=>x.code===H.code).grip;
const origin=map.doors.find(d=>d.code==='D20'),angle=Math.atan2(map.start.x-origin.x,map.start.y-origin.y);
const rate=XR.turn.smooth*Math.PI/(180*hz),turn=Math.round(Math.PI/(2*rate));
const rest=[-.2,1.21,-.24],down=rest.map((x,i)=>i===1?x+rules.hand.crouch-rules.hand.eye:x);
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const seed=7,order=['dark','light'];
export function route(mode,{night=seed,leave=3300,until=4051,marks=[]}={}){
  assert(order.includes(mode));
  eq([T.x,T.y,T.who,H.code,H.obj,nav.hides[1].node,H.look,H.eye,H.roof,edge,turn,per],
     [7.4,4,'lamp','H2','van',1051,[9.8,4.95],.3,.5,[3.8,.5,6],60,15]);
  const {send,to,pull,...p}=tape(night);
  const n=Math.ceil(angle/rate);
  send(n,'north',{stick:angle/(n*rate)});
  const steps=first.meta.plan.moves.filter(([,b])=>b<=1590);
  eq([steps.length,steps.at(-1)[1]],[37,1590]);
  for(const [a,b,x,z,pace] of steps){
    eq(pace,'walk');send(b-a,b===1590?'lane':'',{axes:[x,z]});
  }
  send(10,'back',{axes:[0,1]});
  send(99,'crate',{axes:[-1,0]});
  send(1,'check',{trigger:true});send(60,'empty');
  send(1,'off',{trigger:true});send(60,'unlit');
  send(117,'east',{axes:[1,0]});send(turn,'west',{stick:-1});
  send(14,'corner',{axes:[-1,0]});
  to(leave,'wait');
  send(1,'dash',{axes:[-1,0],click:true,trigger:mode==='light'});
  send(36,'end',{axes:[-1,0]});
  send(54,'sill',{axes:[0,-1]});
  send(30,'turn',{stick:1});
  // The last half turn is made on the right stick as the free left
  // hand comes down. Compute the grip from the end of the fixed dash.
  const grip=[0,edge[1],edge[2]-(T.y+37*rules.player.run/hz)],from=p.rows.length;
  for(let j=1;j<=6;j++)send(5,j===6?'reach':'',{grip:blend(rest,grip,j/6),pitch:-7*j,stick:1});
  send(1,'take',{grip,grab:true,pitch:-42});send(1,'release',{grip,pitch:-42});
  for(let j=1;j<=6;j++)send(4,j===6?'level':'',{grip:blend(grip,down,j/6),pitch:-42+7*j});
  to(until,'stop',{grip:down});
  for(let i=from;i<p.rows.length;i++)
    p.rows[i].head[1]=Math.fround(rules.hand.eye+(rules.hand.crouch-rules.hand.eye)*Math.min(1,(i-from+1)/6));
  return markPackets({...p,commands:hash(p.rows),cover:H.code,opts:{leave,until},watchRail:true},marks);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  for(const mode of order){
    const p=route(mode),v=loadingBay(api,p);
    console.log(mode,p.commands,p.labels,v.summary.changes,v.events.filter(e=>e.step>2000));
    for(const f of v.frames.filter(f=>['crate','corner','sill','reach','take','level','stop'].includes(f.label)))
      console.log(f.label,f.k,f.x.toFixed(4),f.z.toFixed(4),f.yaw.toFixed(3),f.phase,f.torch,f.prompt);
    const r=n=>typeof n==='number'?+n.toFixed(3):n;
    for(const q of v.beats.filter((t,i)=>t.step>=3270&&(t.step<3660||t.step%60===0))){
      const a=q.actors[1];
      console.log(q.step,q.phase,q.flash,+a.sees,a.mode,a.knows,...[...a.at,a.direct,a.path,...q.guard].map(r));
    }
  }
}
