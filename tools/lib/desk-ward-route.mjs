// R589. Can an early exit still pay the full eight seconds at the recorder?
// Same inputs through D20. This is a fixed controller performance, not a bot
// reading a creature, a tracked target, or a requested pose for the world.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Vector3,Euler} from 'three';
import {itinerary as prior,play,eye,seed} from './turn-run-route.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {segment} from './hand-beam-trace.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
export {play,seed,eye};
export const doorway=33324,relight=33401,visits=['guard'];
const forward=84,leftTurn=96,rigAngle=54,button=map.jobs.find(j=>j.code==='J11');
const q=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ'));
const mix=(a,b,t)=>a.map((x,i)=>f(x*(1-t)+b[i]*t));
const clamp=u=>Math.min(1,Math.max(0,u));

// A rehearsed reach from just right of the recorder. Aim the index
// toward its rest plane and move the controller, not the virtual cap.
const reach=q(-39,-7);
function finger(depth){
  const tip=new Vector3(button.wx-25.543,1.25,button.wy-36.571-depth)
    .applyQuaternion(q(-rigAngle,0));
  const offset=new Vector3(...shift('left')).add(new Vector3(...XR.fix.tipGlove));
  return tip.sub(offset.applyQuaternion(reach)).toArray().map(f);
}
export function itinerary(name='guard'){
  assert(['guard','short'].includes(name));
  const p=prior('long'),cut=p.timeline.find(t=>t.k===doorway).i+1;
  eq([hz,per,dt,seed,eye,rules.player.run,XR.stick.dead,XR.turn.smooth,XR.turn.mode],
    [60,15,.25,19,640,4,.15,90,'smooth']);
  eq([button.wx,button.wy,button.secs,XR.fix.in],[25.4,36.2,8,.006]);
  const rows=p.rows.slice(0,cut),timeline=p.timeline.slice(0,cut);
  const reused=new Set(['door','hover','withdraw','press','release','lower','clear','court-feed']);
  const L=Object.fromEntries(Object.entries(p.labels).filter(([,k])=>k<=doorway)
    .map(([label,k])=>[reused.has(label)?'prior-'+label:label,k]));
  L.door=doorway;
  const base=rows.at(-1),home=base.left.pos;
  eq([base.n,...base.left.axes.slice(2),...base.right.axes.slice(2)],[1,0,-1,0,0]);
  let k=doorway;
  function send(n,label='',{move=[0,0],turn=0,tilt=-12,yaw=4,torch=false,aim=42,up=10,
    arm=1,point=home,twist=0,tablet=false,channel=false}={}){
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    const r=structuredClone(base);
    r.n=n;
    r.head.splice(3,4,...q(yaw,tilt).toArray().map(f));
    r.left.axes.splice(2,2,...move.map(f));
    r.left.pos=[...point];r.left.rot=new Quaternion().slerp(reach,twist).toArray().map(f);
    r.left.buttons[4]=+tablet;r.left.buttons[5]=+channel;
    r.right.axes[2]=turn;r.right.buttons[0]=+torch;
    r.right.pos=mix(base.right.pos,[.105,1.535,-.23],arm);
    r.right.rot=q(aim,up).toArray().map(f);
    k+=n;if(label){assert(!Object.hasOwn(L,label),label);L[label]=k;}
    timeline.push({i:rows.length,k,label});rows.push(r);
  }
  // Counter-rotate the movement stick to keep crossing the office as
  // the view turns back left. Aim slightly farther north on the second
  // half. No second click or change to the run speed. Let the game
  // handle the dead zone on each axis, as on the first running turn.
  for(let i=1;i<=leftTurn;i++){
    const u=(i*XR.turn.smooth/hz-(i<=forward/2?4:13.5))*rad;
    const a=clamp((i-34)/42),b=clamp((i-81)/15);
    const label=({42:'sideways',76:'dark',77:'on',81:'before-rule',82:'first-rule',84:'end-desk',96:'square'})[i];
    send(1,label,{turn:-1,move:i<=forward?[Math.sin(u),-Math.cos(u)]:[0,0],
      tilt:-8+13*a-17*b,yaw:4*b,arm:a,aim:6+46*a-10*b,up:-7+17*a,torch:k+1===relight});
  }
  const hover=finger(-.024),down=finger(.010);
  for(let j=1;j<=8;j++)send(5,j===8?'hover':'',{point:mix(home,hover,j/8),twist:j/8});
  send(5,'touch',{point:finger(.004),twist:1});
  send(1,'press',{point:down,twist:1});
  // The callback at k-1 consumed TOUCH, not PRESS. The first credit
  // is a full interval later. Compare one release a quarter early.
  eq((k-1)%per,0);
  for(let j=1;j<=button.secs/dt;j++){
    const n=(per-k%per)%per+1;
    const last=j===button.secs/dt,point=last&&name==='short'?hover:down;
    if(last&&n>1)send(n-1,'last-red',{point,twist:1});
    send(last?1:n,'paid-'+j,{point,twist:1});
  }
  send(per,'release',{point:hover,twist:1});
  for(let j=1;j<=8;j++)send(5,j===8?'withdraw':'',{point:mix(hover,home,j/8),twist:1-j/8});
  send(1,'raise',{tablet:true});send(hz,'court-feed');
  send(1,'channel',{channel:true});send(hz,'next-feed');
  send(1,'lower',{tablet:true});send(32,'clear');
  for(let j=1;j<=10;j++)send(4,j===10?'watch':'',{yaw:4+3.6*j,tilt:-12+2.4*j});
  // Deliberately stop defending only AFTER checking the feeds. Do not
  // give the guard a win just for paying the third fault.
  send(1,'out',{yaw:40,tilt:12,torch:true});
  for(let j=1;j<=32;j++){
    const gap=(per-k%per)%per;
    if(gap)send(gap,'edge-'+j,{yaw:40,tilt:12});
    send(1,'exposed-'+j,{yaw:40,tilt:12});
  }
  const marks=['before-rule','end-desk','square','hover','touch','press','paid-1','paid-16',
    'last-red','paid-32','release','court-feed','next-feed','watch','out','exposed-4','exposed-6','edge-8'].map(s=>L[s]);
  const result={...p,name,rows,timeline,labels:L,split:cut,commands:hash(rows),payload:{...p.payload,rows,marks}};
  prove(result,p);
  return result;
}
export function prove(plan,old=prior('long')){
  const {rows,timeline,labels:L,payload,split}=plan;
  eq(old.commands,'ec30757707ab6d874c6a3b9c2d94e5dbcbb365be485a427780b574a60884dcd6');
  eq([hash(rows),hash(payload.rows)],[plan.commands,plan.commands]);
  eq(timeline[split-1].k,doorway);
  eq(rows.slice(0,split),old.rows.slice(0,split));
  eq(timeline.slice(0,split),old.timeline.slice(0,split));
  eq(timeline.filter(t=>payload.marks.includes(t.k)).map(t=>t.k),payload.marks);
  eq([L['end-desk'],L.square,L.press,L['paid-32']-L.press],[doorway+forward,doorway+leftTurn,33466,32*per]);
  const zone=timeline.slice(split),events=(h,b)=>zone.filter(t=>rows[t.i][h].buttons[b]).map(t=>t.k);
  eq(events('right',0),[relight,L.out]);eq(events('left',4),[L.raise,L.lower]);eq(events('left',5),[L.channel]);
  let k=doorway;
  for(const t of zone){
    const r=rows[t.i];k+=r.n;eq(t.k,k);
    eq([r.left.buttons[0],r.left.buttons[1],r.left.buttons[3],r.right.buttons[1],r.right.buttons[3]],[0,0,0,0,0]);
    eq(r.right.axes[2],k<=L.square?-1:0);
    assert(Math.abs(Math.hypot(...r.left.axes.slice(2))-(k<=L['end-desk']?1:0))<1e-6);
    eq(r.head.slice(0,3),old.rows[split-1].head.slice(0,3));
    assert(new Vector3(0,0,-1).applyQuaternion(new Quaternion(...r.right.rot)).z<0);
  }
  return {prefix:hash(rows.slice(0,split)),split,requested:k,marks:payload.marks};
}

// No response to the patrol. Skip just the last trigger press and
// extend the same idle pose to dawn, even if a creature will get there
// first. This tape is a counterfactual for the game, not an XR recording.
export function keepLight(p=itinerary()){
  eq(p.name,'guard');
  const rows=structuredClone(p.rows),timeline=structuredClone(p.timeline);
  const i=timeline.findIndex(q=>q.label==='out'),k=p.labels.out;
  eq([i>0,timeline[i].k,rows[i].n,rows[i].right.buttons[0]],[true,k,1,1]);
  rows[i].right.buttons[0]=0;
  const rest=rows[i];
  for(const r of rows.slice(i))eq({...r,n:1},rest);
  for(const side of ['left','right']){
    assert(!rest[side].axes.some(Boolean)&&!rest[side].buttons.some(Boolean));
  }
  let step=timeline.at(-1).k;
  const end=rules.night*hz+1;
  assert(step<end);
  while(step<end){
    const row=structuredClone(rest);row.n=Math.min(hz,end-step);step+=row.n;
    timeline.push({i:rows.length,k:step,label:step===end?'dawn-check':''});rows.push(row);
  }
  const copied=structuredClone(rows.slice(0,p.rows.length));
  copied[i].right.buttons[0]=1;
  eq(copied,p.rows);eq(timeline.slice(0,p.rows.length),p.timeline);
  return {...p,name:'keep',rows,timeline,commands:hash(rows),payload:{...p.payload,rows,marks:[]}};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),p=itinerary(),r=await play(api,p);
  const {summary:s,beats,events,panel,steps,frames,seen}=r;
  console.log(p.commands,prove(p),s.steps,s.t,s.body,s.result?.caughtBy,s.result?.catchWhile);
  console.log('actions',events.filter(o=>o.t>555));
  console.log('last',JSON.stringify(r.publicResult));
  for(const b of beats.filter(b=>b.step>doorway&&b.step<=33525||b.step>p.labels.watch-1)){
    const j=b.step/per,a=seen.find(v=>v.t===b.t),c=segment(b.input,r.creatures[j-1][0][4]);
    console.log(b.step,b.t,b.guard.map(x=>+x.toFixed(3)),a.at.map(x=>+x.toFixed(3)),a.lit,a.sees,c.clear,c.angle.toFixed(3),a.range.toFixed(3),a.lamp,a.listener,b.input.fix);
  }
  for(const a of frames.filter(a=>a.k>=doorway&&(p.payload.marks.includes(a.k)||['press','out','edge-1','raise'].includes(a.label)))){
    const q=panel.find(v=>v.k===a.k);
    console.log(a.label,a.k,a.t,steps[a.k-1]?.slice(0,3).map(x=>+x.toFixed(4)),a.pace,a.torch,a.focus,a.cam,a.prompt,q?.depth,q?.worked,q?.blind,q?.signal);
  }
}
