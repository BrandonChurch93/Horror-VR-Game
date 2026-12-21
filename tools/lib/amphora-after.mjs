// R511. Input rehearsal only. Continue the R509 walk without moving
// the guard, the light or a creature by script. Wait for the next job,
// check the tablet from H17, then push the inner bar by hand.
// node tools/lib/amphora-after.mjs [plan]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,nav,rules,map} from './listener-walk.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {packet} from './sarcophagus-route.mjs';
import {pullPlan} from './amphora-inputs.mjs';

const eq=assert.deepEqual,copy=structuredClone;
const walk=pullPlan('slow'),h=nav.hides[16],I=XR.way.inside,south=Math.PI;
eq([h.code,h.posture,h.kind,hz,per,I.push],['H17','stand','shut',60,15,.15]);
eq(walk.commands,'a2d4e7208ec9ec9ad1e81a89bffbbb8d91c7208d6d0c06e5cedd5f0874ea340f');
// The grip packet is in the rig's local frame. At entry the game rotated
// that rig, not either controller. The same head pose now faces out.
const still=walk.rows.at(-1),mix=(a,b,t)=>a.map((v,j)=>v+(b[j]-v)*t);
const down=[.19,1.12,.23],read=[.08,rules.hand.eye-.21,.4];
const bar=[I.aside,Math.max(XR.hide.handFloor+I.least,rules.hand.eye-I.under),I.far];
const tip=mm=>[bar[0],bar[1],bar[2]+mm/1000];
const slatePitch=-14*Math.PI/180;
export const variants=['short','push','open'];
export function continueFrom(mode){
  assert(variants.includes(mode));
  const rows=copy(walk.rows),timeline=copy(walk.timeline),marks=[];
  let k=walk.end;
  const send=(n,label,row,keep=false)=>{
    assert(Number.isInteger(n)&&n>0&&n<=hz);k+=n;
    rows.push({...copy(row),n});timeline.push({k,label,sample:keep});
    if(keep)marks.push(k);
  };
  const wait=(to,label,row,keep=false)=>{
    assert(k<to);
    while(k<to)send(Math.min(hz,to-k),label,row,keep&&to-k<=hz);
  };
  function point(at,tilt,grip=false,tablet=false){
    const row=packet(south,tilt,{left:at,grip});
    row.left.buttons[4]=+tablet;return row;
  }
  const reach=287*hz,press=reach+13,push=reach+25;
  const leave=Math.ceil(push/per)*per+1,ready=leave+per*(Math.ceil(rules.player.hideExit/rules.dt)-1);
  wait(270*hz+1,'watch',still,true);
  wait(17025,'wait',still,true);send(1,'listen',still,true);
  wait(284*hz,'alarm',still);
  for(let j=1;j<=5;j++)send(3,'raise',point(mix(down,read,j/5),-.11+(slatePitch+.11)*j/5));
  send(1,'tablet-up',point(read,slatePitch,false,true),true);
  wait(285*hz,'read',point(read,slatePitch),true);
  wait(286*hz,'read',point(read,slatePitch),true);
  send(1,'tablet-down',point(read,slatePitch,false,true));
  for(let j=1;j<=5;j++)send(3,'lower',point(mix(read,down,j/5),slatePitch+(-.11-slatePitch)*j/5));
  wait(reach,'clear',still,true);
  for(let j=1;j<=12;j++)send(1,'reach',point(mix(down,bar,j/12),-.11-.48*j/12),j===12);
  const closed=mode!=='open';
  send(1,'take',point(bar,-.59,closed),true);eq(k,press);
  for(let j=1;j<=12;j++){
    // The short control differs at exactly ONE held position.
    const stroke=j===12&&mode==='short'?149:151*j/12;
    send(1,'push',point(tip(stroke),-.59,closed),j===6||j>=11);
  }
  eq(k,push);
  for(let j=1;j<=12;j++)send(1,'withdraw',point(mix(tip(151),down,j/12),-.59+.48*j/12),
    j===1||k+1===leave-1||k+1===leave);
  while(k<ready+18)send(1,'door',still,[ready-1,ready,ready+1,ready+18].includes(k+1));
  wait(ready+hz,'stand',still,true);
  const release=k,step=copy(still);step.left.axes=[null,null,0,-.5];
  for(let j=0;j<6;j++)send(10,'forward',step,j===0||j===5);
  wait(k+hz,'stop',still,true);
  eq(hash(rows.slice(0,walk.rows.length)),walk.commands);
  eq([timeline.length,rows.slice(walk.rows.length).reduce((s,t)=>s+t.n,walk.end)],[rows.length,k]);
  return {mode,rows,timeline,marks,reach,press,push,leave,ready,release,end:k,commands:hash(rows)};
}

export function compareControls(){
  const plans=variants.map(continueFrom),[short,push,open]=plans;
  eq([short.timeline,open.timeline],[push.timeline,push.timeline]);
  function diff(a,b){
    return a.rows.flatMap((t,j)=>hash(t)===hash(b.rows[j])?[]:[a.timeline[j].k]);
  }
  eq(diff(short,push),[push.push]);
  const r=copy(short.rows),idx=push.timeline.findIndex(t=>t.k===push.push);
  r[idx].left.pos=push.rows[idx].left.pos;eq(r,push.rows);
  const fingers=diff(open,push);eq(fingers,Array.from({length:13},(_,i)=>push.press+i));
  const hands=copy(open.rows);
  for(let j=idx-12;j<=idx;j++)hands[j].left.buttons[1]=1;
  eq(hands,push.rows);
  return plans;
}

// A one-second stick command does not guarantee a metre of travel.
// Independently sample all four corners, including each failed advance
// at the case. Don't infer collision from the final position alone.
export function stopAtCase(){
  const free=readFileSync('data/free.u8'),R=rules.hand.body,step=rules.player.sneak/hz;
  const box=map.furn.find(v=>v.id==='case_q3');
  eq([box.name,box.room,box.x0,box.x1,box.y1],['Mummy in a case','antiq',45.6,48.2,27]);
  eq(free.length,nav.NX*nav.NY);
  let z=h.ey;const blocked=[],track=[];
  for(let i=1;i<=hz;i++){
    const next=z-step,wall=[];
    for(const x of [h.ex-R,h.ex+R])for(const y of [next-R,next+R]){
      const u=Math.floor(x/nav.res),v=Math.floor(y/nav.res);
      assert(u>=0&&u<nav.NX&&v>=0&&v<nav.NY);
      if(free[v*nav.NX+u]!==1)wall.push([u,v]);
    }
    if(wall.length)blocked.push([i,wall]);
    else z=next;
    track.push([h.ex,z,wall.length?'still':'sneak']);
  }
  eq(blocked,[58,59,60].map(i=>[i,[[467,272],[468,272]]]));
  assert(Math.abs(z-box.y1-.35)<1e-6);
  return {track,blocked};
}

export async function offline(){
  const a=follow(await engine(),walk.rows),untouched=hash(a.beats);
  eq([a.commands,a.beats.length,a.end],[walk.commands,880,[13186,219.75,'hidden',-1,false]]);
  const quiet=copy(walk.rows);
  for(let i=0;i<240;i++)quiet.push({...copy(still),n:hz});
  const baseline=follow(await engine(),quiet);
  eq(baseline.commands,'2224c1ed8bd90892aa5300adc0fa80248390c9c4ca683a532e4a43919fd595e0');
  eq([hash(baseline.beats.slice(0,a.beats.length)),baseline.end],[untouched,[27586,459.75,'hidden',-1,false]]);
  function plot(run){
    const after=run.beats.slice(a.beats.length),steps=run.phases.filter(q=>q[0]>walk.end);
    const news=after.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.job??e.who??e.hide??e.what??null]));
    return {end:run.end,steps,news,rules:hash(run.beats),track:run.track,inputs:run.inputs,
      fixed:after.filter(b=>b.input.fix>=0).length,tablet:after.filter(b=>b.input.tablet).map(b=>b.step),
      exit:after.filter(b=>b.input.leave).map(b=>b.step),finish:after.at(-1).witness.guard};
  }
  const control=plot(baseline);
  console.log('Unmoved',JSON.stringify({commands:baseline.commands,prefix:untouched,...control}));
  for(const event of [[270,'wake','statue'],[283.75,'break','J4']])assert(control.news.some(r=>hash(r)===hash(event)));
  eq([control.fixed,control.tablet,control.exit],[0,[],[]]);
  const tests=[],floor=stopAtCase();
  for(const p of compareControls()){
    const env=await engine(),grip=[],feet=[];
    function makeWay(o){
      const way=env.api.makeWay(o);
      return {...way,step(b,h,flags){
        const pulse=way.step(b,h,flags),k=b.steps+1;
        if(b.steps>=p.release&&b.steps<=p.release+hz)feet.push([b.steps,b.x,b.z,b.pace,b.phase]);
        if(k>=p.press&&k<=p.push){
          const c=way.state().cur;
          eq([c.code,c.mode,c.kind,c.need],['H17','out','shut',I.push]);
          const axis=c.way.reduce((d,u,j)=>d+u*(h.left.grip[j]-c.rest[j]),0);
          grip.push({k,axis,depth:c.d,pulse,held:c.held});
        }
        return pulse;
      }};
    }
    const s=follow({...env,api:{...env.api,makeWay}},p.rows);
    const story=plot(s),prefix=hash(s.beats.slice(0,a.beats.length)),pushed=p.mode==='push';
    const result={mode:p.mode,commands:s.commands,prefix,n:p.rows.length,grip:grip.at(-1),path:hash(grip),...story};
    console.log('Test',JSON.stringify(result));
    eq(prefix,untouched);eq(grip.length,13);
    assert(Math.abs(grip.at(-1).axis*1000-(p.mode==='short'?149:151))<.001);
    eq(grip.filter(q=>q.pulse).map(q=>q.k),pushed?[p.push]:[]);
    eq(grip.filter(q=>q.held).length,p.mode==='open'?0:13);
    eq(story.exit,pushed?[p.leave-1]:[]);
    eq(story.steps.map(([k,,phase])=>[k,phase]),pushed?[[p.leave,'exiting'],[p.ready,'free']]:[]);
    eq(story.fixed,0);assert(story.tablet.length>0);
    eq(s.end,[p.end,Math.floor((p.end-1)/per)*rules.dt,pushed?'free':'hidden',-1,false]);
    eq(feet.length,hz+1);
    const atDoor=[h.ex,h.ey,'still'],inside=[h.x,h.y,'still'];
    for(const [i,[k,x,z,pace,phase]] of feet.entries()){
      const [a,b,speed]=pushed?(i?floor.track[i-1]:atDoor):inside;
      eq([k,pace,phase],[p.release+i,speed,pushed?'free':'hidden']);
      assert(Math.hypot(x-a,z-b)<1e-5,'feet at '+k);
    }
    eq(story.finish,feet.at(-1).slice(1,3));
    result.feet=hash(feet);
    console.log('Footsteps',p.mode,JSON.stringify({start:feet[0],last:feet.at(-1),
      stationary:feet.slice(1).filter(q=>q[3]==='still').length,blocked:pushed?floor.blocked:[],hash:result.feet}));
    tests.push(result);
  }
  eq(tests[0].rules,tests[2].rules);
  eq(tests[0].track,tests[2].track);
  console.log('Handoff',hash({control,tests}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='plan'){
    for(const {rows,timeline,...spec} of compareControls())console.log('Input',JSON.stringify({...spec,packets:rows.length}));
  }else await offline();
}
