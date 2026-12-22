// R576. Controller packets for a first-night encounter, from the title.
// No programmatic placement or navigation after starting. 0 <= tilt <= 1.
import {shift} from './tree-xr-device.mjs';
import assert from 'node:assert/strict';
import {Quaternion,Vector3,Euler} from 'three';
import {hz,per,hash,map,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,f=Math.fround,d=Math.PI/180;
export const seed=19,eye=640;
const {way:W}=XR,H=map.hides.find(h=>h.code==='H13');
const turn=(pitch,yaw=0)=>new Quaternion().setFromEuler(new Euler(pitch*d,yaw*d,0,'YXZ'));
const floats=a=>a.map(x=>f(x)||0);
function pad(hand,grip,q){
  const sh=new Vector3(...shift(hand)).applyQuaternion(q);
  return {pos:floats(grip.map((v,i)=>v-sh.getComponent(i))),rot:floats(q.toArray()),
    axes:[null,null,0,0],buttons:[0,0,0,0,0,0,0]};
}
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);

export const modes=['sneak','clatter','dash'];
export function route(mode,{slow=0,hesitate=0,lag=0,wide=false,straight=wide,lead=0}={}){
  assert(modes.includes(mode));
  const hand='left',light='right',s=1;
  eq([hz,per,XR.stick.dead,XR.stick.walkAt,XR.turn.smooth,rules.player.walk,rules.player.run,rules.player.sneak,rules.hand.eye],
    [60,15,.15,.7,90,2,4,1,1.62]);
  eq([map.start.x,map.start.y,H.kind,H.ex,H.ey,W.in,W.aside,W.high,W.pull,W.inside.push],
    [23,37.4,'soft',3.25,31.5,.45,.18,1.05,.2,.15]);
  const rows=[],timeline=[],labels={},query={mode:'live',tier:'quest',seed,sound:0,xrlight:light};
  const rest=[-.2*s,1.21,-.24],lamp=[.24*s,1.31,-.30],lampQ=turn(-7,6*s);
  const headset=(p,y)=>[0,f(rules.hand.eye),0,...floats(turn(p,y).toArray())];
  let k=0;
  function send(n,label='',{axes=[0,0],stick=0,click=false,tablet=false,trigger=false,
    grab=false,grip=rest,pitch=0,glance=0,beam=lampQ}={}){
    assert(Number.isSafeInteger(n)&&n>=0&&(!label||!Object.hasOwn(labels,label)),label);
    do{
      const m=Math.min(n,hz),q={n:m,head:headset(pitch,glance),[hand]:pad(hand,grip,turn(0)),[light]:pad(light,lamp,beam)};
      q.left.axes.splice(2,2,...floats(axes));q.right.axes[2]=f(stick);
      q.right.buttons[0]=+trigger;q.left.buttons[3]=+click;
      q[hand].buttons[4]=+tablet;q[hand].buttons[1]=+grab;
      const i=rows.length;
      if(i>2){assert(m>0);k+=m;}
      rows.push(q);timeline.push({i,k,label:n<=hz?label:''});
      n-=m;
    }while(n>0);
    if(label)labels[label]=k;
  }
  const to=(end,label,ctrl)=>send(end-k,label,ctrl);
  send(0,'enter');send(hz,'title');send(0,'start',{trigger:true});
  // Match the old flat walk's lane and approach to N18. The two-tick
  // smooth turn cancels the slight angle of the office's west door.
  const door=map.doors.find(p=>p.code==='D20');
  const yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y);
  const rate=d*XR.turn.smooth/hz;
  send(2,'west',{stick:(yaw-Math.PI/2)/(2*rate)});
  send(1,'click',{axes:[0,-1],click:true});
  send(52,'door',{axes:[0,-1]});
  // With the first, tighter line one sprint step is lost against
  // the south plinth. Keep it available as a negative control.
  send(wide?86:85,'plinth',{axes:[0,-1]});
  send(13,'north',{axes:[1,0]});
  send(wide?34:35,'lane',{axes:[0,-1]});
  send(80,'approach',{axes:[1,0]});
  send(1,'lift');
  send(3,'align',{axes:[.5,0]});
  send(1,'stop',{axes:[0,-.5]});
  // Stay in the game through the sleep, the wake and the patrol.
  // Every interval is at most one second, including the long wait.
  assert(Number.isInteger(lead)&&lead>=0&&lead*per<7000);
  to(7711-lead*per,'patrol');
  const down={pitch:-62,beam:turn(-67,23)};
  for(let j=1;j<=6;j++)send(5,'',{pitch:-62*j/6,beam:turn(-7-60*j/6,6+17*j/6)});
  send(15,'ready',down);
  // One walk step and one still step vs two half-length sneaking
  // steps. Same finish, same strongest footstep in this rules window.
  // The flat station finished 3 mm inside the contact circle. A full
  // tilt has a fixed speed, so use two pairs of steps symmetric about
  // that radius. No fractional body step or direct pose adjustment.
  const N=map.noise.find(o=>o.code==='N18'),x0=11.45,z0=31.15;
  const radius=.45-.003,yawTo=Math.atan2(z0-N.y,x0-N.x);
  const dx=Math.hypot(x0-N.x,z0-N.y)-radius,walkStep=rules.player.walk/hz;
  const angle=Math.acos(dx/(4*walkStep));
  const aim=a=>straight?[0,-1]:[Math.sin(a),-Math.cos(a)];
  const left=aim(yawTo-angle),right=aim(yawTo+angle);
  const walk={...down,axes:right},quiet={...down,axes:right.map(x=>x/2)};
  if(!straight)send(2,'toe',{...down,axes:left});
  send(straight?3:1,'brink',walk);
  send(1,'cross',mode==='sneak'?quiet:walk);
  send(1,'matched',mode==='sneak'?quiet:down);
  send(10,'sound',down);
  const cross=k;
  let reach=null,slide=null;
  if(mode!=='dash'){
    // Turn right with the stick, looking over the right shoulder too.
    // The aim is a fixed choreography, never a read of the enemy.
    for(let j=1;j<=15;j++){
      const u=Math.min(1,j/12),a=-67.5*u;
      send(5,j===6?'turn':j===12?'shoulder':j===15?'corner':'',
        {glance:a,stick:1,pitch:-62+46*u,beam:turn(-67+54*u,23-85*u)});
    }
    const watch={glance:-67.5,pitch:-16,beam:turn(-13,-62)};
    send(15,'incoming',watch);send(14,'near',watch);send(1,'answer',watch);
    send(3*hz,'still',watch);
  }else{
    // A full click starts the run. Release before any light-tilt
    // steps: a light tilt without centring first is still a run.
    assert(Number.isInteger(slow)&&slow>=0&&slow<100);
    if(hesitate)send(hesitate,'delay',down);
    const diag=[-Math.SQRT1_2,-Math.SQRT1_2];
    send(1,'sprint',{axes:diag,click:true,pitch:-57,beam:turn(-62,21)});
    send(6,'straight',{axes:diag,pitch:-48,beam:turn(-55,17)});
    for(let j=1;j<=4;j++)send(4,'',{axes:[0,-1],pitch:-48+10*j,beam:turn(-55+12*j,17-3*j)});
    const stride=rules.player.run/hz;
    const x=x0+2*walkStep*(left[1]+right[1])-(116+7*Math.SQRT1_2)*stride;
    const z=z0-2*walkStep*(left[0]+right[0])+7*Math.SQRT1_2*stride;
    const end=k+100-slow+slow*4+(slow?1:0);
    reach=[z-H.ey+W.aside,W.high,H.ex-W.in-x];
    if(slow){
      send(100-slow,'last-run',{axes:[0,-1]});send(1,'centre');
    }
    const pace=slow ? .5 : 1;
    if(k<end-15)to(end-15,'running',{axes:[0,-pace]});
    const len=end-k;
    for(let j=1;j<=len;j++){
      const u=j/len;
      send(1,j===len?'arrive':j===Math.floor(len/2)?'reach':'',
        {axes:[0,-pace],grip:blend(rest,reach,u),pitch:-8-34*u,beam:turn(-7-26*u,6+14*u)});
    }
    const closed={pitch:-42,beam:turn(-33,20),grip:reach,grab:true};
    send(1,'hover',{...closed,grab:false});send(1,'grasp',closed);
    if(lag)send(lag,'wait',closed);
    const pull=mm=>({...closed,grip:[reach[0]-mm/1000,...reach.slice(1)]});
    for(let i=1;i<=8;i++)send(1,i===5?'half':'',pull(i*20));
    send(1,'short',pull(199));send(1,'slide',pull(201));slide=k;
    send(16,'entering',pull(201));
    for(let j=1;j<=6;j++)send(4,'',{grip:blend(pull(201).grip,rest,j/6),
      pitch:-42+7*j,beam:turn(-33+26*j/6,20-14*j/6)});
    send(34,'last');send(2,'shelter');send(15,'through');send(30,'outside');
    send(60,'search');send(4*hz,'hold');send(8*hz,'safe');
  }
  const {turn:faceTurn,face,black}=rules.stage.catch;
  const dark=Math.round((faceTurn+face)*hz),title=Math.round((faceTurn+face+black)*hz);
  eq([dark,title],[84,180]);
  const after=[6,18,36,72,dark,dark+1,120,title,title+hz];
  const labelsToShoot={sneak:['door','ready','sound','corner','answer'],
    clatter:['sound','turn','shoulder','corner','incoming','near'],
    dash:['sound','straight','running','arrive','grasp','short','slide','entering','last','shelter','through','outside','search','hold','safe']};
  const marks=labelsToShoot[mode].map(v=>labels[v]).filter(Number.isInteger);
  eq(marks,[...new Set(marks)].sort((a,b)=>a-b));
  return {mode,hand,query,rows,timeline,labels,reach,slide,after,cross,lead,commands:hash(rows),
    late:mode==='clatter',payload:{rows,marks,after,eye,handsAndFloor:true}};
}
