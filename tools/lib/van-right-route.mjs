// R494. Two matched runs, separate from R493's unturned sprint. Coordinates
// below are IWER floor poses of the tracked devices, never world/AI writes.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {hz,per,hash} from './listener-walk.mjs';
import {schedule} from './van-xr-route.mjs';
import {breakerGame,vanProposal} from './comfort-release.mjs';

const eq=assert.deepEqual,copy=structuredClone,F=Math.fround;
export const versions={'right-old':breakerGame,'right-new':vanProposal};
export const samples=[3582,3627,3882,4167]; // also observed with the original downward head
export const search=Array.from({length:40},(_,i)=>3582+per*i);
export const exitHandle=[4.15,.15,4.8];
// Keep both original files pinned even after the checkout moves on.
export const controlFiles={
  'src/xr/hide.js':'9bdf1561f142d364209db8952bc2482d177d1fbb54a4da7ae8083781552891e0',
  'src/xr/numbers.js':'2d76fbc61bdaad4ce1f3a3da7e5e03af5ef4453a6fe156ec83ffa936e8e5f905'
};
export const changed={
  'src/xr/hide.js':'568341841b5818eb9cd15238d7953df274ef84b4d04b2927a90fde638608dd9c',
  'src/xr/numbers.js':'33fa5c9b8fc44d8538c12fb794b44b5c0080fd981dc2b9746df1aae796fb3055'
};
const flat=v=>v*v*(3-2*v);
const quaternion=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch,yaw,0,'YXZ')).toArray().map(F);
const mix=(a,b,t)=>a.map((q,i)=>F(q+(b[i]-q)*t));

export function right(name){
  assert(Object.hasOwn(versions,name));
  const original=schedule('sprint'),{timeline,payload}=copy(original),{rows}=payload;
  eq([hz,per,timeline.length,timeline[243].k,timeline.at(-1).k],[60,15,302,3477,4335]);
  const base=copy(rows.at(-1)),height=base.head[1];
  eq([height,base.left.rot],[F(1.07),[0,0,0,1]]);
  // Preserve the actual squeeze, release AND first entering packet. The
  // rig's usual reorientation takes place before this voluntary head turn.
  for(const [i,{k,label}] of timeline.entries())if(k>3477){
    eq(label,'wait');
    const t=1-flat(Math.min(1,(k-3477)/(3552-3477)));
    rows[i].head=[0,height,0,...quaternion(t*Math.PI/2,-t*48*Math.PI/180)];
  }
  eq(rows.slice(0,244),original.payload.rows.slice(0,244));
  const strip=({head,...r})=>({...r,position:head.slice(0,3)});
  eq(rows.map(strip),original.payload.rows.map(strip));
  // Retain the intermediate positions of the grip board too, including
  // those that R493 measured without taking photographs. No split inputs.
  const wanted=new Set([...original.payload.marks,...search,3567,4365,4380,4395,4425,4440,
    4470,4495,4500,4501,4515,4516,4545,4560,4561,4570,4579,4590]);
  for(const r of timeline)if(r.label==='reach')wanted.add(r.k);
  function append(label,n,edit){
    const row=copy(rows.at(-1));row.n=n;edit?.(row);
    rows.push(row);timeline.push({label,k:timeline.at(-1).k+n});
  }
  // AFTER the last comparison time, lean 16 cm toward the sill and down
  // 12, 18, then 24 cm. Come back in the same hide. Do not use reset.
  function shift(to,count){
    const from=rows.at(-1).head.slice(0,3);
    for(let i=1;i<=count;i++)append('lean',5,r=>r.head.splice(0,3,...mix(from,to,i/count)));
  }
  shift([0,height-.12,-.16],6);shift([0,height-.18,-.16],3);
  shift([0,height-.24,-.16],3);shift([0,height,0],6);append('centre',15);
  eq(timeline.at(-1).k,4440);eq(rows.at(-1).head.slice(0,3),base.head.slice(0,3));
  // Look back to the interior handle and move only the free left glove.
  // The tracked ray, not its grip centre, is the IWER position. Convert
  // via the -180 degree rig, 0.30 m eye and the original controller offset.
  const {offset}=JSON.parse(read('tools/lib/dock-throw-inputs.json'));
  const d=exitHandle.map((v,j)=>v-[3.8,.3,4.95][j]);
  const reach=[-d[0],height+d[1],-d[2]].map((v,j)=>v-offset[j]);
  const yaw=Math.atan2(d[0],d[2]),pitch=Math.atan2(d[1],Math.hypot(d[0],d[2]));
  for(let i=1;i<=12;i++)append('find exit',5,r=>{
    const t=flat(i/12);
    r.head.splice(3,4,...quaternion(yaw*t,pitch*t));
    r.left.pos=mix(base.left.pos,reach,t);
  });
  append('squeeze',1,r=>r.left.buttons[1]=1);
  append('release',1,r=>r.left.buttons[1]=0);
  for(const n of [13,1,14,15,15,1,9,9,11])append('rest',n);
  eq(timeline.at(-1).k,4590);
  payload.marks=[...wanted].sort((a,b)=>a-b);
  payload.handsAndFloor=true;
  for(const [i,w] of timeline.entries()){
    w.sample=wanted.has(w.k);const r=rows[i];
    if(i<302)continue;
    eq([r.right,r.left.axes,r.left.rot],[base.right,base.left.axes,base.left.rot]);
    const buttons=copy(base.left.buttons);buttons[1]=+(w.k===4501);
    eq(r.left.buttons,buttons);
    assert([...r.head,...r.left.pos].every(v=>Number.isFinite(v)&&v===F(v)));
  }
  eq(timeline.filter(r=>r.sample).map(r=>r.k),payload.marks);
  eq(original.commands,hash(original.payload.rows));assert.notEqual(hash(rows),original.commands);
  return {name,tape:original.tape,commands:hash(rows),timeline,payload};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [a,b]=Object.keys(versions).map(right);eq(a.payload,b.payload);eq(a.timeline,b.timeline);
  console.log(JSON.stringify({scope:'input only',tape:a.tape,commands:a.commands,rows:a.timeline.length,
    shots:a.payload.marks.length,nominalSearchSamples:search.length,after:a.timeline.at(-1).k}));
}
