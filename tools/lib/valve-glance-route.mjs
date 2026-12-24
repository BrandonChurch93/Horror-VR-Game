// R645. Real title starts, all the way through the tree, the return walk and
// the repair. No read of an actor or guard feeds the sticks. The two angles
// below are player inputs; the camera is never set in world space.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3,Euler,Quaternion} from 'three';
import {onward,apparatus} from './tree-xr-pipe.mjs';
import {engine} from './dock-throw-replay.mjs';
import {tape,seed,gripOffset} from './tree-xr-route.mjs';
import {hash,hz,per,nav,world,map,rules} from './listener-walk.mjs';
const d=Math.PI/180,eq=assert.deepStrictEqual,F=a=>a.map(x=>Math.fround(x)||0);
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,t)=>a.map((v,i)=>v+t*(b[i]-v));
const turn=(right,up)=>new Quaternion().setFromEuler(new Euler(up*d,-right*d,0,'YXZ'));
const fixture=(a,side,q,grip)=>{
  const center=new Vector3(...gripOffset(side)).applyQuaternion(q);
  a[side].pos=F(grip.map((v,i)=>v-center.getComponent(i)));a[side].rot=F(q.toArray());
};
const rim=map.jobs.find(j=>j.code==='J4');
eq([seed,hz,per,rules.player.sneak,rules.player.walk,rim.wx,rim.wy],[666,60,15,1,2,16.4,.15]);

function list(p,prefix){
  const rows=p.rows.slice(0,prefix),timeline=p.timeline.slice(0,prefix),start=timeline.at(-1).k;
  const add=(q,n,label='')=>{
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    timeline.push({i:rows.length,k:timeline.at(-1).k+n,label});rows.push({...structuredClone(q),n});
  };
  const done=()=>{
    const labels=Object.fromEntries(timeline.filter(v=>v.label).map(v=>[v.label,v.k]));
    return {...p,rows,timeline,labels,trackedTurn:true,commands:hash(rows),original:p.commands,start};
  };
  return {rows,timeline,start,add,done};
}

// H21 is shut on the same seed. Cross the office threshold and turn at
// the east side of the Lobby. The word timer and first refusal are live.
export function lobby(hand='left',up=true,comeBack=false,sign=1){
  assert(sign===1||sign===-1);
  const p=tape(hand,2535),{add,done}=list(p,5);
  const base=p.rows[5],side=p.query.xrlight;eq(p.timeline[4].label,'north');
  function put(n,label,{go=0,y=0,stick=0,use=false,tab=false,right=0,down=0}={}){
    const a=structuredClone(base);
    a.head.splice(3,4,...F(turn(sign*right,-down).toArray()));
    a.left.axes.splice(2,2,go,y);a.right.axes[2]=stick;
    a[hand].buttons[0]=+use;a[hand].buttons[4]=+(tab&&up);eq(a[side].buttons[0],0);
    while(n>60){add(a,60);n-=60;}add(a,n,label);
  }
  put(270,'hallway',{go:1});put(46,'rail-side',{y:-1});put(60,'east',{stick:1});
  put(2,'before');put(1,'press',{use:true});put(1,'refusal');put(1,'lift',{tab:true});
  for(let i=4;i<=44;i+=4)put(4,'rise'+i);
  put(1,'held');put(3,'nod',{down:27});put(3,'level');
  for(let j=1;j<=10;j++)put(3,'turn'+j,{right:-12*j});
  put(10,'away',{right:-120});put(1,'lower',{right:-120,tab:true});
  if(comeBack){
    // Nod through the descent and look back BEFORE the first refusal
    // would have ended. R648 mirrors only head yaw; the dry run removes
    // only the two tablet presses. The walk and both refusals stay live.
    for(const [down,label] of [[27,'down'],[40,'deep'],[27,'up'],[0,'rest']])
      put(4,label,{right:-120,down});
    for(const right of [-84,-48,-12])put(6,'back'+right,{right});
    put(2,'front');put(1,'repeat',{use:true});put(1,'release');
    for(const right of [-42,-84,-120])put(6,'away'+right,{right});
    put(130,'new-last',{right:-120});put(1,'new-end',{right:-120});
    return done();
  }
  // Refusal at 441. Lower while it still has time to run. Compare the
  // actual last timed step with the next one, not a rounded second.
  for(let j=1;j<=30;j++)put(1,'drop'+j,{right:-120});
  put(25,'last',{right:-120});put(1,'expiry',{right:-120});
  put(1,'spent',{right:-120});put(30,'clear',{right:-120});
  return done();
}

export function wheel({hand='left',delay=450,side=false,up=false,light=false,
  finish=345,glance=345,right=side?117:154,tilt=-20,lean=.098,height=1.47,stroll=42}={}){
  const p=onward(hand,'sneak',{path:'corners',delay}),other=p.query.xrlight;
  const pos=k=>p.timeline.findIndex(r=>r.label===k),first=pos('take-rim');
  const {start,add,done}=list(p,pos('valve')+1);
  eq([start,p.timeline[first].k],[6911+delay,6957+delay]);
  const home=p.rows[pos('valve')],s=hand==='left'?1:-1;
  const delta=stroll/Math.SQRT2/hz,offset=gripOffset(hand);
  // A normal player can stand to the left of the valve. Sneak diagonally
  // along the wall, reach east and bend forward a little. No steps are
  // added to the time to the first squeeze. The last stick step is before it.
  function leanIn(a,t,g){
    const h=clamp((t+46)/stroll),arm=clamp((t+35)/35),yaw=clamp((t+46-stroll)/36);
    a.head=F([0,1.62+(height-1.62)*h,-lean*h,...turn(69*yaw,-22*yaw).toArray()]);
    const goal=g[hand].pos.map((v,i)=>v+offset[i]+(i!==1?delta:0));
    const rest=home[hand].pos.map((v,i)=>v+offset[i]);
    fixture(a,hand,turn(73*arm,0),mix(rest,goal,arm));
    const lamp=home[other].pos.map((v,i)=>v+new Vector3(...gripOffset(other))
      .applyQuaternion(new Quaternion(...home[other].rot)).getComponent(i));
    const beam=new Quaternion(...home[other].rot).slerp(turn(160,-12),h);
    fixture(a,other,beam,mix(lamp,[.145,1.21,s===1?.24:.045],h));
    if(t+46<=stroll)a.left.axes.splice(2,2,...F([-.42,-.42]));
  }
  if(side){
    assert(stroll>0&&stroll<=45&&stroll%3===0&&lean<.12);
    for(let i=3;i<=45;i+=3){
      const a=structuredClone(home);a.right.axes[2]=0;leanIn(a,i-46,p.rows[first]);add(a,3,i===stroll?'side-stop':'');
    }
  }else for(let j=pos('valve')+1;j<first;j++)add(p.rows[j],p.rows[j].n,p.timeline[j].label);
  for(let i=0;i<=finish;i+=3){
    const src=p.rows[first+Math.ceil(i/per)],a=structuredClone(src);
    if(side)leanIn(a,i,src);
    if(i>glance-60){
      const t=clamp((i-glance+60)/60),base=side?69:0;
      a.head.splice(3,4,...F(turn(base+t*(right-base),(side?-22:-35)*(1-t)+tilt*t).toArray()));
    }
    a[hand].buttons[4]=+(up&&i===99);a[other].buttons[0]=+(light&&i===75);
    const labels={0:'take-rim',99:'tablet',180:'half-turn-wheel',360:'end-turn'};
    add(a,i?3:1,labels[i]??'');
  }
  return done();
}

// Small-grid sight is a scheduling hint, not a rendered measurement.
export function line(x,z,[a,b]){
  const n=Math.max(2,Math.ceil(Math.hypot(a-x,b-z)/.1));
  for(let j=1;j<n;j++){
    const i=(x+(a-x)*j/n)/nav.res|0,k=(z+(b-z)*j/n)/nav.res|0;
    if(!world.sight[k*nav.NX+i])continue;
    const u=(i+.5)*nav.res,v=(k+.5)*nav.res;
    return map.furn.find(o=>u>=o.x0&&u<=o.x1&&v>=o.y0&&v<=o.y1)?.id??[i,k];
  }
  return null;
}
export async function forecast(p,fixture){
  const r=(await apparatus(fixture))(p);
  const last=r.log.at(-1);
  const poses=r.frames.filter(v=>v.k>=p.start&&v.k>=r.summary.steps-80&&v.k%15===12).map(v=>{
    const b=r.beats.findLast(q=>q.step<=v.k),g=r.log.find(t=>t.k===v.k);
    return [v.k,Math.round(-v.yaw/d),!!v.prompt,g?.free.held,g?.worked,
      b.at.map(v=>+v.toFixed(2)),Math.round(Math.atan2(b.at[0]-v.x,v.z-b.at[1])/d),line(v.x,v.z,b.at)];
  });
  const key=r.frames.at(-1);
  return {r,poses,short:[key.k,key.x,key.z,key.torch,key.tablet,key.prompt,last?.free.held,
    last?.free.takes,last?.worked,last?.free.travel,last?.angle,r.summary.result?.caughtBy]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const e=await engine();
  for(const a of process.argv.slice(2)){
    const p=a==='lobby'?lobby():wheel(JSON.parse(a));
    const {r,poses,short}=await forecast(p,e);
    console.log(a,hash(r.beats),JSON.stringify(short));
    console.log(JSON.stringify(a==='lobby'?r.frames.filter(f=>['rail-side','before','press','lift','held','away','last','expiry'].includes(f.label))
      .map(v=>[v.k,v.label,v.focus,v.prompt,v.tablet]):poses));
  }
}
