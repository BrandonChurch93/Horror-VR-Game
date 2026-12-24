// R675. Compare actual title-to-title input with an independent game
// replay, not with a recording started by spawning the player at the case.
import assert from 'node:assert/strict';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {matchPlay,replay as probe} from './lattice-check.mjs';
import {actors,display} from './hasp-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {casework} from './spill-replay.mjs';
import {cross,history,split,packets,prefix,dawn} from './effigy-route.mjs';
import {action,confirm,order,managed} from './effigy-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(x,y,e,id)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=e,id+' '+x+' vs '+y);
const awake=t=>t<30?[]:t<270?['lamp']:t<530?['lamp','listener']:['statue','lamp','listener'];
const traces={
  dash:['64649f9cbcae1032466f515674394b26c37b890a4c2aa474c3eec4773f759bf3',
    'e648ee449ed322d85a37d88ac4eb86e75231ea69dc2a0ad229f638454e0a8eaf'],
  veil:['ff7082a358df566727ee8941389cec21ac416b4a80d4bb124bcc755bee668b3c',
    'ea1528419d0950820e5f1ccb376a045e52ec9d821067cf6b379f1efc5dda1908']
};
eq([hz,per,XR.way.pull,dawn],[60,15,.2,43186]);
function reading(v){
  const map=new Map(v.log.slice(2).map(r=>[r.game.steps,r]));
  return k=>{const r=map.get(k);assert(r,v.mode+' missing '+k);return r;};
}

function passage(v,p,ref){
  const at=reading(v),fast=p.caught,rows=v.log.slice(packets);
  const {game:g}=at(split),{game:end}=at(36379);
  eq([g.phase,g.torch,g.tablet,g.x,g.z],['free',false,false,end.x,end.z]);
  near(g.x,58.5,1e-9,'case east');near(g.z,23.2,1e-9,'case south');
  near(at(36319).game.yaw,-180,1e-9,'half turn');near(end.yaw,-270,1e-9,'west');
  eq([p.west,p.begin,p.wait,p.pace],[36379,fast?36379:36994,fast?0:600,fast?'run':'sneak']);
  eq(rows.filter(r=>r.controls.right.buttons[0]).map(r=>r.game.steps),fast?[]:[36380,37951]);
  eq(rows.filter(r=>r.controls.left.buttons[3]).map(r=>r.game.steps),fast?[36380]:[]);
  const stop=fast?p.last:37760,walk=rows.filter(r=>r.game.steps>p.begin&&r.game.steps<=stop);
  let metres=0,longest=0,steps=0;
  for(let k=split+1;k<=p.last;k++){
    const a=ref.steps[k-2],b=ref.steps[k-1],d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const moving=k>p.begin&&k<=stop;
    eq([b[7],b[8]],[!fast&&k>=36380&&k<37951,false],'lights '+k);
    if(a[5]!=='free'||b[5]!=='free')continue;
    eq(b[4],moving?p.pace:'still','movement '+k);
    near(d,moving?rules.player[p.pace]/hz:0,1e-10,'travel '+k);
    if(moving){metres+=d;steps++;longest=Math.max(longest,d);}
  }
  eq(steps,fast?27:766);
  eq(walk.map(r=>r.player.room).every(x=>x==='antiq'),true);
  const pos=k=>[at(k).game.x,at(k).game.z].map(round);
  const result={from:pos(split),to:pos(stop),steps,metres:round(metres),longest:round(longest)};
  if(fast){
    eq([at(36405).phase,at(36406).phase,at(36406).pulses],['night','caught',6]);
    return result;
  }
  eq([pos(36394),pos(36994)],[pos(split),pos(split)]);
  assert(walk.some(r=>r.controls.left.axes[3]>0)&&walk.some(r=>r.controls.left.axes[3]<0));
  eq([p.arrive,at(37760).game.focus,at(37851).cur.held],[37760,{kind:'hide',i:16},false]);
  const pull=[];
  for(const [k,mm] of [[37852,0],[37858,50],[37864,100],[37870,150],[37876,199],[37877,201],[37879,201]]){
    const r=at(k),a=r.cur,spent=mm>200;
    eq([r.game.phase,r.game.torch,r.controls.left.buttons[1],a.code,a.mode,a.held,a.need,a.spent,r.pulses],
       ['free',true,1,'H17','in',true,XR.way.pull,spent,spent?7:6],'edge '+k);
    // Travel is clipped by the actual hinge. Hand travel is not a
    // substitute for a single pulse at the mechanical threshold.
    near(a.d,Math.min(mm/1000,XR.way.pull),.001,'hinge '+k);
    if(spent)eq(a.d,XR.way.pull);else assert(a.d<XR.way.pull);
    pull.push([k,mm,round(a.d*1000),r.pulses]);
  }
  eq([at(37880).cur.held,at(37880).controls.left.buttons[1],at(37891).game.phase,
    at(37950).game.torch,at(37951).game.torch,at(37951).game.phase,at(37966).game.phase],
    [false,0,'entering',true,false,'entering','hidden']);
  for(const r of rows.filter(r=>r.game.steps>=37966))
    eq([r.game.phase,r.player.hidden,r.pulses,r.game.torch,r.game.tablet],['hidden','H17',7,false,false]);
  eq(pos(43185),[46.8,29.3]);
  return {...result,pull,hidden:pos(43185)};
}

function outcome(v,p,ref,events,orders){
  const fast=p.caught,last=v.log.at(-1),report=last.result;
  eq([report.win,report.caughtBy,report.jobs,report.jobsFixed,report.faultsAtEnd,report.hides],
    [!fast,fast?'statue':null,['J1','J11','J7'],3,[],fast?3:4]);
  for(const [key,x] of Object.entries(report))eq(ref.summary.result[key],x,'ordinary result '+key);
  eq(last.alerts.map(j=>[j.code,j.fixedAt]),[['J1',116.75],['J11',343.5],['J7',602.25]]);
  eq(orders,[[4440,74,19],[7290,121.5,6],[21390,356.5,21],...fast?[]:[[37890,631.5,16]]]);
  const changes=ref.summary.changes.filter(([k])=>k>split);
  eq(changes,fast?[]:[[37891,631.5,'entering'],[37966,632.75,'hidden']]);
  const tail=events.filter(e=>e.step>split&&!['aware','warn'].includes(e.type));
  eq(tail,fast?[{step:36390,t:606.5,type:'hunt',who:'listener'},{step:36405,t:606.75,type:'caught',who:'statue'}]:
    [{step:37965,t:632.75,type:'hide',hide:'H17',forced:true},{step:38835,t:647.25,type:'giveup',who:'statue'}]);
  const b=k=>v.beats[k/per].witness.cast[0];
  const held=v.beats.filter(t=>t.step>=36390&&t.step<=37950).map(t=>t.witness.cast[0]);
  if(!fast){
    eq(held.length,105);
    for(const a of held)eq([a.mode,a.at],['chase',held[0].at]);
    eq([b(37965).mode,b(38115).mode,b(38835).mode],['goto','search','patrol']);
    for(const t of v.beats.filter(t=>t.step>=37965)){
      eq(t.witness.hidden,16);
      assert(t.witness.cast.every(a=>a.knows!==16),'discovered '+t.step);
    }
  }
  return {changes,orders,tail,held:fast?null:[held.length,held[0].at],report};
}
export async function replay(v,p,e,expected){
  if(v.mode==='probe')return probe(v,p,e,expected);
  eq([v.mode,p.seed,p.daybreak,p.cover,p.next,p.third,p.fourth,p.hand,p.enemy],
    [p.mode,12,true,'H20','H7','H22','H17','left',0]);
  const stats=displays(v,p,expected,{seed:12,count:packets,tape:prefix});
  // The display plan splits long controller reads. Compare against the
  // final unsplit input generator too, not an earlier directional trial.
  const original=await casework(e.api,cross(action[p.mode]));
  const ref=await casework(e.api,p),s=ref.summary;
  history(original);history(ref);
  eq([original.summary.body,original.summary.rules],traces[p.mode],p.mode+' unsegmented replay');
  eq([s.body,s.rules],traces[p.mode],p.mode+' recorded replay');
  eq(ref.steps,original.steps);eq(ref.beats,original.beats);eq(ref.events,original.events);
  const one={...v,log:v.log.slice(0,p.rows.length),shots:v.shots.filter(q=>q.age===undefined)};
  eq([s.steps,s.t,s.calls,s.tape,ref.frames.length],[p.last,one.log.at(-1).t,v.beats.length,p.commands,p.rows.length-2]);
  const {clipped,errors,events,orders}=matchPlay(one,{...p,points:[]},ref,awake);
  const world=actors(one,ref,36135,split),walk=passage(one,p,ref),proof=outcome(one,p,ref,events,orders);
  const shutter=display(one,36135);
  eq(shutter.times,[5055,5116,5221,20714,20758,20760,20805,31352,31412,36183,36195]);
  return {...stats,callbacks:s.calls,body:s.body,sim:s.rules,actual:hash(v.beats),clipped,errors,walk,world,
    proof,shutter,...ending(v,p,{seed:12,hide:p.caught?null:'H17'})};
}
export function pairs(visits){
  const {dash,veil}=visits;
  eq(Object.keys(visits),visits.probe?order:order.slice(1));
  const common=confirm({dash:managed('dash'),veil:managed('veil')});
  const before=v=>hash(v.log.slice(0,common.packets).map(r=>[r.controls,r.game,r.player,r.actors,r.alerts,
    r.pulses,r.cur,r.grasp,r.prompt,r.veil,r.nightClock,r.rig,r.recorder,r.tabletWords]));
  const prefixRules=v=>hash(v.beats.filter(b=>b.step<common.steps));
  const pictures=v=>v.shots.filter(s=>s.age===undefined&&s.step<=common.steps).map(s=>[s.step,s.frames[0].rgb??s.frames[0].png]);
  const state=before(dash),beats=prefixRules(dash),frames=pictures(dash);
  eq([before(veil),prefixRules(veil),pictures(veil),veil.cameras],[state,beats,frames,dash.cameras]);
  eq(frames.map(t=>t[0]),dash.eye===144?[36379]:[36319,36379]);
  for(const [,h] of frames)assert(/^[a-f0-9]{64}$/.test(h));
  return {...common,state,beats,images:hash(frames),cameras:hash(veil.cameras)};
}
