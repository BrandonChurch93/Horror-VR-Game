// R600 offline: the court-crate visit, then, hidden in H14, the knees bend
// and the head leans a little forward to see out. Headset and controller
// packets only; nothing is placed, turned or pressed.
// node tools/lib/passage-lean.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {route as crate,run} from './court-crate.mjs';
import {engine} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';
const f=Math.fround,eq=assert.deepEqual;
// Tracked metres: the headset sinks drop and goes lean forward (-z), both
// under the 0.2 where a hiding spot starts to darken; the two controllers
// go with it. parts: the body steps of each packet of the ramp, which
// starts at from, the end of the tested idle wait.
export const drop=.19,lean=.185,from=10455,parts=[10,10,10,10,10,10];
function ease(t){return t*t*(3-2*t);}
function moved(row,n,t){
  const q=structuredClone(row),y=drop*t,z=lean*t;
  q.n=n;q.head[1]=f(row.head[1]-y);q.head[2]=f(row.head[2]-z);
  for(const k of ['left','right']){q[k].pos[1]=f(row[k].pos[1]-y);q[k].pos[2]=f(row[k].pos[2]-z);}
  return q;
}
export function route(){
  const base=crate(),{rows,timeline,labels}=base;
  const cut=timeline.map(function(r){return r.label;}).indexOf('east'),all=parts.reduce(function(a,b){return a+b;},0);
  eq([timeline[cut].k,labels.east,rows[cut+1].n,all,timeline[cut+1].label],[from,from,all,all,'']);
  const out=rows.slice(0,cut+1),line=timeline.slice(0,cut+1),names={...labels};
  let k=from;
  function add(q,label){k+=q.n;line.push({i:out.length,k,label});out.push(q);if(label)names[label]=k;}
  parts.forEach(function(n,j){add(moved(rows[cut+1],n,ease((j+1)/parts.length)),j?'':'patrol');});
  for(const r of timeline.slice(cut+2))add(moved(rows[r.i],rows[r.i].n,1),r.label);
  eq([k,out.length,names.patrol],[timeline.at(-1).k,rows.length+parts.length-1,from+parts[0]]);
  for(const name of Object.keys(labels))eq(names[name],labels[name]);
  return {...base,rows:out,timeline:line,labels:names,commands:hash(out),crate:base.commands,lean:{drop,lean,from,to:from+all,cut}};
}
export {run};
// Compare with the centred visit using the game's actual first-hidden
// turn, not the old rehearsal's earlier turn during entry.
export async function check(){
  const plan=route(),{api}=await engine(),v=run(api,plan),{summary:s,beats,steps}=v;
  const centre=run(api,crate());
  eq([s.steps,s.t,s.result,s.tape],[11205,186.5,null,plan.commands]);
  eq({...s,tape:plan.crate,rules:centre.summary.rules},centre.summary);
  eq(steps,centre.steps);
  // The unlit torch moves with the right hand. Compare the exact height
  // change from the packet in force at each callback, not a height band.
  let changed=0;
  for(const [i,b] of beats.entries()){
    const ref=centre.beats[i];
    // The rules read human() before the next body step. An exact
    // boundary therefore still reports the packet that just ended.
    if(b.step<=from){eq(b,ref);continue;}
    const j=plan.timeline.findIndex(q=>q.k>=b.step),q=plan.rows[j];
    const dh=q.right.pos[1]-plan.rows[plan.lean.cut].right.pos[1];
    eq(b.input.fh,ref.input.fh+dh);assert(dh<0);
    eq({...b,input:{...b.input,fh:ref.input.fh}},ref);changed++;
  }
  eq([s.body,s.rules,changed,centre.summary.rules],['1f5eeb70a7121cbeb13c784b1ffdfb3319748f12aecf05f70f5e2fc86033acca',
    '05529cc0a9fa47f56623e7e255e6727c3a00530edc9d92d037c08dbd8a2aa61a',49,
    '128a7c51c9a974dd76c57432fac400f0a448970300bbf3397f4327cc9277c7f9']);
  return {s,labels:plan.labels,lean:plan.lean,rows:plan.rows.length};
}
if(import.meta.url===pathToFileURL(process.argv[1]||'/').href){
  console.log('Passage lean verified',JSON.stringify(await check()));
}
