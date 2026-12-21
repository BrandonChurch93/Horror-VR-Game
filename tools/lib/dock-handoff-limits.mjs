// R441 adversarial checks. Local copies of the warning setting only, no
// game patches. The real controller trip remains the only input to the body.
import assert from 'node:assert/strict';
import {engine} from './dock-throw-replay.mjs';
import {hash,sim,rules,world} from './listener-walk.mjs';
import {routes,follow} from './dock-handoff.mjs';
import {check} from './dock-handoff-test.mjs';

const eq=assert.deepEqual;
const who='listener',sting=s=>s.what==='sting'&&s.who===who;
const hunt=s=>s.what==='hunt starts'&&s.who===who;
const notice=e=>e.type==='sting'&&e.who===who;
const index=v=>v.beats.findIndex(b=>b.witness.player);

// At selection the guard has moved, the Listener has not. These two
// graph links don't touch. Walk all four ways between their endpoints.
function selection(v){
  const i=index(v),c=v.state[i-1].actors[2],p=v.state[i].guard;
  const {IP,IX,WT}=world;
  const dst=sim.nextHop(c.node,c.tgt);
  eq([c.node,dst,p.node,p.hop[0]],[618,617,1486,1576]);
  const edges=[];
  for(let j=IP[c.node];j<IP[c.node+1];j++)if(IX[j]===dst)edges.push(WT[j]);
  eq(edges.length,1);assert(c.budget>0&&c.budget<edges[0]);
  const a=[[c.node,c.budget],[dst,edges[0]-c.budget]];
  const b=[[p.node,p.hop[2]],[p.hop[0],p.hop[1]-p.hop[2]]];
  const lengths=a.flatMap(([n,x])=>b.map(([m,y])=>x+y+sim.dist(n,m)));
  const d=Math.min(...lengths);
  assert(d>Math.hypot(c.px-p.px,c.py-p.py));
  assert(d>c.dP&&d>v.state[i].actors[2].dP&&d<rules.listener.hearRun);
  eq(d,15.623187093882319);
  return d;
}
const lab=await engine(),rows=routes().sprint;
const v=follow(lab,rows),i=index(v),d=selection(v);
eq([v.beats[i].witness.t,rules.sting],[55.5,30]);
check('sprint',v);

const rejected=[];
for(const [name,change] of [
  ['absent sting',q=>{q.sounds=q.sounds.filter(s=>!sting(s));}],
  ['absent start',q=>{q.sounds=q.sounds.filter(s=>!hunt(s));}],
  ['absent event',q=>{q.events=q.events.filter(s=>s.type!=='hunt');}],
  ['absent sting notice',q=>{q.events=q.events.filter(e=>!notice(e));}],
  ['reordered notices',q=>{q.events.reverse();}],
  ['repeat sting notice',(q,w)=>w.beats[i+1].events.push(q.events.find(notice))],
  ['repeated on another step',(q,w)=>w.beats[i+1].sounds.push(q.sounds.find(sting))],
  ['one step late',(q,w)=>{w.beats[i+1].sounds.push(q.sounds.find(hunt));q.sounds=q.sounds.filter(s=>!hunt(s));}],
  ['double count',(_,w)=>w.result.chases[2]++],
  ['reset episode',(_,w)=>{w.state[i].ep.t0=55.50;}],
  ['scripted awareness',(_,w)=>{w.state[i].brain.sting[2]=59.5;}],
  ['different target',(_,w)=>w.state[i].actors[2].last++],
  ['different memory',(_,w)=>{w.state[i+1].actors[2].heardAt-=rules.dt;}],
  ['music displaced',q=>q.sounds.find(s=>s.what==='music').near[0].far++],
  ['earlier catch',(_,w)=>{w.result.catchWhile='getting in';}],
  ['moved guard',q=>{q.witness.guard[0]+=.001;}],
  ['dropped controller command',(_,w)=>{w.commands=hash(rows.slice(1));}]
]){
  const w=structuredClone(v);change(w.beats[i],w);
  assert.throws(()=>check('sprint',w),{name:'AssertionError'},name);
  rejected.push(name);
}
console.log(JSON.stringify({rejected}));
const clean=b=>b.map(q=>({...q,sounds:q.sounds.filter(s=>!sting(s)),events:q.events.filter(e=>!notice(e))}));
for(const radius of [0,d-1e-6,d,d+1e-6,rules.sting]){
  const a=follow(lab,rows,radius),b=a.beats;
  eq(a.commands,v.commands);eq(a.inputs,v.inputs);eq(a.track,v.track);
  eq(hash(a.state),hash(v.state));
  eq(hash(clean(b)),hash(clean(v.beats)));
  const times=f=>b.flatMap(t=>t.sounds.filter(f).map(()=>t.witness.t));
  eq(times(hunt),[55.5]);
  eq(times(sting),radius>=d?[55.5]:[]);
  eq(b.flatMap(t=>t.events.filter(notice).map(()=>t.witness.t)),times(sting));
  console.log(JSON.stringify({d,radius,hunt:times(hunt),sting:times(sting)}));
}
console.log('R441: inclusive pre-move range, one notification only, state unchanged; bad controls rejected.');
