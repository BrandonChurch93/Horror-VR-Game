// R604, job 462. Input only: what follows the seed 20, 55 s wait trolley
// visit with the tracked look, after its last step 6015. The left hand
// takes the edge inside H9 afresh, the guard gets out, stands up and
// walks a short way into the lane on the stick. Rows are only appended:
// every packet of the base plan is the base's own object. The control is
// the same hand path, head and stick with the hand left open.
// node tools/lib/trolley-leave.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,sim,hz,per,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {pair,cover} from './trolley-pass.mjs';
import {look} from './trolley-look.mjs';
const f=Math.fround,fl=a=>a.map(x=>f(x)||0),eq=assert.deepStrictEqual,J=JSON.stringify;
const blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// [packets, steps each] of the reach, the hand's way back and the standing up; wait: more steps hidden before the
// reach; out: steps kneeling still while the game brings the guard out; lane: steps of full left stick, forward;
// after: steps standing at the end.
export const steps={wait:0,reach:[6,5],back:[6,4],out:48,rise:[6,5],lane:30,after:60};
export const from=6015,tape='97a023c84146233049ddd48988db4b7e2413d3887d5ff9a8801e881321908f34';

// base: look(windows(pair()[0])), the 326-packet schedule of the recordings.
export function leave(base,{grab=true,...o}={}){
  const t={...steps,...o},last=base.rows.at(-1),{eye,crouch:low}=rules.hand,I=XR.way.inside;
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1),base.cover,XR.hands.light],
    [tape,tape,326,{i:325,k:from,label:'end'},cover,'right']);
  eq([last.head.slice(0,3),last.left.buttons,last.right.buttons,last.left.axes,last.right.axes[2]],
    [[0,f(low),0],[0,0,0,0,0,0,0],[0,0,0,0,0,0,0],[null,null,0,0],0]);
  // Rig space while hidden: the head at [0, low, 0] looks out along -z and left is -x. The edge inside stands
  // `inside.far` in front of the spot, `inside.aside` to the left, `inside.under` below the spot's eye.
  const rest=[-.2,1.21,-.24],down=[rest[0],rest[1]-(eye-low),rest[2]];
  const edge=[-I.aside,Math.max(XR.hide.handFloor+I.least,low-I.under),-I.far];
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels};
  let k=from;
  const send=(n,label,{grip=down,grab=false,head=low,axes=[0,0]}={})=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.head[1]=f(head);
    q.left.pos=fl(last.left.pos.map((v,i)=>v+grip[i]-down[i]));
    q.left.buttons[1]=+grab;q.left.axes.splice(2,2,...fl(axes));
    k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  const many=(n,label,c)=>{for(;n>0;n-=hz)send(Math.min(n,hz),n<=hz?label:'',c);};
  if(t.wait)many(t.wait,'waitOut');
  for(let j=1;j<=t.reach[0];j++)send(t.reach[1],j===t.reach[0]?'reachOut':'',{grip:blend(down,edge,j/t.reach[0])});
  send(1,'takeOut',{grip:edge,grab});
  send(1,'heldOut',{grip:edge,grab});
  send(1,'letOut',{grip:edge});
  for(let j=1;j<=t.back[0];j++)send(t.back[1],j===t.back[0]?'backOut':'',{grip:blend(edge,down,j/t.back[0])});
  many(t.out,'out');
  for(let j=1;j<=t.rise[0];j++)send(t.rise[1],j===t.rise[0]?'rise':'',{grip:blend(down,rest,j/t.rise[0]),head:low+(eye-low)*j/t.rise[0]});
  many(t.lane,'lane',{grip:rest,head:eye,axes:[0,-1]});
  many(t.after,'after',{grip:rest,head:eye});
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  eq(timeline.slice(0,326),base.timeline);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,grab,edge,down,opts:{...base.opts,until:k}};
}
export async function plans(){
  const {windows}=await import('./trolley-pass-play.mjs'),base=look(windows(pair()[0]));
  return {base,out:leave(base),open:leave(base,{grab:false})};
}

// Offline body and rules through the recordings' own `run`: the base, the exit and the open-hand control.
export async function check(){
  const {engine}=await import('./dock-throw-replay.mjs'),{run}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),P=await plans(),v={base:run(api,P.base),out:run(api,P.out),open:run(api,P.open)};
  const mm=x=>Math.round(x*1e3)/1e3,quiet=['music','creature','fault','heartbeat','breath'],b=v.base,L=P.out.labels;
  eq([b.summary.steps,b.steps.length,b.beats.length,b.frames.length,b.summary.body,b.summary.rules,b.summary.result],
    [from,from,401,324,'82298bdc48e57d5e889e19a68168b18ac93806edc78b3cf297409f487fc14dfd','dddae3edfcfaaf90d2ebafe9b7b39a57d02d703078a8a4a62e6a6609fc354878',null]);
  // the control is the exit but for the closed hand
  const differ=P.out.rows.flatMap((q,i)=>J(q)===J(P.open.rows[i])?[]:[i]);
  eq(differ.map(i=>P.out.timeline[i].label),['takeOut','heldOut']);
  for(const i of differ)eq({...P.out.rows[i],left:{...P.out.rows[i].left,buttons:[0,0,0,0,0,0,0]}},P.open.rows[i]);
  // where the plan says the edge is (rig space) against where the game has it (world), from the base's last picture
  const e=b.frames.at(-1),c=Math.cos(e.yaw),n=Math.sin(e.yaw),[gx,gy,gz]=P.out.edge;
  const aim=[e.x+gx*c+gz*n,gy,e.z-gx*n+gz*c],miss=Math.hypot(...aim.map((x,i)=>x-e.cur.rest[i]));
  assert(miss<1e-9&&e.i===325&&e.cur.mode==='out'&&e.cur.kind==='take');
  const out={base:P.base.commands,from,labels:Object.fromEntries(Object.entries(L).filter(q=>q[1]>from)),edge:P.out.edge,edgeInWorld:e.cur.rest.map(mm),miss};
  for(const name of ['out','open']){
    const x=v[name],p=P[name],s=x.summary;
    // nothing before step 6015 moved: every body step, rules callback, packet-end picture and event of the base
    eq(x.steps.slice(0,from),b.steps);eq(x.beats.slice(0,401),b.beats);eq(x.frames.slice(0,324),b.frames);
    eq(x.events.filter(q=>q.step<from),b.events);eq([s.offer,s.uses[0],s.changes.slice(0,2)],[b.summary.offer,b.summary.uses[0],b.summary.changes]);
    const later=x.beats.slice(401),lamp=later.map(q=>{const a=q.actors.find(c=>c.id==='lamp');return [q.t,Math.hypot(a.at[0]-q.guard[0],a.at[1]-q.guard[1]),a];});
    const nearest=lamp.reduce((a,q)=>q[1]<a[1]?q:a);
    out[name]={tape:p.commands,rows:p.rows.length,steps:s.steps,t:s.t,result:s.result,uses:s.uses.slice(1),changes:s.changes.slice(2),
      events:x.events.filter(q=>q.step>=from),
      pictures:x.frames.filter(q=>q.i>=325&&q.label).map(q=>[q.label,q.k,q.t,q.phase,mm(q.x),mm(q.z),mm(q.yaw*180/Math.PI%360),q.pace,q.near,q.pulses,q.cur?.mode??null,q.focus??null]),
      paces:x.steps.slice(from).reduce((a,q)=>({...a,[q[4]]:(a[q[4]]??0)+1}),{}),
      senses:later.flatMap(q=>q.actors.filter(c=>c.awake&&(c.sees||c.heard===q.t)).map(c=>[q.t,c.id,c.sees?'sees':'hears'])),
      awake:[...new Set(later.flatMap(q=>q.actors.filter(c=>c.awake).map(c=>c.id+':'+c.mode)))],
      lampNearest:[nearest[0],mm(nearest[1]),nearest[2].at.map(mm)],lampAtEnd:[lamp.at(-1)[0],mm(lamp.at(-1)[1]),lamp.at(-1)[2].at.map(mm)],
      sounds:later.flatMap(q=>q.sounds.filter(c=>!quiet.includes(c.what)).map(c=>[q.t,c.what,c.pace??null])),
      faults:[...new Set(later.flatMap(q=>q.sounds.filter(c=>c.what==='fault').map(c=>J(c))))],
      body:s.body,rules:s.rules};
  }
  // the hand that closes gets out; the open hand at the same place does not
  eq([out.out.uses,out.out.changes,out.out.events,out.out.result,out.out.senses],
    [[[L.takeOut,'hidden']],[[6061,101,'exiting'],[6106,101.75,'free']],[{step:6105,t:101.75,type:'unhide'}],null,[]]);
  eq([out.open.uses,out.open.changes,out.open.events,out.open.result,out.open.senses,out.open.paces],[[],[],[],null,[],{still:P.open.opts.until-from}]);
  for(const q of v.open.steps.slice(from))eq([q[0],q[1],q[5],q[6]],[32.3,10.55,'hidden',8]);
  const pic=(x,l)=>x.pictures.find(q=>q[0]===l);
  eq(['end','reachOut','takeOut','backOut'].map(l=>[pic(out.out,l)[8],pic(out.out,l)[9]]),[[false,1],[true,1],[true,2],[false,2]]);
  eq(['end','reachOut','takeOut','backOut'].map(l=>[pic(out.open,l)[8],pic(out.open,l)[9]]),[[false,1],[true,1],[true,1],[false,1]]);
  // the next thing to do: the faults of this night, and the way to the one that is broken
  const cfg=structuredClone(rules);delete cfg._from;
  const due=sim.openNight(cfg,null,P.out.seed,{tell:true,wish:false}).jobTimes.map(mm),end=v.out.steps.at(-1),way=map.hides.find(h=>h.code===cover);
  const job=map.jobs.find(j=>j.code==='J1'),node=sim.jobsAll.find(j=>j.code==='J1').node,at=(x,z)=>sim.nodeAt(x,z),lampAt=out.out.lampAtEnd[2];
  out.next={faultsDue:due,wakes:rules.wakes,job:[job.code,job.place,job.what,job.fix,job.secs],panel:[job.x,job.y],stand:[job.wx,job.wy],
    metres:{fromWayOut:mm(sim.dist(at(way.ex,way.ey),node)),fromLaneEnd:mm(sim.dist(at(end[0],end[1]),node)),lampToPanel:mm(sim.dist(at(...lampAt),node)),guardToLamp:mm(sim.dist(at(end[0],end[1]),at(...lampAt)))},
    walk:rules.player.walk,run:rules.player.run};
  // MEASURED Dec 22, records 245cab3a: the whole report, twice the same
  eq(hash(out),'0ff4cb844c12e67d9ce7ca5e28396e31e5664dd31ceeb688c850a219deee6fec');
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley leave',J(await check()));
