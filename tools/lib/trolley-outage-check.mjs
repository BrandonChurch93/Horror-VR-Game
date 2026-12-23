// R607. Read the original H7 live tape, then measure each extension
// against a new run of the full controller and installed breaker.
// node tools/lib/trolley-outage-check.mjs GAP NOW [LATER [NOW_OFF [LATER_OFF]]]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hz,per,dt,rules,hash,map,sim,world} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {bearings} from './trolley-pass-check.mjs';
import {saved as earlier} from './trolley-stride-live.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {reference,status} from './trolley-stride-replay.mjs';
import {plan as initial,followGap} from './trolley-gap.mjs';
import {page as clearPage} from './trolley-gap-check.mjs';
import {tape,from,fault,inner} from './trolley-next.mjs';
import {saved,schedules,repeated} from './trolley-outage-live.mjs';
import {clockText} from '../../src/game/session.js';

const eq=assert.deepStrictEqual,deg=180/Math.PI,ids=['statue','lamp','listener'];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const change=(a,i,b)=>a.map((x,j)=>j===i?{...x,...b}:x);
export const order=['now','later','nowOff','laterOff'];

// A display interval may straddle contact. The last body clock stops
// but the rest of that same interval already belongs to the lunge.
export function packets(v,p){
  const {interruption:hit,log,first:f}=v,{after,rows,timeline,payload:{marks}}=p;
  const skip=new Set(repeated(p)),last=hit?.i??rows.length-1,origin=log[2].clock;
  const c=rules.stage.catch,dark=Math.round((c.turn+c.face)*hz),title=dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title],[60,15,.25,84,180]);
  eq([v.stop,v.device,v.before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},p.mode==='now']);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const extra=[],seen=[],totals={canvas:0,skipped:0,other:0};
  if(hit){
    const r=log[last];
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock-origin,timeline[last].k,hit.catch.steps,hit.t,hit.phase,hit.result.caughtBy],
       [15976,16021,16021,45,266.25,'caught','lamp'],'interruption');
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
      const a=p.labels,read=p.shown.length>0;
      const page=step>=a.tabletUp&&step<a.tabletDown||read&&step>=a.shown0&&step<a.unshown0;
      const lowering=step===a.tabletDown||read&&step===a.unshown0;
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4),page,!end&&(page||lowering)],id+' buttons');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    // After an interruption these are new, fully drawn catch packets,
    // not the idle inputs which occupied these indices on the old plan.
    draw(r.draws,!end&&skip.has(i),id);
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
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&hit?'hidden':null],id);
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
  eq(orders,[[4800,80,8,false],[5910,98.5,-1,true],[7800,130,6,false],...(hit?[]:[[19980,333,-1,true]])]);
  if(hit)for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  eq(credits,status(ref).payments);
  return {steps:s.steps,rules:beats.length,through:s.t,callbacks:hash(beats),jobs:hash(states),
    events,uses,orders,changes:s.changes,clipped,max,seen,hunted,credits};
}

// Accept different headset start times and counts of frozen observations.
// Extra frozen observations in the older visit affected the feed throttle
// at the previous (working) tablet. Account for each update, not just its
// visible result. The first 501 controls, poses and rules must match.
export function prefix(v,prior){
  const {v:old,visit}=prior;
  eq(visit,'c0867d577da0db8e8643f922a237e78872390b4d4ff7a2c634f524600eefac1b');
  eq([old.mode,old.commands,old.log.length,old.log.at(-1).game.steps],['gap',tape,501,from]);
  eq([v.summary,v.query,v.first,v.before,v.script],[old.summary,old.query,old.first,old.before,old.script]);
  const n=old.beats.length;
  eq(v.beats.slice(0,n).map(({recorder,...b})=>b),old.beats);
  const core=({clock,count,draws,camerasOut,...a})=>a;
  const refresh=[],feed=rules.stage.feed;
  eq(feed.pictures,3);
  for(const [i,b] of old.log.entries()){
    const r=v.log[i];
    eq(r.controls,b.controls,'prefix controls '+i);
    eq(r.clock-v.log[2].clock,b.clock-old.log[2].clock);
    if(!i){
      for(const t of [b,r]){
        eq([t.phase,t.game.steps,t.pulses,t.drawn.drawn],['title',0,0,t.gloves]);
        assert(['blocks','gloves'].includes(t.gloves));eq(t.draws.canvas,t.gloves==='blocks'?64:62);
      }
      continue;
    }
    const x=core(b);
    let due=b.draws.other;
    if(i>=493&&i<=496){
      const j=i-493,f=b.page.feed,first=old.log[493],base=v.log[493];
      eq([b.game.steps,b.count-first.count,r.count-base.count],
        [[8008,8068,8128,8129][j],4*j,j]);
      eq([f.drawn,b.draws.other],[Math.min(j+1,3),j<3?f.calls:0]);
      eq(f.calls,31);eq(f.triangles,44016);
      if(j===1||j===2){
        assert(b.count-first.count>=feed.pictures&&r.count-base.count<feed.pictures);
        due=0;
      }
      x.page={...b.page,feed:{...f,drawn:1}};
      refresh.push([b.game.steps,f.drawn,r.page.feed.drawn,b.draws.other,r.draws.other]);
    }
    eq(core(r),x,'prefix display '+i);
    eq([r.draws.canvas+r.draws.skipped,r.draws.other],[b.draws.canvas+b.draws.skipped,due],'prefix draws '+i);
  }
  const shared=x=>x.shots.find(q=>q.label==='step-'+from);
  const a=shared(v),b=shared(old);
  eq([a.display.identical,b.display.identical],[true,true]);
  eq(a.display.gl,b.display.gl);eq(a.frames.map(q=>q.image),b.frames.map(q=>q.image),'prefix image');
  const page=clearPage({...v,log:v.log.slice(0,501),beats:v.beats.slice(0,n)},prior.plan);
  return {visit,packets:501,steps:from,rules:n,rgb:a.frames[0].image.rgb,pressed:page.pressed,refresh};
}

// The cameras fail on a rule tick. While the recorder is broken, a
// raised tablet has words and a physical face but draws no new feed.
// The frozen feed counters contain the last successful Lobby draw.
export function recorder(v){
  const on=v.mode==='later'||v.mode==='now',hit=v.mode==='now';
  const pressed=[],readings=[],pictures=[],noPicture=['No picture.','The camera server is down.'];
  const first=v.beats.find(b=>b.step===fault.step),j=first.recorder.job;
  const entry=map.jobs.find(o=>o.code===fault.job);
  eq([entry.place,entry.secs,entry.what],['Security office',8,'The cameras drop out']);
  eq([j.idx,j.code,j.secs,j.loud,j.brokeAt,j.fixedAt,j.prog],[1,'J11',8,false,265.75,-1,0],'recorder failure');
  eq(v.beats.flatMap(b=>b.events.filter(e=>e.type==='break'&&e.job===fault.job)
    .map(e=>[b.step,b.witness.t,e.walk])),[[15945,265.75,+j.walk.toFixed(1)]]);
  for(const b of v.beats){
    const out=b.step>=fault.step;
    eq(b.recorder,out?{out,job:j}:{out},'recorder state '+b.step);
    if(b.step>from&&b.input.tablet)readings.push(b.step);
    if(b.step>from)eq([b.breaker.dark,b.breaker.job.fixedAt,b.input.flash],[false,116.5,false]);
  }
  const old=at(v,8129).page.feed;
  for(const [i,r] of v.log.entries()){
    if(i>=2)eq(r.camerasOut,r.t>=fault.t,'camera signal '+i);
    if(i<=500)continue;
    const k=r.game.steps;
    if(r.controls.left.buttons[4])pressed.push(k);
    eq([!!r.page,!!r.boardState.eyes,r.boardState.shown],[r.tabletState,r.tabletState,-1],'camera selection '+k);
    if(!r.page)continue;
    const {words,tiles,face,feed,onGlove}=r.page,eyes=r.boardState.eyes;
    const clock=clockText(r.t,rules.night),line='Cameras (Security office)';
    eq([r.phase,r.player.hidden,r.game.cam,onGlove,r.camerasOut],['night','H7',0,true,true]);
    eq(words,r.game.tablet?{clock,camera:1,cameras:9,name:'Lobby',sheet:'Broken: '+entry.what+' ('+entry.place+')',
      lines:[clock+'    Camera 1 of 9: Lobby','Broken: '+line],jobs:[{code:'J11',words:line,row:2}],noPicture}:null,'outage words '+k);
    eq(tiles.map(t=>[t.cam,t.number,t.name,t.shown]),map.cams.map((c,i)=>[i,i+1,c.name,false]),'outage tiles '+k);
    eq(feed,old,'no new feed '+k);
    assert(face.strip&&face.tiles);eq(eyes.map(e=>e.front),[true,true]);
    const whole=eyes.map(e=>e.worst>0&&e.worst<=1);
    if(k===19831||k===19890)eq(whole,[true,true],'raised card');
    pictures.push({k,t:r.t,lines:words?.lines??null,noPicture:words?.noPicture??null,
      bounds:eyes.map(e=>e.worst),whole,shown:r.boardState.shown,feed:feed.drawn,prompt:r.prompt});
  }
  eq(pressed,hit?[15961]:on?[19771,19891]:[]);
  eq(pictures.map(q=>q.k),hit?[15961]:on?[19771,19831,19890,19891]:[]);
  eq(readings,hit?[15975]:on?Array.from({length:8},(_,j)=>19785+per*j):[]);
  const alarms=v.log.filter(r=>r.camerasOut);assert(alarms.length);
  return {fault,job:j,firstDisplay:alarms[0].game.steps,pressed,readings,pictures,frozen:old};
}

// Visibility to the AI is distinct from the two camera projections.
// The search tests the actor's previous location and the H7 nav node.
// Only the body (not the node) moves during the first part of leaving.
export function danger(v){
  const id=sim.hides[6].node,point=[world.X[id],world.Y[id]],radius=rules.lamp.seeTablet;
  // Navigation table positions use Float32, not rounded room-plan values.
  eq([id,point,radius],[679,[53.65,3.95].map(Math.fround),14]);
  const lamps=[],watched=[],effects=[],alarms=[],music=[],moving=[],guard=[53.6,1.5];
  for(const [i,b] of v.beats.entries()){
    if(b.step<=from)continue;
    const {t,hidden}=b.witness,actor=b.track[1],before=v.beats[i-1].track[1];
    watched.push([b.step,b.witness.guard,b.track,hidden,b.guardNode]);
    for(const s of b.sounds){
      if(s.what==='music'&&s.near.some(q=>q.who==='lamp'))music.push(t);
      if(s.what==='fault'){eq(s.job,'J11');alarms.push(t);}
      if(['sting','hunt starts','scream','catch hit','fault fixed'].includes(s.what))effects.push([t,s.what,s.who??s.job,s.after??null]);
    }
    if(hidden!==6)continue;
    eq(b.guardNode,id,'H7 node');
    if(b.phase==='exiting')moving.push([b.step,b.witness.guard,b.guardNode]);
    else eq([b.phase,b.witness.guard],['hidden',guard]);
    const distance=gap(before.at,point),after=gap(actor.at,point);
    close(distance,before.direct,1e-8,'lamp distance');close(after,actor.direct,1e-8,'lamp end');
    const up=!!b.input.tablet,clear=sim.los(before.node,id);
    const found=b.events.some(e=>e.type==='found'&&e.who==='lamp'&&e.hide==='H7');
    eq(found,up&&clear&&distance<=radius&&before.knows<0,'tablet detection '+b.step);
    if(found)eq([actor.knows,b.events.map(e=>e.type)],[6,['found','hunt','caught']]);
    lamps.push({t,step:b.step,up,clear,found,distance,after,body:gap(before.at,b.witness.guard),path:before.path});
  }
  const raised=lamps.filter(a=>a.up),nearest=rows=>rows.reduce((a,b)=>!a||b.distance<a.distance?b:a,null);
  const caught=v.mode==='now';
  eq(lamps.filter(a=>a.found).map(a=>a.step),caught?[15975]:[]);
  eq([raised.length,moving.length],[caught?1:v.mode==='later'?8:0,caught?0:2]);
  const spans=[];
  for(const t of music){
    const end=spans.at(-1);
    if(end&&end[1]+dt===t)end[1]=t;else spans.push([t,t]);
  }
  const first=lamps.find(a=>a.step===15975);
  eq(alarms,Array.from({length:1+(v.beats.at(-1).witness.t-fault.t)/dt},(_,i)=>fault.t+i*dt));
  return {id,point,radius,guard,after:lamps.length,nearest:nearest(lamps),first,closest:nearest(raised),moving,
    alarm:[alarms[0],alarms.at(-1),alarms.length],requests:spans,effects,track:hash(watched),exposure:hash(lamps),raised};
}

// Verify the grip and measured motion in world space independently of
// the visual edge. A request, a rule change and a picture are different.
export function exit(v,p,ref){
  const hit=v.mode==='now',L=p.labels,rows=[],phase=[],prompts=[];
  const changes=ref.summary.changes.filter(([k])=>k>from);
  eq(changes,hit?[]:[[19981,333,'exiting'],[20026,333.75,'free']]);
  const pulses=ref.summary.uses.filter(([k])=>k>from);
  // The held input spans five steps. It is consumed on the first,
  // not the last (when the next display is recorded).
  eq(pulses,hit?[]:[[19976,'hidden']]);
  for(const r of v.log.slice(501)){
    const {game:g,cur:c}=r,k=g.steps;
    if(r.phase!=='night')continue;
    eq([g.torch,r.player.room,r.pulses],[false,'plant',k<19980?3:4],'H7 exit request '+k);
    if(phase.at(-1)?.[1]!==g.phase)phase.push([k,g.phase]);
    if(prompts.at(-1)?.[1]!==r.prompt)prompts.push([k,r.prompt]);
    if(k<L.reachInner||k>19980)continue;
    eq([c.mode,c.kind,c.code,c.need,c.rest],['out','soft','H7',inner.need,inner.rest]);
    close(gap(c.way,inner.way),0,1e-14,'opening direction');
    const d=r.hand.reduce((s,x,i)=>s+(x-inner.rest[i])*inner.way[i],0);
    eq([r.controls.left.buttons[1],c.held,c.spent],[+(k>=L.takeInner),k>=L.takeInner,k===19980],'H7 fresh grip');
    const travel=c.held?Math.max(0,Math.min(c.need,d)):0;
    close(c.d,travel,2e-7,'edge motion');
    rows.push({k,held:c.held,d,travel:c.d,request:r.pulses,spent:c.spent});
  }
  if(hit)eq(rows,[]);
  else{
    eq(rows.map(q=>q.k),[19950,19955,19960,19965,19970,19975,19980]);
    assert(rows.at(-2).d<inner.need&&rows.at(-1).d>=inner.need);
    eq(phase.slice(1),[[19985,'exiting'],[20030,'free']]);
    const r=v.log.at(-1);
    eq([r.game.steps,r.phase,r.t,r.game.phase,r.player.hidden,r.game.tablet,r.result],[20170,'night',336,'free',null,false,null]);
  }
  return {changes,rows,phase,prompts,pulses};
}

export async function verify(api,build,prior,item){
  const {v,plan:p,visit,observations}=item;
  const net=network(v,build),timing=packets(v,p),head=tracking(v),grips=rawGrips(v,p);
  const start=prefix(v,prior),ref=await reference(api,p,followGap),route=compare(v,p,ref);
  const marks=p.payload.marks.filter(k=>!v.interruption||k<v.interruption.step);
  const roots=bearings(v,{...p,payload:{...p.payload,marks}},ref);
  // The original bearings reference was the trolley, not the boilers.
  for(const m of roots.marks){delete m.fromSpot;m.fromBoilers=gap(m.location,[53.6,1.5]);}
  const board=recorder(v),lamp=danger(v),hand=exit(v,p,ref);
  const i=at(v,from).i,edit=(i,q)=>({...v,log:change(v.log,i,q)}),beat=(j,q)=>({...v,beats:change(v.beats,j,q)});
  assert.throws(()=>packets(edit(i,{clock:v.log[i].clock+1}),p),/clock/);
  assert.throws(()=>rawGrips(edit(i,{raw:v.log[i].raw.map(x=>x+.001)}),p),/grip/);
  assert.throws(()=>prefix(edit(i,{prompt:'wrong'}),prior),/prefix display/);
  const f=v.beats.findIndex(b=>b.step===fault.step),b=v.beats[f];
  assert.throws(()=>recorder(beat(f,{recorder:{...b.recorder,out:false}})),/recorder state/);
  assert.throws(()=>danger(beat(f,{guardNode:b.guardNode+1})),/H7 node/);
  const a=at(v,board.firstDisplay);
  assert.throws(()=>recorder(edit(a.i,{camerasOut:false})),/camera signal/);
  if(board.pictures.length){
    const z=at(v,board.pictures[0].k),x=z.page;
    assert.throws(()=>recorder(edit(z.i,{page:{...x,words:{...x.words,noPicture:null}}})),/outage words/);
    assert.throws(()=>recorder(edit(z.i,{page:{...x,feed:{...x.feed,drawn:x.feed.drawn+1}}})),/no new feed/);
  }
  if(!v.interruption){
    const k=at(v,19980).i;
    assert.throws(()=>exit(edit(k,{pulses:3}),p,ref),/H7 exit request/);
  }
  return {mode:v.mode,visit,observations,program:v.program,tape:v.commands,net,timing,head,grips,start,route,
    board,lamp,hand,roots,offline:{body:ref.summary.body,rules:ref.summary.rules}};
}

// In each pair change only X. In the early visit the second press
// exists on the plan but was never played because the night ended.
export function pair(a,b){
  const hit=a.v.mode==='now',limit=a.v.interruption?.i??a.v.log.length-1,changes=[];
  eq(a.plan.timeline,b.plan.timeline);
  for(const [i,r] of a.plan.rows.entries()){
    const q=structuredClone(r);
    if(i>500&&q.left.buttons[4]){changes.push([i,a.plan.timeline[i].k]);q.left.buttons[4]=0;}
    eq(q,b.plan.rows[i],'only X '+i);
  }
  eq(changes.map(q=>q[1]),hit?[15961,16081]:[19771,19891]);
  const first=changes[0][0];
  const before=v=>v.log.slice(2,first).map(({count,clock,draws,...r})=>r);
  const beats=v=>v.beats.filter(b=>b.step<changes[0][1]);
  eq(before(a.v),before(b.v),'same play until X');
  eq(beats(a.v),beats(b.v),'same rules until X');
  const soFar=beats(a.v);
  return {planned:changes,issued:changes.filter(([i])=>i<=limit),last:a.v.log[first-1].game.steps,
    packets:first,rules:soFar.length,hash:hash(soFar)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,...dirs]=process.argv.slice(2);assert(dirs.length>0&&dirs.length<=4);
  const prior=earlier(base,await initial()),build=await candidate(),{api}=await engine();
  try{
    network(prior.v,build);const plans=await schedules(),items={},results=[];
    for(const [i,dir] of dirs.entries()){
      const mode=order[i],item=items[mode]=saved(dir,plans[mode]);
      const q=await verify(api,build,prior,item);results.push(q);
      console.log('Verified outage',JSON.stringify(q));
    }
    const pairs=[];
    if(items.nowOff)pairs.push(pair(items.now,items.nowOff));
    if(items.laterOff){
      pairs.push(pair(items.later,items.laterOff));
      const [now,later,off,last]=results;
      eq([later.lamp.track,off.lamp.track],[last.lamp.track,last.lamp.track]);
      for(const k of ['rows','changes','pulses'])eq([later.hand[k],off.hand[k]],[last.hand[k],last.hand[k]]);
      eq([off.offline.body,off.offline.rules],[last.offline.body,last.offline.rules]);
      eq(now.lamp.first.distance,off.lamp.first.distance);
      console.log('Matched controls',JSON.stringify(pairs));
    }
    console.log('Outage proof',hash({results,pairs}));
  }finally{build.site.clean();}
}
