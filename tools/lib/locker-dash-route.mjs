// R590. Same uninterrupted night as R589 through the two camera views.
// Fixed inputs, never a saved pose or a response to a live observation.
// Aim back with the right hand and reach for the locker with the left.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {Euler,Quaternion,Vector3} from 'three';
import {itinerary as desk,eye,seed} from './desk-ward-route.mjs';
import {hash,hz,per,dt,rules,map} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
import {afterDawn,play} from './vigil-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';

export {eye,seed,play};
export const visits=['dash'],calibrated=['under','over','brace','wait','take'];
export const modes=[...visits,'walk','sneak','short','dark',...calibrated];
const eq=assert.deepEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const rot=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ'));
const mix=(a,b,u)=>a.map((x,i)=>f(x+(b[i]-x)*u));
const ramp=x=>Math.min(1,Math.max(0,x));
export const start=34196,length=72,turn=-.75,angle=135;
const H=map.hides.find(h=>h.code==='H22'),W=XR.way;
export const grip=JSON.parse(readFileSync('data/rooms.json')).office.own_things.find(o=>o.code===H.code).grip;
export function edge(d){
  const w=2*W.aside;
  return [grip[0]-w+Math.sqrt(w*w-d*d),grip[1],grip[2]-d];
}
// Rehearsed standing mark and heading, NOT a placement. Check both
// against the actual footfalls and the in-game grip before accepting.
const stand=[21.23569,0,38.68476],offset=shift('left');
// The fixed marks differ by millimetres. Use the measured stop of
// the slower route to PLAN grip poses only, never to move the player.
export const slowMark=[21.237655133876885,0,38.67840643861951];
export function stride(name){
  const pace=['sneak','short',...calibrated].includes(name)?'sneak':name==='walk'?'walk':'run';
  const scale=rules.player.run/rules.player[pace];
  return {pace,ticks:length*scale,tilt:pace==='sneak'?.65:1,tx:turn/scale};
}
function relative(d,feet){
  return new Vector3(...edge(d)).sub(new Vector3(...feet)).applyQuaternion(rot(-angle,0))
    .sub(new Vector3(...offset)).toArray().map(f);
}
export function itinerary(name='dash'){
  assert(modes.includes(name));
  const reach=d=>relative(d,calibrated.includes(name)?slowMark:stand);
  const p=desk(),split=p.timeline.find(t=>t.k===start).i+1;
  eq([p.commands,split,hz,per,dt,eye,seed,XR.stick.dead,XR.turn.smooth,rules.player.run],
    ['b24048faee2129c4435d5f929148a8d12c785c144a93f316b07c52f9abc403ec',1314,60,15,.25,640,19,.15,90,4]);
  eq([grip,H.kind,H.ex,H.ey,W.pull,W.grip,W.aside,rules.stage.hide.lightOff],
    [[21.38,1.02,39.15],'shut',21.2,38.7,.2,.14,.18,true]);
  const rows=p.rows.slice(0,split),timeline=p.timeline.slice(0,split);
  // The older script already uses names like "cross" in other rooms.
  // Keep its entire timeline, but expose only the boundaries used here.
  const L=Object.fromEntries(['stop','patrol','finish','after-pad','last-h11','wait-box',
    'press','paid-32','court-feed','next-feed','watch'].map(key=>[key,p.labels[key]]));
  L['after-j11']=start; // boundary for the R582 rules reader
  const rest=rows.at(-1),home=rest.left.pos;
  eq([timeline.at(-1).label,rest.left.rot],['watch',[0,0,0,1]]);
  for(const h of ['left','right'])assert(![...rest[h].buttons,...rest[h].axes].some(Boolean));
  let k=start;
  function send(n,label='',{stick=[0,0],tx=0,click=false,yaw=40,tilt=-48,hand=reach(0),
    taken=false,off=false,aim=-76,up=6,arm=1}={}){
    assert(Number.isInteger(n)&&n>0&&(!label||!Object.hasOwn(L,label)),label+' '+n);
    do{
      const a=structuredClone(rest);a.n=Math.min(n,hz);
      a.head.splice(3,4,...rot(yaw,tilt).toArray().map(f));
      a.left.axes.splice(2,2,...stick.map(f));a.right.axes[2]=tx;
      a.left.buttons[1]=+taken;a.left.buttons[3]=+click;a.right.buttons[0]=+off;
      a.left.pos=hand;a.right.pos=mix(rest.right.pos,[.32,1.42,-.13],arm);
      a.right.rot=rot(aim,up).toArray().map(f);
      k+=a.n;n-=a.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)L[label]=k;
  }
  // Turn the rig 81 degrees over 1.2 s. Look toward the threat first,
  // then across to the grip; thumbstick directions are head relative.
  const {pace,ticks,tilt,tx}=stride(name);
  for(let i=1;i<=ticks;i++){
    const rig=54-tx*XR.turn.smooth*i/hz,u=i/ticks,j=i*length/ticks;
    const glance=ramp((j-42)/30),look=94-20*u+91*glance;
    const s=(look-116.1)*rad;
    const label=i===1?'launch':({5:'alarm',18:'quarter',36:'middle',48:'glance',55:'swing',60:'turn-in',65:'close',72:'brake'})[j];
    send(1,label,{stick:[tilt*Math.sin(s),-tilt*Math.cos(s)],tx,click:pace==='run'&&i===1,yaw:look-rig,
      tilt:12-7*u-36*glance,off:name==='dark'&&i===1,aim:96-12*u-25*u*u-rig,
      up:10-4*u,arm:u,hand:mix(home,reach(0),ramp((j-48)/32))});
  }
  for(let i=1;i<=4;i++){
    const pose={yaw:30+2.5*i,tilt:-31-4.25*i,hand:mix(home,reach(0),(24+2*i)/32)};
    if(i===4){send(1,'reach',pose);send(1,'offer',pose);}else send(2,'',pose);
  }
  send(1,'grasp',{taken:true});
  const depth=['short','under','wait'].includes(name)?.199:.201;
  for(const d of [.05,.1,.15,.199])send(3,'arc-'+Math.round(d*1000),{taken:true,hand:reach(d)});
  send(1,'commit',{taken:true,hand:reach(depth)});
  send(1,'open-hand',{hand:reach(depth)});
  send(per-k%per,'threshold',{hand:reach(depth)});
  send(1,'cross',{hand:reach(depth)});
  // A diagnostic counterturn during entry. H22 faces north. The
  // 40-degree local look becomes world 0; +99 aims back toward
  // the same world heading (+59) as -76 on the old +135 rig.
  const aimAt=i=>name==='brace'?-76+175*ramp(i/3):['wait','take'].includes(name)?-76:-76*(1-i/8);
  for(let i=1;i<=8;i++)send(4,i===8?'halfway':'',{yaw:40-5*i,tilt:-48+6*i,
    hand:mix(reach(depth),home,i/8),arm:1-i/8,aim:aimAt(i)});
  const wait=(n,label)=>send(n,label,{yaw:0,tilt:0,hand:home,arm:0,aim:aimAt(8)});
  wait(13,'inside-45');wait(15,'inside-60');wait(12,'inside-72');wait(3,'last-cover');wait(1,'slat');
  for(let j=1;j<=16;j++)wait(per,'look-out-'+j);
  wait(rules.night*hz-per-k,'last-look');wait(per+1,'dawn-check');
  const marks=['watch','alarm','quarter','middle','glance','swing','turn-in','close','brake','reach','offer','grasp','arc-100','arc-199',
    'commit','cross','halfway','inside-60','inside-72','slat','look-out-2','look-out-8','last-look'].map(s=>L[s]);
  const result={...p,name,rows,timeline,labels:L,split,commands:hash(rows),
    payload:{...p.payload,rows,marks,after:[6,18,36,50,72,85,120,180,240],afterDawn}};
  prove(result,p);return result;
}
export function prove(p,old=desk()){
  const {rows,labels:L,split,timeline,payload}=p;
  const {pace,ticks,tilt,tx}=stride(p.name);
  eq(rows.slice(0,split),old.rows.slice(0,split));eq(timeline.slice(0,split),old.timeline.slice(0,split));
  eq([hash(rows),hash(payload.rows)],[p.commands,p.commands]);
  eq(timeline.filter(t=>payload.marks.includes(t.k)).map(t=>t.k),payload.marks);
  eq([L.watch,L.brake,L.commit,L.threshold%per,L.cross,L['dawn-check']],
    [start,start+ticks,start+ticks+22,0,L.threshold+1,rules.night*hz+1]);
  let k=start;
  for(const t of timeline.slice(split)){
    const a=rows[t.i];k+=a.n;eq(t.k,k);
    eq(a.right.axes[2],k<=L.brake?tx:0);
    eq(a.left.buttons,[0,+(k>=L.grasp&&k<=L.commit),0,+(pace==='run'&&k===L.launch),0,0,0]);
    eq(a.right.buttons,[+(p.name==='dark'&&k===L.launch),0,0,0,0,0,0]);
    eq(a.head.slice(0,3),rows[split-1].head.slice(0,3));
    assert(Math.abs(Math.hypot(...a.left.axes.slice(2))-(k<=L.brake?tilt:0))<1e-6);
  }
  return {shared:split,prefix:hash(rows.slice(0,split)),last:k,marks:payload.marks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const name of process.argv.slice(2).length?process.argv.slice(2):visits){
    const p=itinerary(name),r=await play(api,p);
    console.log(name,p.commands,JSON.stringify(prove(p)),JSON.stringify(r.publicResult));
    console.log('actions',r.events.filter(o=>o.t>569).slice(0,15),r.summary.changes.slice(-3),r.summary.uses.slice(-3));
    for(const a of r.frames.filter(a=>a.k>=start&&a.label&&a.k<=start+245)){
      console.log(a.label,a.k,a.t,a.x.toFixed(5),a.z.toFixed(5),a.phase,a.pace,a.focus,a.cur?.d,a.cur?.held,a.pulses,a.torch);
    }
    for(const a of r.watch.slice(0,20))console.log(a.t,a.hidden,a.entering,JSON.stringify(a.seen[0]));
  }
}
