// R605. Validate the uninterrupted compiled visit against the two
// clocks, the installed H9 recording, and the independent lever replay.
// node tools/lib/trolley-stride-check.mjs TURN OPEN [ONE [TWO]]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {hz,per,dt,rules,hash,map,sim} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {bearings,entry} from './trolley-pass-check.mjs';
import {saved as turn} from './trolley-turn-live.mjs';
import {saved,schedules,repeated} from './trolley-stride-live.mjs';
import {reference,status,difference} from './trolley-stride-replay.mjs';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';

const eq=assert.deepStrictEqual,deg=180/Math.PI,ids=['statue','lamp','listener'];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const at=(v,p,name)=>v.log[p.timeline.find(t=>t.label===name).i];

// A display interval may straddle contact. The last body clock stops
// but the rest of that same interval already belongs to the lunge.
export function packets(v,p){
  const {interruption:hit,log,first:f}=v,{after,rows,timeline,payload:{marks}}=p;
  const skip=new Set(repeated(p)),last=hit?.i??rows.length-1,origin=log[2].clock;
  const c=rules.stage.catch,dark=Math.round((c.turn+c.face)*hz),title=dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title],[60,15,.25,84,180]);
  eq([v.stop,v.device,v.before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},p.mode==='two']);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const extra=[],seen=[],totals={canvas:0,skipped:0,other:0};
  if(hit){
    const r=log[last];
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock-origin,timeline[last].k,hit.catch.steps,hit.t,hit.phase,hit.result.caughtBy],
       [6796,6800,6800,4,113.25,'caught','lamp'],'interruption');
    let age=hit.catch.steps;
    for(const k of after){assert(k>age);extra.push({...rows[last],n:k-age});age=k;}
  }
  eq(log.length,last+1+extra.length);
  let count=log[0].count,k=-hz,offset=0,draws=0;
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  function draw(d,omit,id){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[omit,!omit,omit,0],id+' draw');
    for(const key of Object.keys(totals)){
      assert(Number.isSafeInteger(d[key])&&d[key]>=0);totals[key]+=d[key];
    }
  }
  for(const [i,r] of log.entries()){
    const id=p.mode+' '+i,tail=i>last,end=!!hit&&i>=last,q=tail?extra[i-last-1]:rows[i];
    eq(r.controls,q,id+' controls');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id);
    const step=end?hit.step:Math.max(0,k),age=end?k-step:0;
    const phase=i<2||age>=title?'title':end?'caught':'night';
    eq([r.i,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [tail?null:i,phase,step,step,step,origin+k,count],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
         [n-Number(end),Math.max(0,n-1)*dt,end?hit.result:null,ids],id+' session');
      const page=p.mode==='gap'&&step>=p.labels.tabletUp&&step<p.labels.tabletDown;
      const lowering=p.mode==='gap'&&step===p.labels.tabletDown;
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4),page,page||lowering],id+' buttons');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    draw(r.draws,skip.has(i),id);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,1,'lamp',+(age/hz).toFixed(3),age>dark],id+' tail');
      const lunge=Math.min(1,Math.max(0,(age/hz-c.turn*.5)/(c.face*c.lunge)));
      eq(r.caught.k,+lunge.toFixed(3),id+' lunge');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,p.seed,hit.t,'caught','lamp',false]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(!skip.has(i));
      const name=tail?'end-'+age:end?'interrupted':'step-'+step;
      const size=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      const s=v.shots[offset++];
      eq([s.index,s.label,s.step,s.clock,s.frames.length,s.display.frame],[i,name,step,r.clock,size,r.count],id+' picture');
      for(const f of s.frames){eq(f.frame,++count);draw(f.draws,false,name);draws++;}
      if(!s.display.identical){
        const a=v.shots[offset++];
        eq([a.index,a.label,a.part,a.frames.length,a.frames[0].frame,a.frames[0].draws],
           [i,'live-'+name,'live',1,r.count,r.draws]);
      }
      if(!tail)seen.push(k);
    }
    count++;
  }
  eq(seen,marks);eq(offset,v.shots.length);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq(r.phase,hit?'title':'night');
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),hit?[85,120,179]:[]);
  return {planned:rows.length,issued:last+1,tail:extra.length,origin,end:r.clock,omitted:skip.size,
    photos:seen.length+extra.length,redraws:draws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Rebuild the tracked head in the moving rig. The open-hand control
// stands up too; the roof can move the rig while the tracking rises.
export function tracking(v){
  const span=.063,errors={turn:0,centre:0,spacing:0},heights=[];
  const turn=(y,x=0,z=0)=>new Quaternion().setFromEuler(new Euler(x/deg,y/deg,z/deg,'YXZ'));
  const start=rules.hand.eye,low=rules.hand.crouch;
  for(const [i,r] of v.log.entries()){
    const head=r.head,g=r.rig,[x,y,z,...q]=r.controls.head;
    eq([x,z,r.controls.right.buttons[3]],[0,0,0]);
    if(heights.at(-1)!==y)heights.push(y);
    const a=turn(g.yaw).multiply(new Quaternion(...q).normalize()),b=turn(head.yaw,head.pitch,head.roll);
    const d=gap(a.toArray(),b.toArray().map(u=>a.dot(b)<0?-u:u));
    const delta={turn:4*deg*Math.asin(d/2),centre:gap([head.x,head.y,head.z],[g.x,g.y+y,g.z]),
      spacing:Math.abs(head.eyesApart-span)};
    for(const [k,n] of Object.entries(delta)){
      close(n,0,k==='turn'?2e-5:3e-7,'eye '+k+' '+i);errors[k]=Math.max(n,errors[k]);
    }
  }
  const down=Array.from({length:7},(_,j)=>Math.fround(start+(low-start)*(j/6)));
  eq(heights,[...down,...down.slice(0,-1).reverse()]);
  return {count:v.log.length,span,heights,errors};
}

// The pre-recorded turn is the control for the acceleration. Compare
// every issued packet up to and including the last common full hold,
// plus the shared GL reading on the return to the normal view.
export function prefix(v,p,old,ref){
  const b=old.v,cut=p.timeline.find(t=>t.label==='end').i;
  eq(p.rows.slice(0,cut),old.plan.rows.slice(0,cut));
  eq([v.summary,v.before,v.first,v.query,v.script],[b.summary,b.before,b.first,b.query,b.script]);
  let commands=0,targets=0;
  for(let i=0;i<cut;i++){
    const r=v.log[i],q=b.log[i];
    eq(r.controls,q.controls);
    eq(r.clock-v.log[2].clock,q.clock-b.log[2].clock);
    if(!i){
      // Only this display can legitimately have loading hands.
      for(const x of [q,r]){
        eq([x.phase,x.game.steps,x.pulses,x.drawn.drawn],['title',0,0,x.gloves]);
        assert(['blocks','gloves'].includes(x.gloves));eq(x.draws.canvas,x.gloves==='blocks'?64:62);
      }
      continue;
    }
    const core=({draws,breaker,clock,count,...rest})=>rest;
    eq(core(r),core(q),'turn prefix '+i);
    eq([r.draws.canvas+r.draws.skipped,r.draws.other],[q.draws.canvas+q.draws.skipped,q.draws.other],'prefix draws '+i);
    commands+=r.draws.canvas+r.draws.skipped;targets+=r.draws.other;
  }
  const n=Math.ceil(v.log[cut-1].game.steps/per);
  eq(v.beats.slice(0,n).map(({breaker,...r})=>r),b.beats.slice(0,n),'prefix rules');
  const shared=x=>x.shots.find(t=>t.step===5298);
  const a=shared(v),z=shared(b);
  eq([a.display.identical,z.display.identical],[true,true]);
  eq(a.display.gl,z.display.gl);eq(a.frames.map(o=>o.image),z.frames.map(o=>o.image),'return pixels');
  const initial=entry({...v,log:v.log.slice(0,cut)},old.plan,ref);
  return {visit:old.visit,inputs:cut,last:v.log[cut-1].game.steps,callbacks:n,commands,targets,
    live:a.frames[0].image.rgb,first:initial.first,mark:initial.mark,initial:initial.grip};
}

// Round-off allowances apply only to derived positions and directions.
// State names, flags, times and rule decisions must be identical.
export function compare(v,p,ref){
  const {log,beats,interruption:hit}=v,{summary:s}=ref;
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length],[log.at(-1).t,log.at(-1).game.steps,p.commands,
    beats.length,(hit?.i??p.rows.length-1)-1]);
  eq(beats.length,Math.ceil(s.steps/per));
  const max={position:0,angle:0,axis:0},limit={position:2**-37,angle:2**-42,axis:2**-49};
  function within(x,y,key,id){
    if(Object.is(x,y))return;
    close(x,y,limit[key],id);max[key]=Math.max(max[key],Math.abs(x-y));
  }
  const states=[],orders=[],credits=[],events=[],clipped=[],uses=[],seen=[],hunted=[];
  for(const [i,b] of beats.entries()){
    const {step,rule,phase,input,events:told,sounds,guardNode,track:actors,h9:open}=b;
    const {t,guard,hidden,entering,sound:noise}=b.witness,id=p.mode+' rule '+i;
    const a=structuredClone({step,rule,t,phase,guard,hidden,entering,actors,events:told,sounds,input,open,noise,guardNode});
    const other=ref.beats[i],lamp=actors[1];
    eq([step,t,b.holding,open,actors.map(o=>o.id),b.awake,b.caught],
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&hit?'fix':null],id);
    eq([b.witness.at,b.witness.node,b.witness.mode,b.witness.dist,b.witness.heard,b.witness.hide,b.direct],
      [lamp.at,lamp.node,lamp.mode,lamp.path,lamp.heard,lamp.heardHide,lamp.direct],id+' witness');
    const allow=(obj,cmp,key,type)=>{
      if(Object.is(obj[key],cmp[key]))return;
      within(obj[key],cmp[key],type,id+' '+key);obj[key]=cmp[key];
    };
    for(const k of ['fx','fy','fup'])allow(a.input,other.input,k,'axis');
    if(i)for(const k of ['x','y'])allow(a.input,other.input,k,'position');
    for(const k of [0,1])allow(a.guard,other.guard,k,'position');
    for(const [j,c] of a.actors.entries()){
      for(const k of ['path','direct','fromCover'])allow(c,other.actors[j],k,'position');
      for(const k of [0,1])allow(c.at,other.actors[j].at,k,'position');
    }
    eq(a,other,id);
    for(const e of told)events.push({step,t,...e});
    if(input.hide>=0||input.leave)orders.push([step,t,input.hide,input.leave]);
    if(input.fix>=0){eq(input.fix,0);credits.push(step);}
    if(lamp.sees)seen.push(t);
    if(lamp.mode==='chase')hunted.push(t);
    states.push(b.breaker);
  }
  eq(events,ref.events);
  for(const f of ref.frames){
    const r=log[f.i],g=r.game,id=p.mode+' frame '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    for(const k of ['x','z'])within(g[k],f[k],'position',id+' '+k);
    for(const k of ['yaw','pitch'])within(g[k],f[k]*deg,'angle',id+' '+k);
    for(const key of ['pulses','last','near','bar','inner','panel','cur'])eq(r[key],f[key],id+' '+key);
    if(r.phase!=='night')continue;
    eq(g.prompt??'',f.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([g.steps,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(f.i>2&&r.pulses>log[f.i-1].pulses)uses.push([g.steps,g.phase]);
  }
  const pulses=s.uses.filter(([k])=>k<6500||k>7150).map(([k,phase])=>{
    const f=ref.frames.find(x=>x.k>=k);return [f.k,phase];
  });
  eq(uses,pulses);
  eq(orders,[[4800,80,8,false],...(p.mode==='open'?[]:[[5910,98.5,-1,true]]),
    ...(p.mode==='gap'?[[7800,130,6,false]]:[])]);
  if(hit)for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  eq(credits,status(ref).payments);
  return {steps:s.steps,rules:beats.length,through:s.t,callbacks:hash(beats),jobs:hash(states),
    events,uses,orders,changes:s.changes,clipped,max,seen,hunted,credits};
}

// Pose changes are not the same as paid quarter seconds. The physical
// handle may be one rule update behind the count. Replay the loose GLB
// at display time, not the fallback solid from the controller planner.
export function cabinet(v,p,ref){
  const {poses,atDisplay,frames}=ref;
  const part='breaker_lever@J1',samples=[],ticks=[],entries=[];
  let work=0,delta=0;
  // The only non-exact fields permitted here are grip coordinates and
  // distances after translating an XR controller to the world.
  function measure(a,b,key){
    if(Object.is(a,b))return;
    if(typeof a==='number'&&typeof b==='number'&&
      /\.(grip|tip)\.\d$|\.(far|under|off)$/.test(key)){
      close(a,b,2**-37,key);delta=Math.max(delta,Math.abs(a-b));return;
    }
    if(!a||!b||typeof a!=='object'||typeof b!=='object')return eq(a,b,key);
    eq(Array.isArray(a),Array.isArray(b),key);eq(Object.keys(a).sort(),Object.keys(b).sort(),key);
    for(const k of Object.keys(a))measure(a[k],b[k],key+'.'+k);
  }
  for(const b of v.beats){
    const {dark,job,fixing}=b.breaker,k=b.step,t=b.witness.t;
    if(b.input.fix===0)work+=dt;
    eq(b.jobs,job?[[job.code,job.fixedAt]]:[],'jobs '+k);
    eq(dark,t>=41.25&&!(['one','gap'].includes(p.mode)&&t>=116.5),'outage '+k);
    if(!job){assert(t<41.25);continue;}
    eq([job.code,job.brokeAt,job.secs,job.fixedAt,job.prog],
      ['J1',41.25,3,dark?-1:116.5,work],'J1 work '+k);
    if(k>=p.labels.reachLever&&k<=6990)ticks.push([k,t,b.input.fix,fixing,job.prog]);
  }
  for(const [j,f] of frames.entries()){
    const r=v.log[f.i],k=f.k,id=p.mode+' cabinet '+k;
    const {panel,hand,grips,dark,clock}=r.breaker;
    const b=k?v.beats[Math.ceil(k/per)-1].breaker:{dark:false,fixing:-1,exiting:0};
    eq(b,atDisplay[j],id+' rule at display');
    eq([dark,clock],[b.dark,clockText(r.t,rules.night)],id+' power');
    eq([panel.body,panel.real,panel.drawn,panel.told,panel.kind,grips.length],
      [part,true,false,true,'lever',1],id+' installed');
    measure({k,panel,hand,grips},poses[j],id);
    eq([grips[0].body,grips[0].at,grips[0].progress,panel.broken],
      [part,panel.handle,panel.local,dark],id+' handle');
    if(r.phase==='night'&&k>=p.labels.corner9){
      if(!entries.length||entries.at(-1)[1]!==panel.held)entries.push([k,panel.held,panel.takes,panel.lets]);
      if(panel.held){
        eq([r.controls.left.buttons[1],r.fit.leftShown],[1,true],id+' left hand');
        close(gap(hand.grip,r.hand),0,2e-7,id+' placement');
      }
      if(p.payload.marks.includes(k))samples.push({k,t:r.t,held:panel.held,use:panel.use,
        dark,handle:panel.handle,hand:hand.grip,local:panel.local,target:panel.target,prompt:r.prompt});
    }
  }
  eq(work,{open:0,one:3,two:.5,gap:3}[p.mode]);
  if(p.mode==='open')eq(entries,[]);
  else{
    const r=at(v,p,'takeLever'),a=r.breaker.panel,reach=at(v,p,'reachLever');
    eq([reach.game.steps,reach.controls.left.buttons[1],reach.breaker.panel.held,r.game.steps,
       a.held,a.takes,a.lets,a.broken],[6770,0,false,6775,true,1,0,true]);
    const contact=ref.actions.find(q=>q.closed);
    close(a.far,contact.far,2**-37,'grip to handle');assert(a.far<XR.fix.grip);
    if(p.mode==='one'||p.mode==='gap'){
      const q=at(v,p,'doneLever').breaker;
      eq([q.panel.held,q.panel.lets,q.panel.broken,q.panel.local,q.dark],[false,1,false,1,false]);
    }else{
      const a=v.log[v.interruption.i].breaker;
      eq([a.dark,a.panel.target,a.panel.broken,v.interruption.result.jobsFixed],[true,work/3,true,0]);
    }
  }
  return {part,poses:poses.length,maxError:delta,entries,work,ticks,samples,posesHash:hash(poses)};
}

// A fresh squeeze at the fixed edge is the only request to get out.
// In the control the same hand meets that target and the same head
// rises, but the guard remains under the sheet and the view fades.
export function leave(v,p){
  const h=map.hides[8],open=p.mode==='open',get=name=>at(v,p,name),reach=get('reachOut');
  const edge=reach.cur.rest,actions=[],eye=h.eye??rules.hand[h.posture];
  eq([h.code,h.kind,h.posture,eye],[p.cover,'under','crouch',1]);
  for(const [label,on,fired] of [['reachOut',0,0],['takeOut',1,1],['heldOut',1,1],['letOut',0,1]]){
    const r=get(label),held=!!on&&!open,c=r.cur,n=1+Number(!open&&fired);
    eq([c.code,c.mode,c.kind,c.open,c.held,c.spent,c.rest,c.handle,r.near,r.pulses,r.controls.left.buttons[1]],
      ['H9','out','take',true,held,held,edge,edge,true,n,+held],label+' exit grip');
    eq([r.game.phase,r.player.hidden,r.prompt,r.fit.leftShown,r.head.y],
      ['hidden','H9','Left grip on the edge: get out',true,eye]);
    const miss=gap(r.hand,edge);close(miss,0,2e-6,label+' grip');
    actions.push([label,r.game.steps,r.pulses,miss]);
  }
  const end=get('after'),out=get('out'),back=get('backOut'),stand=get('rise'),walk=get('lane');
  const exit=v.beats.filter(b=>b.input.leave).map(b=>b.step),H=XR.hide;
  eq(exit,open?[]:[5910]);
  if(open){
    for(const r of v.log.slice(reach.i)){
      eq([r.game.x,r.game.z,r.game.phase,r.player.hidden,r.pulses,r.veil.cut],
        [h.x,h.y,'hidden','H9',1,0],'open hand');
      const dim=Math.min(1,Math.max(0,(r.head.y-eye-H.riseFrom)/(H.riseTo-H.riseFrom)));
      close(r.veil.dark,dim,1e-12,'rise under cover');
    }
    eq([stand.veil.dark,walk.veil.dark,end.veil.dark],[1,1,1]);
  }else{
    eq(back.last,{code:'H9',mode:'out',kind:'take',open:true,step:p.labels.takeOut-1});
    eq([back.game.phase,back.veil.cut,back.veil.dark,out.game.phase,out.player.hidden,out.game.x,out.game.z],
       ['exiting',1,1,'free',null,h.ex,h.ey]);
    eq([out.veil.dark,stand.veil.dark,walk.veil.dark,walk.game.pace,end.game.pace],[0,0,0,'walk','still']);
    close(gap([stand.game.x,stand.game.z],[walk.game.x,walk.game.z]),rules.player.walk*walk.controls.n/hz,1e-9,'lane');
  }
  const rising=v.log.slice(back.i,walk.i+1).map(r=>[r.game.steps,r.head.y,r.game.phase,r.veil.cut,r.veil.dark]);
  return {edge,actions,exit,rising,lane:[walk.game.x,walk.game.z],last:[end.game.steps,end.player.hidden]};
}

// Verify the darkness rule from BEFORE a move, and the resulting
// distance and contact AFTER it. None of these imply the player saw it.
export function sight(v){
  const rows=[],radius=rules.lamp.lampR;
  for(const [i,r] of v.beats.entries()){
    if(r.step<=6240||r.step>=6990)continue;
    const prior=v.beats[i-1].track[1],c=r.track[1],pos=r.witness.guard;
    eq([r.witness.hidden,r.input.flash,r.input.tablet,r.breaker.dark],[-1,false,false,true]);
    const before=gap(prior.at,pos),after=gap(c.at,pos),clear=sim.los(prior.node,r.guardNode);
    close(c.direct,after,1e-9,'post-move sight');
    eq(c.sees,clear&&before<=radius,'pre-move sight '+r.step);
    const hit=c.sees&&after<=rules.catchR&&c.path<=rules.catchR+1.2;
    eq(hit,r.events.some(q=>q.type==='caught'),'contact '+r.step);
    rows.push({k:r.step,t:r.witness.t,clear,before,after,path:c.path,seen:c.sees,mode:c.mode,hit});
  }
  const first=rows.find(r=>r.seen),hit=rows.find(r=>r.hit);
  eq([first?.t,hit?.t],v.mode==='two'?[112.25,113.25]:[undefined,undefined]);
  return {checked:rows.length,radius,first,hit,nearest:rows.length?rows.reduce((a,b)=>a.before<=b.before?a:b):null,
    near:rows.filter(r=>r.k>=6705&&r.k<=6795),record:hash(rows)};
}

// Sound generation and playback are off. Check game requests only.
export function warnings(v){
  const {music,stage:{catch:c}}=rules;
  const periods=[],effects=[],repair=[],breath=[],heart=[],steps=[];
  eq([v.query.sound,music],[0,16]);
  function add(a,t,kind){
    const prev=a.at(-1);
    if(prev&&prev[1]===t-dt&&prev[2]===kind)prev[1]=t;
    else a.push([t,t,kind]);
  }
  for(const b of v.beats){
    const lamp=b.track[1],t=b.witness.t;
    const near=lamp.awake&&lamp.path<=music?[{who:'lamp',far:+lamp.path.toFixed(2),within:music}]:[];
    eq(b.sounds.filter(q=>q.what==='music'),[{what:'music',near}],t+' lamp request');
    if(near.length)add(periods,t,'lamp');
    for(const a of b.sounds){
      if(a.what==='heartbeat'&&a.hunted)add(heart,t,'hunted');
      if(a.what==='breath')add(breath,t,a.how);
      if(a.what==='steps'&&a.pace==='run')steps.push(t);
      if(a.what==='fixing'||a.what==='fault fixed')repair.push([t,a.what,a.job]);
      if(['sting','hunt starts','scream','catch hit'].includes(a.what))effects.push([t,a.what,a.who,a.after??null]);
    }
  }
  const delay=+(c.turn/2+c.face*c.lunge).toFixed(3);
  eq(effects,v.interruption?[[112.25,'sting','lamp',null],[112.25,'hunt starts','lamp',null],
    [113.25,'scream','lamp',null],[113.25,'catch hit','lamp',delay]]:[]);
  eq(heart,v.interruption?[[112.25,113.25,'hunted']]:[]);
  eq(repair.filter(a=>a[1]==='fault fixed'),['one','gap'].includes(v.mode)?[[116.5,'fault fixed','J1']]:[]);
  return {output:false,periods,heart,breath,effects,repair,steps};
}

const change=(a,i,b)=>a.map((r,k)=>k===i?{...r,...b}:r);
export function check(v,p,old,ref){
  const timing=packets(v,p),grips=rawGrips(v,p),head=tracking(v),initial=prefix(v,p,old,ref);
  const route=compare(v,p,ref),out=leave(v,p),lever=cabinet(v,p,ref),dark=sight(v),cues=warnings(v);
  // The 6800 display is already four catch steps in. Never attribute
  // its lunge transform to the last in-play root at 6796.
  const marks=p.payload.marks.filter(k=>!v.interruption||k<v.interruption.step);
  const roots=bearings(v,{...p,payload:{...p.payload,marks}},ref);
  const edit=(i,q)=>({...v,log:change(v.log,i,q)});
  const grab=at(v,p,'takeOut'),k=grab.i,r=v.log[k];
  assert.throws(()=>packets(edit(k,{controls:v.log[k-1].controls}),p),/controls/);
  assert.throws(()=>packets(edit(k,{clock:r.clock+1}),p),/clock/);
  assert.throws(()=>rawGrips(edit(k,{raw:r.raw.map(x=>x+.001)}),p),/grip/);
  assert.throws(()=>tracking(edit(k,{head:{...r.head,y:r.head.y+.01}})),/centre/);
  assert.throws(()=>leave(edit(k,{pulses:r.pulses+1}),p),/exit grip/);
  const m=at(v,p,p.mode==='open'?'rise':'takeLever');
  const wrong=edit(m.i,{breaker:{...m.breaker,panel:{...m.breaker.panel,local:.321}}});
  assert.throws(()=>cabinet(wrong,p,ref),/cabinet.*local/);
  const i=v.beats.findIndex(b=>b.sounds.some(e=>e.what==='music'&&e.near.length));
  const muted=v.beats[i].sounds.filter(a=>a.what!=='music');
  assert.throws(()=>warnings({...v,beats:change(v.beats,i,{sounds:muted})}),/lamp request/);
  if(p.mode!=='open'){
    const j=v.beats.findIndex(b=>b.step===6735),b=v.beats[j],track=change(b.track,1,{sees:!b.track[1].sees});
    assert.throws(()=>sight({...v,beats:change(v.beats,j,{track})}),/pre-move sight/);
  }
  if(v.interruption){
    const i=v.interruption.i,{breaker}=v.log[i],panel={...breaker.panel,share:breaker.panel.share/2};
    assert.throws(()=>cabinet(edit(i,{breaker:{...breaker,panel}}),p,ref),/cabinet.*share/);
  }
  return {timing,grips,head,initial,route,out,lever,dark,cues,roots,offline:status(ref)};
}

export function common(open,one,two,refs){
  const rows=(v,n)=>v.log.slice(2,n).map(({clock,count,...r})=>r);
  const same=(v,w,step)=>{
    const end=v.log.findIndex(q=>q.game.steps===step);
    assert(end>2);const path=rows(v,end);eq(path,rows(w,end),'shared player route');
    const a=v.beats.filter(b=>b.step<step),b=w.beats.filter(b=>b.step<step);
    eq(a,b,'shared rules');return {packets:end-2,rules:a.length,through:path.at(-1).game.steps,hash:hash([path,a])};
  };
  const beforeGrip=same(open,one,5896),sprint=same(one,two,6712);
  const diff=difference(refs.one,refs.two,refs.open);
  const l=two.interruption.i,changed=[];
  for(let i=0;i<=l;i++){
    const a=one.log[i].controls,b=two.log[i].controls;
    if(JSON.stringify(a)===JSON.stringify(b))continue;
    const m=structuredClone(a);eq([m.left.axes[2],m.n],[0,1]);m.left.axes[2]=1;eq(m,b);
    changed.push(one.log[i].game.steps);
  }
  eq(changed,[6712]);
  // Keep the simulation step and the pose shown by the rig separate.
  const lag=[one,two].map(v=>{
    const frame=k=>v.log.find(q=>q.game.steps===k);
    const prev=frame(6711),now=frame(6712),next=frame(6740);
    const pos=q=>[q.x,q.z];
    close(gap(pos(now.head),pos(prev.game)),0,3e-7,'eye at last step');
    close(gap(pos(next.head),pos(now.game)),0,3e-7,'next recorded eye');
    return {body:pos(now.game),eye:pos(now.head),next:pos(next.head)};
  });
  eq(lag[0].eye,lag[1].eye);
  close(gap(lag[0].body,lag[1].body),diff.gap,1e-10,'body at last step');
  const spots=[one,two].map(v=>{
    const before=v.beats.find(r=>r.step===6720).track[1],check=v.beats.find(r=>r.step===6735);
    eq(check.guardNode,diff.cell);eq(before.at,diff.before);
    return check.witness.guard;
  });
  for(const [j,pos] of spots.entries())close(gap(diff.before,pos),diff.distances[j],1e-10,'sight boundary');
  close(gap(...spots),diff.gap,1e-10,'stick displacement');
  return {beforeGrip,sprint,changed,lag,spots,...diff};
}
export async function inspect(turnDir,dirs){
  const old=turn(turnDir),plans=await schedules(),refs={},items=[],visits=[];
  const build=await candidate(),{api}=await engine();
  try{
    eq(old.v.summary,build.summary);network(old.v,build);
    for(const [i,dir] of dirs.entries()){
      const mode=['open','one','two'][i],p=plans[mode];
      const {v,visit,observations}=saved(dir,p);items.push(v);
      const ref=refs[mode]=await reference(api,p),net=network(v,build);
      const q=check(v,p,old,ref);
      visits.push({mode,visit,observations,net,script:v.program,tape:v.commands,version:v.version,card:v.card,...q});
    }
    return {build:build.summary,visits,match:items.length===3?common(...items,refs):null};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,...dirs]=process.argv.slice(2);assert(dirs.length>=1&&dirs.length<=3);
  const r=await inspect(base,dirs);
  for(const v of r.visits)console.log('Compiled stride',JSON.stringify(v));
  if(r.match)console.log('Shared route',JSON.stringify(r.match));
  console.log('Stride playback',hash(r));
}
