// R565. Turn back toward the Statue instead of holding the wrist
// sideways after fixing the recorder. Inputs from the night builder.
// node tools/lib/tree-xr-face.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {restart,playOffice} from './tree-xr-office.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual,f=Math.fround,d=Math.PI/180,r=x=>+x.toFixed(6);
eq([hz,per,XR.turn.smooth,rules.night],[60,15,90,720]);
const FROM=-80;                 // the wrist angle restart('press') holds after 'face-recorder'
const wrist=angle=>[0,f(Math.sin(d*angle/2)),0,f(Math.cos(d*angle/2))];

export function faceStatue(counter){
  assert.equal(typeof counter,'boolean');
  const p=restart('press'),at=p.timeline.findIndex(t=>t.label==='close-recorder');
  assert(at>0);eq(p.timeline[at].k,p.labels['close-recorder']);
  const keep=at+1,rows=p.rows.slice(0,keep),timeline=p.timeline.slice(0,keep),labels={...p.labels};
  // the press route's own first packet after 'close-recorder': wrist at -80, sticks centred, nothing pressed
  const hold=p.rows[keep];
  eq([hold.right.axes[2],hold.right.buttons,hold.left.buttons,hold.right.rot],[0,Array(7).fill(0),Array(7).fill(0),wrist(FROM)]);
  let k=timeline.at(-1).k;
  function send(n,label,angle,turn=0){
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&Math.abs(angle)<=85&&(!label||!Object.hasOwn(labels,label)));
    const q=structuredClone(hold);q.n=n;q.right.axes[2]=turn;q.right.rot=wrist(angle);
    if(label)labels[label]=k+n;
    k+=n;timeline.push({i:rows.length,k,label});rows.push(q);
  }
  // Right stick +1 turns right at XR.turn.smooth = 90 degrees a second, 1.5 degrees a body step (src/xr/body.js turn()).
  // Ten packets of 5 steps at full tilt are 75 degrees; one packet of 5 steps at 2/3 tilt is the last 5 degrees.
  // The wrist takes the middle value of each packet, as 'face-recorder' does, so the beam is never more than 3.75
  // degrees from where it was (the same swing the press route already has while it turns to the recorder).
  for(let j=1;j<=10;j++)send(5,'',counter?FROM+(j-.5)*7.5:FROM,1);
  send(5,'face-statue',counter?-2.5:FROM,f(2/3));
  const end=counter?0:FROM;
  while(k<=hz*rules.night)send(Math.min(hz,hz*rules.night+1-k),'',end);
  eq(k,43201);
  eq(hash(rows.slice(0,keep)),hash(p.rows.slice(0,keep)));      // unmodified up to and including 'close-recorder'
  // mode: playOffice asks a 'press' plan to win at dawn with 443 lit rules steps; the control is given 'off' so that
  // playOffice does not ask that of it (its own light stays on: only the label is borrowed).
  return {...p,mode:counter?'press':'off',rows,timeline,labels,commands:hash(rows),keep,counter};
}

function bearing(i){
  // World angle from the actual rules input. Not the stick angle.
  return Math.atan2(-i.fx,-i.fy)/d;
}

export async function turn(api){
  const stay=restart('press'),a=faceStatue(true),b=faceStatue(false),n=a.keep;
  const start=stay.labels['close-recorder'],end=a.labels['face-statue'];
  eq([n,b.keep,start,end],[1006,1006,37591,37646]);
  eq(a.timeline,b.timeline);
  eq(a.rows.slice(0,n),stay.rows.slice(0,n));
  eq(b.rows.slice(0,n),stay.rows.slice(0,n));
  const still=stay.rows[n];
  for(const [i,q] of a.rows.entries()){
    if(i<n)continue;
    const j=i-n,turn=j<10?1:j===10?f(2/3):0;
    const reference=structuredClone(still);
    reference.right.axes[2]=turn;
    reference.n=Math.min(j<11?5:hz,hz*rules.night+1-a.timeline[i-1].k);
    eq(b.rows[i],reference,'control '+i);
    reference.right.rot=wrist(j<10?FROM+(j+.5)*7.5:j===10?-2.5:0);
    eq(q,reference,'recenter '+i);
  }
  const ref=await playOffice(api,stay),common=hash(stay.rows.slice(0,n));
  const results=[];
  for(const [name,p] of [['side',stay],['center',a],['fixed',b]]){
    const {ref:q,out,seen,panel}=p===stay?ref:await playOffice(api,p);
    eq(q.frames.slice(0,n-2),ref.ref.frames.slice(0,n-2),name+' before turn');
    eq(q.steps.slice(0,start),ref.ref.steps.slice(0,start));
    eq(q.beats.filter(b=>b.step<start),ref.ref.beats.filter(b=>b.step<start));
    eq(seen.filter(x=>x.t<=626.5),ref.seen.filter(x=>x.t<=626.5));
    eq(panel.filter(x=>x.k<=start),ref.panel.filter(x=>x.k<=start));
    eq(out.jobs,[['J4',131.75],['J6',324.5],['J11',625]]);
    eq(out.work.length,32);
    const late=q.beats.filter(b=>b.step>=start),samples=[];
    const control=p===b;
    let index=n;
    for(const m of late){
      while(p.timeline[index].k<m.step)index++;
      const z=q.steps[m.step-1],u=p.rows[index].right.rot,w=2*Math.atan2(u[1],u[3])/d;
      eq([z[0],z[1],...z.slice(3)],ref.ref.steps[m.step-1].filter((_,k)=>k!==2),name+' position');
      const state=seen.find(s=>s.t===m.t),beam=bearing(m.input),yaw=z[2]/d;
      eq([m.input.pace,m.input.flash,m.input.tablet,m.input.fix,state.beam],['still',true,false,-1,true]);
      assert(Math.abs(beam-yaw-w)<.00001,name+' measured beam');
      if(!control)assert(Math.abs(beam+110)<3.75001);
      if(m.step>end&&p!==stay)eq([r(w),r(yaw)],[control?-80:0,-110]);
      if(m.t<=630||m===late.at(-1))samples.push({step:m.step,t:m.t,yaw:r(yaw),wrist:r(w),beam:r(beam),
        lit:state.lit,at:state.at,range:state.range,sees:state.sees});
    }
    if(control){
      eq([out.outcome.win,out.outcome.caughtBy,out.outcome.jobsFixed],[false,'statue',3]);
      assert(seen.every(s=>s.beam||s.t<609.25));
    }else{
      eq([q.events,seen,out.outcome],[ref.ref.events,ref.seen,ref.out.outcome]);
      eq([out.lights,out.endLight.t,out.outcome.win],[443,719.75,true]);
    }
    results.push({name,commands:p.commands,packets:p.rows.length,used:out.through+1,steps:q.summary.steps,
      body:out.body,rules:out.rules,outcome:out.outcome,last:out.end,lit:out.lights,lastHeld:out.endLight,
      firstFree:seen.find(s=>s.t>626.5&&!s.lit)??null,events:hash(q.events),samples});
  }
  return {common,kept:n,from:start,through:end,turnSteps:end-start,results};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await turn((await engine()).api);
  console.log(JSON.stringify(result));console.log('Verified last turn',hash(result));
}
