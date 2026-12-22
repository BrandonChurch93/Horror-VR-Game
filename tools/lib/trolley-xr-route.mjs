// R578. One night, two fixed approaches from the same repaired panel.
// This constructs controller poses only, never saved world state.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {itinerary as workshop,eye,seed} from './scaffold-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {run} from './trolley-xr-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {hz,per,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

export {eye,seed};
export const modes=['rush','quiet'],prefix='0044c444edd7b5e5c3bdf89f1812cfaf508428673ac7217e37c027cc8ad1727e';
const eq=assert.deepEqual,d=Math.PI/180,f=x=>Math.fround(x)||0;
const H=map.hides.find(o=>o.code==='H9'),W=XR.way;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export function itinerary(mode){
  assert(modes.includes(mode));
  const p=workshop('mixed'),{rows,timeline,labels:L,after}=p,rest=rows.at(-1),cut=rows.length;
  const fast=mode==='rush',speed=fast?rules.player.run:rules.player.sneak;
  eq([p.commands,cut,L.finish,hz,per,seed,speed],[prefix,383,13488,60,15,19,fast?4:1]);
  eq([H.x,H.y,H.ex,H.ey,H.kind,H.posture,H.look,W.in,W.hem,W.grip,rules.hand.crouch],
    [32.3,10.55,32.3,11.4,'under','crouch',[24.3,11.5],.45,.2,.14,1]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons,XR.turn.smooth,XR.stick.walkAt],
    [[0,0,0,1],Array(7).fill(0),Array(7).fill(0),90,.7]);
  let k=L.finish;
  const off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  function send(n,label='',{at,hold,tilt=0,axes=[0,0],turn=0,run,crouch,tablet}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label);
    do{
      const a=structuredClone(rest);a.n=Math.min(hz,n);
      a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
      a.left.buttons[1]=+!!hold;a.left.buttons[3]=+!!run;a.right.buttons[3]=+!!crouch;
      a.left.buttons[4]=+!!tablet;
      if(at)a.left.pos=at.map((x,i)=>f(x-off[i]));
      a.head.splice(3,4,f(Math.sin(tilt*d/2)),0,0,f(Math.cos(tilt*d/2)));
      k+=a.n;n-=a.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  const rotate=label=>{
    for(let j=1;j<=6;j++)send(10,j===6?label:'',{turn:1,tilt:-9});
  };
  // Length in sixtieths of a metre. Past the east end of the work
  // table, clear the paint tins, go south through D3. Each centring
  // of the stick disarms run; re-click when we head along the hall.
  const go=(length,x,y,label,begin=false)=>{
    const lean=fast?1:.5,axes=[x*lean,y*lean],n=length/speed;
    if(begin)send(1,label+'-start',{axes,tilt:-9,run:fast});
    send(n-Number(begin),label,{axes,tilt:-9});
  };
  rotate('east-wall');rotate('face-south');
  go(96,0,-1,'bench-end',true);go(72,1,0,'clear-table');
  go(240,0,-1,'figure');go(180,1,0,'line-up');
  go(156,0,-1,'fire-door');
  // Sample the unaltered, continuously held tilt at closer intervals
  // as the Listener passes D3 or comes around the corner. The button
  // does not repeat. Compare the body-step hashes to the long packets.
  if(fast)go(132,0,-1,'through-d3');
  else{
    send(19,'crossing',{axes:[0,-.5],tilt:-9});
    send(15,'closest',{axes:[0,-.5],tilt:-9});
    send(15,'doorway',{axes:[0,-.5],tilt:-9});
    go(83,0,-1,'through-d3');
  }
  rotate('west-hall');
  if(fast){
    go(76,0,-1,'closing',true);go(60,0,-1,'chase');go(56,0,-1,'last-run');go(28,0,-1,'trolley');
  }else go(220,0,-1,'trolley',true);
  rotate('face-sheet');
  send(1,'duck',{crouch:true,tilt:-9});send(12,'low',{tilt:-21});
  // Before taking the grip, try closing 160 mm short of the bar,
  // then move that closed hand onto it. Only a fresh squeeze counts.
  const drop=rules.hand.eye-rules.hand.crouch;
  const grip=[H.ex-(36-220/hz),rules.hand.crouch-W.hem+drop,-W.in];
  const near=[grip[0]-.16,...grip.slice(1)];
  for(let i=1;i<=4;i++)send(3,i===4?'short-h9':'',{at:mix(hand,near,i/4),tilt:-21});
  send(1,'miss',{at:near,hold:true,tilt:-21});
  for(let i=1;i<=4;i++)send(2,i===4?'closed':'',{at:mix(near,grip,i/4),hold:true,tilt:-21});
  send(2,'release-sheet',{at:grip,tilt:-21});
  send(1,'grip-sheet',{at:grip,hold:true,tilt:-21});
  send(2,'holding-sheet',{at:grip,hold:true,tilt:-21});
  send(1,'open-hand',{at:grip,tilt:-21});
  send(per-k%per,'before-in',{at:grip,tilt:-21});send(1,'in',{at:grip,tilt:-21});
  for(let i=1;i<=4;i++)send(3,i===4?'draw-back':'',{at:mix(grip,hand,i/4),tilt:-21*(1-i/4)});
  send(23,'in-between');send(39,'beneath');send(1,'hidden-h9');send(14,'view-out');
  send(270*hz-k,'before-wake');send(1,'lamp-wakes');send(30,'after-wake');
  send(272*hz+1-k,'coming');send(hz,'nearby');send(5*per,'nearest');
  send(284*hz-k,'second');send(1,'read',{tablet:true});send(hz,'clear');
  send(per,'break-j6');send(3*per,'warning');
  send(1,'shut',{tablet:true});send(2*per,'ready-out');
  eq(hash(rows.slice(0,cut)),prefix);
  const names=fast?['face-south','fire-door','west-hall','closing','chase','last-run']:
    ['fire-door','crossing','closest','doorway','west-hall','trolley','miss','closed','grip-sheet',
      'in','in-between','beneath','hidden-h9','view-out','coming','nearby','nearest','clear','break-j6','warning','ready-out'];
  const marks=names.map(l=>L[l]);
  eq(timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  const commands=hash(rows);
  eq(commands,fast?'a95a3cb57c2c08f44f3f9ff0d3233eb1edd0d34ac609921e21913cdc56fbfc03':
    '7aa6f7bf671f340fb1abd3173dca4e38dd413abab8e09b46f907f9dc6f3a3b83');
  return {...p,cut,mode,commands,late:fast,payload:{rows,marks,after,eye,handsAndFloor:true}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const mode of modes){
    const p=itinerary(mode),{summary:s,beats,frames,events,creatures}=run(api,p);
    console.log(mode,p.rows.length,s.tape,s.steps,s.t,s.result,s.body,s.changes);
    console.log('Uses after Workshop',s.uses.filter(u=>u[0]>p.labels.finish));
    for(const r of frames.filter(r=>r.k>=p.labels.finish&&r.label)){
      const b=beats[r.t*4];
      console.log(r.label,r.k,r.t,...[r.x,r.z,r.yaw/d].map(x=>+x.toFixed(5)),r.pace,r.phase,r.tablet,
        r.pulses,r.cur?.kind,r.near,r.focus,r.prompt,b.mode,+b.dist.toFixed(2),b.heard);
    }
    console.log('Events',JSON.stringify(events.filter(e=>e.t>=224.75)));
    console.log('Closest',beats.filter(b=>b.t>224.75).sort((a,b)=>a.dist-b.dist).slice(0,2).map(b=>[b.t,b.dist,b.mode,b.at,b.guard]));
    console.log('At end',JSON.stringify(creatures.at(-1)),beats.at(-1).jobs);
  }
}
