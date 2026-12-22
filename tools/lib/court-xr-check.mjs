// R576. Inspect from a matching R575 checkout. The device is driven by
// a tape, never by the replay, the Listener's position or the verdict.
// node tools/lib/court-xr-check.mjs clatter DIR [early DIR sneak DIR dash DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {engine} from './dock-throw-replay.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {hz,per,dt,hash,rules,sim} from './listener-walk.mjs';
import {seed} from './court-xr-route.mjs';
import {candidate,load,itinerary,waitIndices} from './court-xr-live.mjs';
import {run} from './court-xr-play.mjs';
import {driver} from './van-xr-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,deg=180/Math.PI,copy=v=>JSON.parse(JSON.stringify(v));
const near=(a,b,tol,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,id+': '+a+' / '+b);
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const beat=(v,t)=>{const b=v.beats[t/dt];eq(b.witness.t,t);return b;};
const named=(v,p,label)=>{
  const i=p.timeline.findIndex(q=>q.label===label);assert(i>=2,label);
  const r=v.log[i];eq([r.i,r.game.steps],[i,p.labels[label]],label);return r;
};
const times={sneak:[134.25,null],clatter:[131.25,'idle'],dash:[133,'getting in'],early:[145.5,null]};
eq([seed,hz,per,dt,rules.listener.touch,rules.listener.memory],[19,60,15,.25,.8,2.5]);

export function drawing(v,p){
  const skip=new Set(waitIndices(p));
  const total={skipped:0,other:0,canvas:0,idle:skip.size,photos:0};
  const audit=(r,omit,id)=>{
    const q=r.draws;
    if(!skip.size){eq(q,undefined,id);return;}
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[omit,!omit,omit,0],id);
    for(const k of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);
      total[k]+=q[k];
    }
  };
  for(const [i,r] of v.log.entries()){
    audit(r,skip.has(i),'draw packet '+i);
    if(skip.has(i))eq([r.game.pace,r.game.phase,r.controls.n],['still','free',hz]);
  }
  for(const s of v.shots){
    assert(!skip.has(s.index),s.label);
    for(const f of s.frames){audit(f,false,s.label);total.photos++;}
  }
  if(!skip.size){
    eq([p.mode,v.program],['clatter','b749599bf3eaf08dc51238513736aaa9535baf18692d84e1c06367b880af21bd']);
    return {idle:0,photos:total.photos};
  }
  assert(total.canvas>0&&total.skipped>0);
  return total;
}

// Compare the actual midpoint and left lens orientation, not the
// culling camera (set back from the eyes), and not the player's body
// (which is a different step during interpolation). Quaternion signs
// may flip at the seam between +180 and -180 degrees.
export function lenses(v){
  const span=.063,degErr=[],offset=[],separation=[];
  const turn=(yaw,pitch=0,roll=0)=>new Quaternion()
    .setFromEuler(new Euler(pitch/deg,yaw/deg,roll/deg,'YXZ'));
  for(const [i,r] of v.log.entries()){
    const {head:h,rig:g}=r,[x,y,z,...q]=r.controls.head;
    eq([x,y,z],[0,Math.fround(rules.hand.eye),0]);
    const a=turn(g.yaw).multiply(new Quaternion(...q).normalize());
    const b=turn(h.yaw,h.pitch,h.roll);
    // Euclidean quaternion distance = 2 sin(angular gap / 4).
    const diff=distance(a.toArray(),b.toArray().map(u=>a.dot(b)<0?-u:u));
    const angle=4*deg*Math.asin(diff/2),shift=distance([h.x,h.y,h.z],[g.x,g.y+y,g.z]);
    near(angle,0,2e-5,'view turn '+i);
    near(shift,0,3e-7,'eye midpoint '+i);
    near(h.eyesApart,span,3e-7,'eye spacing '+i);
    degErr.push(angle);offset.push(shift);separation.push(Math.abs(h.eyesApart-span));
  }
  return {count:degErr.length,span,deg:Math.max(...degErr),centre:Math.max(...offset),spacing:Math.max(...separation)};
}

export function crossing(v,p){
  const b=beat(v,(p.labels.sound-1)/hz).bucket,steps=[];
  let last=null;
  for(const k of ['brink','cross','matched','sound']){
    const r=named(v,p,k),g=r.game,at=[g.x,g.z],gap=distance(at,b.at);
    const motion=last?distance(last,at):null;
    if(k==='brink')assert(gap>b.trigger);
    if(k==='matched'||k==='sound')near(gap,.447,2e-8,'end of the step');
    if(k==='cross')eq(gap>b.trigger,p.mode==='sneak');
    if(last){
      const stride=k==='sound'?0:p.mode==='sneak'?rules.player.sneak:k==='cross'?rules.player.walk:0;
      near(motion,stride/hz,1e-13,'movement '+k);
    }
    steps.push({k,step:g.steps,at,gap,motion,pace:g.pace});last=at;
  }
  return steps;
}

// Rebuild the expected sampling clock, including the rest of a packet
// that crossed contact. A long packet never grants any free body steps.
export function packets(v,p){
  const {log,interruption:hit,first:f}=v,{rows,timeline,after,payload:{marks}}=p;
  eq([v.stop,v.device,v.before],[null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq([rows.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),!!hit],[[[0,0],[60,0],[0,1]],p.late]);
  const origin=log[2].clock,last=hit?.i??rows.length-1,extra=[],shots=[];
  assert(Number.isSafeInteger(origin)&&origin>=hz&&last>=3&&last<rows.length);
  if(hit){
    const r=log[last];let a=hit.catch.steps;
    assert(Number.isSafeInteger(a)&&a>=0&&a<rows[last].n);
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock,timeline[last].k],[hit.t*hz+1,origin+hit.step+a,hit.step+a]);
    for(const k of after)if(k>a){extra.push({n:k-a,k});a=k;}
  }
  eq(log.length,last+1+extra.length);
  let k=-hz,count=log[0].count;
  assert(Number.isSafeInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const id='packet '+i,tail=extra[i-last-1],ended=!!hit&&i>=last;
    const q=tail?{...rows[last],n:tail.n}:rows[i];
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,id);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id);
    const step=ended?hit.step:Math.max(0,k),age=ended?k-step:0;
    const phase=i<2||age>=3*hz?'title':ended?'caught':'night';
    eq(r.controls,q,id+' input');
    if(i>2)eq([q.left.buttons[0],q.right.buttons[0]],[0,0],id+' no second trigger');
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps],
       [tail?null:i,phase,origin+k,count,step,step,step],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
       ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result],[ticks-Number(ended),Math.max(0,ticks-1)*dt,ended?hit.result:null],id);
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,2,'listener',+(age/hz).toFixed(3),age>Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz)],id);
    }else{eq(r.catch,null);assert(!r.caught);}
    if(ended){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,seed,hit.t,'caught','listener',false]);
    }else eq(r.reports,[]);
    if(i>=3&&(ended||marks.includes(step))){
      const name=tail?'end-'+age:ended?'interrupted':'step-'+step;
      const draws=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      shots.push([i,name,r.clock,step,draws]);count+=draws;
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  if(hit){
    eq([r.phase,hit.phase,hit.result.caughtBy],['title','caught','listener']);
    eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  }else eq(r.phase,'night');
  return {origin,packets:last+1,tail:extra.length,draws:shots.reduce((n,a)=>n+a[4],0),
    samples:shots.length,atEnd:r.clock,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Only three beam components and last-bit math-library residuals in
// the angles and positions are inexact. No allowance on cues, targets,
// steps, events, pose changes, or gesture state.
// The tilted approach accumulates browser vs Node double rounding:
// 11.345164258966122 vs 11.345164258965957 m at the bucket. Keep
// source axes, angles, grips and beam on their own checks. input.x
// and input.y are the sampled world position, not the stick axes.
const pathError=2**-37,unitError=2**-49;
export function compare(v,p,ref){
  const {log,beats,interruption:hit}=v,{summary:s}=ref;
  eq([ref.publicResult,s.t,s.steps,s.tape,s.hand,s.slide],
    [hit?.result??null,log.at(-1).t,log.at(-1).game.steps,p.commands,'left',p.slide]);
  eq([s.t,s.result?.catchWhile??null],times[p.mode]);
  eq(beats.length,ref.beats.length);eq(beats.length,Math.ceil(s.steps/per));
  let err=0,angular=0,beam=0,edge=0;
  const told=[];
  for(const [i,b] of beats.entries()){
    const {step,rule,phase,input,events,sounds,jobs,bucket,open,direct,guardNode}=b;
    const {t,guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide}=b.witness;
    const id='callback '+i;
    eq([step,t,b.holding,open],[i*per,i*dt,-1,[1,0]],id);
    const a=copy({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,node,by,hide,direct,
      guardNode,events,sounds,input,bucket,open,jobs}),target=ref.beats[i];
    function same(obj,other,k,tol,kind){
      if(Object.is(obj[k],other[k]))return;
      near(obj[k],other[k],tol,id+' '+kind+' '+k);
      const size=Math.abs(obj[k]-other[k]);obj[k]=other[k];
      if(kind==='beam')beam=Math.max(beam,size);else err=Math.max(err,size);
    }
    // The opening callback also has a bearing. Both copies omit
    // fup there; never manufacture a component on either side.
    for(const k of ['fx','fy','fup'])same(a.input,target.input,k,unitError,'beam');
    if(i)for(const k of ['x','y'])same(a.input,target.input,k,pathError,'input');
    for(const k of [0,1])same(a.guard,target.guard,k,pathError,'guard');
    for(const k of ['direct','dist'])same(a,target,k,pathError,'range');
    eq(a,target,id);for(const e of events)told.push({step,t,...e});
  }
  eq(told,ref.events);
  eq(ref.frames.length,(hit?.i??p.rows.length-1)-1);
  const clipped=[],prompts=[];
  for(const a of ref.frames){
    const r=log[a.i],g=r.game,id=p.mode+' '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z']){
      near(g[k],a[k],pathError,id+' '+k);
      err=Math.max(err,Math.abs(g[k]-a[k]));
    }
    for(const k of ['yaw','pitch']){
      near(g[k],a[k]*deg,2**-44,id+' '+k);
      angular=Math.max(angular,Math.abs(g[k]-a[k]*deg));
    }
    if(r.phase!=='night')continue;
    for(const k of ['pulses','last','near','bar','inner','panel'])eq(r[k],a[k],id+' '+k);
    // This direction alone comes from sin/cos of the outward yaw.
    // No tolerance on the handles, positions, travel or grip state.
    if(a.cur?.code==='H13'&&a.cur.mode==='out'){
      eq(r.cur.way.length,3);eq(r.cur.way[1],a.cur.way[1]);
      for(const k of [0,2]){
        near(r.cur.way[k],a.cur.way[k],unitError,id+' exit direction');
        edge=Math.max(edge,Math.abs(r.cur.way[k]-a.cur.way[k]));
      }
      eq({...r.cur,way:a.cur.way},a.cur,id+' exit grip');
    }else eq(r.cur,a.cur,id+' cur');
    eq(g.prompt??'',a.prompt??'',id+' request');
    eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);prompts.push(a.k);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
  }
  const pulses=log.flatMap((r,i)=>i>2&&r.pulses>log[i-1].pulses?[[r.game.steps,r.game.phase]]:[]);
  eq(pulses,s.uses);eq(pulses,p.slide?[[p.slide,'free']]:[]);
  const state=beats.at(-1).caught;
  eq(state,s.result?.catchWhile??null);
  return {steps:s.steps,rules:beats.length,body:s.body,callbacks:hash(beats),events:told,changes:s.changes,
    residuals:{err,angular,beam,edge},offer:s.offer,warning:s.warning,uses:s.uses,prompts:prompts.length,clipped,
    end:s.t,state,report:ref.publicResult};
}

export function cloth(v,p){
  if(!p.slide){assert(!v.log.some(r=>r.controls.left.buttons[1]));return null;}
  const early=p.mode==='early',get=k=>named(v,p,k);
  const first=get('hover'),grasp=get('grasp'),fire=get('slide'),samples=[];
  eq([p.slide,first.near,first.game.steps,grasp.game.steps],[early?7831:7906,true,p.slide-11,p.slide-10]);
  for(const [k,mm] of [['hover',0],['grasp',0],['half',100],['short',199],['slide',200]]){
    const r=get(k),c=r.cur,last=k==='slide',contact=k!=='hover';
    eq([c.code,c.kind,c.mode,c.open,c.held,c.spent,r.pulses,r.controls.left.buttons[1]],
      ['H13','soft','in',true,contact,last,+last,+contact],k);
    eq([r.gloves,r.drawn.drawn,r.fit.leftShown,r.fit.rightShown],['gloves','gloves',true,true]);
    eq([c.rest,c.way,c.need,r.bar,r.inner],[[2.8,1.05,31.32],[0,0,1],.2,c.handle,null],k);
    near(c.d,mm/1000,2e-6,k);near(r.panel.wide,.36-c.d,2e-6,k+' panel');
    near(distance(c.handle,c.rest),c.d,2e-6,k+' surface');
    const travel=1000*distance(r.hand,grasp.hand);
    near(travel,last?201:mm,.01,k+' movement in mm');
    samples.push({label:k,step:r.game.steps,travel,cloth:1000*c.d,off:1000*distance(c.handle,r.hand),
      pulses:r.pulses,words:r.lines,inside:r.inside?.map(e=>e.whole)});
  }
  eq(fire.last,{code:'H13',mode:'in',kind:'soft',open:true,step:p.slide-1});
  const entering=get('entering');
  eq([entering.game.phase,entering.game.torch,entering.torch.on,entering.player.gettingIn],
    ['entering',true,true,true]);
  // The scheduled 'shelter' picture is not an acknowledgement. Entry
  // takes another rule tick. The late runner never gets that tick.
  if(early){
    const at=k=>{
      const r=get(k);eq(r.game.torch,r.torch.on);
      return [r.t,r.game.phase,r.player.gettingIn,r.player.hidden,r.torch.on];
    };
    eq(at('shelter'),[131.75,'entering',true,null,true]);
    eq(at('through'),[132,'hidden',false,'H13',false]);
    eq(at('safe'),[145.5,'hidden',false,'H13',false]);
    // The input consumed by the rules at 132 precedes the hand
    // switching off at full entry. Check the following callback too.
    eq([beat(v,132).input.flash,beat(v,132.25).input.flash],[true,false]);
  }else eq([v.log[v.interruption.i].game.phase,v.log[v.interruption.i].player.gettingIn],['entering',true]);
  return samples;
}

// A small glint outside the projected head can clear the old grid.
// Treat that as a separate outcome, not a recognisable creature.
export function opening(photos){
  const slice=photos.filter(f=>f.body==='hidden');
  eq(slice.map(f=>[f.t,f.hidden,f.actor]),[
    [132,'H13','hunt'],[132.5,'H13','search'],[133.5,'H13','search'],
    [137.5,'H13','search'],[145.5,'H13','patrol']
  ]);
  const readings=slice.map(f=>{
    eq([f.phase,f.drawn,f.black,f.eyes.length],['night',true,false,2]);
    return f.eyes.map(e=>{
      assert(e.projected>0&&e.headStrong<=e.inside&&e.inside<=e.projected);
      return [e.grid.clears,e.inside>0,e.headStrong>0];
    });
  });
  eq(readings,[
    [false,false,false],[false,false,false],[true,false,false],
    [true,true,true],[false,false,false]
  ].map(x=>[x,x]));
  return slice.map(f=>[f.t,...f.eyes.map(e=>[e.projected,e.inside,e.headStrong,e.grid.changed])]);
}

// Where the rays through the projected head intersect the black shell
// in src/xr/hide.js. Only for these level, centred, square IWER views:
// XRDeviceBase DEFAULTS.fovy = pi/2, XRSession copies left to right.
// The edges are fixed in the world. A lean or a turn invalidates the
// row calculation. A ray inside the window can still hit the sheet.
export function bandMap(v){
  const n=v.eye,far=XR.hide.far;
  eq([v.mode,v.iwer,n],['early',driver,640]);
  const rows=[];
  for(const shot of v.shots){
    const r=v.log[shot.index],h=r.head,w=r.hide;
    if(r.game.phase!=='hidden'||r.veil.cut!==0)continue;
    eq([r.phase,r.player.hidden,w.on,w.byBand,w.side,h.pitch,h.roll],['night','H13',true,true,null,0,0]);
    near(h.yaw,w.look,1e-9,'level view');
    near(distance(w.place,[h.x,h.y,h.z]),0,1e-8,'centred view');
    near(distance(w.at,w.place),far,1e-8,'window depth');
    assert(Math.min(w.left,w.right)>far+h.eyesApart/2);
    const eyes=shot.head.map(runs=>{
      const count=[0,0,0]; // dim window / fading edge / solid black shell
      for(const [start,len] of runs)for(let i=start;i<start+len;i++){
        const y=far*(1-2*(Math.floor(i/n)+.5)/n);
        const side=y>0?'over':'under',outside=Math.abs(y)-w[side];
        count[outside<=0?0:outside<w.soft[side]?1:2]++;
      }
      return count;
    });
    rows.push([r.t,...eyes]);
  }
  eq(rows,[
    [132.5,[0,0,6413],[0,0,6500]],
    [133.5,[621,1813,302],[614,1804,302]],
    [137.5,[1204,0,0],[1205,0,0]],
    [145.5,[312,0,0],[310,0,0]]
  ]);
  return rows;
}

// R576: the same two eyes must each get a warning before the lunge.
// Guard the sampled interval, not an assumed onset between pictures.
// Never count two passing eyes at different instants as one warning.
export function warning(photos){
  const live=photos.filter(f=>f.eyes);
  const contact=live.findIndex(f=>f.label==='interrupted');
  eq(contact,6);
  const before=live.slice(0,contact),hit=live[contact];
  eq(before.map(f=>f.step),[7771,7801,7831,7846,7861,7875]);
  eq([hit.step,hit.t,hit.phase],[7876,131.25,'caught']);
  eq(live.slice(contact+1).map(f=>f.catchStep),[6,18,36,72,84]);
  const clear=live.map(f=>{
    eq([f.actor,f.black,f.eyes.length],['hunt',false,2],f.label);
    return f.eyes.map(e=>e.grid.clears&&e.headStrong>0);
  });
  const first=clear.findIndex(pair=>pair.every(Boolean));
  eq(first,2,'first stereo warning');
  for(const [i,pair] of clear.entries())eq(pair,[i>=first,i>=first],live[i].label);
  const at=before[first],seconds=(hit.step-at.step)/hz;
  eq(seconds,hit.t-at.t);
  return {first:at.label,at:at.t,seconds,samplesBefore:contact-first,through:live.at(-1).catchStep};
}

// Entry has its own blackout. A successful lunge later in the same
// catch does not mean the player could see the Listener at contact.
// Record the actual age of the interrupted packet, not an invented
// frame at zero. The veil recovers by the entire packet's duration.
export function entryFade(v,photos){
  const i=photos.findIndex(f=>f.label==='interrupted');
  assert(i>=2);
  const entering=photos.slice(i-2,i),caught=photos.slice(i,i+6);
  eq(entering.map(f=>[f.step,f.phase,f.body,f.black,f.cut]),[
    [7922,'night','entering',true,1],[7980,'night','entering',true,1]
  ]);
  eq(caught.map(f=>f.catchStep),[1,6,18,36,72,84]);
  let veil=1;
  const trace=caught.map((f,j)=>{
    const shot=v.shots[i+j],r=v.log[shot.index];
    eq([f.label,f.t,f.phase,f.body,f.black,f.catchStep,f.eyes.length],
      [shot.label,133,'caught','entering',false,r.catch.steps,2]);
    veil=Math.max(0,veil-r.controls.n/hz/XR.dark.cut);
    near(f.cut,veil,1e-12,'entry fade');
    near(r.veil.dark,veil,1e-12,'drawn veil');
    eq(f.eyes.map(e=>e.grid.clears),[j>0,j>0],'entry contrast');
    return [f.catchStep,f.cut,...f.eyes.map(e=>[e.grid.changed,e.grid.meanDifference,e.inside])];
  });
  return {initialPass:false,firstGrid:trace[1][0],firstUnveiled:trace.find(x=>!x[1])[0],trace};
}

const cues=(v,what)=>v.beats.flatMap(b=>b.sounds.filter(e=>e.what===what).map(e=>[b.witness.t,e]));
const events=(v,type)=>v.beats.flatMap(b=>b.events.filter(e=>e.type===type&&e.who==='listener').map(()=>b.witness.t));
// Hearing uses the source node and the Listener's node BEFORE it
// advances. Contact in the open instead uses the post-movement body
// distances, and the test changes as soon as entry begins.
export function ear(v,p){
  const early=p.mode==='early',quiet=p.mode==='sneak',mark=early?128.25:129.5;
  const before=beat(v,mark-dt),a=beat(v,mark),w=a.witness,b=a.bucket;
  const foot=cues(v,'steps'),knocks=cues(v,'knocked'),hunt=events(v,'hunt');
  const at=early?mark+dt:mark;
  eq([before.witness.mode,before.witness.heard,before.bucket.until],['patrol',-1e9,0]);
  eq([a.awake,a.jobs,a.input.pace,a.input.bumps,a.guardNode], [['listener'],[['J3',-1]],'walk',quiet?[]:[17],6185]);
  eq(b,{code:'N18',at:[10.9,31.1],node:6184,trigger:.45,until:quiet?0:mark+6,broken:false});
  near(distance(w.guard,b.at),.447,2e-8,'3 mm inside the circle');
  eq(knocks.map(([t,k])=>[t,k.thing,k.kind,k.x,k.z]),quiet?[]:[[mark,'N18','clatter',10.9,31.1]]);
  eq(foot.length,p.slide?29:20);
  eq(foot[19],[mark,{what:'steps',pace:'walk',x:11.35,z:31.14,wet:false}]);
  eq(foot.slice(20).map(([t,e])=>[t,e.pace]),p.slide?Array.from({length:9},(_,i)=>[mark+(i+1)*dt,'run']):[]);
  const range=sim.dist(before.witness.node,b.node);
  const outOfReach=distance(before.witness.at,w.guard);
  // The shipped rules override the simulator's standalone run radius.
  eq([rules.listener.hearWalk,rules.listener.hearRun,rules.listener.hearSneak,rules.noise.room],[9,20,2.5,12]);
  assert(outOfReach>rules.listener.hearWalk);
  eq(range<=rules.noise.room,!early);
  eq(w.sound.filter(e=>e.loud),quiet?[]:[{node:b.node,r:rules.noise.room,loud:true,byPlayer:true,hide:-1}]);
  eq(w.sound.filter(e=>!e.loud),[{node:a.guardNode,r:rules.listener.hearWalk,loud:false,byPlayer:true,hide:-1,what:'walk',self:true}]);
  eq(hunt,quiet?[]:[at]);
  eq(cues(v,'hunt starts').filter(([,e])=>e.who==='listener').map(([t])=>t),hunt);
  if(quiet||early)eq([w.mode,w.heard],['patrol',-1e9]);
  else eq([w.mode,w.heard,w.last,w.player],['hunt',mark,6184,true]);
  if(early){
    const u=beat(v,at).witness;
    eq([u.mode,u.heard,u.sound.length,u.sound[0].what,u.sound[0].r],['hunt',at,1,'run',rules.listener.hearRun]);
  }
  const heard=[],danger=[],chase=[];
  let entry=null,nearest=null;
  for(const [i,q] of v.beats.entries()){
    const {t,at,mode,heard:when,hide,dist,hidden,entering,node,sound}=q.witness;
    if(t<mark)continue;
    // No masking or PA fault in this window. An injected later sound
    // would undermine the attribution even if it did not change catch time.
    eq(q.jobs,[['J3',-1]]);eq(q.awake,['listener']);
    if(t>mark&&sound.length){
      eq(sound.length,1);
      const e=sound[0];
      if(e.hide<0)eq([e.what,e.r,e.byPlayer,e.self,e.loud,e.node],
        ['run',rules.listener.hearRun,true,true,true,q.guardNode]);
      else eq([e.r,e.byPlayer,e.loud,e.hide],[rules.listener.hearSneak,true,false,12]);
    }
    const age=t-when,fresh=['hunt','search'].includes(mode)&&age<=rules.listener.memory;
    const inside=hidden>=0,slipping=entering>0;
    const got=fresh&&(slipping||inside?
      dist<=(inside?1.2:rules.listener.touch)&&(slipping||hide===hidden):
      dist<=rules.listener.touch+1.2&&q.direct<=rules.listener.touch);
    eq(got,!!q.caught,'contact at '+t);
    if(got)danger.push([t,q.caught,dist,q.direct,when,age]);
    if(t===when)heard.push([t,hide]);
    const gap=distance(at,b.at),graph=sim.dist(node,b.node);
    if(!nearest||gap<nearest.gap)nearest={t,node,gap,graph,at};
    if(mode!=='patrol')chase.push([t,mode,when,hide,q.direct,dist,hidden,entering]);
    for(const e of sound.filter(e=>e.hide>=0)){
      assert(!entry);
      const start=v.beats[i-1].witness.node,from=sim.dist(start,e.node);
      entry={t,start,from,node:e.node,r:e.r,hide:e.hide,last:when,lastHide:hide};
    }
  }
  eq(danger.length,+p.late);
  const runTimes=foot.slice(20).map(([t])=>[t,-1]);
  eq(heard,quiet?[]:early?runTimes:[[mark,-1],...runTimes]);
  if(quiet)eq([heard,chase],[[],[]]);
  if(p.mode==='clatter'){
    eq([heard,nearest.t,nearest.node],[[[129.5,-1]],131.25,6291]);
    eq([+nearest.gap.toFixed(3),+nearest.graph.toFixed(2)],[1.220,2.85]);
    // Retain the failing two-metre navigation test. Do not substitute
    // the actual interpolated image position or the guard's range.
    assert(nearest.graph>2);
  }
  if(early){
    eq([entry.t,entry.r,entry.hide,entry.last,entry.lastHide],[132,rules.listener.hearSneak,12,130.5,-1]);
    assert(entry.from>entry.r);
    eq(events(v,'giveup'),[142.5]);
    eq([v.beats.at(-1).witness.hidden,v.beats.at(-1).witness.mode],[12,'patrol']);
  }else eq(entry,null);
  return {mark,position:w.guard,bucket:b.at,trigger:b.trigger,range,origin:before.witness.node,outOfReach,footsteps:foot.length,footprint:hash(foot),
    knocks,hunt,heard,entry,danger,nearest,giveup:events(v,'giveup'),chase:hash(chase),samples:chase.length};
}

// A full step and two half steps do not add identically in a double.
// At the stop only world z differs. Compare that coordinate and the
// derived lens setback and beam endpoint in metres. Check every other
// field (including stick axes and all rotations) for exact equality.
export function pairedTurns(a,b){
  const x=beat(a,129.5),y=beat(b,129.5);
  let residual=0;
  function match(u,v,keys,id){
    for(const k of keys){
      near(u[k],v[k],pathError,id+' '+k);
      residual=Math.max(residual,Math.abs(u[k]-v[k]));
      u[k]=v[k];
    }
  }
  const input={...x.input,bumps:[]},guard=[...x.witness.guard];
  match(input,y.input,['y'],'position in step');
  match(guard,y.witness.guard,[1],'guard position');
  eq(input,y.input);eq(guard,y.witness.guard);
  const poses=v=>v.log.filter(r=>r.i!==null&&r.game.steps>=7771&&r.game.steps<7876)
    .map(({game:{steps,x,z,yaw,pitch},controls,rig,head,torch})=>({steps,x,z,yaw,pitch,controls,rig,head,torch}));
  const left=copy(poses(a)),right=poses(b);
  eq(left.length,right.length);assert(left.length>0);
  for(const [i,p] of left.entries()){
    const q=right[i],id='turn '+p.steps;
    match(p,q,['z'],id);
    match(p.rig,q.rig,['z'],id+' rig');
    match(p.head,q.head,['z','behind'],id+' head');
    match(p.torch.pos,q.torch.pos,[2],id+' lamp');
    match(p.torch.aim,q.torch.aim,[0,1,2],id+' aim');
    eq(p,q,id);
  }
  return {poses:left.length,residual};
}

function pairs(data){
  const out={},get=k=>data[k]?.v;
  const a=get('clatter'),b=get('sneak'),c=get('dash'),d=get('early');
  const first=Object.values(data)[0].v;
  for(const {v} of Object.values(data))for(const key of ['summary','query','card','version','iwer'])eq(v[key],first[key],key);
  if(a&&b){
    const p=data.clatter.plan,q=data.sneak.plan;
    eq(p.timeline,q.timeline);
    const changes=[];
    for(const [i,u] of p.rows.entries()){
      const v=q.rows[i];eq({...u,left:{...u.left,axes:v.left.axes}},v);
      if(hash(u)!==hash(v))changes.push(p.timeline[i].label);
    }
    eq(changes,['cross','matched']);
    eq(cues(a,'steps'),cues(b,'steps'));
    eq(a.beats.slice(0,129.5/dt),b.beats.slice(0,129.5/dt));
    const at=t=>[beat(t,131.25).witness.at,beat(t,131.25).witness.mode];
    out.cross={changes,foot:hash(cues(a,'steps')),common:129.5/dt,answer:[at(a),at(b)],...pairedTurns(a,b)};
  }
  if(a&&c){
    const until=a.log.findIndex(r=>r.game.steps===7771);assert(until>0);
    const trace=v=>v.log.slice(0,until+1).map(r=>[r.controls,r.game,r.actors,r.player]);
    eq(trace(a),trace(c));
    eq(a.beats.slice(0,519),c.beats.slice(0,519));
    const image=v=>v.shots.find(s=>s.step===7771)?.frames[0].image.rgb;
    assert(image(c));eq(image(a),image(c));
    out.sprint={through:7771,recorded:hash(trace(a)),rules:519,sameRGB:image(c)??null};
  }
  if(c&&d){
    const later=data.dash.plan,earlier=data.early.plan;
    const block=(p,name)=>p.timeline.find(o=>o.label===name).i;
    const part=p=>{
      const from=block(p,'stop')+1,to=block(p,'patrol')+1;
      const still=p.rows.slice(from,to);for(const r of still)eq({...r,n:0},{...still[0],n:0});
      return [p.rows.slice(0,from),p.rows.slice(to),still.reduce((n,r)=>n+r.n,0)];
    };
    const [x,y,w]=part(later),[u,v,z]=part(earlier);
    eq([x,y,w-z],[u,v,75]);
    const steps=(v,delta)=>v.log.filter(r=>r.i!==null&&r.game.steps>=7771-delta&&r.game.steps<=7906-delta)
      .map(r=>[r.game.steps+delta,r.controls,r.game.x,r.game.z,r.game.pace,r.hand,r.cur]);
    const path=steps(c,0);eq(path,steps(d,75));assert(path.length>1);
    out.timing={removed:w-z,seconds:(w-z)/hz,through:7906,packets:path.length,route:hash(path)};
  }
  return out;
}

// Negative controls are private copies of recorded values, not overrides
// in the visit, the reference path, the game or the saved captures.
function rejects(v,p,ref){
  const i=p.timeline.findIndex(x=>x.label==='sound'),r=v.log[i],b=beat(v,r.t);
  const change=(a,i,o)=>a.map((x,j)=>j===i?{...x,...o}:x);
  const row=o=>({...v,log:change(v.log,i,o)});
  const event=o=>({...v,beats:change(v.beats,r.t/dt,o)});
  assert.throws(()=>packets(row({controls:{...r.controls,n:r.controls.n+1}}),p));
  assert.throws(()=>rawGrips(row({raw:r.raw.map((x,j)=>j?x:x+.00001)}),p));
  assert.throws(()=>compare(row({game:{...r.game,z:r.game.z+.00001}}),p,ref));
  assert.throws(()=>compare(event({sounds:[]}),p,ref));
  assert.throws(()=>compare(event({witness:{...b.witness,heard:b.witness.heard+.25}}),p,ref));
  assert.throws(()=>ear(event({bucket:{...b.bucket,node:b.bucket.node+1}}),p));
  const tests=['clock','grip','position','cue','hearing','target'];
  const start=v.beats[0].input;
  assert.throws(()=>compare({...v,beats:change(v.beats,0,{input:{...start,fy:start.fy+1e-12}})},p,ref),/beam fy/);
  tests.push('opening bearing');
  if(p.mode==='early'){
    const q=named(v,p,'safe'),way=q.cur.way.slice();way[0]+=1e-12;
    assert.throws(()=>compare({...v,log:change(v.log,q.i,{cur:{...q.cur,way}})},p,ref),/exit direction/);
    tests.push('exit direction');
  }
  assert.throws(()=>lenses(row({head:{...r.head,x:r.head.x+.001}})),/eye midpoint/);
  assert.throws(()=>lenses(row({head:{...r.head,pitch:r.head.pitch+.01}})),/view turn/);
  tests.push('shifted eyes','tilted view');
  if(r.draws){
    assert.throws(()=>drawing(row({draws:{...r.draws,omit:true}}),p));
    tests.push('missing draw');
  }
  if(p.slide){
    const s=named(v,p,'short');
    assert.throws(()=>cloth({...v,log:change(v.log,s.i,{pulses:1})},p));tests.push('early pull');
  }
  return tests;
}
export async function inspect(items){
  const build=await candidate(),{api}=await engine(),results=[],data={};
  try{
    for(const [mode,dir] of items){
      assert(!Object.hasOwn(data,mode));
      const rec=data[mode]=load(dir,mode),{v,plan:p,visit,observations}=rec;
      eq(p,itinerary(mode));
      const net=network(v,build),timing=packets(v,p),profile=rawGrips(v,p),draws=drawing(v,p);
      const sight=lenses(v),approach=crossing(v,p);
      const ref=run(api,p),route=compare(v,p,ref),gesture=cloth(v,p),hearing=ear(v,p);
      const photos=await examine(v,dir),negative=rejects(v,p,ref);
      const visible=mode==='clatter'?warning(photos):null;
      if(visible){
        for(const eye of [0,1]){
          const wrong=copy(photos);
          wrong.find(f=>f.label===visible.first).eyes[eye].headStrong=0;
          assert.throws(()=>warning(wrong),/first stereo warning/);
          negative.push('missing warning in '+(eye?'right':'left')+' eye');
        }
      }
      const fade=mode==='dash'?entryFade(v,photos):null;
      if(fade){
        const wrong=copy(photos);
        wrong.find(f=>f.label==='interrupted').cut=0;
        assert.throws(()=>entryFade(v,wrong),/entry fade/);negative.push('ignored entry fade');
      }
      const cover=mode==='early'?opening(photos):null,band=cover?bandMap(v):null;
      if(cover){
        const wrong=copy(photos);
        wrong.find(f=>f.t===133.5).eyes[0].inside=1;
        assert.throws(()=>opening(wrong));negative.push('false head through sheet');
        const log=v.log.map(r=>r.game.phase==='hidden'?{...r,head:{...r.head,yaw:r.head.yaw+1}}:r);
        assert.throws(()=>bandMap({...v,log}),/level view/);negative.push('turned view at fixed opening');
      }
      eq(photos.filter(f=>f.phase==='title').map(f=>f.black),p.late?[false,false]:[]);
      if(p.late)eq(photos.filter(f=>f.phase==='caught'&&f.black).map(f=>f.catchStep),[85,120]);
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,draws,profile,sight,approach,route,hearing,gesture,photos,visible,cover,band,fade,negative});
    }
    return {build:build.summary,results,pairs:pairs(data)};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),items=[];
  assert(args.length&&args.length%2===0);while(args.length)items.push(args.splice(0,2));
  const report=await inspect(items);
  console.log(JSON.stringify(report));
  console.log('Verified court XR',hash(report));
}
