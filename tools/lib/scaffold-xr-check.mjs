// R577: prove the same guard got back out. Never use a target coordinate,
// expected result or reading from the game to drive the controllers.
// node tools/lib/scaffold-xr-check.mjs PREFIX [quiet|rush|mixed ...]
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {mat4} from 'gl-matrix';
import {metaQuestTouchPlus as pad} from 'iwer/lib/device/configs/controller/meta.js';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {hz,per,dt,hash,rules,sim,nav} from './listener-walk.mjs';
import {guardAt,separation} from './listener-geometry.mjs';
import {modes,seed,prefix,itinerary} from './scaffold-xr-route.mjs';
import {repeat,load} from './scaffold-xr-live.mjs';
import {candidate} from './court-xr-live.mjs';
import {lenses,crossing} from './court-xr-check.mjs';
import {run} from './court-xr-play.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,deg=180/Math.PI,copy=v=>JSON.parse(JSON.stringify(v));
const near=(a,b,tol,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,id+': '+a+' / '+b);
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const beat=(v,t)=>{const b=v.beats[t/dt];eq(b.witness.t,t);return b;};
const named=(v,p,label)=>{
  const i=p.timeline.findIndex(q=>q.label===label);assert(i>=2,label);
  const r=v.log[i];eq([r.i,r.game.steps],[i,p.labels[label]],label);return r;
};
const times={quiet:[191.5,'travel'],rush:[149.75,'travel'],mixed:[224.75,null]};
eq([seed,hz,per,dt,rules.listener.touch,rules.listener.memory],[19,60,15,.25,.8,2.5]);

// Record the original effect of the H13 run, not merely the same
// starting seed. No correction for a missing frame or drift here.
export function sameNight(v,p){
  const prior=v.beats.slice(0,583).map(({climate,...rest})=>rest);
  const controls=hash(v.log.slice(0,p.cut).map(r=>r.controls));
  const callbacks=hash(prior);
  eq([controls,p.commands===prefix,p.cut,prior.length,named(v,p,'safe').game.steps],[prefix,false,209,583,8732]);
  eq(callbacks,'bea63322add85aab6eda4c4e53906e430884a4c4d05d965b0053f5ba1240da53','R576 callbacks');
  const a=prior.at(-1);
  eq([a.witness.t,a.witness.heard,a.witness.mode,a.witness.hidden,a.jobs],[145.5,130.5,'patrol',12,[['J3',-1]]]);
  return {controls,callbacks};
}
export function drawing(v,p){
  const ids=repeat(p),count={omitted:ids.length,skipped:0,canvas:0,other:0,photos:0};
  eq(ids,Array.from({length:205},(_,i)=>i+3));
  function audit(r,omit,id){
    const q=r.draws;
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[omit,!omit,omit,0],id);
    for(const k of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);count[k]+=q[k];
    }
  }
  for(const [i,r] of v.log.entries())audit(r,i>=3&&i<208,'draw '+i);
  for(const s of v.shots){
    assert(s.index>=209);
    for(const f of s.frames){audit(f,false,s.label);count.photos++;}
  }
  return count;
}
// The in-rig grip centre is not the controller ray origin. Rotate the
// hardware profile's offset before translating, including during the
// 90 degree dial turn. The torch lens at the other hand is instead
// at the ray origin (src/xr/hands.js), not the centre of the fist.
export function grips(v,p){
  eq(pad.profileId,'meta-quest-touch-plus');
  for(const [i,r] of v.log.entries()){
    for(const h of ['left','right']){
      const c=r.controls[h],offset=new Float32Array(pad.layout[h].gripOffsetMatrix);
      const ray=mat4.fromRotationTranslation(mat4.create(),c.rot,c.pos);
      const space=h==='left'?mat4.multiply(mat4.create(),ray,offset):ray;
      const actual=Array.from(space.slice(12,15));
      const id=p.mode+' '+h+' '+(h==='left'?'grip ':'ray ')+i;
      eq(r.fit.inRig[h],actual,id);
      if(h==='left')eq(r.raw,actual,id);
    }
  }
  return {name:pad.profileId,poses:2*v.log.length,sha:hash(v.log.map(r=>r.fit.inRig))};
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
    if(i>2)eq([q.left.buttons[0],q.right.buttons[0]],[0,+(k===8882)],id+' only the relight trigger');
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
  let err=0,angular=0,beam=0,edge=0,travel=0,handle=0;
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
    for(const k of ['pulses','last','near','bar','panel'])eq(r[k],a[k],id+' '+k);
    // The exit direction comes from sin/cos of an oblique yaw.
    // Its last bits feed the hand projection and handle. Check each
    // handle exactly against its own direction; never round a pulse,
    // release, end stop, rest position, axis height or grip flag.
    if(a.cur?.code==='H13'&&a.cur.mode==='out'){
      const c=r.cur,t=a.cur;
      eq(c.way.length,3);eq(c.way[1],t.way[1]);
      for(const k of [0,2]){
        near(c.way[k],t.way[k],unitError,id+' exit direction');
        edge=Math.max(edge,Math.abs(c.way[k]-t.way[k]));
      }
      if(c.held&&!c.spent){
        const dot=[0,2].reduce((s,k)=>s+(r.hand[k]-c.rest[k])*c.way[k],0);
        near(c.d,Math.max(0,Math.min(c.need,dot)),2**-46,id+' measured hand');
        near(c.d,t.d,4*Number.EPSILON*Math.abs(t.d),id+' exit travel');
      }else eq(c.d,t.d,id+' exit stop');
      travel=Math.max(travel,Math.abs(c.d-t.d));
      for(const {cur:q,inner} of [r,a]){
        eq(q.handle,q.rest.map((v,k)=>v+q.way[k]*q.d),id+' exit handle');
        eq(inner,q.held||inner!==null?q.handle:null,id+' shown handle');
      }
      eq(r.inner===null,a.inner===null,id+' exit visible');
      for(const k of [0,1,2]){
        near(c.handle[k],t.handle[k],unitError,id+' world handle');
        handle=Math.max(handle,Math.abs(c.handle[k]-t.handle[k]));
      }
      eq({...c,way:t.way,d:t.d,handle:t.handle},t,id+' exit grip');
    }else{
      eq(r.inner,a.inner,id+' inner');eq(r.cur,a.cur,id+' cur');
    }
    eq(g.prompt??'',a.prompt??'',id+' request');
    eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);prompts.push(a.k);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
  }
  const pulses=log.flatMap((r,i)=>i>2&&r.pulses>log[i-1].pulses?[[r.game.steps,r.game.phase]]:[]);
  // Hiding has its own single-step pulses. Never count continuous
  // repair contact as extra exits or discard its individual steps.
  eq(pulses,[[7831,'free'],[8819,'hidden']]);
  const on=s.uses.slice(2);
  eq(s.uses.slice(0,2),pulses);
  eq(on.length,p.mode==='mixed'?301:0);assert(on.every(([k,phase])=>k>13020&&phase==='free'));
  const repairSteps=on.map(([s])=>s);
  const state=beats.at(-1).caught;
  eq(state,s.result?.catchWhile??null);
  return {steps:s.steps,rules:beats.length,body:s.body,callbacks:hash(beats),events:told,changes:s.changes,
    residuals:{err,angular,beam,edge,travel,handle},offer:s.offer,warning:s.warning,pulses,contact:repairSteps.length,contactHash:hash(repairSteps),prompts:prompts.length,clipped,
    end:s.t,state,report:ref.publicResult};
}

// The guard gets no shortcut from the inside. This edge slides along
// the left of the oblique view, not in the negative world x direction.
// Test a deliberate grip, one sample just short and a held overshoot.
export function exit(v,p){
  const get=k=>named(v,p,k),take=get('take'),actions=[];
  const I=XR.way.inside,origin=[-I.aside,rules.hand.eye-I.under,-I.far];
  eq([origin,I.push],[[-.15,1.32,-.35],.15]);
  eq([get('safe').controls.left.buttons[1],get('edge').controls.left.buttons[1],get('withdraw').controls.left.buttons[1]],[0,0,0]);
  for(const [k,mm] of [['edge',0],['take',0],['middle',80],['under',149],['leave',151],['spent',151]]){
    const r=get(k),c=r.cur,closed=k!=='edge',spent=mm>I.push*1000;
    eq([c.code,c.open,c.kind,c.mode,c.need,r.bar,r.inner],['H13',true,'soft','out',I.push,null,c.handle],k);
    eq([r.game.phase,r.player.hidden,r.torch.on,r.game.tablet,r.controls.left.buttons[1]],
      ['hidden','H13',false,false,+closed],k);
    eq([r.gloves,r.fit.leftShown,r.fit.rightShown],['gloves',true,true],k);
    eq([r.pulses,c.spent,c.held],[1+Number(spent),spent,closed],k);
    eq(r.lines,['Left grip on the edge, drawn aside: get out'],k);
    near(distance(r.raw,[origin[0]-mm/1000,...origin.slice(1)]),0,1e-6,k+' grip');
    near(distance(take.hand,r.hand),mm/1000,1e-6,k+' world travel');
    near(c.d,Math.min(mm/1000,I.push),1e-6,k+' edge');
    near(distance(c.rest,c.handle),c.d,1e-6,k+' slide');
    near(distance(c.handle,r.hand),Math.max(0,mm/1000-I.push),1e-6,k+' hand to edge');
    actions.push({name:k,step:r.game.steps,travel:distance(take.hand,r.hand)*1000,edge:1000*c.d,
      gap:1000*distance(c.handle,r.hand),held:c.held,pulses:r.pulses,inside:r.inside.map(e=>e.whole)});
  }
  eq(get('spent').last,{code:'H13',mode:'out',kind:'soft',open:true,step:p.labels.leave-1});
  eq(get('leave').last,get('spent').last);
  const transit=v.log.slice(get('spent').i,get('free').i+1);
  for(const r of transit){
    const g=r.game,s=Math.min(45,g.steps-8820);
    eq([g.phase,g.z,g.pace,g.torch,r.pulses],[s===0?'hidden':g.steps===8866?'free':'exiting',31.5,'still',false,2]);
    near(g.x,1.5+1.75*s/45,1e-12,'slide into court '+g.steps);
  }
  eq(v.beats.filter(q=>q.input.leave).map(b=>b.witness.t),[147]);
  eq(v.beats.filter(q=>q.events.some(e=>e.type==='unhide')).map(b=>b.witness.t),[147.75]);
  for(const [k,t,phase,torch] of [['withdraw',147,'exiting',false],['threshold',147.5,'exiting',false],
    ['free',147.75,'free',false],['view',148,'free',false],['light',148,'free',true],['departure',148.5,'free',true]]){
    const r=get(k);eq([r.t,r.game.phase,r.torch.on,r.game.torch],[t,phase,torch,torch],k);
  }
  const start=get('departure');
  eq([start.game.x,start.game.z,start.game.tablet,start.game.pace],[3.25,31.5,false,'still']);
  near(start.game.yaw,270,1e-5,'stick alignment');
  return {actions,release:get('withdraw').t,free:get('free').t,
    transit:transit.map(r=>[r.game.steps,r.t,r.game.phase,r.game.x,r.veil.cut]),from:[start.game.x,start.game.z,start.game.yaw]};
}

// The recording gives us the Listener's last reached node and actual
// interpolated feet, not its target edge. Recover that edge from those
// two observations alone. Never infer it from a recorded hearing result,
// post-move range or pursuit target: that target can change on this tick.
export function onLink({node:n,at:[x,z],t}){
  const {indptr,indices,weights}=nav;
  const point=i=>[Math.fround(nav.x[i]),Math.fround(nav.y[i])];
  const [a,b]=point(n),dx=x-a,dz=z-b;
  if(!dx&&!dz)return [n,x,z,null];
  const links=[];
  for(let k=indptr[n];k<indptr[n+1];k++){
    const m=indices[k],[u,v]=point(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(weights[k]);links.push([m,w,w*f]);
  }
  eq(links.length,1,'Listener not on a unique map edge at '+t);
  return [n,x,z,links[0]];
}

// The sound test precedes creature movement. The distances in the
// callback are AFTER movement. Meet the previous Listener's link with
// the current guard's link, then repeat AFTER the move to verify both.
// Inspect what the Listener actually heard, not just its current mode.
export function hearing(v,p){
  const first={rush:148.75,quiet:191.25,mixed:Infinity}[p.mode],end=times[p.mode][0];
  const radii={run:rules.listener.hearRun,walk:rules.listener.hearWalk,sneak:rules.listener.hearSneak};
  eq(radii,{run:20,walk:9,sneak:2.5});
  const heard=[],starts=[],detected=[],touches=[],steps=[],aware=[],calls=[],byPace={};
  let nearest=null,last=130.5,error=0;
  for(const [i,b] of v.beats.entries()){
    const w=b.witness,{t,mode,guard,node,at,dist,sound}=w;
    if(t<=145.5)continue;
    const {pace}=b.input;
    eq(b.awake,['listener']);eq(b.input.bumps,[]);eq(b.input.throws,[]);eq(b.input.lures,[]);
    const moving=pace!=='still';
    eq(sound.length,+moving,t+' unexpected noise');
    if(moving){
      assert(Object.hasOwn(radii,pace));
      eq(sound[0],{node:b.guardNode,r:radii[pace],loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true});
      const before=v.beats[i-1].witness,feet=guardAt(...guard);
      eq([feet[0],guard,b.phase],[b.guardNode,[b.input.x,b.input.y],'free'],t+' foot position');
      const atSound=separation(onLink(before),feet),after=separation(onLink(w),feet);
      near(after.path,dist,pathError,t+' path after moving');
      near(after.direct,b.direct,pathError,t+' straight after moving');
      error=Math.max(error,Math.abs(after.path-dist),Math.abs(after.direct-b.direct));
      const audible=atSound.path<=radii[pace];
      eq(audible,w.heard===t,t+' hearing at the original position');
      const row={t,pace,guard,at,direct:b.direct,path:dist,radius:radii[pace],
        before:atSound.direct,range:atSound.path,margin:atSound.path-radii[pace],
        nodes:sim.dist(before.node,b.guardNode)};
      steps.push(row);
      if(w.heard===t){
        assert(row.before<=row.radius,t+' direct path before hearing');
        heard.push(row);last=t;
      }
      if(!byPace[pace])byPace[pace]={count:0,first:t,last:t,radius:row.radius};
      byPace[pace].last=t;byPace[pace].count++;
    }
    eq(w.heard,last,t+' memory');
    eq(w.hide,-1);
    if(t>148.5&&(!nearest||nearest.path>dist))nearest={t,at,guard,node,path:dist,direct:b.direct,pace};
    const fresh=['hunt','search'].includes(mode)&&t-last<=rules.listener.memory;
    const got=fresh&&w.hidden<0&&w.entering<=0&&dist<=rules.listener.touch+1.2&&b.direct<=rules.listener.touch;
    eq(got,!!b.caught,t+' contact');
    if(got)touches.push([t,dist,b.direct,w.heard,b.caught]);
    for(const e of b.events){
      if(e.who!=='listener')continue;
      if(e.type==='aware')aware.push([t,e.d,e.seen]);
      if(e.type==='hunt')starts.push(t);
      if(e.type==='caught')detected.push(t);
    }
    for(const cue of b.sounds){
      if(cue.what==='hunt starts'&&cue.who==='listener')calls.push(t);
      assert(cue.what!=='knocked','a second collision');
    }
    if(t<first)eq(mode,'patrol');
  }
  eq(starts,p.late?[first]:[]);eq(calls,starts);eq(detected,p.late?[end]:[]);
  eq(heard.map(r=>r.t),p.late?Array.from({length:1+(end-first)/dt},(_,i)=>first+i*dt):[]);
  eq(touches.map(r=>r[0]),detected);
  eq([steps[0].t,steps[0].pace],[148.75,{rush:'run',quiet:'sneak',mixed:'walk'}[p.mode]]);
  if(p.mode==='mixed'){
    eq([nearest.t,nearest.pace,+nearest.path.toFixed(3)],[182.5,'sneak',4.413]);
    eq(Object.keys(byPace),['walk','sneak']);
    assert(steps.every(r=>r.margin>0),'unexplained patrol');
  }else eq(Object.keys(byPace),[steps[0].pace]);
  const margins=Object.keys(byPace).map(pace=>steps.filter(r=>r.pace===pace).sort((a,b)=>a.margin-b.margin)[0]);
  const beforeHunt=steps.filter(r=>r.t<first).at(-1)??null;
  const late=steps.filter(r=>(r.range<=r.radius)!==(r.path<=r.radius)).map(r=>r.t);
  return {byPace,start:steps[0],heard,starts,aware,touches,nearest,hash:hash(steps),
    margins,beforeHunt,late,error};
}

// Near music is requested when the Listener is close, not only when
// it has heard the guard. A request from the game is not proof of
// playback: these three visits ran with audio output disabled.
export function warningCues(v,p,ear){
  const {music,stage:{catch:k}}=rules,who='listener',periods=[],singles=[];
  eq([v.query.sound,music],[0,16]);
  const hit=+(k.turn/2+k.face*k.lunge).toFixed(3);
  const start=ear.starts[0],end=v.interruption?.t;
  let last=null;
  for(const {witness:w,sounds,awake} of v.beats){
    const {t,dist}=w;
    if(t<125.75)continue; // one quiet update before the R576 approach
    eq(awake,[who]);
    const far=+dist.toFixed(2),close=dist<=music;
    const request=sounds.filter(e=>e.what==='music');
    eq(request,[{what:'music',near:close?[{who,far,within:music}]:[]}],'warning at '+t);
    if(close){
      if(last===null||t!==last+dt)periods.push([t,t]);
      periods.at(-1)[1]=last=t;
    }
    if(t<=145.5)continue;
    const cues=sounds.filter(e=>['sting','hunt starts','scream','catch hit'].includes(e.what));
    const expected=[];
    if(t===start)expected.push({what:'sting',who},{what:'hunt starts',who});
    if(t===end)expected.push({what:'scream',who},{what:'catch hit',who,after:hit});
    eq(cues,expected,'hunt and catch cues at '+t);
    if(cues.length)singles.push([t,cues]);
  }
  eq(periods[0][0],126);
  assert(periods[0][1]>=148.5);
  if(p.late){
    const [on,off]=periods.at(-1);
    assert(on<start&&start<end);eq(off,end);
    eq(singles.map(a=>a[0]),[start,end]);
  }else eq(singles,[]);
  return {periods,singles,lead:p.late?end-periods.at(-1)[0]:null,output:false};
}

// A physical contact, the display of the repair and a rule credit are
// distinct events. Follow every quarter second, including the interval
// between the button and the dial. Audit the loss of haze independently.
export function payments(v,p){
  const win=p.mode==='mixed',credited=[],starts=[],cures=[],cues=[];
  const walk=beat(v,30).climate.work.walk;
  eq(walk,sim.dist(beat(v,30).guardNode,84));
  const signature=what=>({what,job:'J3',x:40.2,z:.95});
  for(const b of v.beats){
    const t=b.witness.t,id='bank '+t,c=b.climate,active=t>=30,done=win&&t>=222.75;
    const paid=win&&b.input.fix===0;
    if(paid)credited.push(t);
    const pending=active&&!done;
    eq([c.haze,c.fixing,b.input.fix,c.lamp,c.tablet],[pending,paid&&!done?0:-1,paid?0:-1,b.input.flash,b.input.tablet],id);
    eq(c.work,active?{idx:0,code:'J3',node:84,secs:5,loud:false,brokeAt:30,fixedAt:done?222.75:-1,prog:credited.length*dt,walk}:undefined,id);
    eq(b.jobs,active?[['J3',done?222.75:-1]]:[],id);
    const expected=[];
    if(paid&&!done)expected.push({what:'fixing',job:'J3',loud:false,x:40.2,z:1});
    if(pending)expected.push(signature('fault'));
    if(t===30)expected.push(signature('fault starts'));
    if(t===222.75)expected.push(signature('fault fixed'));
    const requested=b.sounds.filter(e=>e.job||e.what==='fixing'||e.what.startsWith('fault'));
    eq(requested,expected,id+' cues');
    if(requested.length)cues.push([t,requested]);
    for(const e of b.events){
      if(e.type==='break')starts.push([t,e.job]);
      if(e.type==='fixed')cures.push([t,e.job]);
    }
  }
  eq(starts,[[30,'J3']]);eq(cures,win?[[222.75,'J3']]:[]);
  eq(credited.length,win?20:0);
  return {starts,credited,cures,walk,cues:hash(cues),ticks:cues.length};
}

// There are three different clocks here. A press changes the body at
// once. The rules see that edge at the next quarter second. The tablet
// itself can still be moving after its text has gone away.
export function tablet(v,p){
  const L=p.labels,cleared=p.mode==='mixed',rows=[],ruled=[];
  const edge=[L['lift-map'],L['drop-map'],L.verify,L.lower];
  const alarm='Climate alarm (Workshop)',clear='Nothing broken right now.';
  const text=(t,pending)=>{
    const clock=clockText(t,rules.night);
    return {clock,camera:1,cameras:9,name:'Lobby',
      sheet:pending?'Broken: The climate alarm goes off (Workshop)':clear,
      lines:[clock+'    Camera 1 of 9: Lobby',pending?'Broken: '+alarm:clear],
      noPicture:pending?['No picture.','The cameras see only haze.']:null,
      jobs:pending?[{code:'J3',words:alarm,row:2}]:[]};
  };
  const toggles=[];
  for(const r of v.log.slice(p.cut-1)){
    if(r.phase!=='night')continue;
    const c=r.climate,g=r.game,s=g.steps,b=beat(v,r.t),id='tablet '+s;
    const first=s>=edge[0]&&s<edge[1],second=s>=edge[2]&&s<edge[3],request=first||second;
    if(r.controls.left.buttons[4])toggles.push(s);
    eq([g.cam,g.tablet,c.onHand,c.said,r.player.tablet],[0,request,true,'',b.input.tablet],id);
    eq(c.words,request?text(r.t,first):null,id+' text');
    eq([c.tablet,r.boardState.eyes],[!!c.eyes,c.eyes],id+' geometry');
    if(!second)eq(r.boardState.shown,-1,id+' camera hidden');
    if(s<edge[2])eq(c.drawn,0,id+' no stale feed');
    if(request){
      eq([c.tablet,r.player.room,r.player.hidden,r.torch.on,!!b.climate.haze],
        [true,first?'sculpture':'workshop',first?'H13':null,second,first],id);
      eq([r.controls.left.buttons[1],r.fit.leftShown,r.fit.rightShown],[0,true,true],id);
      if(first)eq(r.prompt,'Left grip on the edge, drawn aside: get out',id);
      if(second){
        eq([r.prompt,r.boardState.shown],[null,0],id);assert(c.drawn>0,id);
      }
    }
    if(!c.tablet)continue;
    eq(c.eyes.map(a=>a.front),[true,true],id);
    const raising=s===edge[0]||s===edge[2],ready=s===L.alert||s===L.feed;
    if(ready||raising)for(const e of c.eyes)assert(raising?e.worst>1:e.worst>0&&e.worst<1,id+' bounds');
    rows.push({step:s,t:r.t,display:request,rules:r.player.tablet,shown:r.boardState.shown,
      drawn:c.drawn,corners:c.eyes.map(a=>a.worst),lines:c.words?.lines??[],card:c.words?.noPicture??null});
  }
  eq(toggles,cleared?edge:edge.slice(0,2));
  for(const {witness:w,input,climate} of v.beats){
    if(w.t<145.5)continue;
    eq(climate.tablet,input.tablet);
    if(input.tablet)ruled.push(w.t);
  }
  eq(ruled,cleared?[145.75,146,146.25,223.75,224,224.25]:[145.75,146,146.25]);
  eq(rows.filter(r=>r.display).map(r=>r.step),cleared?[8733,8777,13413,13457]:[8733,8777]);
  eq(named(v,p,'edge').climate.tablet,false);
  if(cleared)eq(named(v,p,'finish').climate.tablet,false);
  return {toggles,rows,ruled};
}

// Use world-space button depth and controller rotation, not a progress
// number inferred from a green light. The dial's shape can lag the wrist.
export function repair(v,p){
  const L=p.labels,win=p.mode==='mixed',contacts=[],signals=[],captions=[],held=[];
  const point=(a,b,k)=>near(distance(a,b),0,2e-6,k);
  const handAt=L['hover-reset'],buttonAt=L.press,buttonEnd=L.reset;
  const dialAt=L['hold-dial'],last=L['turn-90'];
  const pushes=[];
  for(const r of v.log.slice(p.cut-1)){
    if(r.phase!=='night')continue;
    const c=r.climate,h=c.panel,[button,dial]=h.parts,[slide,knob]=c.grips;
    const s=r.game.steps,t=r.t,id='climate '+s;
    const pending=!win||s<last,paid=beat(v,t).climate.work.prog;
    eq(r.alerts,[{code:'J3',room:'workshop',brokeAt:30,fixedAt:pending?-1:222.75,
      worked:paid,secs:5,loud:false}],id+' fault');
    eq([h.real,h.adopted,h.told,h.drawn,h.kind,h.out,h.broken,h.turn],
      [true,true,true,false,'parts',[0,1],pending,pending?paid<3?0:1:-1],id+' job');
    const light=c.tell.tells.filter(q=>q.code==='J3');
    const colour=pending?(t/dt%2===0?'#ff2a1a':'#400000'):'#30d060';
    eq(light,[{code:'J3',colour,set:colour}],id+' indicator');
    signals.push([s,t,colour]);
    const press=s>=buttonAt&&s<=buttonEnd,closed=s>=dialAt&&s<=last;
    eq([h.pressed,dial.held],[press?0:-1,closed],id+' contact');
    if(s<L.panel){
      eq([h.use,paid,dial.takes],[false,0,0],id+' not working');continue;
    }
    // The last half-tilt packet ends at the cabinet. Only the following
    // packet centres the stick. Both end on the same quarter-second.
    eq([r.game.phase,r.game.pace,r.player.room,r.game.torch,r.light],
      ['free',s===L.panel?'sneak':'still','workshop',true,'right'],id);
    point([r.game.x,r.game.z],[40.2,1],id+' feet');
    const words=paid<3?'Hold the reset, then turn the dial back':'Turn the dial until the light is green';
    const caption=pending?words+' ('+(5-paid).toFixed(1)+' s)':'';
    eq([r.game.prompt,r.prompt,r.lines],[caption,caption||null,caption?[caption]:[]],id+' prompt');
    if(caption)captions.push([s,caption,r.inside.map(a=>a.whole)]);
    eq([button.kind,button.body,button.measured,button.to,dial.kind,dial.body,dial.to,dial.sweep],
      ['button','climate_reset@J3',true,.6,'knob','climate_dial@J3',1,-90],id);
    eq([slide.kind,slide.body,slide.lo,slide.hi,knob.kind,knob.body,knob.lo,knob.hi],
      ['slide',button.body,0,.6,'turn',dial.body,.6,1],id);
    assert(slide.value>=-.01&&slide.value<=0,id);
    point(slide.at,[40.13,1.22,.35+slide.value],id+' button');
    point(button.face,slide.at,id+' cap');point(knob.at,[40.27,1.22,.35],id+' knob');
    eq([slide.value,knob.value,dial.axis],[button.value,dial.value,[0,0,1]],id);
    near(button.push,-slide.value,1e-7,id+' depth');near(dial.angle,-dial.value,1e-7,id+' drawn dial');
    if(s===handAt||press||s===L.release){
      point(c.hand.tip,[40.13,1.22,press?.33:.40],id+' fingertip');
      near(button.fromRest,.35-c.hand.tip[2],1e-7,id+' press');
      if(press)pushes.push(button.push);
    }
    if(s>=L.dial&&s<=last){
      const q=r.controls.left.rot,angle=-2*Math.atan2(q[2],q[3])*deg;
      point(c.hand.grip,dial.at,id+' hand on knob');
      near(angle,Math.max(0,s-dialAt)*(-90)/(last-dialAt),1e-5,id+' input');
      near(dial.turned,angle,1e-4,id+' wrist');
      if(closed)held.push([s,angle,dial.turned,dial.wanted,dial.value,h.use,paid]);
    }
    eq([r.controls.left.buttons[1],r.intent.use],[+closed,h.use],id+' intent');
    eq(h.use,press||closed&&-dial.turned>=-dial.wanted-XR.fix.behind,id+' eligible');
    if(s>=last)eq([paid,dial.value,dial.takes,dial.lets],[5,0,1,+(s>last)],id+' repaired');
    contacts.push([s,paid,h.pressed,button.push,dial.held,dial.turned,dial.value,h.use,colour]);
  }
  const lamp=hash(signals);
  if(!win){
    eq([contacts,captions,held,pushes],[[],[],[],[]]);return {lamp};
  }
  eq([pushes.length,held.length],[12,25]);
  near(pushes[0],0,1e-7,'contact precedes travel');
  assert(pushes.every((v,i)=>!i||v>pushes[i-1]));
  assert(Math.max(...pushes)>.009);
  const first=k=>contacts.find(a=>a[0]===L[k]),line=k=>captions.find(a=>a[0]===L[k]);
  eq([first('press')[1],first('release')[1],first('dial')[1],first('half-turn')[1],first('turn-90')[1]],[0,3,3,4,5]);
  eq([line('reset')[1],line('release')[1]],['Hold the reset, then turn the dial back (2.3 s)','Turn the dial until the light is green (2.0 s)']);
  return {lamp,depth:Math.max(...pushes),captions,held,contacts,firstGreen:signals.find(a=>a[2]==='#30d060')};
}

// All routes leave on the same update, with the same tablet, beam,
// guard and Listener. Pictures are observations, not additional steps.
export function parallels(records){
  const values=Object.values(records);
  assert(values.length);
  const {v,plan:p}=values[0],start=named(v,p,'departure'),n=start.i+1;
  const before=x=>x.log.slice(0,n).map(({controls,game,player,actors,head,rig,torch,cur,pulses,climate})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,climate}));
  const count=start.t/dt+1,control=before(v),calls=v.beats.slice(0,count);
  eq([n,count],[242,595]);
  for(const {v:a,plan:q} of values.slice(1)){
    eq(v.summary,a.summary);eq(v.version,a.version);eq(v.card,a.card);
    eq(named(a,q,'departure').i,start.i);
    eq(hash(before(a)),hash(control),'departure packets');
    eq(hash(a.beats.slice(0,count)),hash(calls),'departure callbacks');
  }
  const out={packets:n,callbacks:count,departed:start.t,tape:hash(control),events:hash(calls)};
  if(records.quiet&&records.rush){
    const at=a=>a.v.shots.find(s=>s.step===8911).frames[0].image.rgb;
    eq(at(records.quiet),at(records.rush),'same picture before moving');out.rgb=at(records.quiet);
  }
  if(!records.quiet||!records.mixed)return out;
  const {v:q,plan:qp}=records.quiet,{v:m,plan:mp}=records.mixed;
  const qa=named(q,qp,'knight'),ma=named(m,mp,'knight'),offset=qa.game.steps-ma.game.steps;
  eq([offset,qa.game.pace,ma.game.pace],[396,'sneak','walk']);
  // Compare the actual common controller sequence from the knight on,
  // stopping just before the interrupted packet. Only the forward leg
  // before this point may have different axes and durations.
  const stride=(a,stop)=>a.log.slice(n,stop.i+1)
    .filter(r=>r.game.pace!=='still').reduce((s,r)=>s+rules.player[r.game.pace]*r.controls.n,0);
  eq([stride(q,qa),stride(m,ma)],[792,792]);
  eq(qp.rows.slice(qa.i+1,q.interruption.i+1),mp.rows.slice(ma.i+1,ma.i+q.interruption.i-qa.i+1));
  // At the knight the feet have just reached the same place at
  // different speeds. In a step-fed XR visit alpha is zero, so the
  // picture is at the PREVIOUS step (src/xr/index.js:283,449).
  // Check each view against the actual last stride, not against the
  // other pace. From the next packet both last strides match again.
  for(const {game:g,controls:c} of [qa,ma]){
    eq(c.left.axes.slice(2),[0,g.pace==='walk'?-1:-.5]);
    const length=rules.player[g.pace]/hz,yaw=g.yaw/deg;
    near(g.shownX,g.x+Math.sin(yaw)*length,2**-46,'knight previous x '+g.pace);
    near(g.shownZ,g.z+Math.cos(yaw)*length,2**-46,'knight previous z '+g.pace);
  }
  const arrival=Math.hypot(qa.game.shownX-ma.game.shownX,qa.game.shownZ-ma.game.shownZ);
  near(arrival,(rules.player.walk-rules.player.sneak)/hz,pathError,'knight view separation');
  let position=0,display=0;
  for(let i=qa.i;i<q.interruption.i;i++){
    const a=q.log[i],b=m.log[ma.i+i-qa.i];
    eq(a.game.steps-b.game.steps,offset,'no reslicing at '+i);
    if(i>qa.i)eq(a.controls,b.controls);
    for(const key of ['x','z']){
      near(a.game[key],b.game[key],1e-11,key+' at '+i);
      position=Math.max(position,Math.abs(a.game[key]-b.game[key]));
    }
    if(i>qa.i)for(const key of ['shownX','shownZ']){
      near(a.game[key],b.game[key],1e-11,key+' at '+i);
      display=Math.max(display,Math.abs(a.game[key]-b.game[key]));
    }
    for(const key of ['yaw','pitch','torch','tablet','phase'])eq(a.game[key],b.game[key],key+' at '+i);
  }
  // At a fixed time, independently of where the guard stands, the
  // Listener must follow the same patrol up to the first heard sneak.
  const patrol=[];
  for(let t=start.t;t<191.25;t+=dt){
    const a=beat(q,t).witness,b=beat(m,t).witness;
    const state=w=>[w.mode,w.node,w.at,w.heard,w.last];
    eq(state(a),state(b),'same patrol '+t);patrol.push(state(a));
  }
  const x=beat(q,191.25),y=beat(m,191.25);
  eq([x.witness.mode,y.witness.mode],['hunt','patrol']);
  return {...out,walk:stride(m,ma)/hz,earlier:offset/hz,position,arrival,display,matched:q.interruption.i-qa.i,
    patrol:hash(patrol),samples:patrol.length,atHunt:[x,y].map(b=>[b.witness.guard,b.witness.at,b.witness.dist,b.direct])};
}

// On the last Workshop picture the camera itself updates during the
// held reads. Retain all three original frames but NEVER treat those
// changes as a measurement of the Listener. All other samples use the
// strict reader, including its byte-for-byte restoration requirement.
function refresh(v,p,s){
  const r=named(v,p,'feed'),next=named(v,p,'lower');
  eq([p.mode,s.label,s.index,s.step,s.clock,s.parts,s.head],
    ['mixed','step-13457',r.i,r.game.steps,r.clock,v.shots[0].parts,[[],[]]]);
  eq([r.phase,r.t,r.rays,r.climate.drawn,next.climate.drawn,r.boardState.shown],
    ['night',224.25,[0,0],1,2,0]);
  eq([r.climate.words.camera,r.climate.words.noPicture,r.climate.words.jobs],[1,null,[]]);
  eq([r.count-named(v,p,'verify').count,rules.stage.feed.pictures,next.count-r.count],[1,3,4]);
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  for(const [i,f] of s.frames.entries()){
    eq(f.frame,r.count+1+i);
    eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
       [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label);
    eq(f.draws.canvas,r.draws.canvas);
    if(i===1)assert(f.draws.other>r.draws.other,'expected a camera draw');
    else eq(f.draws.other,r.draws.other);
  }
}
export async function pictures(v,p,dir){
  if(p.mode!=='mixed')return examine(v,dir);
  const s=v.shots.at(-1);
  refresh(v,p,s);
  // Partition the original files: unpack() verifies the feed's WebP,
  // XOR, RGB and GL readings; examine() accounts for every other file.
  const files=new Map();
  for(const name of readdirSync(dir)){
    const path=join(dir,name);
    eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    files.set(name,readFileSync(path));
  }
  const [a,b,c]=await unpack(s,name=>{
    assert(name.startsWith(s.label));const data=files.get(name);assert(files.delete(name));return data;
  },v.eye);
  assert(!a.equals(c)&&b.equals(c),'feed must refresh once and remain unchanged');
  const n=v.eye,regions=[0,1].map(e=>{
    const box=[n,n,-1,-1];let pixels=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=3*((2*y+e)*n+x);
      if(a[k]===c[k]&&a[k+1]===c[k+1]&&a[k+2]===c[k+2])continue;
      pixels++;box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);
      box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y);
    }
    return {box,pixels};
  });
  // Measured envelope in the unscaled 640 px eyes on the pinned build.
  eq(regions.map(x=>x.box),[[169,296,433,450],[95,296,367,450]]);
  const photos=await examine({...v,shots:v.shots.slice(0,-1)},dir,'listener',files);
  const r=v.log[s.index];
  photos.push({label:s.label,phase:r.phase,body:r.game.phase,clock:r.clock,step:r.game.steps,
    t:r.t,words:r.lines,actor:r.actors[2].mode,black:false,eyes:null,rgb:s.frames[0].image.rgb,
    refresh:{regions,frames:s.frames.map(f=>f.image.rgb),offscreen:s.frames.map(f=>f.draws.other)}});
  return photos;
}

// Compare the very same frame with only the Listener's meshes omitted.
// A glint anywhere in a room does not by itself establish a warning.
// Record misses too: none of this changes the actual screen or grading.
export function visibility(v,p,photos){
  const hit=v.interruption,night=photos.filter(f=>f.phase==='night');
  eq(night.map(x=>x.step),p.payload.marks);
  eq(night.filter(f=>!f.eyes).map(f=>[f.label,!!f.refresh]),p.mode==='mixed'?[['step-13457',true]]:[]);
  const live=photos.filter(f=>f.eyes);
  for(const s of live){
    eq(s.eyes.map(a=>a.grid.eye),['left','right']);
    for(const a of s.eyes){
      const g=a.grid;
      eq(g.clears,g.changed>=12&&g.meanDifference>=16,s.label);
      assert(a.inside<=a.projected&&a.headStrong<=a.inside&&a.headStrong<=a.strong);
    }
  }
  const passes=f=>f.eyes.map(a=>a.headStrong>0&&a.grid.clears);
  const both=night.filter(f=>f.eyes&&passes(f).every(Boolean));
  const first=both.at(0),last=both.at(-1);
  const partial=night.filter(f=>f.eyes&&new Set(passes(f)).size!==1);
  const after=photos.filter(f=>f.phase==='caught');
  eq(after.filter(s=>s.black).map(s=>s.catchStep),hit?[85,120]:[]);
  eq(photos.filter(s=>s.phase==='title').map(s=>s.black),hit?[false,false]:[]);
  if(hit){
    const age=p.mode==='rush'?3:37;
    eq([after[0].label,hit.catch.steps,after[0].catchStep],['interrupted',age,age]);
    eq(after.map(f=>f.catchStep),[age,...p.after.filter(x=>x>age&&x<3*hz)]);
    eq(after.filter(f=>f.eyes).map(f=>passes(f)),after.filter(f=>f.eyes).map(()=>[true,true]),'stereo lunge');
    eq([night.at(-1).step,hit.t],[p.mode==='rush'?8972:11468,times[p.mode][0]]);
  }else eq([after,photos.length],[[],night.length]);
  return {marked:night.length,first:first?.label??null,last:last?.label??null,
    beforeContact:first&&hit?hit.step-first.step:null,unpaired:partial.map(f=>f.label),
    during:both.map(f=>f.step),contact:hit?.step??null,firstLunge:after[0]?.catchStep??null,
    samples:live.map(f=>[f.label,...passes(f)])};
}

// Only in-memory copies are damaged. The visit, the game, the pictures
// and the original R576 night stay intact. A failed comparison must be
// an assertion, never a missing object, wrong type or decoder failure.
function rejects(v,p,ref,photos,ear){
  const tests=[];
  const alter=(name,fn)=>{assert.throws(fn,{name:'AssertionError'},name);tests.push(name);};
  const row=(k,edit,fn)=>{
    const i=named(v,p,k).i,log=v.log.slice();log[i]=structuredClone(log[i]);edit(log[i]);fn({...v,log},p);
  };
  const change=(t,edit,fn)=>{
    const i=t/dt,beats=v.beats.slice();beats[i]=structuredClone(beats[i]);edit(beats[i]);fn({...v,beats},p);
  };
  alter('different prior patrol',()=>change(143,b=>b.witness.at[1]+=.01,sameNight));
  alter('different departure stick',()=>row('arch-go',r=>r.controls.left.axes[3]+=.125,packets));
  alter('missing canvas',()=>row('take',r=>r.draws.omit=true,drawing));
  alter('misplaced grip',()=>row('edge',r=>r.raw[0]+=.001,grips));
  alter('turned eye',()=>row('alert',r=>r.head.pitch+=.01,lenses));
  alter('short pull',()=>row('under',r=>r.pulses++,exit));
  alter('duplicate exit',()=>row('spent',r=>r.pulses++,exit));
  alter('unearned travel',()=>row('under',r=>r.cur.d+=.0001,a=>compare(a,p,ref)));
  alter('handle drift',()=>row('middle',r=>r.cur.handle[0]+=.0001,a=>compare(a,p,ref)));
  alter('handle not shown',()=>row('take',r=>r.inner=null,a=>compare(a,p,ref)));
  alter('body jump',()=>row('free',r=>r.game.x+=.01,a=>compare(a,p,ref)));
  alter('no alarm',()=>change(146,b=>b.climate.haze=false,payments));
  alter('warning absent',()=>row('alert',r=>r.climate.words.noPicture=null,tablet));
  alter('missed footstep',()=>change(148.75,b=>b.witness.sound=[],hearing));
  alter('hearing radius',()=>change(148.75,b=>b.witness.sound[0].r+=.1,hearing));
  const checkCues=a=>warningCues(a,p,ear);
  alter('missing warning before departure',()=>change(148.5,b=>b.sounds.find(e=>e.what==='music').near=[],checkCues));
  if(p.late){
    alter('missing hunt sting',()=>change(ear.starts[0],b=>b.sounds=b.sounds.filter(e=>e.what!=='sting'),checkCues));
    alter('early catch hit',()=>change(v.interruption.t,b=>b.sounds.find(e=>e.what==='catch hit').after=0,checkCues));
    alter('assumed contact frame',()=>packets({...v,interruption:{...v.interruption,catch:{...v.interruption.catch,steps:0}}},p));
    alter('no blackout',()=>visibility(v,p,photos.map(s=>s.catchStep===85?{...s,black:false}:s)));
    for(const i of [0,1])alter('missing eye '+i,()=>{
      const rows=copy(photos);rows.find(f=>f.label==='interrupted').eyes[i].headStrong=0;
      visibility(v,p,rows);
    });
  }else{
    alter('false hunt on the patrol',()=>change(182.5,b=>b.sounds.push({what:'hunt starts',who:'listener'}),checkCues));
    alter('free repair',()=>change(216,b=>b.climate.work.prog+=.25,payments));
    alter('lost reset',()=>row('press',r=>r.climate.panel.pressed=-1,repair));
    alter('fixed wrist',()=>row('half-turn',r=>r.climate.panel.parts[1].turned=0,repair));
    alter('missing green',()=>row('open',r=>r.climate.tell.tells.find(t=>t.code==='J3').colour='#400000',repair));
    alter('dead camera',()=>row('feed',r=>r.climate.words.noPicture=['No picture.'],tablet));
    alter('missing refresh',()=>row('lower',r=>r.climate.drawn=1,a=>refresh(a,p,a.shots.at(-1))));
    alter('camera scored as a warning',()=>visibility(v,p,photos.map(f=>f.refresh?{...f,eyes:photos[0].eyes}:f)));
  }
  return tests;
}

export async function inspect(prefix,names=modes){
  const build=await candidate(),{api}=await engine(),results=[],records={};
  try{
    for(const mode of names){
      assert(modes.includes(mode)&&!Object.hasOwn(records,mode));
      const dir=prefix+'-'+mode,rec=records[mode]=load(dir,mode);
      const {v,plan:p,visit,observations}=rec;
      eq(p,itinerary(mode));
      const net=network(v,build),prior=sameNight(v,p),timing=packets(v,p),draws=drawing(v,p),profile=grips(v,p);
      const sight=lenses(v),approach=crossing(v,p),ref=run(api,p),route=compare(v,p,ref);
      const slide=exit(v,p),ear=hearing(v,p),bank=payments(v,p),pad=tablet(v,p),panel=repair(v,p);
      const cues=warningCues(v,p,ear);
      const photos=await pictures(v,p,dir),warning=visibility(v,p,photos),negative=rejects(v,p,ref,photos,ear);
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,prior,timing,draws,profile,sight,approach,route,slide,ear,cues,bank,pad,panel,photos,warning,negative});
    }
    return {build:build.summary,results,pairs:parallels(records)};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [dir,...names]=process.argv.slice(2);assert(dir);
  const report=await inspect(dir,names.length?names:modes);
  console.log(JSON.stringify(report));
  console.log('Verified scaffold XR',hash(report));
}
