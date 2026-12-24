// R608, job 464. Input only, appended to the installed-lever path
// delayed(cover(await visit()),'later') of trolley-next-check.mjs (721
// packets, out of H7 at step 20026, last step 20170, standing at the way
// in of the gap between the boilers and facing south). From there: a
// smooth right stick turn to face each leg of a fixed route, the left
// stick forward along it (a sneak, a walk, or a click and a run), down
// to the stand of J11 in the Security office, a last turn to face the
// recorder, and the open left hand put forward to its restart button.
// Every packet of the base is the base's own object. The route is a
// list of map points; nothing here reads where a creature is.
// node tools/lib/trolley-return-check.mjs
import assert from 'node:assert/strict';
import {metaQuestTouchPlus} from 'iwer/lib/device/configs/controller/meta.js';
import {map,hz,rules,hash,per as perTick} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {visit,cover} from './trolley-cover.mjs';
import {delayed} from './trolley-next-check.mjs';
const f=Math.fround,eq=assert.deepStrictEqual,rad=Math.PI/180;
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
export const from=20170,tape='c2da41ed8e1325dc8c261ff7ab2c3c66784d817fe2f920de499c2dd07a859e5d',code='J11';
// MEASURED: [x, z, yaw] of the body at step 20170 on the installed replay; `check` holds the run to it.
export const start=[53.6,3.5,15.707963267948966];
// Map points [x, z], in order: Plant, D5, corridor, D12, between the two cases of Antiquities, D14, across the hall
// south of its piers, D16, the lobby, D21 into the Security office. The stand of J11 is added from the map.
export const route=[[55.05,8],[55,10.6],[51.6,12.5],[51.5,13.6],[49.7,16.1],[48.9,17.35],[45,17.35],[43.6,18.2],[43.6,21.5],[42.4,21.5],
  [38.9,25],[35,27.3],[32.4,28],[30,29.4],[30,30.7],[29.05,31.05],[28.55,32.15],[27.45,35.25],[26.9,36.4],[26.7,37.5],[25.4,37.5]];
// Recorder in the installed office. The fixed rest plane and the hand
// are independently checked against the GLB and the replay in return-check.
export const button={face:[25.4,1.25,36.2],out:[0,0,1]};
const mat=metaQuestTouchPlus.layout.left.gripOffsetMatrix;
export const finger=XR.fix.tipGlove.map((v,i)=>v+mat[12+i]);

export async function exit(){return delayed(cover(await visit()),'later');}

// pace: 'sneak' (stick at `tilt`), 'walk' or 'run' (full stick; run: one click on the first step of each leg).
// press: null, or {depth: m past the face of the button, reach:[packets, steps each], hold: steps} for the open left hand:
// the tip of its first finger (`finger` from the hand's `pos`) on the middle line of the button.
export function back(base,opts){
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1).k,base.timeline.at(-1).label,XR.turn.mode,XR.hands.light],[tape,tape,721,from,'outsideGap','smooth','right']);
  return fromGap(base,start[2],opts);
}

// Share only the input writer. Each night checks its own prefix and
// unwrapped heading at the same exit. No readback or placement.
export function fromGap(base,heading,{pace='sneak',tilt=.6,way=route,settle=6,after=120,press=null}={}){
  const last=base.rows.at(-1),job=map.jobs.find(q=>q.code===code),speed=rules.player[pace]/hz,per=XR.turn.smooth/hz,rest=[...last.left.pos];
  assert(Math.abs(Math.cos(heading)+1)<1e-12);
  eq([last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],[[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  assert(['sneak','walk','run'].includes(pace)&&(pace!=='sneak'||(tilt>XR.stick.dead&&tilt<XR.stick.walkAt)));
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},legs=[];
  let k=base.timeline.at(-1).k,[x,z]=start,yaw=heading;
  const send=(n,label,{axes=[0,0],turn=0,grip=rest,click=false}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.axes.splice(2,2,...axes);q.right.axes[2]=turn;q.left.buttons[3]=+click;q.left.pos=grip.map(v=>f(v)||0);
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  // a smooth turn on the right stick to face `face` degrees (left of north on the map is +); the short way round
  const turnTo=(face,label)=>{
    let deg=((face-yaw/rad)%360+540)%360-180;const side=Math.sign(deg)||1;deg=Math.abs(deg);
    let full=Math.floor(deg/per),part=f(deg/per-full);
    if(part<.16&&full>0){full--;part=f((part+1)/2);many(1,'',{turn:-side*part});yaw+=side*part*per*rad;}
    else if(part<.16){part=0;}
    if(full)many(full,'',{turn:-side});
    if(part)many(1,'',{turn:-side*part});
    yaw+=side*(full+part)*per*rad;if(label)labels[label]=k;
  };
  const size=pace==='sneak'?tilt:1;
  for(const [j,[wx,wz]] of [...way,[job.x,job.y]].entries()){
    const dx=wx-x,dz=wz-z,L=Math.hypot(dx,dz),n=Math.round(L/speed);
    turnTo(Math.atan2(-dx,-dz)/rad,'backFaced'+j);many(settle,'backReady'+j);
    const k0=k,from2=[x,z];x+=-Math.sin(yaw)*speed*n;z+=-Math.cos(yaw)*speed*n;
    if(pace==='run'){send(1,'',{axes:[0,-1],click:true});if(n>1)many(n-1,'backLeg'+j,{axes:[0,-size]});}
    else many(n,'backLeg'+j,{axes:[0,-size]});
    legs.push([k0,k,from2,[x,z]]);
  }
  // face the recorder from the stand
  turnTo(Math.atan2(-(job.wx-x),-(job.wy-z))/rad,'backFacedJob');many(settle*5,'backAtJob');
  let reachAt=null;
  if(press){
    // rig space: forward is -z and right is +x
    const fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];
    const at=([wx,wy,wz])=>[(wx-x)*rt[0]+(wz-z)*rt[1],wy,-((wx-x)*fw[0]+(wz-z)*fw[1])];
    eq(last.left.rot,[0,0,0,1]);
    const d=press.depth??.008,tip=at(button.face.map((v,i)=>v-button.out[i]*d)),on=tip.map((v,i)=>v-finger[i]),[m,each]=press.reach??[8,5];reachAt=on;
    assert(Number.isFinite(d)&&d>=0&&d<=XR.fix.through);
    assert(Number.isSafeInteger(press.hold)&&press.hold>0);
    for(let j=1;j<=m;j++)send(each,j===m?'backReach':'',{grip:blend(rest,on,j/m)});
    for(let n=press.hold;n>0;n-=perTick)send(Math.min(n,perTick),n<=perTick?'backPressed':'',{grip:on});
    for(let j=1;j<=m;j++)send(each,j===m?'backHandHome':'',{grip:blend(on,rest,j/m)});
  }
  many(after,'backEnd');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,base.rows.length),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,pace,yaw,legs,stands:[x,z],reachAt,opts:{...base.opts,until:k}};
}


const mm=x=>Math.round(x*1e3)/1e3;
export function report(b,p,x,seen){
  const s=x.summary,n0=b.beats.length,later=x.beats.slice(n0),end=x.steps.at(-1),at=k=>x.steps[Math.min(k,x.steps.length)-1];
  const phases=[],prompts=[];
  for(const [i,q] of x.steps.entries())if(i>=from-1&&phases.at(-1)?.[1]!==q[5])phases.push([i+1,q[5],q[6]]);
  for(const q of x.frames)if(q.k>=from&&prompts.at(-1)?.[1]!==q.prompt)prompts.push([q.k,q.prompt]);
  const who=id=>later.map(q=>{const a=q.actors.find(c=>c.id===id);return [q.t,mm(a.direct),a.at.map(mm),a.mode];}),least=a=>a.reduce((m,q)=>q[1]<m[1]?q:m);
  const lamp=who('lamp'),ear=who('listener'),used=x.steps.flatMap((q,i)=>i>=from&&q[9]?[i+1]:[]);
  return {tape:p.commands,rows:p.rows.length,planned:p.opts.until,steps:s.steps,t:s.t,result:s.result&&[s.result.reason,s.result.caughtBy??null,s.result.tCatch??null,s.result.catchWhile??null],
    arrive:[p.labels.backFacedJob,mm(p.labels.backFacedJob/hz)],stands:p.stands.map(mm),
    legMiss:p.legs.map(([,k,,[cx,cz]])=>k<=x.steps.length?mm(Math.hypot(at(k)[0]-cx,at(k)[1]-cz)):null),
    paces:x.steps.slice(from).reduce((a,q)=>({...a,[q[4]]:(a[q[4]]??0)+1}),{}),phases,prompts,useSteps:used.length?[used[0],used.at(-1),used.length]:[],
    end:[mm(end[0]),mm(end[1]),mm(end[2]/rad%360),end[5],end[6]],events:x.events.filter(q=>q.step>from),
    senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears',c.mode])).slice(0,12),
    modes:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
    lampNearest:least(lamp),lampAtEnd:lamp.at(-1),listenerNearest:least(ear),listenerAtEnd:ear.at(-1),
    sounds:Object.entries(later.flatMap(q=>q.sounds.filter(c=>!['music','creature','heartbeat','breath','fault'].includes(c.what)).map(c=>c.what+(c.pace?':'+c.pace:''))).reduce((a,w)=>({...a,[w]:(a[w]??0)+1}),{})),
    piece:seen??null,body:s.body,rules:s.rules};
}
