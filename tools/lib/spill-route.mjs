// R673. A second alarm in the same night, without a save or a shortcut.
// Only controller packets and predeclared map points drive the player.
import assert from 'node:assert/strict';
import {hash,hz,per,map} from './listener-walk.mjs';
import {managed as sprint} from './chiller-live.mjs';
import {tape} from './court-crate.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {fromGap,start,button} from './trolley-return.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rest=[-.2,1.21,-.24];
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const through=7964,alarm=17475;
export const prefix='74107f0060905df8aa41bef345390af03aec89f12a2a3c67d0f5227d0e0d0728';

export function leave({wait=0,grab=true}={}){
  const p=sprint('sprint'),h=map.hides[6];
  eq([hash(p.rows),p.rows.length,p.last,p.timeline.at(-1).k],[prefix,434,through,through]);
  eq([h.code,h.x,h.y,h.ex,h.ey,start.slice(0,2),XR.way.inside.push,hz,per],
    ['H7',53.6,1.5,53.6,3.5,[53.6,3.5],.15,60,15]);
  assert(Number.isSafeInteger(wait)&&wait>=0&&wait%per===0);
  const a=tape(12),{send}=a,now=()=>a.timeline.at(-1).k;
  send(through-now());const offset=a.rows.length;
  send(alarm-now(),'beforeOutage');send(1,'outage');
  send(1,'liftOutage',{tablet:true});send(60,'readOutage');
  send(1,'lowerOutage',{tablet:true});send(20,'readyEdge');
  if(wait)send(wait,'laterEdge');
  const depart=now(),hand=mm=>[-.15-mm/1000,1.32,-.35];
  for(let j=1;j<=6;j++)send(3,j===6?'insideReach':'',{grip:blend(rest,hand(0),j/6),pitch:-5*j});
  // The first, open-handed sweep never owns the edge. Go back and
  // deliberately squeeze before the second sweep, not during it.
  for(const [name,closed] of [['open',false],['slide',grab]]){
    for(const mm of [0,25,50,75,100,125,149,151])
      send(1,name+mm,{grip:hand(mm),pitch:-30,grab:closed});
    send(1,name+'Release',{grip:hand(151),pitch:-30});
    for(let j=1;j<=6;j++)send(3,j===6?name+'Back':'',{
      grip:blend(hand(151),name==='open'?hand(0):rest,j/6),pitch:name==='open'?-30:-30+5*j});
  }
  send(120,'outsideBoilers');
  const rows=p.rows.concat(a.rows.slice(offset));
  const timeline=p.timeline.concat(a.timeline.slice(offset).map((t,i)=>({...t,i:i+p.rows.length})));
  const labels={...p.labels,...Object.fromEntries(timeline.slice(p.rows.length).filter(t=>t.label).map(t=>[t.label,t.k]))};
  eq(hash(rows.slice(0,434)),prefix);
  return {...p,rows,timeline,labels,wait,depart,grab,commands:hash(rows),last:now(),opts:{...p.opts,until:now()}};
}
export function journey({pace='run',depth=.008,hold=510,wait=0,grab=true,settle=6}={}){
  const p=leave({wait,grab});
  if(!grab)return p;
  eq([XR.fix.in,button.face],[.006,[25.4,1.25,36.2]]);
  const q=fromGap(p,-Math.PI,{pace,settle,press:{depth,hold},after:20});
  const {rows,timeline,labels}=q,home=rows.at(-1);
  let k=timeline.at(-1).k;
  for(const [n,label,key] of [[1,'readBack',4],[45,'screen'],[1,'nextCamera',5],[45,'secondScreen']]){
    const r=structuredClone(home);r.n=n;if(key)r.left.buttons[key]=1;
    k+=n;labels[label]=k;timeline.push({i:rows.length,k,label});rows.push(r);
  }
  return {...q,depth,last:k,commands:hash(rows),opts:{...q.opts,until:k}};
}
export function sampled(opts,marks){
  const p=journey(opts),v=markPackets(p,marks);
  eq(v.rows.slice(0,434),p.rows.slice(0,434));return v;
}
