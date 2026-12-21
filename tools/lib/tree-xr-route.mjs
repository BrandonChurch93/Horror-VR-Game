// R553–554. The first burst pipe, played from the title with two controllers.
// A script of pad readings, not of game positions. Distances below are used
// only to choreograph the controller in its own tracking space.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Quaternion,Vector3,Euler} from 'three';
import {hz,per,hash,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,f=Math.fround,d=Math.PI/180;
export const seed=666,eye=640;
export const offset=JSON.parse(read('tools/lib/night-xr-inputs.json')).offset;
export const mirrored=a=>[-a[0],a[1],a[2]];
export const hands=['left','right'];
export const gripOffset=hand=>hand==='left'?offset:mirrored(offset);
const {way:W}=XR,H=map.hides.find(h=>h.code==='H15');
const turn=(pitch,yaw=0)=>new Quaternion().setFromEuler(new Euler(pitch*d,yaw*d,0,'YXZ'));
const floats=a=>a.map(x=>f(x)||0);
function pad(hand,grip,q){
  const sh=new Vector3(...gripOffset(hand)).applyQuaternion(q);
  return {pos:floats(grip.map((v,i)=>v-sh.getComponent(i))),rot:floats(q.toArray()),
    axes:[null,null,0,0],buttons:[0,0,0,0,0,0,0]};
}
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);

export function tape(hand,slide=2520,{finish=3860}={}){
  assert(hands.includes(hand));
  const s=hand==='left'?1:-1,light=s===1?'right':'left';
  eq([hz,per,XR.stick.dead,XR.turn.smooth,rules.player.walk,rules.player.run,rules.hand.eye],
    [60,15,.15,90,2,4,1.62]);
  eq([map.start.x,map.start.y,H.kind,H.ex,H.ey,W.in,W.aside,W.high,W.pull,W.inside.push],
    [23,37.4,'soft',20.9,28.4,.45,.18,1.05,.2,.15]);
  const rows=[],timeline=[],labels={},query={mode:'live',tier:'quest',seed,sound:0,xrlight:light};
  const rest=[-.2*s,1.21,-.24],lamp=[.24*s,1.31,-.30],lampQ=turn(-7,6*s);
  const headset=p=>[0,f(rules.hand.eye),0,...floats(turn(p).toArray())];
  let k=0;
  function send(n,label='',{axes=[0,0],stick=0,click=false,tablet=false,trigger=false,
    grab=false,grip=rest,pitch=0,beam=lampQ}={}){
    assert(Number.isSafeInteger(n)&&n>=0&&(!label||!Object.hasOwn(labels,label)),label);
    do{
      const m=Math.min(n,hz),q={n:m,head:headset(pitch),[hand]:pad(hand,grip,turn(0)),[light]:pad(light,lamp,beam)};
      q.left.axes.splice(2,2,...floats(axes));q.right.axes[2]=f(stick);
      q.right.buttons[0]=+trigger;q.left.buttons[3]=+click;
      q[hand].buttons[4]=+tablet;q[hand].buttons[1]=+grab;
      const i=rows.length;
      if(i>2)k+=m;
      rows.push(q);timeline.push({i,k,label:n<=hz?label:''});
      n-=m;
    }while(n>0);
    if(label)labels[label]=k;
  }
  const to=(end,label,ctrl)=>send(end-k,label,ctrl);
  send(0,'enter');send(hz,'ready');send(0,'start',{trigger:true});
  // From the default view toward D20, smooth-turn to face north. No
  // snap, pose reset, accelerated movement or orientation override.
  const door=map.doors.find(r=>r.code==='D20');
  const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y),rate=d*XR.turn.smooth/hz;
  const n=Math.ceil(yaw/rate);
  send(n,'north',{stick:yaw/(n*rate)});
  to(1515,'office');send(1,'raise',{tablet:true});to(1561,'pipe');
  send(1,'lower',{tablet:true});to(1590,'leave');
  send(166,'lobby',{axes:[1,0]});
  send(192,'past-desk',{axes:[0,-1]});
  send(15,'arch',{axes:[1,0]});
  send(48,'hall',{axes:[0,-1]});
  send(87,'aisle',{axes:[-1,0]});
  to(2154,'pause');to(2340,'before',{axes:[0,-1]});
  send(1,'warning',{axes:[0,-1]});to(2355,'split',{axes:[0,-1]});
  // Back up while looking north, then strafe west and curve south
  // around the pier with the turn stick. Don't let go between legs.
  send(1,'run',{click:true,axes:[0,1]});send(14,'hear',{axes:[0,1]});
  send(16,'look-back',{axes:[0,1]});send(1,'turn-corner',{axes:[0,1]});
  send(36,'past-pier',{axes:[-1,0]});
  const arc={axes:[-1,0],stick:-1};
  send(30,'half-turn',arc);send(25,'clearing',arc);send(2,'before-offer',arc);
  send(1,'offer',arc);send(2,'west',arc);
  // Integrate the stick arc on paper, not from the session. Only the
  // grip-space target is derived here. Incorrect travel will miss it.
  let x=map.start.x+(166+15-87)*rules.player.walk/hz;
  let z=map.start.y-(192+48+201)*rules.player.walk/hz;
  const stride=rules.player.run/hz;
  x-=36*stride;z+=32*stride;
  for(let j=1;j<=60;j++){x-=stride*Math.cos(rate*j);z+=stride*Math.sin(rate*j);}
  z+=15*stride;x-=5*stride;
  const reach=[z-H.ey+s*W.aside,W.high,H.ex-W.in-x];
  const down=turn(-31,19*s);
  send(5,'closer',{axes:[-1,0]});
  for(let j=1;j<=5;j++)send(j<=2?5:1,j===5?'reach':'',{axes:j<=2?[-1,0]:[0,-1],pitch:-j*8,
    grip:blend(rest,reach,j/5),beam:turn(-7-24*j/5,(6+13*j/5)*s)});
  send(2,'stop',{axes:[0,-1],pitch:-40,grip:reach,beam:down});
  const held={pitch:-40,grip:reach,beam:down,grab:true};
  send(1,'hover',{...held,grab:false});send(1,'grasp',held);
  const motion=(a,m)=>({...a,grip:[a.grip[0]-s*m,a.grip[1],a.grip[2]]});
  const draw=(a,m,label,n=1)=>send(n,label,motion(a,m));
  // Delay only the movement of a closed hand. The grip, gaze and
  // end of the sprint are identical on the two sides of the boundary.
  assert(slide>=k+11);
  const keep=motion(held,W.pull+.001);
  const inside={pitch:0,grip:[-s*W.inside.aside,rules.hand.eye-W.inside.under,-W.inside.far],grab:true};
  // Same packet boundaries too, including the adjacent decisions.
  const lead=Math.min(slide-10,2525),end=Math.max(slide,2536);
  to(lead,'still',held);
  for(let i=lead+1;i<=end;i++){
    const j=i-slide+10;
    const mm=j<=0?0:j<=8?j*20:j===9?199:201;
    draw(held,mm/1000,j===5?'half':j===9?'short':j===10?'slide':'');
  }
  if(k<2551)to(2551,'entering',keep);
  to(2580,'waiting',keep);
  for(let j=1;j<=5;j++)send(3,j===5?'level':'',{...inside,pitch:-40+j*8,
    grip:blend(keep.grip,inside.grip,j/5),beam:turn(-31+24*j/5,(19-13*j/5)*s)});
  for(const [end,label] of [[2596,'through'],[2611,'toward'],[2625,'contact'],[2626,'nearby'],
    [2656,'outside'],[2701,'search'],[2851,'listen'],[3001,'hold'],[3226,'quiet'],[3721,'covered']]){
    if(end>finish)break;
    to(end,label,inside);
  }
  if(finish>=3860){
    // Sweep a second time without opening, return and deliberately
    // let go before a second squeeze. Soft fabric is slid, not pushed.
    const out={...inside,pitch:-28};
    for(let j=1;j<=4;j++)draw({...out,pitch:-7*j},.04*j,j===4?'closed-slide':'',3);
    for(let j=3;j>=0;j--)draw(out,.04*j,j===0?'back':'',3);
    send(1,'release',{...out,grab:false});send(1,'regrip',out);
    for(let j=1;j<=6;j++)draw(out,.02*j,'',2);
    draw(out,W.inside.push-.001,'exit-short');draw(out,W.inside.push+.001,'exit-slide');
    const waitOut=motion(out,W.inside.push+.001);
    to(3781,'leaving',waitOut);
    send(1,'open',{...waitOut,grab:false});to(3841,'free');to(finish,'outside-again');
  }
  const {turn:catchTurn,face,black}=rules.stage.catch;
  const dark=Math.round((catchTurn+face)*hz),title=Math.round((catchTurn+face+black)*hz);
  eq([dark,title],[84,180]);
  const after=[6,18,36,72,dark,dark+1,120,title,title+hz];
  return {hand,query,rows,labels,timeline,slide,reach,after,commands:hash(rows)};
}

export const modes=['left','later','right','right-later'];
export function route(mode){
  assert(modes.includes(mode));
  const late=mode.endsWith('later'),right=mode.startsWith('right');
  const plan=tape(right?'right':'left',late?2536:2535);
  const {labels,rows,after}=plan;
  const sample=late?['grasp','short','slide','entering','level','through']:
    ['pipe','warning','look-back','past-pier','offer','hover','grasp','half','short','slide',
      'entering','toward','nearby','outside','search','listen','quiet','closed-slide',
      'regrip','exit-short','exit-slide','outside-again'];
  const marks=sample.map(k=>labels[k]);eq(marks,[...new Set(marks)].sort((a,b)=>a-b));
  assert(marks.every(Number.isSafeInteger));
  return {...plan,mode,late,sample,payload:{rows,after,marks,eye,handsAndFloor:true}};
}
