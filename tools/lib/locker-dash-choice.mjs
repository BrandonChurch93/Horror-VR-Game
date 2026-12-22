// R590. Controller replays, not extra browser visits. Begin every
// branch at the same title button. Do not import any running session.
import assert from 'node:assert/strict';
import {hash,per,hz,dt,rules} from './listener-walk.mjs';
import {play,itinerary,modes,start,prove,edge,grip,stride,slowMark,calibrated} from './locker-dash-route.mjs';
import {near,gap} from './return-xr-trace.mjs';
import {segment} from './hand-beam-trace.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
const first=Math.ceil(start/per),offered='H22',idx=21,W=XR.way;
const rooms=[['J3',222.75],['J6',343.5],['J11',565.75]];

function boundary(ref){
  const {steps,beats,frames,creatures,plan:p}=ref;
  return {controls:prove(p).prefix,body:hash(steps.slice(0,start)),night:hash(beats.slice(0,first)),
    hands:hash(frames.filter(f=>f.i<p.split)),actors:hash(creatures.slice(0,first))};
}

function mainEvents(ref){
  const {watch,beats,events,summary:s,plan:p}=ref,tail=beats.slice(first);
  const body=s.changes.filter(([k])=>k>start),uses=s.uses.filter(([k])=>k>start);
  const requests=tail.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide,b.t]);
  const states=watch.filter(b=>b.entering>0||b.hidden===idx);
  const firstHidden=states.find(b=>b.hidden===idx),join=states.find(b=>b.entering>0);
  const alerts=events.filter(q=>q.step>=start);
  const found=alerts.filter(q=>q.type==='found'&&q.hide===offered);
  const known=watch.find(w=>w.seen[0][4]===idx);
  const seen=found.filter(q=>q.who==='statue'&&q.how==='saw you get in');
  const sounds=tail.filter(b=>b.noise.length).map(b=>[b.t,b.noise.map(e=>[e.what,e.r,e.loud,e.hide])]);
  const heard=tail.filter(b=>b.heard===b.t).map(b=>[b.t,b.mode,b.hide]);
  const held=watch.filter(b=>b.seen[0][1]).map(b=>b.t);
  const lastHold=held.at(-1)??null,missed=watch.find(b=>!b.seen[0][1]);
  const timing=watch.filter(w=>w.entering>0||w===firstHidden)
    .map(w=>[w.t,w.entering,w.hidden,...w.seen[0]]);
  eq(tail.length,watch.length);eq(alerts.filter(q=>q.type==='fixed'),[]);
  for(const [i,w] of watch.entries()){
    const b=tail[i];
    eq([w.t,w.mode,w.hidden,w.entering,w.office,b.step,b.jobs],[b.t,b.input.pace,b.hidden,b.entering,1,b.t*hz,rooms]);
    if(b.input.hide>=0)eq(b.input.hide,idx);
    assert(w.hidden===-1||w.hidden===idx);
  }
  assert(seen.length<=1&&requests.length<=1);
  if(firstHidden){
    eq(requests,[[join.t*hz,idx,join.t]]);
    eq(firstHidden.t,join.t+Math.ceil(rules.player.hideEnter/dt)*dt);
    if(seen.length)eq([known.t,seen[0].t],[firstHidden.t,firstHidden.t]);
  }else eq([found,known],[[],undefined]);
  const status=firstHidden?'hidden':join?'entering':requests.length?'requested':uses.length?'used':
    s.offer?'offered':'out of reach';
  return {name:p.name,body,uses,requests,offer:s.offer??null,at:join?.t??null,hidden:firstHidden?.t??null,
    found,detected:known?.t??null,seen:seen.length>0,alerts,status,lastHold,firstMiss:missed?.t??null,timing,
    heard,sounds,firstContact:tail.at(-1).dist,passed:tail.filter(a=>a.hidden===idx).length};
}

function gesture(ref){
  const {frames,plan:p}=ref,L=p.labels;
  const marked=frames.filter(f=>f.k>start&&f.label&&f.k<=L.cross);
  const path=ref.steps.slice(start,Math.min(ref.steps.length,L.brake));
  const post=path.at(-1),pos=post.slice(0,2);
  let travelled=0,previous=ref.steps[start-1].slice(0,2);
  for(const row of path){
    const next=row.slice(0,2);travelled+=gap(next,previous);previous=next;
  }
  const {pace}=stride(p.name);
  for(const row of path)eq(row.slice(4,6),[pace,'free']);
  const expected=path.length*rules.player[pace]/hz;
  assert(travelled<=expected+1e-9);
  const action=marked.map(f=>{
    const c=f.cur,b=p.rows[f.i],key=f.label;
    eq([p.timeline[f.i].k,b.left.buttons[1]],[f.k,Number(f.k>=L.grasp&&f.k<=L.commit)]);
    if(c?.code===offered){
      eq([c.mode,c.kind,c.open,c.rest,c.way,c.need],['in','shut',true,grip,[0,0,-1],W.pull]);
      assert(c.d>=0&&c.d<=W.pull);
      near(gap(c.handle,edge(c.d)),0,1e-9,'hinge '+key);
    }
    return {key,k:f.k,t:f.t,phase:f.phase,pressed:b.left.buttons[1],light:f.torch,near:f.near,
      held:c?.held??null,d:c?.d??null,pulses:f.pulses};
  });
  return {pace,ticks:path.length,travelled,expected,pos,arrived:path.length===L.brake-start,action};
}

export function entry(ref){
  const {summary:s,publicResult:r,plan:p}=ref;
  eq([r.endT,r.jobsFixed,r.faultsAtEnd,r.caughtBy,r.win],[s.t,3,[],s.result.caughtBy,s.result.win]);
  eq([s.tape,s.steps],[p.commands,s.t*hz+1]);
  return {...mainEvents(ref),gesture:gesture(ref),steps:s.steps,
    result:{reason:r.reason,who:r.caughtBy,t:r.endT,win:r.win,hides:r.hides,while:s.result.catchWhile},
    proof:{cmd:p.commands,body:s.body,rules:s.rules,watch:hash(ref.watch)}};
}

// Neither a walk nor a sneak is a single-variable change: the crossing
// takes longer and therefore the patrols have more time to move. Pin
// the two narrower comparisons (trigger and 2 mm pull) separately.
export function inputs(dash,dark,short,sneak){
  const a=structuredClone(dash.rows);
  eq(a[dash.split].right.buttons[0],0);a[dash.split].right.buttons[0]=1;
  eq(hash(a),dark.commands);
  return {trigger:dash.labels.launch,change:pullOnly(short,sneak)};
}
export function pullOnly(short,sneak){
  const {labels:L}=sneak,changed=[];
  eq([L,sneak.timeline,sneak.rows.length],[short.labels,short.timeline,short.rows.length]);
  for(const [i,row] of sneak.rows.entries()){
    const other=short.rows[i];
    eq(row,{...other,left:{...other.left,pos:row.left.pos}});
    const d=gap(row.left.pos,other.left.pos);
    if(!d)continue;
    assert(d<.003&&sneak.timeline[i].k>=L.commit&&sneak.timeline[i].k<L.halfway);
    changed.push([sneak.timeline[i].k,d]);
  }
  eq(changed[0][0],L.commit);
  near(changed[0][1],gap(edge(.199),edge(.201)),1e-6,'arc travel');
  return changed;
}

// Complete lists, not just the poses at the press and the first rules
// update. The commands after a loss are compared but never played.
export function wristOnly(from,to){
  eq([from.timeline,from.labels,from.rows.length],[to.timeline,to.labels,to.rows.length]);
  const changed=[];
  for(const [i,q] of from.rows.entries()){
    const f=to.rows[i];
    eq(q,{...f,right:{...f.right,rot:q.right.rot}});
    if(gap(q.right.rot,f.right.rot)>0)changed.push(from.timeline[i].k);
  }
  assert(changed.length&&changed[0]>from.labels.cross);
  return [changed[0],changed.at(-1),changed.length];
}

function threshold(test,run){
  const {name,gesture:g}=run,{frames,beats,plan:p,steps}=test,L=p.labels;
  const at=key=>g.action.find(a=>a.key===key);
  const c=at('commit'),h=at('arc-199'),grasp=at('grasp');
  eq([g.ticks,g.pos,L.commit,c.k,g.pace],[288,[slowMark[0],slowMark[2]],34506,34506,'sneak']);
  near(g.travelled,4.8,1e-8,'path to locker');
  eq([grasp.held,grasp.d,grasp.pulses,h.held,h.pulses,c.held],[true,0,6,true,6,true]);
  near(h.d,.199,1e-6,'below threshold');
  const enter=!['under','wait'].includes(name);
  eq([c.d,c.pulses,run.uses,run.requests],
    enter?[W.pull,7,[[L.commit,'free']],[[L.threshold,idx,575.25]]]:[h.d,6,[],[]]);
  eq([at('cross').phase,run.at,run.heard],[enter?'entering':'free',enter?575.25:null,[]]);
  const through=k=>hash([steps.slice(0,k),beats.filter(b=>b.step<k),frames.filter(f=>f.k<=k)]);
  return {before:through(L.commit-1),cross:through(L.cross),grasp:grasp.k,under:h.d,
    accepted:c.d,entered:enter,commit:L.commit};
}

// Distinguish the last hand sample during entry, the line of sight
// decision by finishEnter, and the next input after the lamp goes out.
function evidence(test,run){
  const {watch,beats,creatures,plan:p}=test,{name}=run,L=p.labels;
  const measured=threshold(test,run),fixed=creatures[first-1][0][4],details=[];
  let held=0,after=0;
  const steady=name==='wait'||name==='take',compensated=name==='brace';
  const yaw=h=>Math.atan2(-h.fx,-h.fy)*180/Math.PI;
  for(const w of watch){
    const i=w.t/dt,b=beats[i],a=creatures[i][0],{input:h}=b;
    const [seen,lit,dist,direct,known]=w.seen[0];
    if(lit){eq(a[4],fixed);held++;}
    if(b.step<=L.threshold&&lit)eq(segment(h,fixed).lit,true);
    if(b.step<L.threshold)continue;
    if(compensated||steady){
      const expected=name==='take'&&b.step>L.threshold?-116:59;
      near(yaw(h),expected,1e-4,'lamp in world coordinates');
    }
    if(name==='wait'){
      eq([h.pace,h.flash,h.tablet,h.hide,b.hidden,lit,known,segment(h,fixed).lit],
         ['still',true,false,-1,-1,true,-1,true]);
      eq([h.x,h.y],run.gesture.pos);after++;
    }
    if(compensated){
      const inside=w.t>=576.5;
      eq([a[2],seen,lit,h.flash,known,w.hidden],
         [inside?'open':'chase',!inside,!inside,w.t<=576.5,inside?idx:-1,inside?idx:-1]);
      if(w.t===576.5)eq(b.noise.map(e=>[e.r,e.loud,e.hide]),[[rules.noise.hideEntry,false,idx]]);
      if(inside)eq(dist<=1.2,w.t===577);
    }
    if(details.length<8||w===watch.at(-1))
      details.push([w.t,b.phase,h.flash,yaw(h),seen,lit,known,w.hidden,a[2],dist,direct]);
  }
  if(name==='wait'){
    eq([held,after,run.lastHold,run.firstMiss,run.body,run.result.win],[600,579,rules.night-dt,null,[],true]);
    eq(run.alerts.map(a=>[a.type,a.who]),Array(3).fill(['aware','listener']));
    eq(run.alerts.every(a=>!a.seen&&!a.sting),true);
  }
  if(compensated){
    eq([run.found,run.detected,run.hidden,run.passed,run.body],
      [[{step:34590,t:576.5,type:'found',who:'statue',hide:offered,how:'saw you get in'}],
        576.5,576.5,3,[[34516,575.25,'entering'],[34591,576.5,'hidden']]]);
    eq(run.alerts.map(a=>a.type),['found','hide','caught']);
  }
  return {...measured,held,after,details};
}

export function checkChoices(runs,record){
  const [sprint,walk,sneak,short,dark,under,over,brace,wait,take]=runs;
  eq(runs.map(a=>a.name),modes);
  eq(runs.map(a=>[a.status,a.result.while,a.result.who,a.result.t,a.result.win]),[
    ['offered','travel','listener',571.25,false],
    ['entering','getting in','listener',572.75,false],
    ['entering','getting in','statue',575.75,false],
    ['entering','getting in','statue',575.75,false],
    ['out of reach','travel','statue',570.75,false],
    ['offered','idle','statue',576,false],
    ['entering','getting in','statue',575.75,false],
    ['hidden','hidden','statue',577,false],
    ['offered',null,null,719.75,true],
    ['entering','getting in','statue',575.75,false]
  ]);
  eq(sprint.uses,[]);eq(walk.at,572.75);eq(dark.offer,null);
  eq(dark.gesture.ticks,50);
  const at=(run,key)=>run.gesture.action.find(a=>a.key===key);
  const misleading=at(sneak,'grasp').d;
  near(misleading,.00635355,1e-7,'earlier stop');
  eq([sneak.uses,short.uses,sneak.proof.rules,sneak.proof.body],
    [[[34503,'free']],[[34503,'free']],short.proof.rules,short.proof.body]);
  // In the uncorrected pair the pulse predates the planned difference.
  assert(at(sneak,'commit').k>sneak.uses[0][0]);
  eq(under.uses,wait.uses);eq([over.uses,take.uses],[brace.uses,brace.uses]);
  eq(calibrated.map(name=>record[name].before),Array(calibrated.length).fill(record.wait.before));
  eq([record.wait.cross,record.take.cross,record.brace.cross],[record.under.cross,record.over.cross,record.over.cross]);
  eq(runs.filter(q=>q.seen).map(q=>q.name),['brace']);
  eq([wait.lastHold,take.firstMiss,brace.firstMiss,brace.detected],[719.75,575.5,576.5,576.5]);
  return {misleading,triggeredAt:sneak.uses[0][0],differenceAt:at(sneak,'commit').k,
    memory:brace.result.t-brace.detected,steadyDifference:wait.result.t-take.result.t};
}

export async function choices(api,ref){
  const base=boundary(ref),plans={dash:ref.plan},runs=[entry(ref)],record={};
  for(const name of modes.slice(1)){
    const p=itinerary(name),test=await play(api,p);
    eq(boundary(test),base,name+' different approach');
    plans[name]=p;runs.push(entry(test));
    if(calibrated.includes(name))record[name]=evidence(test,runs.at(-1));
  }
  const {dash,dark,short,sneak,under,over,brace,wait,take}=plans;
  const controls=inputs(dash,dark,short,sneak);
  const pulls=pullOnly(under,over);eq(pullOnly(wait,take),pulls);
  const wrists=[wristOnly(over,brace),wristOnly(under,wait),wristOnly(over,take)];
  const findings=checkChoices(runs,record);
  return {base,runs,controls,record,pulls,wrists,findings};
}

// The recorded sprint ended before the planned squeeze. Could closing
// the hand on the run, the first time it was in range, have saved it?
// Same camera, turn, right wrist, stick axes, stop and packet boundaries.
// Advance only the left grip and the existing stops on the door arc.
function quickPlan(close,mm){
  const p=itinerary('dash'),L=p.labels;
  const at=k=>p.rows[p.timeline.find(q=>q.k===k).i];
  const end=mm===199?'arc-199':'commit';
  const labels={34270:'arc-50',34272:'arc-100',34274:'arc-150',34275:end,34276:end};
  for(const t of p.timeline){
    if(t.k<close||t.k>34276)continue;
    const c=p.rows[t.i].left;
    c.buttons[1]=1;
    if(labels[t.k])c.pos=at(L[labels[t.k]]).left.pos.slice();
  }
  p.commands=hash(p.rows);eq(hash(p.payload.rows),p.commands);
  return p;
}

export function checkSqueezes(list){
  eq(list.map(a=>[a.close,a.mm,a.reached,a.held,a.use,a.while]),[
    [34266,201,false,false,null,'travel'],
    [34267,201,true,true,34275,'getting in'],
    [34268,201,true,true,34275,'getting in'],
    [34267,199,true,true,null,'travel']
  ]);
  const [miss,first,last,short]=list;
  eq(first.rules,last.rules);eq(miss.rules,short.rules);
  assert.notEqual(first.rules,miss.rules);
  eq(first.motion.slice(0,-2),short.motion.slice(0,-2));
  for(const r of list){
    const pulled=r.use!==null;
    eq([r.who,r.t,r.win,r.request,r.entry,r.hidden,r.pulses],
      ['listener',571.25,false,pulled?idx:-1,pulled,false,pulled?7:6]);
    const depth=pulled?W.pull:(r.held ? .199 : 0);
    near(r.motion.at(-1)[3],depth,1e-6,'final grip depth');
    for(const [k,,held,,pulses] of r.motion){
      eq(held,r.reached&&k>=r.close);
      eq(pulses,pulled&&k>=r.use?7:6);
    }
    assert(r.distance<=rules.listener.touch);
  }
  return list;
}

export async function earlySqueezes(api,ref){
  const list=[],plans=[],base=ref.plan;
  for(const [close,mm] of [[34266,201],[34267,201],[34268,201],[34267,199]]){
    const p=quickPlan(close,mm);
    eq(p.timeline,base.timeline);eq(p.rows.length,base.rows.length);
    for(const [i,c] of p.rows.entries()){
      const b=base.rows[i],k=p.timeline[i].k;
      const left=structuredClone(b.left);
      if(k>=close&&k<=34276)left.buttons[1]=1;
      if(k>=34270&&k<=34276)left.pos=c.left.pos;
      eq(c,{...b,left},'only the left hand may change at '+k);
    }
    const test=await play(api,p),{summary:s,publicResult:r,frames,beats}=test,b=beats.at(-1);
    eq([s.steps,s.tape,r.jobsFixed,r.faultsAtEnd],[34276,p.commands,3,[]]);
    eq(hash(test.steps.slice(0,34274)),hash(ref.steps.slice(0,34274)));
    eq(hash(beats.slice(0,-1)),hash(ref.beats.slice(0,-1)));
    const held=frames.find(f=>f.k===close),use=s.uses.filter(([k])=>k>start);
    const motion=frames.filter(f=>f.k>=34266).map(f=>[f.k,f.near,f.cur.held,f.cur.d,f.pulses]);
    eq(motion.map(m=>m[0]),[34266,34267,34268,34270,34272,34274,34275,34276]);
    eq(motion.slice(0,3).map(m=>m[1]),[false,true,true]);
    const entry=b.entering>0;
    eq(use,entry?[[34275,'free']]:[]);
    eq(s.changes.filter(([k])=>k>start),entry?[[34276,571.25,'entering']]:[]);
    if(entry)eq(b.entering,rules.player.hideEnter);
    eq(b.input,{...ref.beats.at(-1).input,hide:entry?idx:-1});
    eq([b.t,b.heard,b.noise,b.events],[571.25,571.25,ref.beats.at(-1).noise,[{type:'caught',who:'listener'}]]);
    plans.push(p);
    list.push({close,mm,reached:held.near,held:held.cur.held,use:use[0]?.[0]??null,
      while:s.result.catchWhile,request:b.input.hide,entry,hidden:b.hidden>=0,distance:b.dist,
      who:r.caughtBy,t:r.endT,win:r.win,pulses:motion.at(-1)[4],motion,cmd:p.commands,rules:s.rules});
  }
  // In the three long pulls the squeeze alone moves by one step.
  for(const i of [0,1]){
    const a=plans[i],b=plans[i+1],copy=structuredClone(a.rows);
    copy[a.timeline.find(t=>t.k===list[i].close).i].left.buttons[1]=0;
    eq(hash(copy),b.commands);
  }
  const changed=plans[1].rows.flatMap((c,i)=>{
    const d=plans[3].rows[i];eq(c,{...d,left:{...d.left,pos:c.left.pos}});
    return gap(c.left.pos,d.left.pos)>0?[plans[1].timeline[i].k]:[];
  });
  eq(changed,[34275,34276]);
  return checkSqueezes(list);
}
