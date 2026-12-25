// R685, "Hold still". Everything on the player side is fixed before
// opening the page. The observer never supplies a position or a button.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {map,nav,hz,per,rules,hash} from './listener-walk.mjs';
import {tape} from './court-crate.mjs';
import {markPackets,wolves} from './trolley-pass-play.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const H=map.hides[15],W=XR.way.inside;
const hall=JSON.parse(readFileSync('data/rooms.json')).hall;
const edge=hall.own_things.find(o=>o.code===H.code).grip;
const rest=[-.2,1.21,-.24],blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const seed=9;
export const order=['still','stick','lean','seen','early'];
export const nudge=[4590,5100],late=5280,early=4680;
export const contacts={seen:4321,early:4801};
const front=[3750,3994,4084,4188,4189,4201,4276,4321];
const passes=[4621,4726,4771,4801,4876,4936,4996,5026,5041,5056,5071,5101];
const common=[4726,4801,5041,5071,5250,5425];
export const pictures={
  still:[...front,...passes,5172,5250,5281,5341,5365,5425],
  stick:common,
  lean:[...common.slice(0,-2),5130,5154,5172,5190,5250,5425],
  seen:[4204,4216,4291,4319,4320,4321],
  early:[4681,4741,4786,4800,4801]
};

// The lean is along the headset's own forward axis. Small successive
// offsets; then a separate reach beyond the safety margin and back.
// Never move either controller to follow the head.
const waypoints=[[4590,0],[4620,180],[5100,180],[5112,200],
  [5130,275],[5154,360],[5172,360],[5190,275],[5244,0]];
function displacement(k){
  const i=waypoints.findIndex(([t])=>t>=k);
  if(i<=0)return 0;
  const [a,x]=waypoints[i-1],[b,y]=waypoints[i];
  return Math.fround(-(x+(y-x)*(k-a)/(b-a))/1000)||0;
}
const split=new Set([...Object.values(pictures).flat(),...nudge,...waypoints.map(q=>q[0]),
  ...Array.from({length:5},(_,i)=>4596+6*i),...Array.from({length:24},(_,i)=>5106+6*i),
  4085,4099,4100,4290,5340]);

export function route(mode){
  assert(order.includes(mode));
  eq([nav.hides[15].code,H.kind,H.x,H.y,H.ex,H.ey,H.look,edge,hz,per],
    ['H16','among',38.6,14,41.2,14,[37.6,17.8],[40.548,1.02,14.26],60,15]);
  const {send,to,pull,...p}=tape(seed);
  const extra=mode==='seen'?per:0,leave=3750+extra,exit=mode==='early'?early:late;
  const door=map.doors.find(q=>q.code==='D20');
  const angle=Math.atan2(map.start.x-door.x,map.start.y-door.y);
  const rate=XR.turn.smooth*rad/hz,count=Math.ceil(angle/rate);
  send(count,'north',{stick:angle/(count*rate)});
  send(166,'desk',{axes:[1,0]});send(192,'ticket',{axes:[0,-1]});
  send(15,'arch',{axes:[1,0]});send(117,'hall',{axes:[0,-1]});
  send(1,'beam',{trigger:true});to(leave,'wait');
  // One click to sprint past the displays. Switch off while still
  // running. The later run shifts this entire gesture by one rule beat.
  send(1,'run',{axes:[1,0],click:true});send(74,'aisle',{axes:[1,0]});
  send(169,'cross',{axes:[0,-1]});send(90,'lit',{axes:[1,0]});
  send(1,'off',{axes:[1,0],trigger:true});send(16,'endCase',{axes:[1,0]});
  send(27,'stand',{axes:[0,-1]});
  const stride=rules.player.walk/hz,dash=rules.player.run/hz;
  const x=map.start.x+181*stride+182*dash,z=map.start.y-309*stride-196*dash;
  const grip=[z-edge[2],edge[1],edge[0]-x];
  send(42,'corner',{stick:-1});
  for(let j=1;j<=6;j++)send(3,j===6?'reach':'',{stick:-1,grip:blend(rest,grip,j/6),pitch:-7*j});
  send(1,'take',{grip,pitch:-42,grab:true});send(1,'held',{grip,pitch:-42,grab:true});
  send(1,'release',{grip,pitch:-42});
  for(let j=1;j<=6;j++)send(4,j===6?'up':'',{grip:blend(grip,rest,j/6),pitch:-42+7*j});
  // The game does its own entry turn. In particular there is no
  // recorded head rotation to aim at a searching or passing creature.
  to(exit-18,'begin');
  const inner=[-W.aside,rules.hand.eye-W.under,-W.far];
  for(let j=1;j<=6;j++)send(3,j===6?'inside':'',{grip:blend(rest,inner,j/6),pitch:-5*j});
  send(1,'exit',{grip:inner,grab:true,pitch:-30});send(1,'let',{grip:inner,pitch:-30});
  for(let j=1;j<=6;j++)send(4,'',{grip:blend(inner,rest,j/6),pitch:-30+5*j});
  to(exit+85,'outside');send(60,'walk',{axes:[0,-1]});
  const last=contacts[mode]??p.labels.walk;
  const cuts=[...split].filter(k=>k<=last).sort((a,b)=>a-b);
  const q=markPackets({...p,commands:hash(p.rows)},cuts);
  const timeline=q.timeline.filter(t=>t.k<=last);
  const rows=timeline.map(({i,k})=>{
    const row=structuredClone(q.rows[i]);
    if(mode==='stick'&&k>nudge[0]&&k<=nudge[1])row.left.axes[3]=-1;
    if(mode==='lean')row.head[2]=displacement(k);
    return row;
  });
  eq([timeline.at(-1).k,p.labels.off,p.labels.take],[last,leave+335,leave+439]);
  return {...q,timeline,rows,commands:hash(rows),cover:H.code,opts:{leave,exit},watchRail:true};
}

// Change exactly one input component in each movement experiment.
// Separately expand the later sprint into steps and remove just the
// extra stationary interval. This check includes both trigger edges.
export function isolate(a,b,mode){
  const changed=[],steps=p=>p.rows.slice(3).flatMap(({n,...q})=>Array(n).fill(hash(q)));
  if(mode==='seen'){
    const x=steps(a),y=steps(b),h=y.splice(3750,per);
    eq(h,Array(per).fill(x[3749]));eq(y,x.slice(0,y.length));
    return {delayed:per,otherwise:y.length,trace:hash(y)};
  }
  if(mode==='early'){
    const x=steps(a),y=steps(b),start=early-18;
    const skipped=x.splice(start,late-early);
    eq(skipped,Array(late-early).fill(y[start-1]));eq(x.slice(0,y.length),y);
    return {sameThrough:start,removed:skipped.length,otherwise:y.length,trace:hash(y)};
  }
  assert(['stick','lean'].includes(mode));eq(a.timeline,b.timeline);
  for(const {i,k} of b.timeline){
    const u=a.rows[i],v=structuredClone(b.rows[i]);
    const stick=mode==='stick',left=stick?u.left.axes:u.head,right=stick?v.left.axes:v.head,key=stick?3:2;
    const expected=stick?(k>nudge[0]&&k<=nudge[1]?-1:left[key]):displacement(k);
    eq(right[key],expected);
    if(left[key]!==right[key]){
      eq(left[key],0);changed.push([k-v.n+1,k,right[key]]);right[key]=left[key];
    }
    eq(u,v,mode+' packet '+i);
  }
  assert(changed.length);
  return {field:mode==='stick'?'left.axes[3]':'head[2]',first:changed[0][0],
    last:changed.at(-1)[1],packets:changed.length,trace:hash(changed)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {engine}=await import('./dock-throw-replay.mjs'),{api}=await engine();
  const a=route('still');
  for(const m of order){
    const p=route(m);
    if(m!=='still')console.log('Isolated',m,JSON.stringify(isolate(a,p,m)));
    const v=wolves(api,p),s=v.summary;
    console.log('Tape',m,JSON.stringify([p.commands,p.rows.length,s.steps,s.rules,s.body,s.changes,s.uses,
      v.events.filter(e=>!['aware','wake'].includes(e.type)),v.steps.at(-1)]));
    if(m==='lean')for(const f of v.frames.filter(q=>pictures.lean.includes(q.k)))
      console.log('Offset',f.k,f.lean,f.dark,JSON.stringify(f.tracked));
    const i=v.beats.findIndex(t=>t.hidden===15);
    for(const b of v.beats.slice(i-1,i+1))console.log('Door',m,b.step,b.guardNode,b.lit,JSON.stringify(b.actors[0]));
  }
}
