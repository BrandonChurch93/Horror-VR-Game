// R601 offline: an ordinary walk from the office to stand outside the crate
// H14, square to its north boards, the lamp off; then the same body poses
// again with the lamp on. Headset and controller packets only: no entry.
// node tools/lib/crate-outside.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {tape,run,seed} from './court-crate.mjs';
import {engine} from './dock-throw-replay.mjs';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepEqual;
// [label, headset pitch in degrees]: full from 2 m back, closer and the
// floor shadow from 1 m back, near and the boards' foot from where the
// crate visit stands. The lit control of each is the label with On.
export const looks=[['full',-12],['closer',-20],['shadow',-50],['near',-30],['foot',-60]];
export function route(){
  const {send,to,pull,...p}=tape(seed),L=p.labels;
  const door=map.doors.find(function(q){return q.code==='D20';});
  const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y),rate=Math.PI/180*XR.turn.smooth/hz;
  eq([map.start.x,map.start.y,door.x,door.y,rules.player.walk,hz],[23,37.4,20,37.5,2,60]);
  let at=0;
  function look(pitch,label){
    for(const j of [1,2,3,4,5])send(3,'',{pitch:at+(pitch-at)*j/5});
    at=pitch;send(30,label,{pitch});
  }
  function walk(way){send(30,'',{axes:[0,way],pitch:at});}
  // As the crate visit: west along the wall, then a smooth turn to face it.
  send(204,'west',{axes:[0,-1]});send(60,'align',{stick:(yaw-Math.PI)/(60*rate)});
  // Three seconds standing: its two whole idle packets may go undrawn.
  send(180,'settle');
  walk(1);walk(1);look(-12,'full');
  walk(-1);look(-20,'closer');look(-50,'shadow');
  walk(-1);look(-30,'near');look(-60,'foot');
  send(1,'lit',{trigger:true,pitch:at});
  send(30,'footOn',{pitch:at});look(-30,'nearOn');
  walk(1);look(-50,'shadowOn');look(-20,'closerOn');
  walk(1);look(-12,'fullOn');
  const off=looks.map(function(q){return L[q[0]];}),on=looks.map(function(q){return L[q[0]+'On'];});
  return {...p,commands:hash(p.rows),stop:L.align,patrol:L.settle,off,on,marks:[...off,...on].sort(function(a,b){return a-b;})};
}
export {run};
// MEASURED offline at records af6e7736: body mm, degrees, lamp, per sample.
export const want={"tape":"b8941ecd87db7c819d13ab9da5a5be2deabadf9499cb8ab30253af7c9c0a3bcc","rows":75,"steps":1062,"t":17.5,"result":null,"uses":[],"changes":[],"events":0,"statue":["dormant"],"free":true,"lamp":"1100000000000000000000000000000000000000000001111111111111111111111111111","pressed":[2,4,47],"stop":266,"patrol":446,"marks":[551,626,671,746,791,822,867,942,987,1062],"seen":[["full",551,16204,35627,180,-12,false,"free"],["closer",626,16204,36627,180,-20,false,"free"],["shadow",671,16204,36627,180,-50,false,"free"],["near",746,16204,37627,180,-30,false,"free"],["foot",791,16204,37627,180,-60,false,"free"],["footOn",822,16204,37627,180,-60,true,"free"],["nearOn",867,16204,37627,180,-30,true,"free"],["shadowOn",942,16204,36627,180,-50,true,"free"],["closerOn",987,16204,36627,180,-20,true,"free"],["fullOn",1062,16204,35627,180,-12,true,"free"]],"digest":"9899d2250f41c3c1ec5646e2dab28599351a228d56926ee8a7dba00fb89e941f"};
export async function check(){
  const plan=route(),{api}=await engine(),v=run(api,plan),{frames,beats,summary:s}=v;
  const deg=function(a){return Math.round(a*18e4/Math.PI)/1e3;},mm=function(a){return Math.round(a*1e3);};
  const seen=frames.filter(function(q){return plan.marks.includes(q.k);})
    .map(function(q){return [q.label,q.k,mm(q.x),mm(q.z),deg(q.yaw),deg(q.pitch),q.torch,q.phase];});
  const pressed=plan.rows.flatMap(function(q,i){return [...q.left.buttons,...q.right.buttons].some(Boolean)?[i]:[];});
  const got={tape:plan.commands,rows:plan.rows.length,steps:s.steps,t:s.t,result:s.result,uses:s.uses,changes:s.changes,
    events:v.events.length,statue:[...new Set(beats.map(function(q){return q.mode;}))],
    free:frames.every(function(q){return q.phase==='free';}),lamp:frames.map(function(q){return +q.torch;}).join(''),
    pressed,stop:plan.stop,patrol:plan.patrol,marks:plan.marks,seen,digest:hash({s,steps:v.steps,beats})};
  eq(got,want);
  return got;
}
if(import.meta.url===pathToFileURL(process.argv[1]||'/').href){
  console.log('Crate outside verified',JSON.stringify(await check()));
}
