// R626. Input only, appended to after-cover-route.mjs tape('run',{watch:960,wait:300})
// (531 packets, last step 21477, standing at the J1 lever, facing east, J1 fixed).
// From there: still at the lever, a walk west to the stand of J6 in the Armour hall,
// its four keys by the tip of the open left hand's first finger, still until the
// third fault has broken, a walk through Sculpture to the stand of J11 in the
// Security office, its restart button by the same finger, then still to the end.
// Each leg is a smooth right stick turn to face a map point and the left stick
// straight ahead. Nothing here reads the night: the body's [x, z, yaw] at the start
// of each stage is a pinned MEASURED value of the replay of these same packets.
// Every packet of the base is the base's own object.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,rules} from './listener-walk.mjs';
import {tape} from './after-cover-route.mjs';

const eq=assert.deepStrictEqual,f=Math.fround,rad=Math.PI/180;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const base='b6e6d3c9f457caafbc827ab11d5b35d29c2f9a63ec2dad663619af9d3209fbea';
export const from=21477;
// commands of the whole tape with every default below (the unmounted control path)
export const pinned='6c25016a9852fab23719b2b04e8119c2904c8f4238e068a1c38456292ad5f94c';
// MEASURED body [x, z, yaw] on the replay, at the step named
export const at={
  lever:[59.07919871987843,2.619560583423268,10.995574287603867],     // 21477, and still there at 22275
  panel:[0.9666665982427372,23.299999915287483,7.853986413269893],    // 25098 to 30636
  office:[25.4077437850238,36.748736892585775,11.15726270559262],     // 31898, before the turn to the recorder
  recorder:[25.4077437850238,36.748736892585775,12.566370614788882]   // 31982, facing north
};
export const leaveLever=22275;   // step (371.25 s): the Lamplighter is then going east through the corridor
export const leavePanel=30636;   // step (510.6 s): the third fault broke at step 30630
// Map points [x, z]: Plant, D9, staff room, D4, the corridor west, D10, the lane
// between cannon and horse, the stand of J6.
export const west=[[58.25,3.05],[50.45,5],[49.55,5],[49.05,6.25],[46.55,8.55],[46,9.55],[46,10.45],[44.5,11.5],
  [8.5,11.5],[8.5,13.6],[8.5,18.4],[5.9,18.4],[5.9,23.3],[0.95,23.3]];
// Armour hall south, D15, between the plinths of Sculpture, D20, the stand of J11.
export const east=[[6.6,24],[8.5,29],[8.5,31],[11.2,34],[14.4,36.2],[18.8,37.5],[20.8,37.5],[25.4,36.75]];
// Faces [x, y, z] in the world, in the order pressed, and the way each looks out.
// These are the ones the unmounted replay poses (J6 and J11 'real': false).
export const keyFaces=[[.35,1.24,23.34],[.35,1.24,23.26],[.35,1.16,23.34],[.35,1.16,23.26]];
export const keyOut=[1,0,0];
export const buttonFace=[25.4,1.22,36.4];
export const buttonOut=[0,0,1];
const rest=[-.2,1.21,-.24];     // the left hand's grip at rest, rig space

// faces, out: the four keys of J6; button, buttonLooks: the restart button of J11.
// depth: m past a face; off: m in front of it between presses.
export function dawn({faces=keyFaces,out=keyOut,button=buttonFace,buttonLooks=buttonOut,depth=.012,off=.03}={}){
  const p=tape('run',{watch:960,wait:300}),last=p.rows.at(-1),R0=[...last.left.pos],g=XR.fix.tipGlove;
  eq([p.commands,hash(p.rows),p.rows.length,p.opts.until,p.timeline.at(-1).k],[base,base,531,from,from]);
  eq([hz,rules.player.walk,rules.hand.eye,XR.turn.mode,XR.turn.smooth,g,XR.fix.in,XR.fix.through],
    [60,2,1.62,'smooth',90,[.021,.032,-.11],.006,.12]);
  eq([last.head[1],last.left.rot,last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],
    [f(1.62),[0,0,0,1],Array(7).fill(0),Array(7).fill(0),[null,null,0,0],0]);
  assert(faces.length===4&&[...faces,button,out,buttonLooks].every(v=>v.length===3&&v.every(Number.isFinite)));
  assert(depth>XR.fix.in&&depth<XR.fix.through&&off>0);
  const rows=[...p.rows],timeline=[...p.timeline],labels={...p.labels};
  let k=from,grip=rest;
  const send=(n,label,{axes=[0,0],turn=0}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.pos=R0.map((v,i)=>f(v+grip[i]-rest[i])||0);
    q.left.axes.splice(2,2,...axes.map(f));q.right.axes[2]=f(turn);
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  // a walk along map points from a measured [x, z, yaw]
  const walk=(way,start,tag)=>{
    const speed=rules.player.walk/hz,per=XR.turn.smooth/hz;let [x,z,yaw]=start;
    for(const [j,[wx,wz]] of way.entries()){
      const dx=wx-x,dz=wz-z,n=Math.round(Math.hypot(dx,dz)/speed);
      let deg=((Math.atan2(-dx,-dz)/rad-yaw/rad)%360+540)%360-180;const side=Math.sign(deg)||1;deg=Math.abs(deg);
      let full=Math.floor(deg/per),part=f(deg/per-full);
      if(part<.16&&full>0){full--;part=f((part+1)/2);many(1,'',{turn:-side*part});yaw+=side*part*per*rad;}
      else if(part<.16)part=0;
      if(full)many(full,'',{turn:-side});if(part)many(1,'',{turn:-side*part});yaw+=side*(full+part)*per*rad;
      many(6,tag+'Ready'+j);
      x+=-Math.sin(yaw)*speed*n;z+=-Math.cos(yaw)*speed*n;
      many(n,tag+'Leg'+j,{axes:[0,-1]});
    }
    many(6,tag+'End');
  };
  // the finger's tip to each face in turn, from a measured [x, z, yaw]
  const press=(list,looks,[x,z,yaw],hold,tag)=>{
    const fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];
    const hand=([wx,wy,wz])=>[(wx-x)*rt[0]+(wz-z)*rt[1]-g[0],wy-g[1],-((wx-x)*fw[0]+(wz-z)*fw[1])-g[2]];
    let here=rest;
    const go=(to,[m,each],label)=>{for(let j=1;j<=m;j++){grip=mix(here,to,j/m);send(each,j===m?label:'');}here=to;};
    for(const [i,face] of list.entries()){
      const near=hand(face.map((v,c)=>v+looks[c]*off)),inn=hand(face.map((v,c)=>v-looks[c]*depth));
      go(near,i?[4,3]:[6,5],tag+'Near'+i);go(inn,[2,3],tag+'In'+i);grip=inn;many(hold,tag+'Held'+i);
      go(near,[2,3],tag+'Out'+i);
    }
    go(rest,[6,5],tag+'HandHome');grip=rest;
  };
  many(leaveLever-k,'leftLever');
  walk(west,at.lever,'west');
  eq(k,25104);
  press(faces,out,at.panel,75,'key');
  eq(k,25548);
  many(leavePanel-k,'leftPanel');
  walk(east,at.panel,'east');
  eq(k,31898);
  // the short way round to face north, at the recorder
  {
    const per=XR.turn.smooth/hz;let d=((0-at.office[2]/rad)%360+540)%360-180;const side=Math.sign(d)||1;d=Math.abs(d);
    const full=Math.floor(d/per),part=f(d/per-full);
    if(full)many(full,'',{turn:-side});if(part>=.16)send(1,'',{turn:-side*part});
    many(30,'facedRecorder');
  }
  eq(k,31982);
  press([button],buttonLooks,at.recorder,540,'button');
  eq(k,32594);
  many(10620,'dawn');
  for(const [i,q] of p.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,p.rows.length),p.timeline);
  const commands=hash(rows);
  if(faces===keyFaces&&out===keyOut&&button===buttonFace&&buttonLooks===buttonOut&&depth===.012&&off===.03)eq(commands,pinned);
  return {...p,rows,timeline,labels,commands,base:p.commands,faces,button,opts:{...p.opts,until:k}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=dawn();
  console.log(JSON.stringify({commands:p.commands,rows:p.rows.length,until:p.opts.until,
    labels:Object.fromEntries(Object.entries(p.labels).filter(([,k])=>k>from))}));
}
