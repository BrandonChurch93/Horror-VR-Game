// R582. Measure the room's physical handle, the gap to the left grip,
// and the real hand, body and rules clocks separately. The hinge is on
// the opposite side from H11; the half-open panel must swing toward us.
import assert from 'node:assert/strict';
import {XR} from '../../src/xr/numbers.js';
import {WORDS} from '../../src/game/input.js';
import {hz,per,dt,rules,map} from './listener-walk.mjs';
import {chain} from './tent-xr-check.mjs';
import {near,gap,named,initial} from './vigil-xr-trace.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const W=XR.way,H=map.hides.find(h=>h.code==='H22');
const enter='Left grip on the edge, pulled open: hide in here (Office locker)';
const leave='Left grip on the edge, pushed open: get out';
const mark=[21.38,1.02,39.15],pivot=[21.02,1.02,39.15],width=2*W.aside;
const edge=d=>[pivot[0]+Math.sqrt(width**2-d**2),pivot[1],pivot[2]-d];

export function door(v,p){
  const get=name=>named(v,p,name),L=p.labels,rows=[],entering=[],meet=[],calls=[];
  eq([width,W.pull,W.back,W.grip,W.inside.push,H.x,H.y,H.entry],[.36,.2,.4,.14,.15,21.2,39.5,'noisy']);
  const inside=[H.x-W.inside.aside,rules.hand.eye-W.inside.under,H.y-W.inside.far];
  const into=p.mode==='locker',last=into?201:199;
  const series=[
    ['outside-grip',0,0],['miss-locker',0,1],['arrive-closed',0,1],['open-again',0,0],
    ['take-locker',0,1],['pull-50',50,1],['pull-100',100,1],['pull-150',150,1],
    ['pull-199',199,1],['wait-short',199,1],['pull-last',last,1],['keep-last',last,1],
    ['release-locker',last,0],['before-entry',199,0]];
  let depth=0,error=0;
  for(const [name,mm,pressed] of series){
    const r=get(name),g=r.game,c=r.cur,hand=r.hand,k=g.steps;
    const outside=k<=L['miss-locker'],held=!!pressed&&k>=L['take-locker'];
    const use=into&&k>=L['pull-last'],amount=mm/1000;
    eq([g.phase,g.pace,g.crouch,r.player.hidden,g.torch,g.tablet,r.fit.leftShown,r.fit.rightShown],
      ['free','still',false,null,false,false,true,true],name+' at rest');
    eq([r.controls.left.buttons[1],r.controls.right.buttons[1],r.controls.left.buttons[0],r.controls.right.buttons[0]],
      [pressed,0,0,0],name+' grip not trigger');
    const expected=edge(amount);
    if(outside)expected[0]+=.141;
    near(gap(hand,expected),0,2e-6,name+' world-space grip');
    const miss=gap(hand,mark);
    if(outside)assert(miss>W.grip);
    if(k===L['arrive-closed'])near(miss,0,2e-6,'closed on arrival');
    eq([c.code,c.mode,c.kind,c.open,c.given,c.rest,c.way,c.need,c.held,c.spent,r.prompt,r.pulses],
      ['H22','in','shut',true,true,mark,[0,0,-1],W.pull,held,use&&held,enter,6+Number(use)],name+' leaf');
    if(use)eq(r.last,{code:'H22',mode:'in',kind:'shut',open:true,step:L['pull-last']-1});
    else eq(r.last,get('after-j11').last,'no new use');
    if(held)depth=Math.min(W.pull,amount);
    else depth=Math.max(0,depth-r.controls.n/hz*W.pull/W.back);
    near(c.d,depth,2e-6,name+' depth');
    const end=edge(c.d),m=pivot.map((a,i)=>(a+end[i])/2);
    const e=Math.max(gap(r.bar,end),gap(c.handle,end),gap(r.panel.at,m),Math.abs(gap(pivot,r.bar)-width));
    near(e,0,1e-12,name+' fixed hinge');error=Math.max(error,e);
    const angle=Math.asin(c.d/width)*180/Math.PI;
    near(r.panel.turn,angle,1e-9,name+' leaf angle');
    eq([r.panel.wide,r.inner,r.near],[width,null,!outside],name);
    rows.push({name,k,t:r.t,pressed,mm,depth:c.d*1000,angle,offset:gap(hand,r.bar)*1000,
      near:r.near,held:c.held,spent:c.spent,pulses:r.pulses,whole:r.inside.map(e=>e.whole)});
  }
  const at=get('before-entry'),k0=at.game.steps,duration=rules.player.hideEnter*hz;
  const ticks=Math.ceil(rules.player.hideEnter/dt),call=k0/hz,hide=call+ticks*dt;
  eq([duration,L['entry-end'],L['end-hold'],L['behind-slat']],[72,k0+duration,k0+ticks*per,k0+ticks*per+1]);
  assert(get('pull-199').t<get('wait-short').t,'sub-threshold hold must span a callback');
  assert(L['release-locker']<k0);
  for(const b of v.beats.slice(initial)){
    const {t}=b.witness;
    if(b.input.hide!==-1)calls.push([t,b.input.hide,b.step]);
    eq(b.input.leave,false);
    if(b.events.some(e=>e.type==='hide'))meet.push([t,b.events.filter(e=>e.type==='hide'),b.sounds.filter(e=>e.what==='in hiding')]);
    eq([b.watch.office,b.watch.hidden],[1,into&&t>=hide?21:-1],'office state '+t);
  }
  eq(calls,into?[[call,21,k0]]:[]);
  eq(meet,into?[[hide,[{type:'hide',hide:'H22',forced:false}],[{what:'in hiding',spot:'H22',noisy:true}]]]:[]);
  const open=v.log.slice(p.cut).filter(r=>r.phase==='night'&&r.cur?.code==='H22'&&r.cur.mode==='in');
  for(const r of v.log.slice(at.i)){
    if(r.phase!=='night')continue;
    const g=r.game,part=into?Math.min(1,(g.steps-k0)/duration):0,id='office entry '+g.steps;
    const phase=(!into||g.steps===k0)?'free':g.steps<L['behind-slat']?'entering':'hidden';
    const x=at.game.x+part*(H.x-at.game.x),z=at.game.z+part*(H.y-at.game.z);
    eq([g.phase,g.pace,r.pulses,g.torch,r.controls.left.buttons[1]],[phase,'still',into?7:6,false,0],id);
    near(gap([g.x,g.z],[x,z]),0,1e-12,id);
    if(phase==='entering'){
      eq([r.bar,r.panel,r.inner,r.veil.cut],[null,null,null,1],id);
      entering.push([g.steps,r.t,g.x,g.z,r.veil.cut]);
    }
    if(phase==='hidden'){
      eq([r.player.hidden,r.prompt,r.hide.on,r.bar,r.panel],['H22',leave,true,null,null],id+' hidden');
      if(g.steps===L['behind-slat'])eq(r.cur,null,id+' first step');
      else{
        eq([r.cur.code,r.cur.kind,r.cur.mode,r.cur.need,r.cur.held,r.cur.d,r.veil.cut],
          ['H22','shut','out',W.inside.push,false,0,0],id+' exit');
        near(gap(r.inner,inside),0,1e-10,id+' inside handle');
      }
    }
  }
  return {rows,calls,meet,pivot,width,error,entering,inside,firstShown:open[0].game.steps,
    hide:get('look-out').hide,through:v.log.at(-1).t};
}

// Compare all ten chain and lock matrices at each draw with the
// falling-chain geometry. Reset on the title is part of the check.
export function ending(v,p){
  const {final:f}=v,last=named(v,p,'last-look'),end=v.log[v.interruption.i],report=v.log.at(-1);
  const t=rules.night-dt,step=rules.night*hz-per+1,clock='6:00 AM',d=rules.stage.dawn;
  const limit=(d.doors+d.words)*hz;
  const line='Night 1: you made it to 6 AM with all '+rules.jobs.count+' faults fixed. The chain dropped from the front doors.';
  const words='6 AM. The chain drops from the front doors.';
  eq([f.t,f.step,f.clock,f.over,f.night,f.phase,f.caught,f.brain],[t,rules.night/dt-1,clock,true,1,'title',null,null]);
  const {win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd}=f.result;
  eq([win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd],[true,'dawn',null,['J3','J6','J11'],3,4,1,[]]);
  const tail=per+1,prior=rules.night*hz-per;
  eq([last.game.phase,last.player.hidden,last.pulses],['hidden','H22',7]);
  eq([end.i-last.i,end.controls.n,last.game.steps,last.phase,last.clockText,last.t,last.game.torch,last.result],
    [1,tail,prior,'night','5:59 AM',(Math.ceil(prior/per)-1)*dt,false,null]);
  const saved={night:1,seed:f.seed,win,reason,caughtBy,endT:t,clock,jobs,jobsFixed,order:v.first.order,shut:v.first.hides.shut,line};
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>['dawn','doors unchain','scream','catch hit'].includes(s.what))
    .map(s=>[b.witness.t,s])),[[t,{what:'dawn',chain:true}]]);
  const links=[chain({...last,label:'last-look'},0)],panels=[],ages=[15,60,90,120,180,240,300,360,389,390,450];
  const titleText=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const after=v.log.slice(end.i);eq(after.length,ages.length);
  for(const [i,r] of after.entries()){
    const label=i?'end-'+ages[i]:'interrupted';
    const age=ages[i],title=age>=limit,seconds=age/hz,closing=!title&&seconds>d.doors*.35;
    const pos=title?[map.start.x,map.start.y]:[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06-4.2];
    eq([r.phase,r.isTitle,r.clock-v.log[2].clock,r.asked,r.game,r.rule,r.t,r.player,r.actors,r.alerts,r.clockText,
      r.result,r.reports,r.closing,r.prompt,r.catch,r.caught,r.pulses],
      [title?'title':'dawn',title,step+age,step,end.game,f.step,t,f.player,f.creatures,f.faults,clock,
        f.result,[saved],closing?words:'',null,null,null,7],label);
    eq([r.rig.x,r.rig.z,r.rig.yaw].map(round),[...pos,180].map(round),label+' camera');
    eq([r.summaryLine,r.screen,r.title],[title?line:'',title?'title':closing?'words':null,title?titleText:closing?[words]:[]],label);
    const black=title?0:.85*Math.min(1,Math.max(0,(seconds-d.doors)/.6));
    // A change of camera uses the whole packet. A change of height
    // overrides this and holds the first draw black, even when the
    // headset is only a floating-point rounding apart from the slat.
    const prev=i?after[i-1]:last;
    const lift=prev.fit.body.lift!==r.fit.body.lift;
    eq([r.fit.body.lift,r.fit.body.hideEye,r.hide.on],[0,null,false],label+' released shelter');
    const cut=lift?1:(i===0||age===limit)?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    eq([r.veil.cut,r.veil.dark].map(round),[cut,Math.max(black,cut)].map(round),label+' fade');
    links.push(chain({...r,label},title?0:age));
    panels.push({label,age,phase:r.phase,screen:r.screen,veil:r.veil.dark,lift,cut});
  }
  eq([links[0].hash,links[2].hash,links.at(-1).hash],[links[1].hash,links[1].hash,links[1].hash]);
  eq([new Set(links.map(a=>a.hash)).size,links[1].first,links.find(q=>q.age===180).first,report.veil.dark],[4,1.15,.05,0]);
  return {result:f.result,report:saved,words,panels,links};
}
