// R768. Play the existing routes to the coats unchanged, and walk
// from the same title screen to the WEST end for the reverse pass.
// No camera or stick motion is derived from the Listener's position.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {pathTo,hash,hz,per,rules,nav} from './listener-walk.mjs';
import {crossing,trials,seed} from './pamphlet-input.mjs';
import {outcome,name,cases} from './pamphlet-check.mjs';
import {prepare,run} from './tins-route.mjs';
import {tape} from './tins-input.mjs';
export {seed,trials};
const eq=assert.deepStrictEqual,origin=nav.noise[27];
const west=pathTo([35.6,34]),east=pathTo([33.5,34]);
eq([origin.code,origin.x,origin.y,hz,per,rules.hand.body],
   ['N28',34.55,34.5,60,15,.04]);
const offset=q=>new T.Vector3(...tape.offset).applyQuaternion(new T.Quaternion(...q));
eq([east.arrive,west.arrive],[417,480]);
eq(east.moves.slice(0,-1),west.moves.slice(0,-1));
eq(east.moves.at(-1),[324,417,1,0,'walk']);
eq(west.moves.at(-1),[324,480,1,0,'walk']);
export const plans=[...cases.map(p=>({...p,east:false})),
  ...cases.filter(p=>!p.reach&&['walk','sprint'].includes(p.key)).map(p=>({...p,east:true}))];
export const label=p=>(p.east?'east/':'west/')+name(p);
export const rel=(x,z)=>[(x-origin.x)*1000,(z-origin.y)*1000].map(v=>+v.toFixed(4));
const total=rows=>rows.slice(2).reduce((n,r)=>n+r.n,0);
export function route(p,hand){
  const {key,hit,look,reach}=p;
  if(!p.east)return crossing(key,hit,{look,reach,hand});
  assert(!reach&&['walk','sprint'].includes(key));
  // Reflect a recording with the opposite lateral glove offset.
  // Keep both anatomical hands on their own sides of the body.
  const a=crossing(key,hit,{look,hand:hand==='left'?'right':'left'});
  const {go,brake}=a.mark,rows=a.rows.slice(0,6);
  eq(total(rows),63);
  const reflect=q=>[q[0],-q[1],-q[2],q[3]];
  const rest=turn(structuredClone(a.rows[6]));rest.left.axes.fill(0);
  function send(n,x=0,z=0){
    const r=structuredClone(rest);r.n=n;r.left.axes[2]=x;r.left.axes[3]=z;rows.push(r);
  }
  for(const [u,v,x,z] of east.moves)for(let k=u;k<v;k++)send(1,.9*x,.9*z);
  const mark={at:total(rows),go,brake};eq(mark.at,480);
  for(let i=0;i<(hit?4:3);i++)send(1,0,.44);
  let k=63;
  const swing=a.rows.slice(6).filter(r=>{const start=k;k+=r.n;return start>=go-72&&start<brake;});
  eq(swing.length,72+brake-go);assert(swing.every(r=>r.n===1));
  function turn(r){
    r.head.splice(3,4,...reflect(r.head.slice(3)));
    for(const side of [r.left,r.right]){
      const grip=new T.Vector3(...side.pos).add(offset(side.rot));
      grip.x*=-1;side.rot=reflect(side.rot);side.pos=grip.sub(offset(side.rot)).toArray();
    }
    r.left.axes[2]*=-1;return r;
  }
  const wait=turn(structuredClone(a.rows[6+west.arrive+(hit?4:3)]));
  eq(Math.hypot(...wait.left.axes),0);
  for(let n=go-72-total(rows);n>0;n-=30)rows.push({...wait,n:Math.min(n,30)});
  eq(total(rows),go-72);
  rows.push(...swing.map(turn));eq(total(rows),brake);
  // Hold at the bench. Do not splice in the westbound hide input.
  for(let i=0;i<24;i++){
    const r=structuredClone(rows.at(-1));r.left.axes.fill(0);r.left.buttons[3]=0;rows.push(r);
  }
  mark.end=total(rows);return {mark,rows};
}
export function readout(r,p){
  if(!p.east)return outcome(r,p);
  const {hit,key,look}=p,{start,run:fast}=trials[key];
  const knocks=r.beats.flatMap(v=>v.sounds.filter(e=>e.what==='knocked').map(e=>[v.step,e.thing,e.kind,e.x,e.z]));
  const k=start+(fast?15:30);
  eq(knocks,hit?[[k,'N28','clatter',34.55,34.5]]:[]);
  eq(r.beats.flatMap(v=>v.told.filter(e=>e.type==='bump').map(e=>[v.step,e.what])),hit?[[k,'N28']]:[]);
  eq([r.steps,r.grabs,r.throws,r.changes,r.uses,r.result],[start+(fast?48:96)+24,[],[],[],[],null]);
  const hunt=r.beats.find(v=>v.mode==='hunt');
  return {key,hit,look,hand:r.hand,steps:r.steps,frames:r.frames,events:r.rules,
    hunt:hunt?.step??null,target:hunt?.target??null,bump:hit?k:null,seal:hash(r)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare('N29',true),hand='left';
  for(const p of plans.filter(p=>p.east)){
    const {rows,mark}=route(p,hand),samples=[],circle=[];
    const r=await run(pool,rows,{hand,seed,each({b,body}){
      const d=Math.hypot(b.x-origin.x,b.z-origin.y);
      if(d<=body.makers[27].knock)circle.push(b.steps);
      if([mark.at,mark.go,mark.go+(trials[p.key].run?15:30),mark.brake].includes(b.steps))
        samples.push([b.steps,...rel(b.x,b.z)]);
    }});
    const v=readout(r,p);
    console.log(label(p),v.hunt,v.target,v.bump,JSON.stringify(samples),circle.join(','),v.seal);
  }
}
