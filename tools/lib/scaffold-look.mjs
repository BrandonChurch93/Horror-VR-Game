// R601 job 459. A tracked-headset look for H13 (the sheeted scaffold) on seed 24, the first scaffold patrol. Offline.
// The cross route of tools/lib/court-scaffold.mjs row for row: the same sticks, hands, flashlight and places. Only the
// headset's own yaw differs: one smooth turn to the left between two fixed body steps, then held. The turn is a fixed
// schedule; nothing is read back from the night to steer it. Outside the turn every row and beat keeps its cadence.
// node tools/lib/scaffold-look.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {engine} from './dock-throw-replay.mjs';
import {map,hz,rules,hash} from './listener-walk.mjs';
import {run} from './court-crate.mjs';
import {route as sheet} from './court-scaffold.mjs';

const f=Math.fround,d=Math.PI/180,eq=assert.deepEqual,clean=a=>JSON.parse(JSON.stringify(a));
export const seed=24,mode='look';
// Body steps (step = 60 t + 15) the head starts and ends its turn at, and the headset yaw it ends on: degrees to the
// left of where the rig is turned when the body becomes hidden (the look out of the spot). Two whole 60-step rows of cross.
// 61 is the middle of where the Statue stands at 57 s (22.0 left of the look out) and at 63.5 s (100.8 left): MEASURED below.
export const look={from:3236,to:3356,left:61};
const H=map.hides.find(h=>h.code==='H13');
const head=yaw=>[0,f(rules.hand.eye),0,...new T.Quaternion().setFromEuler(new T.Euler(0,yaw*d,0,'YXZ')).toArray().map(x=>f(x)||0)];
const ease=u=>u*u*u*(u*(6*u-15)+10);   // no speed and no acceleration at either end
export const yawAt=(k,left=look.left)=>left*ease(Math.min(1,Math.max(0,(k-look.from)/(look.to-look.from))));

// `left` may be given for a trial of another heading; only the default is pinned.
export function route(left=look.left){
  assert(Number.isFinite(left)&&Math.abs(left)<=180);
  const p=sheet(seed,true),rows=[],timeline=[],labels={...p.labels};
  let k=0;
  const put=(row,label)=>{const i=rows.length;if(i>2)k+=row.n;rows.push(row);timeline.push({i,k,label});};
  for(const [i,row] of p.rows.entries()){
    const t=p.timeline[i],start=t.k-(i>2?row.n:0);
    if(t.k<=look.from){put(row,t.label);continue;}
    eq(row.head,head(0));                                  // cross looks level and straight from here on
    if(start>=look.to){put({...row,head:head(left)},t.label);continue;}
    assert(start>=look.from&&t.k<=look.to&&!t.label);      // the turn fills whole rows of cross
    for(let s=start+1;s<=t.k;s++)put({...row,n:1,head:head(yawAt(s,left))},s===look.to?'look':s===look.from+1?'turns':'');
  }
  labels.turns=look.from+1;labels.look=look.to;
  eq(k,p.timeline.at(-1).k);
  const ks=new Map(timeline.map(t=>[t.k,t.label]));
  for(const t of p.timeline)if(t.k<=look.from||t.k>look.to)assert(ks.has(t.k)&&(ks.get(t.k)===t.label||t.k===0));
  return {...p,rows,timeline,labels,head:{...look,left},cross:p.commands,commands:hash(rows)};
}
// The arguments of passage-live.planFor: the marks of cross and three more through the turn. The fully drawn part starts
// at the first step of the turn, not at `leaves`: court-xr-live.waitIndices allows only identical whole idle rows before it.
export function args(left=look.left){
  const p=route(left),L=p.labels,stop=L.inside+3*hz,patrol=look.from;
  const marks=[L.court,L.lane,L.take,L.under,L.pull,stop,look.from,(look.from+look.to)/2,look.to,
    ...p.timeline.filter(t=>t.k>=L.leaves).map(t=>t.k)];
  return [mode,p,marks,stop,patrol];
}

const deg=a=>Math.atan2(Math.sin(a),Math.cos(a))/d,r1=x=>Math.round(10*x)/10;
const times=[55,56,57,58,59,60,61,62,63,63.5,64,66];
// Each row of the table: t, the Statue (mm), degrees left of the look out, left of the turned head, left of the head of
// cross, whether inside the opening hide.js describes, the Statue's mode, the body's phase.
export async function check(strict=true,left=look.left){
  const base=sheet(seed,true),plan=route(left),{api}=await engine();
  const a=run(api,base),b=run(api,plan);
  const out=Math.atan2(-(H.look[0]-H.x),-(H.look[1]-H.y));
  // hide.js: the opening is as wide as a page view 16 by 9 with the lens at hand.fov, to each side of the look out.
  const half=Math.atan(Math.tan(rules.hand.fov*d/2)*16/9)/d;
  const col=(v,j)=>v.steps.map(s=>s[j]);
  const others=[0,1,3,4,5,6,7,8,9].every(j=>hash(col(a,j))===hash(col(b,j)));
  const first=a.steps.findIndex((s,i)=>s[2]!==b.steps[i][2]);
  const beat=a.beats.findIndex((q,i)=>JSON.stringify(q)!==JSON.stringify(b.beats[i]));
  const keys=beat<0?[]:Object.keys(a.beats[beat]).filter(key=>JSON.stringify(a.beats[beat][key])!==JSON.stringify(b.beats[beat][key]));
  const table=times.map(t=>{
    const q=b.beats.find(q=>q.t===t),k=60*t+15,bear=Math.atan2(-(q.at[0]-H.x),-(q.at[1]-H.y));
    const off=deg(bear-out),eyeYaw=b.steps[k-1][2],crossYaw=a.steps[k-1][2];
    return [t,q.at.map(x=>Math.round(1000*x)),r1(off),r1(deg(bear-eyeYaw)),r1(deg(bear-crossYaw)),Math.abs(off)<half,q.mode,q.phase];
  });
  const told=v=>v.events.filter(e=>e.type!=='break').map(e=>[e.t,e.type,e.hide??e.who??null,e.seen??null]);
  const got=clean({tape:plan.commands,cross:plan.cross,rows:[plan.rows.length,base.rows.length],look:plan.head,
    lookOut:r1(out/d),opening:r1(half),steps:[b.steps.length,a.steps.length],t:[b.summary.t,a.summary.t],
    result:[b.summary.result,a.summary.result],changes:[b.summary.changes,a.summary.changes],uses:[b.summary.uses,a.summary.uses],
    rules:[b.summary.rules,a.summary.rules],body:[b.summary.body,a.summary.body],othersSame:others,
    firstYawStep:first<0?null:first+1,firstBeat:beat<0?null:[a.beats[beat].t,keys],
    bodyYaw:[look.from,(look.from+look.to)/2,look.to,b.steps.length].map(k=>[k,r1(deg(b.steps[k-1][2]-a.steps[k-1][2]))]),
    events:[told(b),told(a)],
    knows:[...new Set(b.beats.map(q=>q.knows))],dark:b.frames.filter(t=>t.k>=2).every(t=>!t.torch&&!t.tablet),table});
  if(!strict)return got;
  eq([got.result,got.steps,got.t,got.changes[0],got.uses[0],got.events[0],got.knows,got.dark,got.othersSame],
    [[null,null],[3975,3975],[66,66],got.changes[1],got.uses[1],got.events[1],[-1],true,true]);
  eq([got.rules[0],got.firstBeat],[got.rules[1],null]);  // the night does not know the head turned
  eq([got.firstYawStep,got.bodyYaw.at(-1)[1]],[look.from+1,left]);   // the body faces where the head faces, from the first turned step
  if(left===look.left)eq([got.tape,got.cross,got.rows,got.body[0]],EXPECT);
  return got;
}
const EXPECT=["c5ad3a7dd0805dee8cfe7d50c1fcc4fa49c6ecbaf91f92a7cc7f623834322f47","666dff87b86b4b5f12629aae56450d1ebe447a62674f0abbb2d75ea449ef5f8c",[227,109],"85e522e6a2c604bd0994260c14d39100afa7bb37538ae8df477dd91a9601aa00"];
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log('Scaffold look verified',JSON.stringify(await check()));
