// Controller-only alternative to pointing the wrist backwards. Rehearse
// before spending another stereo visit. The input tape is complete before
// the game exists. No coordinates, light or poses are read from the game
// to steer, and the light is NOT attached to the player's view.
// node tools/lib/hand-beam-turn.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {itinerary,play,first,off} from './hand-beam-route.mjs';
import {hash,hz,rules,map,per,dt} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {segment} from './hand-beam-trace.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const begin=32725,turn=180*hz/XR.turn.smooth,end=begin+turn;
export const plans={short:off,long:32954};
const aim=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ')).toArray().map(f);
// Step, hand yaw relative to the rig, elevation, head elevation.
// Keep the light in front of the player through the entire turn.
const path=[
  [begin,-10,6,17],[32730,-3.5,7,23],[32745,16,10,23],
  [32760,26.5,19,29],[32775,19,35,38],[32782,-3,44,41],
  [32790,-26.5,40,38],[32805,-31,27,30],[32820,-21.5,17,20],
  [32835,-3,12,15],[end,10,9,12],[32857,9,8,10],
  [32905,28,8,8],[32953,36,7,6],[32992,24,4,2],[33076,6,-7,-8]
];
function angles(k){
  const i=path.findIndex(r=>r[0]>=k);
  const [t,...b]=path[i];
  if(k===t)return b;
  const [s,...a]=path[i-1];return a.map((v,j)=>v+(b[j]-v)*(k-s)/(t-s));
}
export function strafe(name){
  assert(Object.hasOwn(plans,name));
  eq([XR.turn.mode,XR.turn.smooth,XR.stick.dead,hz,turn,rules.player.run],['smooth',90,.15,60,120,4]);
  const p=itinerary('follow'),L=p.labels,rows=[],timeline=[],marks=[];
  eq([L['far-case'],L['armour-arch'],L['past-statue'],L['face-east']],[32857,32953,33076,33136]);
  const report=[32730,32760,32775,32782,32790,32805,32821,end,32857,32905,32953,32992,33076,33136];
  const splits=new Set([...report,plans.long,plans.long+1]);
  for(let k=begin;k<=end;k++)splits.add(k);
  for(let k=32850;k<=33075;k+=5)splits.add(k);
  const cuts=[...splits].sort((a,b)=>a-b);
  for(const {i,k,label} of p.timeline){
    const raw=p.rows[i];let prev=k-raw.n;
    for(const h of [...cuts.filter(t=>t>prev&&t<k),k]){
      const r=structuredClone(raw);r.n=h-prev;prev=h;
      if(h>begin&&h<=L['face-east']){
        const A=r.left.axes,B=r.right.axes;
        if(h<=L['past-statue']){
          eq(B[2],0);
          if(h<=end){
            eq([r.n,...A.slice(2)],[1,0,-1]);
            const angle=(h-begin)*XR.turn.smooth*rad/hz;
            B[2]=1;A[2]=f(-Math.sin(angle));A[3]=f(-Math.cos(angle));
          }else{
            // Facing back down the lane: strafe, then run backwards.
            A[2]=-A[2]||0;A[3]=-A[3]||0;
          }
          const [yaw,pitch,tilt]=angles(h);
          r.right.rot=aim(yaw,pitch);r.head.splice(3,4,...aim(0,tilt));
          r.right.buttons[0]=Number(h===plans[name]);
        }else{
          eq([B[2],...A.slice(2)],[-1,0,0]);B[2]=1;
        }
      }
      if(report.includes(h))marks.push(h);
      timeline.push({i:rows.length,k:h,label:h===k?label:''});rows.push(r);
    }
  }
  eq(marks,report);
  const commands=hash(rows),pulls=timeline.filter(t=>t.k>=first&&rows[t.i].right.buttons[0]).map(t=>t.k);
  eq(pulls,[first,plans[name]]);
  const cut=timeline.find(t=>t.k===begin).i;
  eq(rows.slice(0,cut+1),p.rows.slice(0,cut+1));
  eq(rows.slice(timeline.find(t=>t.k===L['face-east']).i+1),
    p.rows.slice(p.timeline.find(t=>t.k===L['face-east']).i+1));
  return {...p,rows,timeline,commands,name,path,payload:{...p.payload,rows,marks}};
}

export function measure(p,ref){
  const {steps:g,summary:s,beats}=ref;
  eq([s.tape,g.length],[p.commands,s.steps]);
  const brief=p.name==='short';
  eq([s.t,s.steps,s.result?.caughtBy,beats.at(-1).jobs],
     [brief?551.75:558.5,brief?33106:33511,'statue',[['J3',222.75],['J6',343.5],['J11',-1]]]);
  const turnRows=p.timeline.filter(t=>t.k>begin&&t.k<=end);
  eq(turnRows.length,turn);
  assert(s.steps>end,'did not get through the turn');
  const [x,z,yaw]=g[begin-1],stats={maxDrift:0,travel:0,localYaw:0,localPitch:0,handFromHead:0,peak:0};
  let lastRot=null;
  const turns=[];
  for(const {k,i} of turnRows){
    const row=p.rows[i],a=g[k-2],b=g[k-1];
    const e=b[2]-yaw+(k-begin)*XR.turn.smooth*rad/hz;
    assert(Math.abs(Math.atan2(Math.sin(e),Math.cos(e)))<1e-6);
    eq([row.right.axes[2],b[4],b[5],b[7]],[1,'run','free',k<plans[p.name]]);
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    assert(Math.abs(d-rules.player.run/hz)<1e-9);
    stats.travel+=d;
    stats.maxDrift=Math.max(stats.maxDrift,Math.abs(b[0]-x));
    const q=new Quaternion(...row.right.rot).normalize(),rot=new Euler().setFromQuaternion(q,'YXZ');
    stats.localYaw=Math.max(stats.localYaw,Math.abs(rot.y/rad));
    stats.localPitch=Math.max(stats.localPitch,Math.abs(rot.x/rad));
    stats.handFromHead=Math.max(stats.handFromHead,Math.hypot(...row.right.pos.map((c,j)=>c-row.head[j])));
    if(lastRot)stats.peak=Math.max(stats.peak,q.angleTo(lastRot)/rad);
    lastRot=q;
    turns.push([k,b[0],b[1],b[2],...row.left.axes.slice(2),...row.right.rot]);
  }
  const samples=[];
  for(const b of beats.filter(q=>q.step>=32655&&q.step<=33075)){
    const a=ref.seen.find(r=>r.t===b.t),before=ref.creatures[b.step/15-1][0][4];
    const reading=segment(b.input,before);
    eq(a.lit,reading.lit);
    samples.push([b.step,b.t,a.lit,a.at,b.guard,b.input.flash,reading.angle,reading.clear]);
  }
  const frozen=samples.filter(r=>r[2]),firstHold=frozen[0][3];
  const crossing=g.findIndex((r,j)=>j>=begin-1&&r[1]>firstHold[1]+1e-6)+1;
  assert(crossing>begin&&crossing<=end);
  const behind=g[end-1];
  eq(crossing,32783);
  assert(Math.abs(stats.travel-8)<1e-8&&stats.maxDrift<.027);
  assert(stats.localYaw<31.01&&stats.localPitch<44.01&&stats.handFromHead<.517);
  eq(frozen.length,brief?11:20);
  eq(frozen.map(t=>t[0]),Array.from({length:frozen.length},(_,i)=>32655+i*per));
  for(const [k,,lit,feet,,lamp] of samples){
    eq(lamp,k<plans[p.name]);eq(lit,lamp);
    if(lit)eq(feet,firstHold);
  }
  // Require an actual crossing of each open doorway with room for the
  // guard. A controller packet aimed through it isn't a crossing.
  const doors=[];
  for(const id of ['D15','D20']){
    const door=map.doors.find(o=>o.code===id),axis=door.wall==='h'?1:0;
    const loc=[door.x,door.y],edge=loc[axis];
    const k=g.findIndex((r,j)=>j>=begin&&g[j-1][axis]<edge&&r[axis]>=edge);
    if(k<0)continue;
    const margin=door.w/2-rules.hand.body-Math.abs(g[k][1-axis]-loc[1-axis]);
    assert(margin>0&&g[k][4]==='run'&&g[k][5]==='free');
    doors.push([id,k+1,g[k][1-axis],margin]);
  }
  eq(doors.map(d=>d[0]),brief?['D15']:['D15','D20']);
  const poses=p.timeline.filter(t=>t.k>=first&&t.k<=s.steps).map(t=>p.rows[t.i]);
  const envelope={yaw:0,pitch:0,step:0};
  let earlier;
  for(const r of poses){
    const q=new Quaternion(...r.right.rot).normalize(),a=new Euler().setFromQuaternion(q,'YXZ');
    envelope.yaw=Math.max(envelope.yaw,Math.abs(a.y/rad));
    envelope.pitch=Math.max(envelope.pitch,Math.abs(a.x/rad));
    if(earlier)envelope.step=Math.max(envelope.step,q.angleTo(earlier)/rad/r.n);
    earlier=q;
  }
  assert(envelope.yaw<36.01&&envelope.pitch<44.01);
  const panel=ref.panel.map(({k,t,depth,pressed,worked,blind,signal})=>[k,t,depth,pressed,worked,blind,signal]);
  return {name:p.name,commands:p.commands,begin,end,stats,turns:hash(turns),
    start:[x,z,yaw],finish:behind.slice(0,3),crossing,at:g[crossing-1].slice(0,3),
    doors,envelope,panel,activity:s.result.catchWhile,
    holding:frozen.length,through:frozen.at(-1)[1],samples,
    steps:s.steps,time:s.t,who:s.result?.caughtBy??null,jobs:beats.at(-1).jobs,events:ref.events.filter(q=>q.t>=542),
    last:g.at(-1).slice(0,3),body:s.body,beatHash:hash(beats)};
}

// A doorway crossing isn't a repair. Only the last sample of the longer
// run presses Restart. The rules count one tick but never restore cameras.
// Distinguish that loss from both no contact and a completed repair.
export function recorderEvidence(runs){
  const [short,long]=runs;
  eq(runs.map(r=>[r.name,r.who,r.activity,r.jobs.at(-1)]),[
    ['short','statue','idle',['J11',-1]],['long','statue','fix',['J11',-1]]
  ]);
  eq(short.panel,[]);
  eq(long.doors.map(q=>q.slice(0,2)),[['D15',32980],['D20',33324]]);
  eq(long.panel.length,17);
  const last=long.panel.at(-1);
  for(const [i,[k,t,depth,button,progress,blind,lamp]] of long.panel.entries()){
    assert(k>long.doors[1][1]&&k<=long.steps&&t<=long.time);
    if(i)assert(k>long.panel[i-1][0]&&t>=long.panel[i-1][1]);
    assert(blind&&['#400000','#ff2a1a'].includes(lamp),'camera restored before the catch');
    if(k===long.steps)continue;
    eq([button,progress],[-1,0]);assert(depth<0);
  }
  const [k,t,depth,button,progress]=last;
  eq([k,t,button,progress],[long.steps,long.time,0,dt]);assert(depth>0);
  eq(long.events.at(-1),{step:k-1,t,type:'caught',who:'statue'});
}

function challenge(runs){
  const changes=[
    a=>a.panel.pop(),                        // missing final sample
    a=>a.panel.at(-2)[3]=0,                 // early press
    a=>a.panel.at(-1)[2]=-.01,              // still short of the button
    a=>a.panel.at(-1)[4]=0,                 // missed work
    a=>a.panel.at(-1)[4]=2*dt,              // double work
    a=>a.panel.at(-1)[5]=false,             // cameras back
    a=>a.panel.at(-1)[6]='#00ff00',         // green lamp
    a=>a.jobs.at(-1)[1]=a.time              // claimed completion
  ];
  for(const change of changes){
    const copy=structuredClone(runs);
    change(copy[1]);
    assert.throws(()=>recorderEvidence(copy),{code:'ERR_ASSERTION'});
  }
  return changes.length;
}

export async function rehearse(api){
  const [a,b]=Object.keys(plans).map(strafe);
  eq(a.timeline,b.timeline);
  const diff=[];
  for(const [i,r] of a.rows.entries()){
    const t=b.rows[i],q=structuredClone(t);
    if(q.right.buttons[0]!==r.right.buttons[0])diff.push(a.timeline[i].k);
    q.right.buttons[0]=r.right.buttons[0];eq(q,r);
  }
  eq(diff,Object.values(plans));
  const runs=[];
  for(const p of [a,b])runs.push(measure(p,await play(api,p)));
  eq(runs[0].turns,runs[1].turns);
  eq(runs[0].doors[0],runs[1].doors[0]);
  eq(runs[0].samples.filter(o=>o[0]<plans.short),runs[1].samples.filter(o=>o[0]<plans.short));
  eq(runs[1].time-runs[0].time,6.75);
  recorderEvidence(runs);
  return runs;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  const results=await rehearse(api);
  for(const r of results)console.log(JSON.stringify(r));
  console.log('Controller replays only',hash(results));
  console.log('Verified both controls and rejected',challenge(results),'false recorder reports',hash(results));
}
