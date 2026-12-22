// R577. Continue the early escape, without loading a save or steering
// from a game observation. Every row is a headset and two Touch Plus pads.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {itinerary as court} from './court-xr-live.mjs';
import {eye,seed} from './court-xr-route.mjs';
import {run} from './court-xr-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {shift} from './tree-xr-device.mjs';
import {first,motion} from './wrist-route.mjs';
import {hz,per,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,d=Math.PI/180,f=x=>Math.fround(x)||0;
export {eye,seed};
export const modes=['quiet','rush','mixed'];
export const prefix='471abcd2586fd48da5b5290e12fb7ec6adf47c60b33c8a58332f929abab31146';
const H=map.hides.find(o=>o.code==='H13'),W=XR.way.inside;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Expected lengths in 1/60ths of a metre, then right / forward.
// Walk the west side of the mounted knight and the east end of the
// bench. The guard looks north except on the long corridor crossing.
const legs=[
  [312,0,-1,'arch'],[480,0,-1,'knight'],[132,-1,0,'flank'],
  [264,0,-1,'past'],[132,1,0,'aisle'],[456,0,-1,'corridor'],
  [1656,0,-1,'workshop'],[240,0,-1,'bench'],[204,1,0,'tins'],[360,0,-1,'wall']
];
export function itinerary(mode){
  assert(modes.includes(mode));
  const p=court('early'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  const fast=mode==='rush',mixed=mode==='mixed',speed=fast?rules.player.run:rules.player.sneak;
  const off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  const grip=[-W.aside,rules.hand.eye-W.under,-W.far];
  eq([p.commands,cut,L.safe,p.slide,hz,per,seed],[prefix,209,8732,7831,60,15,19]);
  eq([H.x,H.y,H.ex,H.ey,H.look,grip,W.push,XR.turn.smooth,XR.stick.walkAt,rules.player.hideExit],
    [1.5,31.5,3.25,31.5,[4.2,32.8],[-.15,1.32,-.35],.15,90,.7,.8]);
  eq([speed,rest.left.rot,rest.left.buttons,rest.right.buttons],[fast?4:1,[0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  let k=L.safe;
  function send(n,label='',{at,hold,tilt=0,axes=[0,0],turn=0,click,torch,tablet,pose}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label);
    do{
      const q=structuredClone(pose??rest);
      q.n=Math.min(n,hz);
      if(!pose){
        q.left.axes.splice(2,2,...axes.map(f));q.right.axes[2]=f(turn);
        q.left.buttons[3]=Number(!!click);q.left.buttons[4]=Number(!!tablet);
        q.right.buttons[0]=Number(!!torch);q.left.buttons[1]=Number(!!hold);
        if(at)q.left.pos=at.map((x,i)=>f(x-off[i]));
        q.head.splice(3,4,f(Math.sin(tilt*d/2)),0,0,f(Math.cos(tilt*d/2)));
      }
      k+=q.n;n-=q.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(q);
    }while(n);
    if(label)L[label]=k;
  }
  send(1,'lift-map',{tablet:true});send(44,'alert');
  send(1,'drop-map',{tablet:true});send(14,'stowed');
  for(let i=1;i<=6;i++)send(3,i===6?'edge':'',{at:mix(hand,grip,i/6),tilt:-40*i/6});
  const pull=mm=>[grip[0]-mm/1000,...grip.slice(1)];
  for(const mm of [0,20,40,60,80,100,120,149,151]){
    send(1,({0:'take',80:'middle',149:'under',151:'leave'})[mm],{at:pull(mm),hold:true,tilt:-40});
  }
  send(1,'spent',{at:pull(151),hold:true,tilt:-40});
  send(1,'withdraw',{at:pull(151),tilt:-40});
  for(let j=1;j<=6;j++)send(4,'',{at:mix(pull(151),hand,j/6),tilt:-40*(1-j/6)});
  send(20,'threshold');send(1,'free');send(per,'view');
  eq([L.leave,L.withdraw,L.free],[8819,8821,8866]);
  // The sheet's view is oblique. Align to east using the smooth
  // stick, not a rotation of the scene. One fresh trigger relights.
  const angle=Math.atan2(H.look[1]-H.y,H.look[0]-H.x)/d;
  const rate=-angle*hz/(18*XR.turn.smooth);
  assert(rate>=-1&&rate < -XR.stick.dead);
  send(1,'light',{turn:rate,torch:true});send(17,'east',{turn:rate});
  send(12,'departure');
  const turn=(dir,label)=>{
    for(let j=1;j<=6;j++)send(10,j===3?label+'-half':j===6?label:'',{turn:dir,tilt:-9});
  };
  for(const [i,[length,x,y,label]] of legs.entries()){
    if(i===1||i===7)turn(-1,i===1?'armour':'doors');
    if(i===6)turn(1,'along');
    const walk=mixed&&i<2;
    const tilt=fast||walk?1:.5,axes=[x*tilt,y*tilt],n=length/(walk?rules.player.walk:speed);
    // Centring for a turn cancels the run. Click anew at each start.
    const begin=i===0||i===1||i===6||i===7;
    if(begin)send(1,label+'-go',{axes,tilt:-9,click:fast});
    send(n-Number(begin),label,{axes,tilt:-9});
  }
  send(1,'stop-run');send(45,'cabinet',{axes:[.5,0]});send(30,'panel',{axes:[0,-.5]});
  send(per-k%per,'settle');
  // Only reuse the final hand poses from the previous Workshop test,
  // never its trip across the map, alert state, seed or elapsed night.
  const w=first('J3');
  for(const [j,pose] of w.approach.slice(-15).entries()){
    eq(pose.n,per);
    send(per,({0:'hover-reset',1:'press',6:'half-reset',12:'reset',13:'release',14:'dial'})[j],{pose});
  }
  for(const [j,pose] of motion(w).entries()){
    send(pose.n,({0:'hold-dial',12:'half-turn',21:'turn-21',24:'turn-90',25:'open',26:'rest'})[j],{pose});
  }
  send(per,'clear-hand');send(1,'verify',{tablet:true});send(44,'feed');
  send(1,'lower',{tablet:true});send(2*per,'finish');
  eq(hash(rows.slice(0,cut)),prefix);
  const names=fast?['departure','arch-go']:mixed?
    ['knight','past','along','workshop','doors','tins','hover-reset','press','reset','dial',
      'half-turn','turn-21','turn-90','open','feed']:
    ['alert','take','under','leave','view','departure','armour','knight','corridor','along'];
  const marks=names.map(l=>L[l]);
  // Both first attempts retain their original packets, including the
  // packet in which the run was interrupted. Observe the last full
  // pictures before contact. Do not reslice the input to move a catch.
  if(fast)marks.push(8972);
  else if(mixed)marks.splice(marks.indexOf(L.along)+1,0,10892,10952);
  else {marks.splice(marks.indexOf(L.departure)+1,0,8972);marks.push(11408,11468);}
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  const commands=hash(rows);
  eq(commands,({quiet:'80ff4ab6fc342b078abf5bd5ed8959f3baed4711bc929e3285e30b21bb66bcff',
    rush:'b62847a5827231beb30d372537309b60e326e5beb84d957fc22dcd9f5cc49ff7',
    mixed:'0044c444edd7b5e5c3bdf89f1812cfaf508428673ac7217e37c027cc8ad1727e'})[mode]);
  return {...p,mode,cut,late:!mixed,commands,payload:{rows,marks,after,eye,handsAndFloor:true}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of modes){
    const p=itinerary(mode),{summary:s,beats,frames,events}=run(api,p);
    console.log(mode,p.rows.length,s.tape,s.steps,s.t,s.result,s.body,s.changes);
    console.log('use',s.uses.length,s.uses.slice(0,3),s.uses.at(-1));
    for(const r of frames.filter(r=>r.k>=8732&&r.label)){
      const b=beats[r.t*4];
      console.log(r.label,r.k,r.t,...[r.x,r.z,r.yaw/d].map(x=>+x.toFixed(5)),r.pace,r.phase,r.tablet,
        r.pulses,r.cur?.d,r.focus,r.prompt,b.mode,+b.dist.toFixed(2),b.heard);
    }
    console.log('Events',JSON.stringify(events.filter(e=>e.t>=145.5)));
    console.log('Closest',beats.filter(b=>b.t>145.5).sort((a,b)=>a.dist-b.dist).slice(0,3).map(b=>[b.t,b.dist,b.mode,b.at,b.guard]));
    console.log('Work',beats.filter(b=>b.input.fix>=0).map(b=>b.t));
  }
}
