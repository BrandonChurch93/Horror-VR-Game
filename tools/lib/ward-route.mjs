// R759. From the working pipe to the wardrobe or the blocked fold.
// No checkpoint or control of the patrol. Run both physical hands:
// node tools/lib/ward-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {jobsAt} from './pew-input.mjs';
import {panel} from './pew-tablet.mjs';
import {museum} from './strips-route.mjs';
import {visit} from './shoulder-route.mjs';
import {depart,stops,green,watch} from './ward-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const clean=o=>JSON.parse(JSON.stringify(o));
const list=n=>Array.from({length:n},(_,i)=>i);
const slow={pace:'sneak'},camera={check:true},read={...slow,...camera};
const sheet={east:true},later={...sheet,...camera},margin={...slow,wait:135};
// Tape options, one request (or none), first hidden step, last rule
// and whether that rule is a catch rather than a return to patrol.
const cases={
  early:[{...margin,take:'early'},23220,23296,24090,false],
  late:[{...margin,take:'late'},23221,23311,23460,true],
  run:[{},22665,22741,23940,false],
  checkRun:[camera,22833,22921,23940,false],
  sneak:[slow,23085,23161,23940,false],
  check:[read,23253,23341,23475,true],
  omit:[{...read,omit:true},23253,23341,23475,true],
  lean:[{...read,lean:true},23253,23341,23475,true],
  miss:[{...read,take:'miss'},null,null,23940,false],
  retry:[{...read,take:'retry'},23253,23341,23475,true],
  inside:[{...read,take:'near'},23253,23341,23475,true],
  short:[{...read,take:'short'},null,null,23940,false],
  sheets:[sheet,22722,null,22845,true],
  turn:[{...sheet,glance:true},22722,null,22845,true],
  lookFirst:[later,22890,null,22905,true],
  missFold:[{...later,take:'miss'},null,null,22905,true],
  retryFold:[{...later,take:'retry'},22900,null,22905,true],
  quiet:[{...sheet,...slow},23346,null,23940,false],
  readFirst:[{...later,...slow},23514,null,23940,false]
};
export const routes=Object.keys(cases);
const tape=(hand,key)=>depart(hand,cases[key][0]);
const wall='Among the sheeted figures: boarded off';
const word=hand=>hand==='left'?'Left':'Right';
const hinge=d=>Math.sqrt(.36**2-d*d)-.18;
eq([rules.listener.memory,rules.noise.hideEntry,per,hz],[2.5,12,15,60]);

// Verify the *entire* tape, not just the two instants of contact.
// H3 follows a circular hinge: 2 mm along the pull is not 2 mm in 3D.
function compareTapes(hand){
  const pairs={};
  for(const [base,key,at] of [['early','late','boundary'],['miss','inside','close'],
    ['miss','retry','contact'],['missFold','retryFold','contact']]){
    const a=tape(hand,base),b=tape(hand,key),k=a.marks[at]-(at==='contact'?1:0);
    const i=a.rows.length-1-(watch-k),u=a.rows[i],v=b.rows[i];
    eq([u.n,v.n,a.rows.slice(2,i+1).reduce((n,x)=>n+x.n,0)],[1,1,k]);
    assert(a.commands!==b.commands);
    const delta=Math.hypot(...u.left.pos.map((x,j)=>x-v.left.pos[j]));
    if(at==='contact'){
      eq([u.left.buttons[1],v.left.buttons[1]],[1,0]);v.left.buttons[1]=1;
    }else{
      near(delta,Math.hypot(.002,at==='boundary'?hinge(.201)-hinge(.199):0));
      v.left.pos=u.left.pos;
    }
    eq(hash(b.rows),a.commands);
    pairs[key]={base,k,change:at==='contact'?'grip':'position',mm:round(1000*delta),
      before:a.commands,after:b.commands};
  }
  return pairs;
}

function board(tab,read){
  const {reads,visible,pages}=tab;
  eq([reads.length,visible.length,pages.length],read?[261,293,12]:[200,216,10]);
  eq(reads[199].slice(0,5),[17129,'hidden',19,8,'2:22 AM']);
  if(read){
    eq(visible.slice(216),list(77).map(i=>22523+i));
    for(const [i,row] of reads.slice(200).entries()){
      const k=22523+i,t=k<22561?'3:07 AM':'3:08 AM',clear='Nothing broken right now.';
      eq(row,[k,'free',-1,8,t,[t+'    Camera 8 of 9: Storage',clear],clear]);
    }
    eq(pages.slice(10).map(v=>[v[0],v[2],v[5]]),[[22523,8,[]],[22561,8,[]]]);
  }
  return hash(tab);
}

function checkGrip(q,p,use,log){
  const {b,way,row}=q,k=b.steps,{marks:m,hand,take,east}=p;
  if(![m.close,m.contact-1,m.contact,m.under,m.boundary,m.draw].includes(k))return;
  const w=way.state(),c=w.cur,missed=['miss','retry'].includes(take);
  const fresh=take==='retry'&&k===m.contact-1;
  const on=!missed||take==='retry'&&k>=m.contact;
  const gone=!!use&&k>=use,offset=k===m.close?(missed?.141:take==='near'?.139:0):0;
  eq([c.code,c.mode,c.kind,c.open,c.held,c.spent,w.pulses,row[hand].buttons[1]],
    [east?'H4':'H3','in',east?'take':'shut',!east,on,gone,4+Number(gone),+!fresh]);
  if(k===m.close)eq(w.near,!missed);
  if(gone)eq([w.last.code,w.last.step],[c.code,use-1]);
  if(k!==m.contact-1){
    const d=east||k<=m.contact?0:k===m.under||take==='short'||k===m.boundary&&take==='late'?.199:.201;
    const side=hand==='left'?1:-1;
    near(b.hand[0],east?28.4:13.3+d+offset);near(b.hand[1],1.05);
    near(b.hand[2],east?2.3+offset:7.6+side*hinge(d));
    near(c.d,on?Math.min(.2,d+offset):0);
    if(!east){near(c.handle[0],13.3+c.d);near(c.handle[2],7.6+side*hinge(c.d));}
  }
  log.push([k,w.near,c.held,c.spent,w.pulses,round(c.d*1000),b.hand.map(round)]);
}

export async function trace(pool,hand,key,show){
  assert(routes.includes(key));
  const [,use,hidden,end,caught]=cases[key],p=tape(hand,key),m=p.marks;
  const {tablet,log,record}=panel(),walk=[],route=[],sight=[],hold=[],hearing=[],join=[];
  const enter=hidden?hidden-75:null,blocked=p.east&&!!use,warning=blocked?wall+'.':'';
  const verdict=caught?end+1:watch,slow=p.pace==='sneak',edge=p.east?'H4':'H3';
  let first=null,said=null,dist=Infinity,closest,prior,prev,steps=0,drift=0,atRule=null,last;
  const fixed=[['J8',3,99],['J4',6,374]];
  function each(q){
    log(q);const {b,session:s}=q,k=b.steps;if(k<green)return;
    const n=s.night,c=n.C[2],a=s.creature(2,0);
    eq([b.phase,b.torch,b.holding,b.cam],[!enter||k<enter?'free':k<hidden?'entering':'hidden',false,-1,7]);
    const leg=p.legs.find(l=>k>=l.start&&k<=l.end);
    eq(b.pace,leg?p.pace:'still');
    if(leg){
      const t=(k-leg.start+1)/(leg.end-leg.start+1);
      const dev=Math.hypot(leg.x+(leg.u-leg.x)*t-b.x,leg.z+(leg.v-leg.z)*t-b.z);
      drift=Math.max(drift,dev);assert(dev<1e-7);steps++;
    }
    if(b.phase==='free'){
      if(prior)near(Math.hypot(b.x-prior[0],b.z-prior[1]),leg?rules.player[p.pace]/hz:0);
      prior=[b.x,b.z];
    }
    if(k>m.fork){
      const d=Math.hypot(a.x-b.x,a.z-b.z);
      if(d<dist){dist=d;closest=[k,round(d),a.mode];}
      walk.push([k,b.x,b.z,b.pace,b.phase]);
      route.push([k,a.x,a.z,a.mode,c.heardAt,c.heardHide]);sight.push([k,b.yaw,b.pitch]);
      if(k>=23311&&k<=23461)join.push([k,b.x,b.z,a.x,a.z,a.mode,c.dP,c.eP]);
      if(prev!==c.heardAt||k===hidden||k===end+1||k===23461){
        // The first observation after a fork need not be a rules step.
        const sample=[Math.round(n.t*hz),n.t,c.heardAt,c.heardHide,round(c.dP),round(c.eP),round(d),c.mode];
        if(k===23461)atRule=sample;
        hearing.push(sample);prev=c.heardAt;
      }
    }
    if(k===green){
      eq(n.jobTimes,jobsAt);near(b.x,16.4);near(b.z,.9);
      eq([n.hideOpen[2],n.hideOpen[3],c.mode,c.heardAt,c.heardHide],[1,0,'hunt',374,-1]);
    }
    if(k===hidden)eq([n.P.hidden,b.hidden],[2,2]);
    if(k===verdict)eq(n.jobs.map(j=>[j.code,j.prog,j.fixedAt]),fixed);
    if(!first&&b.focus?.kind==='hide')first=[k,b.focus.o.code,b.prompt];
    if(b.said&&!said)said=k;
    eq(b.said,blocked&&k>=use?warning:'');
  }
  function see(q){
    const {b,session:s,fix,things}=q,k=b.steps;if(k<green)return;
    if(k===green){
      const f=fix.state().pieces.J4,t=things.tellLight().tells.find(l=>l.code==='J4');
      eq([f.broken,f.use,f.fixedSeen.step,t.set],[false,false,green,'#30d060']);
    }
    checkGrip(q,p,use,hold);
    if(k===m.faced)near(b.yaw,-.8*Math.PI);
    if(k===verdict){
      last=[k,b.phase,b.hidden,b.said,b.prompt,round(b.yaw),round(b.pitch)];
      eq([s.over?true:false,b.tablet,tablet.group.visible],[caught,false,false]);
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,each,{second:stops,tablet});
  eq([r.seed,r.grabs,r.throws.map(t=>t.step),r.landings.map(t=>t[0])],[1,[1021],[3580],[3614]]);
  eq([r.steps,walk.length,steps],[verdict,verdict-m.fork,(p.east?208:140)*(slow?4:1)]);
  eq(r.changes,[[4216,'entering'],[4291,'hidden'],[4591,'exiting'],[4636,'free'],
    [6931,'entering'],[7006,'hidden'],[17266,'exiting'],[17311,'free'],
    ...(hidden?[[enter,'entering'],[hidden,'hidden']]:[])]);
  eq([first,said],[[m.front-(p.east?(slow?77:19):(slow?18:4)),edge,
    p.east?wall:word(hand)+' grip on the edge, pulled open: hide in here (Wardrobe)'],blocked?use:null]);
  eq(r.uses.filter(k=>k>=green),use?[use]:[]);
  eq(hold.length,p.east?3:m.boundary?6:5);
  const beats=r.beats.filter(b=>b.step>=22425);
  const events=beats.flatMap(b=>b.told.filter(t=>t.type!=='aware').map(t=>
    [b.step,t.type,t.who??t.job??t.hide,t.forced??null]));
  eq(events,[[22425,'hunt','listener',null],[22440,'fixed','J4',null],
    ...(hidden?[[hidden-1,'hide','H3',slow]]:[]),[end,caught?'caught':'giveup','listener',null]]);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT],['caught','listener',end/hz]);
    eq([r.result.jobs,r.result.jobsFixed,r.result.faultsAtEnd],[['J8','J4'],2,[]]);
    eq(beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  if(hidden){
    assert(last[4].startsWith(word(hand)+' grip'));near(Math.round(last[5]*1e5),-157080);
    eq(hearing.at(-1).slice(2,4),hidden>=23296?[(hidden-1)/hz,2]:[374,-1]);
  }
  let overlap=null;
  if(m.boundary){
    eq(atRule.slice(0,4),[23460,391,(hidden-1)/hz,2]);
    eq(atRule[7],'hunt');assert(atRule[4]<=1.2);
    eq(atRule[1]-atRule[2],rules.listener.memory+(caught?0:per/hz));
    eq(caught,atRule[1]-atRule[2]<=rules.listener.memory);
    assert(hearing.find(x=>x[0]===23460));
    const justBefore=beats.find(b=>b.step===23445);
    assert(justBefore.range>1.2);
    // One rules interval after the second entry still interpolates
    // from two different poses. Separate those from the rules ranges.
    eq(join.map(a=>a[0]),list(151).map(i=>23311+i));
    overlap={initial:join.slice(0,per).map(a=>a.slice(3,5)),matched:hash(join.slice(per)),
      guardAndRanges:hash(join.map(([k,x,z,,,mode,d,e])=>[k,x,z,mode,d,e]))};
  }
  return clean({hand,key,steps:r.steps,frames:r.frames,travel:steps,mm:round(drift*1000),
    first,said,use,hold,enter,hidden,events,hearing,atRule,closest,last,caught:caught?end:null,
    view:board(record(),p.check&&!p.omit),approach:hash(join),overlap,path:hash(walk),actor:hash(route),gaze:hash(sight),
    input:p.commands,plain:p.normal,pad:r.inputs,body:r.body,rules:r.rules,display:r.display,final:r.final});
}

function pairs(hand,run){
  for(const [key,t] of Object.entries(compareTapes(hand)))
    eq([run[t.base].input,run[key].input],[t.before,t.after]);
  eq(run.turn.plain,run.sheets.input);assert(run.turn.gaze!==run.sheets.gaze);
  eq(run.omit.plain,run.check.input);assert(run.omit.view!==run.check.view);
  eq(run.lean.plain,run.check.input);assert(run.lean.pad!==run.check.pad);
  for(const [first,...rest] of [['check','omit','lean','inside','retry'],['miss','short'],
    ['lookFirst','missFold','retryFold'],['sheets','turn']])
    for(const k of rest)for(const field of ['actor','path','rules','hearing','events','closest'])
      eq(run[first][field],run[k][field],k+' '+field);
  const a=run.early.overlap,b=run.late.overlap;
  eq(a.guardAndRanges,b.guardAndRanges);eq(a.matched,b.matched);
  const gaps=a.initial.map(([x,z],i)=>1000*Math.hypot(x-b.initial[i][0],z-b.initial[i][1]));
  eq(gaps.length,per);eq(round(gaps[0]),9.760904);
  assert(gaps.every((mm,i)=>mm>0&&(!i||mm<gaps[i-1])));
  console.log('Overlap',hand,'23311 to 23325 mm',JSON.stringify(gaps.map(round)),'matched from 23326',a.matched);
  eq(run.early.atRule.slice(4),run.late.atRule.slice(4));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',name='all',...extra]=process.argv.slice(2);eq(extra,[]);
  const pool=await museum({storage:true}),answers=[];
  eq(pool.assets.length,22);
  for(const hand of which==='both'?['left','right']:[which]){
    const run={};
    for(const key of name==='all'?routes:[name]){
      const v=run[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
    if(name==='all')pairs(hand,run);
  }
  if(which==='both')for(const x of answers.filter(a=>a.hand==='left')){
    const y=answers.find(a=>a.hand==='right'&&a.key===x.key);
    for(const f of ['steps','frames','travel','mm','said','use','enter','hidden','events','hearing',
      'atRule','closest','caught','view','approach','overlap','path','actor','gaze','rules'])eq(x[f],y[f],x.key+' '+f);
    assert(x.pad!==y.pad);
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
