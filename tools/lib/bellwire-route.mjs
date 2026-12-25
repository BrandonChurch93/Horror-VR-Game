// R691. Same title, alert, time in cover through 271.75 s, then a
// measured difference in the wait. Hands and sticks run open loop.
import assert from 'node:assert/strict';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route as awning,tent,stop,windows as prior} from './awning-route.mjs';
import {trim,append} from './crossing-route.mjs';
import {beat,at,aside,edge,motion} from './tent-out-inputs.mjs';
import {arc} from './phone-route.mjs';

const eq=assert.deepStrictEqual;
export const from=16306,count=500,prefix='90fc30a9017dca547a6ead1e21db3379788592ecd4d148d40a0470ac38a1d5bd';
export const order=['now','later','clear'];
export const delayAt={now:from,later:stop,clear:stop+30*hz};
export const job=map.jobs.find(j=>j.code==='J2');
eq([hz,per,XR.turn.smooth,rules.player.run,job.x,job.y,job.secs,job.room,edge.code],
   [60,15,90,4,42.9,2.2,4,'staff',tent.code]);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export function beginning(){
  const a=awning('run'),start=trim(a,from,[from]);
  eq([start.rows.length,start.commands,start.labels.dropTablet],[count,prefix,16276]);
  return start;
}
export function walk(mode){
  assert(order.includes(mode));
  const base=beginning(),delay=delayAt[mode]-from;
  const {send,rest,now,finish}=append(base);
  if(delay)send(delay,'patrolPast');
  const depart=now();
  // Use the real resting ray at the end of the tablet motion. The
  // previous tent experiment used a different starting and resting pose.
  const moves=motion();
  for(let i=1;i<=6;i++)send(4,i===6?'onEdge':'',{pos:mix(rest,at,i/6)});
  send(beat.rest,'stillEdge',{pos:at});
  send(1,'closeEdge',{pos:at,grab:true});
  send(beat.close-1,'gripping',{pos:at,grab:true});
  for(let i=0;i<beat.draw;i++){
    const [pos,g]=moves[beat.reach+beat.rest+beat.close+i];eq(g,1);
    send(1,i===15?'almost':i===16?'enough':i===17?'drawn':'',{pos,grab:true});
  }
  send(beat.hold,'heldAside',{pos:aside,grab:true});
  for(let i=1;i<=6;i++)send(4,i===6?'freeHand':'',{pos:mix(aside,rest,i/6)});
  send(depart+105-now(),'out');
  send(30,'clearTent');
  // A click starts a sprint. Let go of the stick for a smooth quarter
  // turn, then click again. On a strafe the sprint continues.
  const route=[],pos=[tent.ex,tent.ey];
  let click=true;
  function look(stick,label){send(hz,label,{stick});click=true;}
  function go(axis,target,axes,label,speed=rules.player.run){
    const sign=Math.sign(target-pos[axis]),n=Math.round(Math.abs(target-pos[axis])*hz/speed);
    route.push({start:now()+1,last:now()+n,axis,sign,speed,label});
    if(click)send(1,'',{axes,click:speed===rules.player.run});
    send(n-Number(click),label,{axes});
    click=false;pos[axis]+=sign*n*speed/hz;
  }
  const forward=[0,-1],left=[-1,0],right=[1,0];
  look(1,'northAisle');
  go(1,21.5,forward,'byArch');
  look(1,'faceHall');
  go(0,25.95,forward,'byDais');
  look(-1,'faceNorth');
  go(1,18,forward,'pastGlass');
  go(0,30,right,'byMammoth');
  go(1,11.5,forward,'byCorridor');
  look(1,'faceStaff');
  go(0,46,forward,'staffDoor');
  look(-1,'faceTable');
  go(1,7,forward,'byTable');
  go(0,44,left,'pastTable');
  go(1,job.y,forward,'byPhone');
  look(-1,'facePhone');
  go(0,job.x,forward,'atPhone',rules.player.walk);
  send(1,'haltPhone');
  return finish({mode,depart,delay,route,pos});
}

export function handset(base){
  const {send,now,rest,finish}=append(base),[x,z]=base.opts.pos;
  const offset=shift('left'),pitch=-24;
  const hand=u=>{
    const [a,b,c]=arc(u);
    return [z-c,b,a-x].map((v,i)=>v-offset[i]);
  };
  for(let j=1;j<=8;j++)send(5,j===8?'touchPhone':'',{pos:mix(rest,hand(0),j/8),pitch:pitch*j/8});
  send(per-(now()-1)%per,'readyPhone',{pos:hand(0),pitch});
  send(1,'takePhone',{pos:hand(0),pitch,grab:true});
  send(per-1,'receiver1',{pos:hand(0),pitch,grab:true});
  for(let i=2;i<=16;i++){
    const pose={pos:hand(i/16),pitch,grab:true};
    if(i===16)send(per-1,'beforeGreen',pose);
    send(i===16?1:per,'receiver'+i,pose);
  }
  send(per,'springBack',{pos:hand(1),pitch,grab:true});
  for(let j=1;j<=6;j++)send(5,j===6?'phoneDown':'',{pos:mix(hand(1),rest,j/6),pitch:pitch*(1-j/6)});
  send(1,'showResult',{x:true});send(20);send(20);send(hz-41,'phoneList');
  send(1,'lowerResult',{x:true});send(30,'afterCall');
  return finish();
}

// First actual interruption in each rehearsal. Split a packet here so
// the catch clock starts at zero; never schedule a catch in the game.
export const contacts={now:17941,later:18541,clear:20926};
export const windows=prior;
export const common=[16201,16275,from];
export const attempts=[17752,17806,17807,17866,17911,17926,17940];
export function route(mode){
  const p=handset(walk(mode)),d=p.opts.depart,last=contacts[mode];
  const flap=[d+30,d+31,d+49,d+50];
  const marks=[...common,...d>from?[18211,18346,stop]:[],...d>stop?[18721,d]:[],
    ...flap,d+60,d+105,...mode==='now'?
    [16441,16659,16861,17033,17191,17236,17431,17491,17626,...attempts]:
    mode==='clear'?[20356,20574,20716,20776,20836,20888,20911]:[],
    ...mode==='now'?[]:[last-1],last];
  const q=trim(p,last,marks);
  eq(hash(q.rows.slice(0,count)),prefix);
  eq(q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  eq(q.timeline.filter(t=>q.rows[t.i].left.buttons[4]).map(t=>t.k),windows.flat());
  eq([q.labels.closeEdge,q.labels.enough,q.labels.out],[d+31,d+50,d+105]);
  return {...q,mode,last,marks,flap};
}

// Ignore how packets are split for photography. Compare every tick
// from the first movement until contact, not just the start/end poses.
function controls(p){
  const out=[];
  for(const {i,k} of p.timeline.slice(count)){
    const {n,...input}=p.rows[i];
    if(k<=p.opts.depart){
      const {n:ignored,...still}=p.rows[count-1];eq(input,still);
    }else for(let j=0;j<n;j++)out.push(input);
  }
  eq(out.length,p.last-p.opts.depart);
  return out;
}
export function isolate(){
  const run=controls(route('now'));
  return order.map(k=>{
    const p=route(k),other=controls(p);
    eq(hash(other),hash(run.slice(0,other.length)),k+' different gesture or route');
    return [p.opts.delay,other.length,hash(other)];
  });
}
