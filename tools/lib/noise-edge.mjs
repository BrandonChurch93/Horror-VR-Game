// QA 8. Bracket the *first pulse* at the actual configured radius.
// Separate nights, not a moved creature or an edited range. Window
// selection uses a still player only, never the test action's result.
// node tools/lib/noise-edge.mjs GAME PAIRS out/work/EDGE.json find|check [FIRST.json]
// Optional second cohort: carry over every window that already exists.
// Search only for missing sides, in disjoint nights with the same route,
// radius, margin, unmasked patrol, and independent quiet control.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {digest,sha} from './locker-night.mjs';
import {lab,name,player,plan,calibrate,distance,origin} from './noise-route.mjs';
import {patrol,clean,paired} from './noise-hearing.mjs';
const [dir,study,out,op,first]=process.argv.slice(2),eq=assert.deepEqual;
eq(dirname(resolve(out)),resolve('out/work'));assert(['find','check'].includes(op));
const raw=read(study),source=JSON.parse(raw),m=await lab(dir),{rules,sim}=m.data;
eq(source.pin,m.pin);eq(source.rows.map(r=>r.f),m.cases);
const saved=op==='check'?JSON.parse(read(out)):null;
const {dt,listener:li,wakes}=rules,margin=li.patrol*dt,cohort=384;
const old=first?JSON.parse(read(first)):null,limit=old?4*cohort:cohort;
const prefix={pin:m.pin,pairs:sha(raw),margin,limit},result=[];
if(old){
  const {result:tested,missing,...meta}=old;
  eq(meta,{pin:m.pin,pairs:prefix.pairs,margin,limit:cohort});
  eq(tested.map(t=>t.name),m.cases.map(name));
  eq(missing,tested.filter(t=>t.ends.includes(null)).map(t=>t.name));
  assert(missing.length);
  Object.assign(prefix,{first:sha(read(first)),additional:[cohort+1,limit]});
}
function survey(r,cal,previous){
  if(previous&&!previous.ends.includes(null))return previous.search;
  const {f}=r,a=player(m,f,1);a.reach(r);
  const walk=a.s.inputs,still=walk.at(-1);
  const {windows,nearest}=previous?structuredClone(previous.search):{windows:[null,null],nearest:[null,null]};
  eq([still.pace,still.bumps,still.throws,still.lures],['still',[],[],[]]);
  let checked=0,eligible=0;
  for(let seed=previous?cohort+1:1;seed<=limit;seed++){
    const n=sim.openNight(structuredClone(rules),null,seed,{tell:true});
    const c=n.C.find(a=>a.id==='listener');
    if(c.wakeAt!==wakes[0])continue;
    eligible++;
    while(!n.done&&n.step*dt<wakes[1]-dt){
      n.tick(walk[n.step]??still);
      if(!c.awake||!clean(n)||c.mode!=='patrol'||c.dP<=li.hearWalk+.5||
        n.t<=c.graceUntil+r.delay/m.hz||n.t<cal.time)continue;
      checked++;
      const d=sim.dist(c.node,cal.event.node),side=Number(d>f.radius),gap=Math.abs(d-f.radius);
      if(windows[side])continue;
      if(nearest[side]===null||gap<Math.abs(nearest[side]-f.radius))nearest[side]=d;
      if(gap>margin)continue;
      const chosen={seed,time:n.t+dt,before:patrol(c),d,eligible,checked};
      n.tick(still);
      if(!clean(n)||n.done||c.mode!=='patrol')continue;
      windows[side]=chosen;
      if(windows.every(Boolean))return {windows,nearest};
    }
  }
  return {windows,nearest};
}
function bracket(r,cal,w,side){
  if(!w)return null;
  const {f}=r,{before,d,time}=w;
  eq(Number(d>f.radius),side);assert(Math.abs(d-f.radius)<=margin);
  const a=paired(m,r,cal,w,true,false),q=paired(m,r,cal,w,false,false);
  eq(a.s.inputs.slice(0,-1),q.s.inputs.slice(0,-1));
  const {bumps,lures,throws,...same}=a.s.inputs.at(-1);
  eq(q.s.inputs.at(-1),{...same,bumps:[],lures:[],throws:[]});
  eq([bumps,lures,throws.map(o=>o.i)],[f.how==='knock'?[f.i]:[],f.how==='lure'?[f.i]:[],f.how==='throw'?[f.i]:[]]);
  eq([origin(a.b),a.b.steps],[origin(q.b),q.b.steps]);
  eq(a.n.sounds.filter(e=>!e.loud),q.n.sounds);
  eq(q.n.sounds.map(e=>[e.what,e.r,e.self]),f.how==='knock'?[['walk',li.hearWalk,true]]:[]);
  assert(before[4]-distance([r.p.x,r.p.z],r.p.end)>li.hearWalk);
  eq(a.events.map(e=>e.cue),source.rows.find(v=>name(v.f)===name(f)).route.cues);
  eq([q.c.mode,q.heard,q.events],['patrol',[],[]]);
  if(side===0){
    eq([a.c.mode,a.c.last,a.c.heardAt,a.heard.length],
      ['hunt',cal.event.node,f.how==='knock'?time:before[5],1]);
  }else eq([patrol(a.c),a.heard],[patrol(q.c),[]]);
  const stamp=t=>({steps:t.b.steps,callbacks:t.s.inputs.length,inputs:digest(t.s.inputs),
    end:patrol(t.c),heard:t.heard});
  return {w,signal:stamp(a),control:stamp(q)};
}
for(const [i,{f,cal}] of source.rows.entries()){
  const r=plan(m,f);eq(calibrate(m,r),cal);
  const previous=old?.result[i],search=saved?saved.result[i].search:survey(r,cal,previous);
  eq(search.windows.length,2);
  const ends=search.windows.map((w,side)=>bracket(r,cal,w,side));
  for(const [side,v] of ends.entries()){
    if(previous?.ends[side])eq(JSON.parse(JSON.stringify(v)),previous.ends[side]);
    else if(v)assert(v.w.seed>=(old?cohort+1:1)&&v.w.seed<=limit);
  }
  const row={name:name(f),r:f.radius,goal:cal.event.node,search,ends};
  if(saved)eq(JSON.parse(JSON.stringify(row)),saved.result[i]);
  result.push(row);
  console.log(row.name,f.radius,...ends.map(v=>v?[v.w.seed,v.w.time,v.w.d,v.signal.end[1]].join('/'):'no window'));
}
const missing=result.filter(v=>v.ends.includes(null)).map(v=>v.name);
const record={...prefix,result,missing};
if(saved)eq(JSON.parse(JSON.stringify(record)),saved);
else write(out,JSON.stringify(record)+'\n',{flag:'wx'});
const ends=result.flatMap(r=>r.ends.filter(Boolean));
const totals=ends.flatMap(v=>[v.signal,v.control]).reduce(([s,c],v)=>[s+v.steps,c+v.callbacks],[0,0]);
console.log('boundary pairs',ends.length,'totals',totals,'unbracketed',missing,'digest',digest(record));
m.pkg.site.clean();eq(missing,[]);
