// R649. Three separate pad tapes from the actual title. The witness
// never feeds the recorded game state back to the running player.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {schedule} from './valve-glance-live.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {apparatus} from './tree-xr-pipe.mjs';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const flat=v=>Math.fround(Math.abs(v)<1e-7?0:v);
export const original='dde266f3363180d8c3b4cd4fe1ca3dde26ed133d0d947f2c23a7b594ea88246a';
export function tape(mode){
  assert(['straight','look','quiet'].includes(mode));
  const slow=mode==='quiet',back=mode==='look',ref=schedule('catch');
  const {query}=ref,cut=slow?48:56;
  const rows=ref.rows.slice(0,cut),timeline=ref.timeline.slice(0,cut);
  const rest=ref.rows[55],labels={},offset=gripOffset('left');
  const H=map.hides[21];
  eq([query.seed,query.xrlight,query.sound,hz,per,rules.player.walk,rules.player.run,rules.player.sneak,
    XR.stick.dead,XR.turn.smooth,XR.way.pull,H.code,H.ex,H.ey],[666,'right',0,60,15,2,4,1,.15,90,.2,'H22',21.2,38.7]);
  eq([ref.timeline[47].k,ref.timeline[55].k,rest.left.rot],[2274,2387,[0,0,0,1]]);
  let k=timeline.at(-1).k;
  const add=(n,label,r)=>{
    assert(Number.isSafeInteger(n)&&n>0&&!Object.hasOwn(labels,label));
    while(n){
      const m=Math.min(n,hz);k+=m;n-=m;
      timeline.push({k,i:rows.length,label:n?'':label});rows.push({...r,n:m});
    }
    labels[label]=k;
  };
  function drive(n,x,z,label,{yaw=0,pitch=0,trigger=false,click=false,turn=0,hold=false,grip}={}){
    const r=structuredClone(rest),a=yaw*rad,f=slow?.5:1;
    const q=new Quaternion().setFromEuler(new Euler(pitch*rad,-a,0,'YXZ'));
    r.head.splice(3,4,...q.toArray().map(flat));
    const u=f*(x*Math.cos(a)+z*Math.sin(a)),v=f*(z*Math.cos(a)-x*Math.sin(a));
    for(const d of [u,v])assert(Math.abs(d)<1e-7||Math.abs(d)>XR.stick.dead,'avoid per-axis dead zone');
    r.left.axes.splice(2,2,flat(u),flat(v));
    r.right.axes[2]=flat(turn);r.left.buttons[0]=+trigger;r.left.buttons[1]=+hold;r.left.buttons[3]=+click;
    if(grip)r.left.pos=grip.map((u,i)=>flat(u-offset[i]));
    add(n,label,r);
  }
  if(slow){
    // Stop walking north 64 walking steps before the reversal. That is
    // the same distance as 32 running steps back, without the click.
    add(17,'cut',ref.rows[48]);eq(k,2291);
  }
  const speed=slow?4:1;
  for(const [steps,x,z,name] of [[60,1,0,'cross'],[7,1,0,'line'],[60,0,1,'south'],
    [27,0,1,'arch'],[21,1,0,'around'],[51,0,1,'settee']])drive(steps*speed,x,z,name);
  // At half deflection use angles that keep both components outside
  // the dead zone or exactly zero. Never ask the game to move a pose.
  if(slow)for(let j=1;j<=5;j++)drive(j<5?22:20,0,1,'turn'+j,{yaw:18*j});
  else for(let j=1;j<=9;j++)drive(3,0,1,'turn'+j,{yaw:10*j});
  labels.rail=k;
  drive(1,0,0,'press',{yaw:90,trigger:true});drive(1,0,0,'release',{yaw:90});
  if(slow)for(let j=1;j<=5;j++)drive(j<5?19:20,0,1,'back'+j,{yaw:90-18*j});
  else for(let j=1;j<=8;j++)drive(3,0,1,'back'+j,{yaw:90-90*j/8,click:j===1});
  labels.west=k;
  if(back){
    // A voluntary look right over the shoulder while moving west.
    // Keep looking that way for the last stride and through contact.
    for(let j=1;j<=9;j++)drive(3,-1,0,'glance'+j,{yaw:10*j,pitch:-2*j});
    const head={yaw:90,pitch:-18};
    for(const [n,name] of [[3,'glance'],[15,'chase'],[15,'run'],[15,'near'],[15,'office'],[4,'stride'],[1,'contact']])
      drive(n,-1,0,name,head);
  }else{
    for(const [n,name] of [[60,'run'],[30,'office'],[60,'desk'],[12,'locker-line']])drive(n*speed,-1,0,name);
    if(!slow)for(let j=1;j<=8;j++)drive(30,0,0,'wait'+j);
    else{
      // South, then the last 73 cm-steps of sneak. At this heading
      // local -x is east. Grip centre is half a metre in front of us.
      drive(60,0,0,'east',{turn:1});drive(60,0,0,'southward',{turn:1});
      drive(73,0,-1,'stop');
      const home=[-.2,1.21,-.24],target=[-.18,1.02,-.5];
      const at=(d,hold=true)=>({hold,grip:[target[0],target[1],target[2]+d],pitch:-38});
      for(let j=1;j<=6;j++)drive(4,0,0,'reach'+j,{pitch:-38*j/6,grip:home.map((x,i)=>x+(target[i]-x)*j/6)});
      drive(1,0,0,'close',at(0));drive(5,0,0,'still',at(0));
      for(const mm of [50,100,150,199,205])drive(mm>150?1:3,0,0,'pull'+mm,at(mm/1000));
      drive(1,0,0,'open',at(.205,false));
      for(let j=1;j<=6;j++)drive(4,0,0,'lift'+j,{pitch:-38*(1-j/6),
        grip:home.map((x,i)=>x+(at(.205).grip[i]-x)*(1-j/6))});
      for(let j=1;j<=14;j++)drive(15,0,0,'hide'+j);
    }
  }
  const commands=hash(rows);
  if(mode==='straight')eq(commands,original);
  if(!slow)eq([labels.rail,labels.press,labels.release,labels.west,labels.office],[2640,2641,2642,2666,2756]);
  return {mode,hand:'left',trackedTurn:true,watchLocker:true,query,commands,rows,timeline,labels};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const e=await engine();
  for(const mode of process.argv.slice(2)){
    const p=tape(mode),v=(await apparatus(e))(p),{summary:s}=v;
    console.log(mode,p.rows.length,p.commands,JSON.stringify(p.labels));
    console.log('Outcome',JSON.stringify([s.steps,s.t,s.offer,s.uses,s.changes,s.body,s.rules,v.publicResult]));
    console.log('Transitions',JSON.stringify(v.beats.filter((b,i)=>i&&b.mode!==v.beats[i-1].mode).map(b=>[b.step,b.t,b.mode,b.heard])));
    const compact=a=>a.map(x=>+x.toFixed(4));
    for(const a of v.frames.filter(f=>f.k>=p.labels.settee&&f.label)){
      const b=v.beats.findLast(b=>b.step<a.k);
      console.log(a.i,a.k,a.label,compact([a.x,a.z,a.yaw/rad]),a.pace,a.focus??'-',a.phase,a.prompt,
        a.near,a.cur?.held,a.cur?.d?.toFixed(4),b.mode,JSON.stringify(b.at));
    }
  }
}
