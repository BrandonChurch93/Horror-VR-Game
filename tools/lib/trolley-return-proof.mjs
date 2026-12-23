// R608. Read-only verification of the stick return to the recorder.
// node tools/lib/trolley-return-proof.mjs LATER PRESS [SHORT [RUN [WALK [SNEAK]]]]
// The old R607 proof stays reproducible. The last packet of a chase
// can be part movement, part lunge. Time the displayed catch separately.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,rules,hash,map,nav} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {bearings} from './trolley-pass-check.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {recorder as oldRecorder} from './trolley-outage-check.mjs';
import {from,button,code,tape} from './trolley-return.mjs';
import {modes,depthPair,replay} from './trolley-return-check.mjs';
import {saved,schedules,repeated,prior,order,catches,referenceVisit} from './trolley-return-live.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,deg=180/Math.PI,ids=['statue','lamp','listener'];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const change=(a,i,b)=>a.map((x,j)=>j===i?{...x,...b}:x);
const series=(first,n)=>Array.from({length:n},(_,j)=>first+per*j);

// A display interval may straddle contact. The last body clock stops
// but the rest of that same interval already belongs to the lunge.
export function packets(v,p){
  const {interruption:hit,log,first:f}=v,{after,rows,timeline,payload:{marks}}=p;
  const skip=new Set(repeated(p)),last=hit?.i??rows.length-1,origin=log[2].clock;
  const c=rules.stage.catch,dark=Math.round((c.turn+c.face)*hz),title=dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title],[60,15,.25,84,180]);
  eq([v.stop,v.device,v.before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},!!catches[p.mode]]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const extra=[],seen=[],totals={canvas:0,skipped:0,other:0};
  if(hit){
    const r=log[last];
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.clock-origin,hit.phase,hit.result.caughtBy,v.beats.at(-1).caught,hit.result.jobsFixed],
       [timeline[last].k,'caught','listener',catches[p.mode][4],1],'interruption');
    eq([hit.step,timeline[last].k,hit.catch.steps,hit.t],catches[p.mode].slice(0,4),'catch clocks');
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
      const a=p.labels,windows=[[a.tabletUp,a.tabletDown],[a.shown0,a.unshown0]];
      if(modes[p.mode].press)windows.push([a.lift,a.lower]);
      const page=windows.some(([start,end])=>step>=start&&step<end);
      const lowering=windows.some(([,end])=>step===end);
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4),page,!end&&(page||lowering)],id+' buttons');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    // After an interruption these are new, fully drawn catch packets,
    // not the idle inputs which occupied these indices on the old plan.
    draw(r.draws,!end&&skip.has(i),id);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,2,'listener',+(age/hz).toFixed(3),age>dark],id+' tail');
      const lunge=Math.min(1,Math.max(0,(age/hz-c.turn*.5)/(c.face*c.lunge)));
      eq(r.caught.k,+lunge.toFixed(3),id+' lunge');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,p.seed,hit.t,'caught','listener',false]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(end||!skip.has(i));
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
  return {planned:rows.length,issued:last+1,tail:extra.length,origin,end:r.clock,omitted:log.filter(r=>r.draws.omit).length,
    photos:seen.length+extra.length,redraws:draws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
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
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&hit?catches[p.mode][4]:null],id);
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
    if(input.fix>=0){eq(input.fix,step<from?0:1);credits.push(step);}
    if(step>from){
      if(actors[2].sees)seen.push(t);
      if(actors[2].mode==='hunt')hunted.push(t);
    }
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
  const pulses=s.uses.filter(([k])=>k<6500||(k>7150&&k<24121)).map(([k,phase])=>{
    const f=ref.frames.find(x=>x.k>=k);return [f.k,phase];
  });
  eq(uses,pulses);
  eq(orders,[[4800,80,8,false],[5910,98.5,-1,true],[7800,130,6,false],[19980,333,-1,true]]);
  if(hit)for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  const power=v.beats.filter(b=>b.step<from&&b.input.fix===0).map(b=>b.step);
  eq(credits,[...power,...(p.mode==='press'?series(24165,32):[])],'repair ticks');
  return {steps:s.steps,rules:beats.length,through:s.t,callbacks:hash(beats),jobs:hash(states),
    events,uses,orders,changes:s.changes,clipped,max,seen,hunted,credits};
}

// The same 721 packets, through the same 336-second stereo picture.
// The eye diagnostic now removes the Listener instead of the lamp.
// Compare the actual display and both normal frames, not the omission.
export function prefix(v,base){
  const {v:old,visit}=base,n=old.beats.length;
  eq([visit,old.commands,n,old.log.length],[referenceVisit,tape,1345,721]);
  eq([v.summary,v.query,v.first,v.before,v.script],[old.summary,old.query,old.first,old.before,old.script]);
  eq(v.beats.slice(0,n),old.beats,'prefix rules');
  const core=({count,clock,draws,earRays,desk,...r})=>r;
  const total=r=>[r.draws.canvas+r.draws.skipped,r.draws.other,r.draws.error];
  // R607 contains both title hand poses at the same head/controller
  // positions. Model loading can finish between either title display
  // and the first night display. Compare the actual pose against its
  // reference, the rest against this packet, and reject late fallback.
  const models=old.log.slice(0,2);
  eq(models.map(q=>q.gloves),['blocks','gloves']);
  const title=r=>{
    const {gloves,drawn,fit:{lowest:{left,...lowest},curls:{right,...curls},...fit},...rest}=core(r);
    return {model:{gloves,drawn,left,right},other:{...rest,fit:{...fit,lowest,curls}}};
  };
  const loading=v.log.slice(0,2).map(q=>q.gloves);
  assert(loading[0]!=='gloves'||loading[1]==='gloves','title model went backwards');
  eq([v.log[2].phase,v.log[2].gloves],['night','gloves'],'first playable hands');
  for(const [i,b] of old.log.entries()){
    const r=v.log[i];
    eq(r.controls,b.controls,'prefix controls '+i);
    eq(r.clock-v.log[2].clock,b.clock-old.log[2].clock,'prefix time '+i);
    if(i<2){
      const sample=models.find(q=>q.gloves===r.gloves);
      assert(sample,'unknown title model');
      eq([r.phase,r.game.steps,r.pulses,r.drawn.drawn],['title',0,0,r.gloves]);
      eq(title(r).model,title(sample).model,'title hand pose '+i);
      eq(title(r).other,title(b).other,'title display '+i);
      // Entry has nine off-screen calls, unrelated to the tablet feed.
      eq(total(r),[(r.gloves==='blocks'?64:62)-2*i,9,0],'title draws '+i);
      continue;
    }
    eq(core(r),core(b),'prefix display '+i);
    eq(total(r),total(b),'prefix draws '+i);
  }
  const shot=a=>a.shots.find(q=>q.label==='step-'+from);
  const a=shot(v),b=shot(old);
  eq([a.display.identical,b.display.identical],[true,true]);
  eq(a.display.gl,b.display.gl);
  for(const j of [0,2])eq(a.frames[j].image,b.frames[j].image,'prefix RGB '+j);
  const hist=oldRecorder(old);
  return {visit,packets:721,rules:n,steps:from,loading,rgb:a.frames[0].image.rgb,history:hash(old.beats),
    down:hist.pressed,frozen:hist.frozen};
}

// Time and place of the danger come from callbacks, not the displayed
// rig or the number of frames sampled during the run. The Listener can
// hear the player when the player cannot see it.
export function pursuit(v,ref){
  const cfg={run:[342.75,345.25,8],walk:[359,360.5,7]}[v.mode];
  const heard=[],seen=[],phases=[],rooms=[],alarms=[],cues=[],trail=[],positions=[];
  const after=v.beats.filter(b=>b.step>from);
  for(const b of after){
    const c=b.track[2],{t,guard}=b.witness,room=map.rooms[nav.room[b.guardNode]].id;
    eq([b.phase,b.input.flash,b.input.hide,b.input.leave,c.id,c.awake,b.breaker.dark,b.breaker.job.fixedAt],
      ['free',false,-1,false,'listener',true,false,116.5],'return phase '+b.step);
    if(rooms.at(-1)?.[0]!==room)rooms.push([room,b.step,t]);
    if(phases.at(-1)?.[0]!==c.mode)phases.push([c.mode,t,c.direct]);
    if(c.heard===t)heard.push(t);
    if(c.sees)seen.push(t);
    if(b.events.some(e=>e.type==='hunt'))eq([evidence(b,'hunt'),t],['listener',cfg?.[0]]);
    for(const s of b.sounds){
      if(s.what==='fault'){eq(s.job,code);alarms.push(t);}
      if(['sting','hunt starts','scream','catch hit','fault fixed'].includes(s.what))
        cues.push([t,s.what,s.who??s.job,s.after??null]);
    }
    trail.push([t,c.direct,c.at,c.mode,guard]);
    positions.push([b.step,b.guardNode,guard,b.track]);
  }
  function evidence(b,key){return b.events.find(e=>e.type===key)?.who;}
  const near=trail.reduce((a,b)=>a[1]<b[1]?a:b);
  eq(seen,[]);
  if(cfg){
    const [hunt,t,n]=cfg;
    eq([phases.map(([key,t])=>[key,t]),heard[0],heard.length,near[0]],
      [[['patrol',336.25],['hunt',hunt]],hunt,n,t],'first noise');
    eq([evidence(after.at(-1),'caught'),after.at(-1).step],['listener',t*hz]);
    const c=rules.stage.catch;
    eq(cues,[[hunt,'sting','listener',null],[hunt,'hunt starts','listener',null],
      [t,'scream','listener',null],[t,'catch hit','listener',+(c.turn*.5+c.face*c.lunge).toFixed(3)]]);
  }else{
    eq([phases.length,phases[0][0],heard,near[0]], [1,'patrol',[],364.25]);
    close(near[1],9.67436140245142,1e-10,'nearest Listener');
    eq(rooms.map(q=>q[0]),['plant','corridor','antiq','hall','lobby','office']);
    eq(cues,v.mode==='press'?[[410.5,'fault fixed',code,null]]:[]);
  }
  const pace=ref.steps.slice(from).reduce((q,r)=>{q[r[4]]=(q[r[4]]??0)+1;return q;},{});
  if(!cfg)eq(pace.sneak,3188);
  const loud=after.filter(b=>b.recorder.out).map(b=>b.witness.t);
  eq(alarms,loud,'outage alarm requests');
  const heading=ref.frames.flatMap((f,i)=>{
    if(f.k<from||!ref.roots[i])return [];
    const r=v.log[f.i],a=ref.roots[i][2],h=r.head;
    const theta=Math.atan2(h.x-a.x,h.z-a.z)-h.yaw/deg;
    return [[f.k,r.player.room,a.x,a.z,Math.atan2(Math.sin(theta),Math.cos(theta))*deg,
      Math.hypot(h.x-a.x,h.z-a.z)]];
  });
  return {pace,phases,heard,seen,near,rooms,cues,alarm:[loud[0],loud.at(-1),loud.length],
    path:hash(positions),roots:hash(heading),end:heading.at(-1)};
}

// Inspect the actual restart button, and the material of its separate
// lamp. Once the button is fixed, its fromRest field is stale. Always
// measure release with the current fingertip and the fixed rest plane.
export function recorder(v,ref){
  const press=v.mode==='press',setting=modes[v.mode].press;
  const {secs}=map.jobs.find(j=>j.code===code),{boot}=rules.stage;
  eq([secs,dt,XR.fix.in,button.face],[8,.25,.006,[25.4,1.25,36.2]]);
  const paid=press?series(24165,secs/dt):[],P=[],lights=[],counts=[],timers=[],clipped=[];
  const used=ref.touch.filter(q=>q[1]===code).map(q=>q[0]);
  eq(used,press?Array.from({length:475},(_,i)=>24157+i):[],'actual use');
  eq(v.beats.filter(b=>b.input.fix===1).map(b=>b.step),paid,'J11 payment');
  eq(v.beats.filter(b=>b.input.fix===0).map(b=>b.step),
    [6780,6795,6810,6825,6840,6855,6885,6900,6930,6945,6960,6990]);
  for(const b of v.beats){
    if(b.step<=from)continue;
    const {job:j,out}=b.recorder,w=dt*paid.filter(k=>k<=b.step).length,done=w===secs;
    eq([j.idx,j.code,j.brokeAt,j.secs,j.loud,j.prog,j.fixedAt,out,b.jobs],
       [1,code,265.75,secs,false,w,done?410.5:-1,!done,[['J1',116.5],[code,done?410.5:-1]]],
       'rule recorder '+b.step);
    if(b.input.fix===1)eq([b.input.tablet,b.input.flash,b.input.pace],[false,false,'still']);
  }
  for(const r of v.log.slice(720)){
    const k=r.game.steps;
    if(r.phase!=='night')continue;
    const {desk:d}=r,{panel:p,signal,boot:lamp,grips}=d,[cap]=p.parts;
    const w=dt*paid.filter(step=>step<k).length,done=w===secs;
    const alert={code,room:'office',brokeAt:265.75,fixedAt:done?410.5:-1,worked:w,secs,loud:false};
    eq([r.camerasOut,r.alerts[1],r.alerts.length,r.breaker.dark,r.pulses],
      [!done,alert,2,false,4],'recorder alert '+k);
    eq([p.kind,p.real,p.drawn,cap.measured,cap.body,cap.back,p.parts.length,grips.length,p.buttons[0]],
      ['buttons',true,false,true,'recorder_restart@J11',true,1,1,cap],'installed cap '+k);
    eq([grips[0].at,grips[0].value],[cap.face,cap.value],'actual geometry '+k);
    const colour=done?'#30d060':(r.t*2)%1<.5?'#ff2a1a':'#400000';
    eq([signal.code,signal.colour,signal.set],[code,colour,colour],'signal '+k);
    const lit=+(done||w>0&&Math.floor(r.t*boot.blink*2)%2===0);
    eq([lamp.body,lamp.found,lamp.shown,lamp.lit,lamp.strength,lamp.alsoWornBy],
      ['recorder_lamp@J11',true,true,lit,boot.glow*lit,[]],'restart lamp '+k);
    if(k<24121)continue;
    const q=ref.panel[P.length],tip=d.hand.tip,face=cap.face;
    eq([k,r.t,p.use,p.broken,w,alert.fixedAt,p.pressed,p.real],
      [q.k,q.t,q.use,q.broken,q.prog,q.fixedAt,q.pressed,q.real],'panel state '+k);
    close(gap(tip,q.tip),0,2e-7,'current fingertip '+k);
    close(gap(face,q.face),0,2e-7,'cap position '+k);
    close(cap.value,q.value,2e-7,'cap travel '+k);
    const depth=button.face[2]-tip[2],side=Math.hypot(tip[0]-button.face[0],tip[1]-button.face[1]);
    if(!done){
      close(depth,cap.fromRest,2e-7,'press depth '+k);
      close(side,cap.side,2e-7,'lateral offset '+k);
      eq(p.use,side<=XR.fix.press&&depth>=XR.fix.in&&depth<=XR.fix.through,'input threshold '+k);
    }
    if(setting&&k>=24161&&k<=24761){
      close(depth,setting.depth,1e-6,'hold depth '+k);
      close(side,0,1e-6,'hold axis '+k);
    }
    if(!r.game.tablet&&!done){
      const text='Hold the recorder button until the timer ends ('+(secs-w).toFixed(1)+' s)';
      eq(r.game.prompt,text,'timer '+k);
      if(timers.at(-1)?.[1]!==text)timers.push([k,text]);
      if(!r.inside?.every(e=>e.whole))clipped.push(k);
    }
    if(done)eq([p.use,p.pressed,cap.value,r.prompt],[false,-1,0,null],'return spring '+k);
    const row={k,t:r.t,w,depth,side,value:cap.value,lit,colour,ring:cap.ring,pressed:p.pressed};
    P.push(row);
    if(lights.at(-1)?.[1]!==lit)lights.push([k,lit]);
    if(counts.at(-1)?.[1]!==w)counts.push([k,w]);
  }
  eq(P.length,ref.panel.length);
  if(setting){
    eq([P.length,counts.length,timers.length],[64,press?33:1,press?32:1]);
    const before=P[0],release=P.find(q=>q.k===24801);
    eq([release.depth,release.side,release.value],[before.depth,before.side,0]);
    assert(release.depth<0);
    if(press)eq(counts.at(-1),[24641,8]);
  }
  return {checked:P.length,poses:hash(P),first:used[0],last:used.at(-1),uses:used.length,paid,
    lights,counts,timers:timers.length,clipped,marks:P.filter(q=>[24121,24161,24176,24386,24626,24641,24801,24921].includes(q.k))};
}

// The old frame counter can be nonzero even while the camera is dead.
// Verify each new off-screen draw as well as the selected tile, time,
// job sheet, card, XR slab and the eventual release of the X button.
export function board(v){
  const works=v.mode==='press',show=!!modes[v.mode].press;
  const old=at(v,19831).page.feed,updates=[],pressed=[],pages=[];
  const clear='Nothing broken right now.',broken='Cameras (Security office)';
  eq(old.drawn,1);
  const reads=v.beats.filter(b=>b.step>from&&b.input.tablet).map(b=>b.step);
  eq(reads,show?series(24930,8):[]);
  let now=old;
  for(const r of v.log.slice(720)){
    const k=r.game.steps;
    if(r.phase!=='night')continue;
    const up=show&&k>=24922&&k<25043,lower=show&&k===25043,live=works&&up;
    if(r.controls.left.buttons[4])pressed.push(k);
    const {shown,eyes}=r.boardState;
    eq([r.game.tablet,r.tabletState,shown,!!eyes,!!r.page],[up,up||lower,live?0:-1,up||lower,up||lower],
      'tablet switch '+k);
    const feed=r.desk.feed;
    if(live){
      eq([feed.drawn,r.draws.other,feed.across],[now.drawn+1,feed.calls,map.cam_fov],'new camera draw '+k);
      assert(feed.calls>0&&feed.triangles>0);
      updates.push([k,feed.drawn,feed.calls,feed.triangles]);now=feed;
    }else{
      eq(feed,now,'no stale redraw '+k);eq(r.draws.other,0,'unrequested framebuffer '+k);
    }
    if(!up&&!lower)continue;
    const q=r.page,clock=clockText(r.t,rules.night);
    eq([q.feed,r.game.cam,r.player.room,q.onGlove,r.camerasOut],[feed,0,'office',true,!works]);
    eq(q.words,up?{clock,camera:1,cameras:9,name:'Lobby',
      lines:[clock+'    Camera 1 of 9: Lobby',works?clear:'Broken: '+broken],
      sheet:works?clear:'Broken: The cameras drop out (Security office)',
      jobs:works?[]:[{code,words:broken,row:2}],
      noPicture:works?null:['No picture.','The camera server is down.']}:null,'recorder words '+k);
    eq(q.tiles.map(t=>[t.cam,t.number,t.name,t.shown]),map.cams.map((c,i)=>[i,i+1,c.name,live&&i===0]),'tiles '+k);
    assert(q.face.strip&&q.face.tiles&&q.face.picture);
    eq(eyes.map(e=>e.front),[true,true]);
    const bounds=eyes.map(e=>e.worst),whole=bounds.map(e=>e>0&&e<1);
    if(up&&k>24922)eq(whole,[true,true],'raised tablet '+k);
    pages.push({k,t:r.t,lines:q.words?.lines,shown,whole,bounds,drawn:feed.drawn,other:r.draws.other});
  }
  eq(pressed,show?[24922,25043]:[]);
  eq(pages.map(q=>q.k),show?[24922,24982,25042,25043]:[]);
  eq(updates.map(a=>a[0]),works?[24922,24982,25042]:[]);
  return {pressed,reads,pages,old,updates,end:now};
}

// Concatenation is verified in both directions. In particular the lift
// must not be inserted in the tape used for the next leg to Armour.
export async function verify(api,build,base,item){
  const {v,plan:p,visit,observations}=item,mode=v.mode;
  const net=network(v,build),timing=packets(v,p),head=tracking(v),grips=rawGrips(v,p);
  const start=prefix(v,base),ref=await replay(api,p),route=compare(v,p,ref);
  eq(v.log.slice(0,timing.issued).map(r=>r.controls),p.original.rows.slice(0,timing.issued)
    .concat(p.rows.slice(p.original.rows.length,timing.issued)));
  const marks=p.payload.marks.filter(k=>!v.interruption||k<v.interruption.step);
  const roots=bearings(v,{...p,payload:{...p.payload,marks}},ref);
  const path=pursuit(v,ref),hand=recorder(v,ref),feed=board(v);
  const i=at(v,from).i,edit=(i,q)=>({...v,log:change(v.log,i,q)}),first=v.log[i];
  assert.throws(()=>packets(edit(i,{clock:first.clock+1}),p),/clock/);
  assert.throws(()=>rawGrips(edit(i,{raw:first.raw.map(x=>x+.001)}),p),/grip/);
  assert.throws(()=>prefix(edit(i,{prompt:'wrong'}),base),/prefix display/);
  assert.throws(()=>prefix(edit(1,{drawn:{...v.log[1].drawn,end:[0,0,0]}}),base),/title hand pose/);
  assert.throws(()=>prefix(edit(1,{prompt:'wrong'}),base),/title display/);
  assert.throws(()=>prefix(edit(1,{draws:{...v.log[1].draws,other:0}}),base),/title draws/);
  assert.throws(()=>prefix(edit(2,{gloves:'blocks'}),base),/first playable hands/);
  if(v.interruption){
    const x=v.log[v.interruption.i+1];
    assert.throws(()=>packets(edit(x.i??v.interruption.i+1,{catch:{...x.catch,steps:x.catch.steps+1}}),p),/tail/);
    const b=v.beats.at(-1);
    assert.throws(()=>compare({...v,beats:change(v.beats,v.beats.length-1,{rule:b.rule+1})},p,ref),/rule/);
  }
  if(modes[mode].press){
    eq([p.original.rows.length,p.original.timeline.at(-1).k,p.rows.length],[916,24921,921]);
    eq(p.original.rows,p.rows.slice(0,916));
    if(mode==='press'){
      // Check the actual browser controls, not just two plans sharing
      // an initial seed. The tablet experiment must stay off this path.
      const {repaired,onward,start,tape,from:join}=await import('./trolley-third.mjs');
      const next=await repaired(),n=next.rows.length,all=v.log.map(r=>r.controls);
      const prefix=all.slice(0,n),end=v.log[n-1],g=end.game;
      eq([n,hash(prefix),g.steps,end.phase,g.phase,end.result],[916,tape,join,'night','free',null]);
      eq([g.x,g.z,g.yaw*Math.PI/180],start,'Armour hall start pose');
      eq([g.torch,g.tablet,end.camerasOut,end.alerts[1].worked],[false,false,false,8]);
      eq(all.slice(n).map(r=>[r.n,r.left.buttons[4]]),[[1,1],[hz,0],[hz,0],[1,1],[hz,0]]);
      for(const pace of ['walk','run','sneak']){
        const future=onward(next,{pace});
        eq(future.rows.slice(0,n),prefix,pace+' continuation');
        eq(future.timeline.slice(0,n),p.timeline.slice(0,n));
        eq([future.rows[n].n,future.rows[n].left.buttons[4]],[hz,0]);
        assert.throws(()=>onward({...next,rows:all},{pace}),assert.AssertionError);
      }
    }
    const a=at(v,24176),d=a.desk,r=at(v,24982),x=r.page;
    assert.throws(()=>recorder(edit(a.i,{desk:{...d,hand:{...d.hand,tip:d.hand.tip.map(z=>z+.001)}}}),ref),/fingertip/);
    assert.throws(()=>recorder(edit(a.i,{desk:{...d,boot:{...d.boot,lit:1-d.boot.lit}}}),ref),/restart lamp/);
    assert.throws(()=>recorder(edit(a.i,{desk:{...d,signal:{...d.signal,colour:'#000000'}}}),ref),/signal/);
    assert.throws(()=>board(edit(r.i,{page:{...x,tiles:x.tiles.slice(1)}})),/tiles/);
    assert.throws(()=>board(edit(r.i,{page:{...x,words:{...x.words,sheet:''}}})),/recorder words/);
    assert.throws(()=>board(edit(r.i,{desk:{...r.desk,feed:{...x.feed,drawn:x.feed.drawn-1}}})),/camera draw|stale redraw/);
    const a0=v.beats.findIndex(b=>b.step===24165),b=v.beats[a0],j=b.recorder.job;
    assert.throws(()=>recorder({...v,beats:change(v.beats,a0,{recorder:{...b.recorder,job:{...j,prog:j.prog+.25}}})},ref),/rule recorder/);
  }
  return {mode,visit,observations,program:v.program,tape:v.commands,original:p.original.commands,net,timing,
    head,grips,start,route,path,hand,feed,roots:{count:roots.count,hash:roots.hash},
    offline:{body:ref.summary.body,rules:ref.summary.rules}};
}

// Data paired by packet, not by screenshot number. There are different
// counts of old diagnostic redraws. They may never change the guard,
// the patrol, the geometry, the tablet or the contact before the reach.
export function matched(a,b){
  eq(a.mode,'press');assert(['sneak','short'].includes(b.mode));
  const first=at(a,24121).i+1;
  eq(first,858);
  const core=({count,clock,draws,...x})=>[x,draws.canvas+draws.skipped,draws.other];
  const same=v=>v.beats.filter(b=>b.step<24121);
  eq(same(a),same(b),'same approach rules');
  for(let i=2;i<first;i++)eq(core(a.log[i]),core(b.log[i]),'same approach '+i);
  const both=v=>v.shots.filter(s=>s.display&&s.step<=24121);
  for(const photo of both(b)){
    const q=both(a).find(s=>s.step===photo.step);
    assert(q&&q.display.identical&&photo.display.identical);
    eq(photo.frames[0].image,q.frames[0].image,'same stereo approach '+photo.step);
  }
  const tail=[];
  if(b.mode==='short'){
    eq(a.log.length,b.log.length);
    for(const [i,r] of a.log.entries()){
      if(i<first)continue;
      const o=b.log[i];
      for(const key of ['head','rig','t','rule','actors','figures','torch'])eq(r[key],o[key],'same return '+key+' '+i);
      if(r.game.steps>=24801)eq(r.desk.hand,o.desk.hand,'hand withdrawn '+i);
      tail.push([r.game.steps,r.actors,r.head,r.rig]);
    }
  }
  return {mode:b.mode,matched:first,through:24121,beats:same(a).length,other:both(b).map(s=>s.step),
    samePose:tail.length,positions:hash(tail)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [path,...dirs]=process.argv.slice(2);assert(dirs.length&&dirs.length<=order.length);
  const base=await prior(path),build=await candidate(),{api}=await engine();
  try{
    network(base.v,build);
    const plans=await schedules(),results=[],pairs=[];
    let press;
    for(const [i,dir] of dirs.entries()){
      const mode=order[i],item=saved(dir,plans[mode]);
      const q=await verify(api,build,base,item);results.push(q);
      console.log('Verified return',JSON.stringify(q));
      if(!i)press=item;
      if(mode==='short'||mode==='sneak'){
        const check=matched(press.v,item.v);
        if(mode==='short')check.changed=depthPair(item.plan,press.plan);
        pairs.push(check);console.log('Return pair',JSON.stringify(check));
      }
    }
    console.log('Return proof',hash({results,pairs}));
  }finally{build.site.clean();}
}
