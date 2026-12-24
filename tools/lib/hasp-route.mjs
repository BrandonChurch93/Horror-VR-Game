// R674. The first 805 Touch Plus packets are the walk that actually
// restored the cameras. No session, job list or actor enters this file.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {managed} from './spill-live.mjs';
import {casework} from './spill-replay.mjs';
import {engine} from './dock-throw-replay.mjs';
import {toCase} from './portico-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0;
const spot=map.hides[21],W=XR.way;
const grip=JSON.parse(readFileSync('data/rooms.json')).office.own_things.find(q=>q.code===spot.code).grip;
const mix=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const offset=gripOffset('left');
export const prefix='4b558523073de426223413345a72958537995a653b35558ad899450f252c7b89';
export const start=20805,alarm=31350;
eq([hz,per,XR.turn.smooth,W.aside,W.pull,W.inside.push],[60,15,90,.18,.2,.15]);
eq([spot.code,spot.kind,spot.ex,spot.ey,grip],['H22','shut',21.2,38.7,[21.38,1.02,39.15]]);
eq([rules.player.run,rules.player.sneak],[4,1]);

export function route({rush=false,short=false,exit=true,pace='sneak',wait=0,miss=false}={}){
  const p=managed('walk'),{rows,timeline}=p,labels={...p.labels};
  const base=rows.at(-1),home=base.left.pos.map((v,i)=>v+offset[i]);
  eq([p.query.seed,rows.length,p.last,timeline.at(-1).k,p.commands,hash(rows),base.left.rot],
     [12,805,start,start,prefix,prefix,[0,0,0,1]]);
  for(const side of [base.left,base.right]){
    eq(side.axes.slice(2),[0,0]);assert(!side.buttons.some(Boolean));
  }
  let k=start;
  function send(n,label='',{pitch=-8,hand=home,z=0,turn=0,click=false,tablet=false,hold=false}={}){
    assert(Number.isSafeInteger(n)&&n>0);
    if(label){label='H22-'+label;assert(!Object.hasOwn(labels,label));}
    const a=pitch*Math.PI/360;
    while(n>0){
      const row=structuredClone(base);
      row.n=Math.min(hz,n);n-=row.n;k+=row.n;
      row.head.splice(3,4,f(Math.sin(a)),0,0,f(Math.cos(a)));
      row.left.pos=hand.map((x,i)=>f(x-offset[i]));
      row.left.axes[3]=f(z);row.right.axes[2]=turn;
      row.left.buttons[1]=+hold;row.left.buttons[3]=+click;row.left.buttons[4]=+tablet;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(row);
    }
    if(label)labels[label]=k;
  }
  function go(n,z,tag,pitch=-8){
    // Distances in 60ths of a metre. Separate rising click for each
    // running leg; turn in place between legs with the left stick idle.
    if(rush)send(1,tag+'-click',{z,click:true,pitch});
    send(rush?n/4-1:n,tag,{z:rush?z:z*.55,pitch});
  }
  const left=tag=>{
    for(let j=1;j<=6;j++)send(10,j===6?tag:j===3?tag+'-half':'',{turn:-1});
  };
  send(1,'lower',{tablet:true,pitch:0});send(20,'clear',{pitch:0});
  go(60,1,'back');left('west');go(252,-1,'cross');left('south');go(56,-1,'stand',-28);
  const span=2*W.aside;
  const reach=d=>[spot.ex-grip[0]+span-Math.sqrt(span*span-d*d),grip[1],spot.ey-grip[2]+d];
  for(let j=1;j<=6;j++)send(5,j===6?'hover':'',{hand:mix(home,reach(0),j/6),pitch:-28-3*j});
  const take=(n,tag,mm,hold=true)=>send(n,tag,{hand:reach(mm/1000),pitch:-46,hold});
  take(1,'squeeze',0);
  for(const mm of [50,100,150,199])take(6,'pull-'+mm,mm);
  take(per-k%per+3,'steady',199);
  const mm=short?199:201;
  take(1,'limit',mm);take(2,'keep',mm);take(1,'release',mm,false);
  take(per-k%per,'before',mm,false);take(1,'begin',mm,false);
  for(let j=1;j<=6;j++)send(5,j===6?'mid':'',{hand:mix(reach(mm/1000),home,j/6),pitch:-46*(1-j/6)});
  send(30,'sliding',{pitch:0});send(60,'settled',{pitch:0});
  send(alarm-k,'before-alert',{pitch:0});send(1,'alert',{pitch:0});
  send(1,'up',{tablet:true,pitch:0});send(1,'relax',{pitch:0});send(1,'steady-read',{pitch:0});
  send(58,'read',{pitch:0});send(1,'down',{tablet:true,pitch:0});send(hz,'end',{pitch:0});
  const q={...p,rush,short,third:'H22',rows,timeline,labels,commands:hash(rows),last:k};
  eq(hash(rows.slice(0,805)),prefix);
  return !exit||short?q:toCase(q,{pace,wait,miss});
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const arg of process.argv.slice(2)){
    const p=route(JSON.parse(arg)),x=await casework(api,p),s=x.summary;
    const events=x.events.filter(e=>e.step>start&&!['aware','warn'].includes(e.type));
    console.log('Tape',arg,JSON.stringify({last:p.last,packets:p.rows.length,steps:s.steps,t:s.t,
      body:s.body,rules:s.rules,end:x.steps.at(-1),events,used:s.uses.filter(([k])=>k>start),
      changes:s.changes.filter(([k])=>k>start),hits:x.beats.filter(b=>b.input.fix===2).map(b=>b.step),
      samples:p.samples,caseAt:p.caseAt}));
    const near=[];
    for(const b of x.beats)if(b.step>start)for(const [j,c] of b.actors.entries())if(c.awake){
      const d=Math.hypot(c.at[0]-b.guard[0],c.at[1]-b.guard[1]);
      if(!near[j]||d<near[j][0])near[j]=[d,b.step,c.id,c.mode,c.at,b.guard];
    }
    console.log('Near',arg,JSON.stringify(near));
    for(const q of x.frames)if(q.k>start&&q.label&&!/^(J7-(approach-grip|lock|shut|release-handle|step-back-from-key|raise-list|lower-list))$/.test(q.label))
      console.log(q.k,q.label,q.phase,q.x.toFixed(5),q.z.toFixed(5),q.focus,q.pulses,q.cur?.held,q.cur?.d,q.prompt??'');
  }
}
