// R688. Continue the original recording rather than spawn by the arch.
// The entire controller stream is built before opening the game. There
// is no night object, pursuer or collision sensor in this module.
import assert from 'node:assert/strict';
import {hash,hz,map,per,rules} from './listener-walk.mjs';
import {route as original} from './diorama-route.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {XR} from '../../src/xr/numbers.js';
import {names,faces} from './trolley-keys.mjs';
import {finger} from './trolley-return.mjs';
const eq=assert.deepStrictEqual, f=v=>Math.fround(v)||0;
export const prefix='e7831e6657e11f354734186c5d28267b9c33e6649f6ab7d730de9a8269b87085';
export const from=5425, ordinal=194, seed=9, code='J6';
// Measured at the last unaltered sample of the H16 walk.
export const start=[40.69101340144054,15.934149074525244,2.8842689386187046];
const door=map.doors.find(o=>o.code==='D13'),job=map.jobs.find(o=>o.code===code);
eq([door.x,door.y,door.a,door.b,job.x,job.y,hz,per,XR.turn.smooth],[17,21.5,'armour','hall',.9,23.3,60,15,90]);

// Physical axes, not cell hops. On the west bearing a left strafe
// goes south. All coordinates are requested, never set in the game.
const west=18.1,through=[[0,10.6,'horse'],[1,job.y,'aroundHorse'],[0,job.x,'panel']];
export const lanes={
  north:[[0,west,'westPier'],[1,door.y,'archLine'],...through],
  south:[[1,25,'pastCases'],[0,west,'southAisle'],[1,door.y,'archLine'],...through],
  outside:[[1,27.2,'pastCases'],[0,west,'southAisle'],[1,door.y,'archLine'],...through]
};
export function append(base){
  const rows=base.rows.slice(),timeline=base.timeline.slice(),labels={...base.labels};
  const anchor=structuredClone(rows.at(-1));anchor.left.axes[3]=0;
  eq([anchor.left.axes,anchor.left.buttons,anchor.right.axes,anchor.right.buttons],
    [[null,null,0,0],[0,0,0,0,0,0,0],[null,null,0,0],[0,0,0,0,0,0,0]]);
  const now=()=>timeline.at(-1).k;
  function send(n,label='',{axes=[0,0],click=false,stick=0,x=false,y=false,grab=false,pos=anchor.left.pos,pitch=0}={}){
    assert(n>0&&Number.isSafeInteger(n)&&(!label||!Object.hasOwn(labels,label)),label);
    for(;n>0;n-=hz){
      const q=structuredClone(anchor);q.n=Math.min(n,hz);
      q.left.axes.splice(2,2,...axes.map(f));q.right.axes[2]=f(stick);
      q.left.buttons[1]=+grab;q.left.buttons.splice(3,3,+click,+x,+y);q.left.pos=pos.map(f);
      const a=pitch*Math.PI/360;q.head.splice(3,4,f(Math.sin(a)),0,0,f(Math.cos(a)));
      const k=now()+q.n;
      timeline.push({i:rows.length,k,label:n<=hz?label:''});
      rows.push(q);if(n<=hz&&label)labels[label]=k;
    }
  }
  const finish=(opts={})=>({...base,labels,rows,timeline,commands:hash(rows),opts:{...base.opts,...opts}});
  return {send,now,finish,rest:anchor.left.pos};
}

export function walk({lane,pace,wait=0,screen=60,tablet=true}){
  const p=original('still');
  eq([p.seed,p.rows.length,p.timeline.at(-1).k,hash(p.rows)],[seed,ordinal,from,prefix]);
  assert(['run','walk','sneak'].includes(pace)&&Object.hasOwn(lanes,lane));
  const {send,finish}=append(p);
  const angle=start[2]-Math.PI/2,rate=XR.turn.smooth*Math.PI/180/hz,count=Math.ceil(angle/rate);
  send(count,'faceWest',{stick:angle/(rate*count)});
  send(1,'read',{x:tablet});send(screen-1,'alert');
  send(1,'lower',{x:tablet});send(30,'clear');
  if(wait)send(wait,'pause');
  const stride=rules.player[pace]/hz,tilt=pace==='sneak'?.5:1;
  const pos=start.slice(0,2);let click=pace==='run';
  for(const [axis,to,label] of lanes[lane]){
    const distance=to-pos[axis],n=Math.round(Math.abs(distance)/stride);
    const dir=Math.sign(distance),axes=axis?[-dir*tilt,0]:[0,dir*tilt];
    const first=click;
    if(first){send(1,'dash',{axes,click});click=false;}
    send(n-Number(first),label,{axes});
    pos[axis]+=n*stride*dir;
  }
  send(1,'stop');return finish({pace,lane,wait,screen,tablet});
}
// Body stops from a prior controller rehearsal; no position is written
// to the body or to its headset. Check the stop on each replay.
export const stands={
  run:[.8910135287114753,23.267483098596994,1.570796344150133]
};
export function press(base,{pose=stands[base.opts.pace],depth=.010,after=120,check=true}={}){
  const [x,z,yaw]=pose,{send,rest,now,finish}=append(base);
  const c=Math.cos(yaw),s=Math.sin(yaw),pitch=-24;
  const point=([a,b,d],inset)=>[c*(a-x-inset)-s*(d-z),b,s*(a-x-inset)+c*(d-z)].map((v,j)=>f(v-finger[j]));
  const blend=(a,b,t)=>a.map((v,i)=>f(v+(b[i]-v)*t));
  let last=rest;
  for(const [i,face] of faces.entries()){
    const name=names[i].slice('reset_key_'.length);
    const hover=point(face,-.022),small=point(face,.005),pos=point(face,depth);
    const count=i?3:8;
    for(let j=1;j<=count;j++)send(i?3:5,j===count?'hover'+name:'',
      {pos:blend(last,hover,j/count),pitch:i?pitch:pitch*j/count});
    send(1,'short'+name,{pos:small,pitch});
    send(1,'touch'+name,{pos,pitch});
    for(let beat=1;beat<=4;beat++)send(per-(now()-1)%per,'hold'+name+'_'+beat,{pos,pitch});
    send(4,'lift'+name,{pos:hover,pitch});last=hover;
  }
  for(let j=1;j<=6;j++)send(5,j===6?'rest':'',{pos:blend(last,rest,j/6),pitch:pitch*(1-j/6)});
  send(1,'check',{x:check});send(59,'list');send(1,'down',{x:check});
  if(after)send(after,'end');
  return finish({pose,depth,after,check});
}
// Move only the two X presses, not the stick or the passage of time.
// Split the stick packets identically in both trials.
export function glance(base,late){
  const a=5750,b=a+hz,p=markPackets(base,[a-1,a,b-1,b]);
  const open=late?a:p.labels.read,shut=late?b:p.labels.lower;
  for(const {i,k} of p.timeline)if(k>from){
    const row=p.rows[i]=structuredClone(p.rows[i]);
    row.left.buttons[4]=Number(k===open||k===shut);
    if(row.left.buttons[4])eq(row.n,1);
  }
  eq(shut-open,hz);
  return {...p,commands:hash(p.rows),opts:{...p.opts,late,open,shut}};
}
// Move away from the west wall before heading north: three displays
// obstruct the direct path from the sensor to the sentry box.
export function withdraw(base,{pace='run',wait=0,hold=0}={}){
  const {send,finish}=append(base),speed=rules.player[pace],tilt=pace==='sneak'?.5:1;
  const h=map.hides.find(h=>h.code==='H11'),steps=Math.round(1.2*hz/speed);
  const north=Math.round((base.opts.pose[1]-h.ey)*hz/speed);
  if(wait)send(wait,'linger');
  send(hz,'northTurn',{stick:1});
  send(1,'leftPanel',{axes:[tilt,0],click:pace==='run'});
  send(steps-1,'clearWall',{axes:[tilt,0]});
  send(north,'pastSuits',{axes:[0,-tilt]});
  send(steps,'atBox',{axes:[-tilt,0]});
  send(5,'boxStop',{pitch:-12});send(8,'boxDoor',{pitch:-25});
  if(hold)send(hold,'waitHere',{pitch:-25});
  return finish({leaving:pace,wait,hold});
}
export function trim(tape,at,marks){
  const p=markPackets(tape,marks);
  const timeline=p.timeline.filter(q=>q.k<=at),rows=p.rows.slice(0,timeline.length);
  eq(timeline.at(-1).k,at);eq(hash(rows.slice(0,ordinal)),prefix);
  const labels=Object.fromEntries(Object.entries(p.labels).filter(([,k])=>k<=at));
  return {...p,rows,timeline,labels,marks,commands:hash(rows)};
}

// The reference play stops only at a real contact or at the agreed
// last sample. Even the unsuccessful run includes the Enter release.
export const order=['quiet','dash','clear','again'];
export const contacts={quiet:5656,dash:6721,again:7051};
export const caughtAt={quiet:94.25,dash:112,again:117.5};
const end=7261;
export const shots={
  quiet:[5425,5476,5536,5567,5609,5639,5655,5656],
  dash:[5536,5609,5703,5746,5809,6113,6381,6691,6706,6720,6721],
  clear:[5425,5536,5703,5731,5809,6042,6113,6207,6381,6422,6451,6526,6601,6691,6706,6740,6800,6880,6940,7034,7171,end],
  again:[5809,6691,6706,6800,6940,7034,7050,7051]
};
// Keep the tablet's own cadence. With just two displays in a second
// its due feed can be repainted in a diagnostic redraw. Subdivide the
// same held inputs to put the fourth display at the moving picture.
const cadence=[5497,5517,5785,6761,6781];
const cuts=[...new Set([...Object.values(shots).flat(),...cadence])].sort((a,b)=>a-b);
export function windows(mode){
  assert(order.includes(mode));
  return mode==='quiet'||mode==='dash'?[[5477,5537]]:
    [[5750,5810],...mode==='again'?[[6741,6801]]:[]];
}
export function exposures(p){
  const pairs=windows(p.mode),shutters=[];
  eq([rules.stage.feed.every,rules.stage.feed.pictures],[6,3]);
  for(const [a,b] of pairs){
    const display=p.timeline.filter(t=>t.k>=a&&t.k<b);
    eq([b-a,display.length,display[0].k,display.at(-1).k],[hz,4,a,b-1]);
    assert(display.slice(1).every(t=>p.rows[t.i].n>=rules.stage.feed.every));
    assert(display.slice(0,-1).every(t=>!p.marks.includes(t.k)));
    assert(p.marks.includes(b-1));
    shutters.push(a,b-1);
  }
  eq(p.timeline.filter(({i,k})=>k>from&&p.rows[i].left.buttons[4]).map(t=>t.k),pairs.flat());
  return shutters;
}
export function route(mode,depth=.010){
  assert(order.includes(mode));
  const quiet=mode==='quiet',last=contacts[mode]??end;
  let p=walk({lane:'south',pace:quiet?'sneak':'run'});
  if(!quiet){
    p=glance(p,mode!=='dash');
    p=withdraw(press(p,{depth,check:mode==='again',after:1}),{hold:240});
  }
  const q=trim(p,last,cuts.filter(k=>k<=last));
  eq(q.timeline.filter(t=>shots[mode].includes(t.k)).map(t=>t.k),shots[mode]);
  return {...q,mode,marks:shots[mode],last};
}
export function pair(short,long,expected){
  const diff=[];
  for(const [i,row] of short.rows.entries()){
    const other=structuredClone(long.rows[i]);
    eq(short.timeline[i].k,long.timeline[i].k);
    if(row.left.buttons[4]!==other.left.buttons[4]){
      eq(row.n,1);diff.push([short.timeline[i].k,row.left.buttons[4],other.left.buttons[4]]);
      other.left.buttons[4]=row.left.buttons[4];
    }
    eq(row,other,'non-tablet difference: '+i);
  }
  eq(diff,expected);
  return diff;
}
export function isolate(){
  const clear=route('clear'),dash=route('dash'),again=route('again'),quiet=route('quiet');
  eq(quiet.rows.slice(0,ordinal),clear.rows.slice(0,ordinal));
  const still=quiet.timeline.findIndex(t=>t.k===quiet.labels.clear);
  eq(quiet.rows.slice(0,still+1),dash.rows.slice(0,still+1));
  return {first:pair(dash,clear,[[5477,1,0],[5537,1,0],[5750,0,1],[5810,0,1]]),
    second:pair(again,clear,[[6741,1,0],[6801,1,0]]),same:still+1};
}
