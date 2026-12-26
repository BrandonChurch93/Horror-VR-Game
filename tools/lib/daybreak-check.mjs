// R662. Reconstruct the route, including the losing attempts, without
// the browser. Separately account for every real headset read, image,
// game step and report, including the zero-time trigger on the next night.
import assert from 'node:assert/strict';
import {mat4,quat} from 'gl-matrix';
import {Euler,Quaternion} from 'three';
import {order,endAge} from './daybreak-live.mjs';
import {split,packets,dawn,choices} from './daybreak-route.mjs';
import {secure} from './portico-after.mjs';
import {game} from './glass-id.mjs';
import {driver} from './valve-glance-live.mjs';
import {replay as probe} from './portico-check.mjs';
import {callbacks,poses} from './relay-office-check.mjs';
import {play} from './relay-replay.mjs';
import {shutter} from './relay-shutter.mjs';
import {chain} from './tent-xr-check.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {WORDS} from '../../src/game/input.js';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,clean=a=>JSON.parse(JSON.stringify(a)),round=x=>+x.toFixed(6);
const work=[40845,40950].flatMap(first=>Array.from({length:6},(_,i)=>first+per*i));
// No diagnostic redraws inside the office locker on this route. The
// second display at 32221 reuses the 32161 exposure (three-picture cap).
const feeds=[32161,41073,41103],jobs=[['J4',125.25],['J11',358.25],['J7',683.75]];
const old=['9017ac31a8e7e90a30aac8576144909b400c90861005d21930a7f67d12039df4',
  'e17f882d181296b2992a9cad742a6239ba5ccb1bf6307bc3c80880c104bdf734'];
const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
const office=[map.start.x,map.start.y],doors=[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06-4.2];
const black=hz*(rules.stage.catch.turn+rules.stage.catch.face);
eq([per,hz,rules.night,rules.dt,black,XR.words.startAfter*hz],[15,60,720,.25,84,60]);

export function displays(v,p,expected,{seed=1180,count:prefixSize=packets,tape=secure}={}){
  const {log,interruption:hit,first:f,shots}=v;
  eq([v.stop,v.device,v.before,v.errors,v.failed,v.blocked],[null,'Meta Quest 3',{phase:'title',night:0},[],[],[]]);
  const input=[...p.rows,...p.extra],n=p.rows.length;
  eq([v.mode,v.eye,v.iwer,v.commands,v.query,v.program,v.summary,v.script],
    [p.mode,p.eye,driver,hash(input),p.query,p.program,expected,expected.js]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq(hash(p.rows.slice(0,prefixSize)),tape);
  eq([hit.i,hit.step,hit.phase,log.length],[n-1,p.last,p.phase,input.length]);
  eq(shots.map(s=>s.step),p.marks);
  const images=new Map(shots.map(s=>[s.index,s])),keys=new Set();
  eq(images.size,shots.length);
  let elapsed=-hz,count=log[0].count;
  const origin=log[2].clock;
  assert(origin>=hz&&count>0);
  for(const [i,r] of log.entries()){
    const j=i-n,age=p.ages[j],s=images.get(i),at=v.mode+' input '+i;
    const row=input[i],next=i>=log.length-2,ending=i>=n-1;
    eq(r.controls,clean(row),at);elapsed+=row.n;
    if(j<0)eq([p.timeline[i].i,p.timeline[i].k],[i,Math.max(0,elapsed)],at);
    else eq([s.age,elapsed],[age,p.last+age],at);
    const step=next?age-endAge[p.phase]-hz:ending?p.last:Math.max(0,elapsed);
    const asked=next?p.last+step:step;
    const phase=i<2?'title':next||!ending?'night':age>=endAge[p.phase]?'title':p.phase;
    eq([r.i,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.phase],
      [i,origin+elapsed,count,step,asked,asked,phase],at);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light,r.night,r.started],
      ['VR sticks and hands','visible',true,2,2,'quest','right',i<2?0:next?2:1,i<2?0:next?2:1],at);
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.seed],[ticks-Number(ending&&!next),Math.max(0,ticks-1)*rules.dt,
        ending&&!next?hit.result:null,next?seed+1:seed],at+' rules');
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(!ending)eq([r.reports,r.catch],[[],null],at);
    if(!s){count++;continue;}
    eq([s.step,s.clock,s.age,s.label,s.draw.step,s.draw.mode,s.draw.eyes.length],
      [step,r.clock,age,'step-'+step,step,'moving',2],at);
    keys.add(step+(age??0));
    const want=['live'];
    // A late cut would falsely request a head mask from a black frame.
    // Check the cut against the game clock before choosing that layer.
    if(p.homeward&&phase==='caught')eq(r.caught?.black,(age??0)>black,at+' cut');
    const compare=r.night===1&&(phase==='night'||phase==='caught'&&!r.caught.black);
    if(compare){
      want.push('held');
      if(s.draw.board)want.push('bare');
      if(s.draw.drawn){want.push('clear');if(s.draw.board)want.push('noTablet');}
      else {eq(s.head.length,2,at);want.push('pursuer');}
      if(p.parallax&&phase==='night'&&step>split)want.push('scenery','sceneryEnemy');
      if(p.recess?.grip.includes(step)&&phase==='night'){
        eq([p.seed,r.edge.code,r.edge.mode,s.hands,s.draw.drawn,s.edgeWorld.length],[9,'H19','in',2,false,16],at);
        want.push('edgeOnlyOut','glovesOut');
      }
      if(p.recess?.opening.includes(step)&&phase==='night'){
        eq([p.seed,r.player.hidden,r.hide.i,r.veil.dark,s.actor],[9,'H19',18,0,0],at);
        want.push('unlined','unlinedEmpty');
      }
      if(p.homeward?.grip.includes(step)&&phase==='night'){
        eq([p.seed,p.fifth,r.edge.code,r.edge.mode,s.hands,s.draw.drawn,s.edgeWorld.length],
          [9,'H22','H22','in',2,false,16],at);
        want.push('edgeOnlyOut','glovesOut');
      }
      if(p.homeward?.opening.includes(step)&&phase==='night'){
        eq([p.seed,p.fifth,r.player.hidden,r.hide.i,r.veil.dark,s.actor],[9,'H22','H22',21,0,0],at);
        want.push('unlined','unlinedEmpty');
      }
      if(p.latched&&((phase==='night'&&[39452,39540].includes(step))||
          (phase==='caught'&&p.latched.tests.includes(age??0)))){
        eq([v.mode,p.seed,p.fifth,r.player.room,s.actor,s.draw.drawn],
          ['latched',9,'H22','office',0,false],at);
        for(const name of p.latched.probes)want.push(name,name+'Pursuer');
      }
      if(p.wall&&phase==='caught'&&p.wall.tests.includes(age??0)){
        eq([v.mode,p.seed,p.fifth,r.player.room,r.player.hidden,s.actor,s.draw.drawn],
          ['latched',9,'H22','office','H22',0,false],at);
        for(const name of p.wall.probes)want.push(name,name+'Pursuer');
      }
      if(p.jamb?.includes(step)&&phase==='night'){
        eq([s.hands,s.draw.drawn,!!s.draw.board,r.edge.code,r.edge.mode],[2,false,true,'H18','in'],at);
        want.push('bareHands','bareGrip','barePursuer');
      }
      if(p.casket?.includes(step)&&phase==='night'){
        eq([p.seed,p.fourth,s.hands,s.draw.drawn,!!s.draw.board,r.edge.code,r.edge.mode],
          [12,'H17',2,false,true,'H17','in'],at);
        want.push('bareHands','bareGrip','barePursuer');
      }
      if(p.brow?.includes(step)&&phase==='night'){
        eq([p.seed,p.fourth,s.actor,!!s.surface,s.draw.drawn,!!s.draw.board,r.player.hidden,r.torch.on],
          [12,'H17',0,true,false,true,'H17',false],at);
        want.push('room','roomEmpty','brow','browEmpty');
        if(p.fitting?.includes(step)){
          const extra=(p.plinth?s.bands:s.spots).map(t=>t.mode);
          eq(extra,['low','lowEmpty','middle','middleEmpty','high','highEmpty'],at);
          want.push(...extra);
        }
      }
      if(p.valance?.inspect.includes(step)&&phase==='night'){
        eq([p.seed,r.edge.code,r.edge.mode,s.hands,s.draw.drawn,!!s.draw.board,s.rigs.length],
          [9,'H19','in',2,false,true,3],at);
        assert(s.rigs.every(n=>Number.isInteger(n)&&n>0),at);
        want.push('bareCast','bareHands','bareGrip');
      }
      if(p.valance?.panel===step&&phase==='night'){
        eq([p.seed,r.edge.code,r.edge.mode,r.hide.i,s.draw.drawn,s.innerWorld.length],
          [9,'H19','out',18,true,16],at);
        want.push('noInner','noRow','noInnerRow');
      }
      if(p.bezel?.includes(step)&&phase==='night'){
        eq([p.seed,r.edge.code,r.edge.mode,r.hide.i,r.game.phase,s.depth?.shown,s.innerWorld?.length],
          [9,'H19','out',18,'hidden',s.draw.drawn,16],at);
        if(!want.includes('noInner'))want.push('noInner');
        if(s.draw.drawn){
          if(!want.includes('noTablet'))want.push('noTablet');
          want.push('noBoth','oldDry');
        }
        want.push('oldGrip');
      }
      want.push('again');
    }
    // R708 takes diagnostic, zero-step redraws at the doors as well.
    // Require the exact layers for each age; older visits stay live-only.
    const doors=p.sunrise===true&&phase==='dawn';
    if(doors){
      eq([p.seed,p.last,s.draw.drawn,!!s.draw.board],[9,43186,false,false],at);
      want.push('held');
      if((age??0)/hz>rules.stage.dawn.doors*.35)want.push('noBoard','noChain');
      want.push('emptyDoors','again');
    }
    if(!compare||s.draw.drawn)eq(s.head,null);
    eq(s.actor,p.enemy);eq(s.frames.map(a=>a.mode),want,at);
    eq(s.frames[0].draws,r.draws);
    const originals=new Map();
    for(const a of s.frames){
      eq([a.frame,a.draws.error,a.draws.omit,a.draws.skipped,a.gl.length],[count++,0,false,0,2],at);
      assert(a.draws.canvas>0);
      if(a.copy!==null){
        const b=originals.get(a.copy);assert(b&&b.copy===null);eq(a.gl,b.gl,at);
      }
      originals.set(a.mode,a);
    }
    if(compare||doors){
      eq(s.frames[1].gl,s.frames.at(-1).gl,at);
      eq(s.frames.at(-1).copy,s.frames[1].copy??'held',at);
    }
  }
  eq(keys.size,shots.length);
  return {start:origin,packets:log.length,steps:p.last,shots:shots.length,
    frames:shots.reduce((a,s)=>a+s.frames.length,0),end:hit.phase};
}

function path(v,p,ref,continuation){
  const {steps,summary,publicResult:result,beats}=ref,end=v.log.at(-1);
  eq([result,summary.t,summary.steps,ref.frames.length],[end.result,end.t,end.game.steps,p.rows.length-2]);
  eq([hash(steps.slice(0,split)),hash(beats.filter(b=>b.step<split))],old);
  eq([result.jobsFixed,result.jobs,result.faultsAtEnd,result.win,result.reason,result.caughtBy],
    [3,jobs.map(j=>j[0]),[],!p.caught,p.phase,p.caught?map.creatures[p.enemy].id:null]);
  eq([v.log[packets-1].game.steps,v.log[packets-1].nightClock],[split,'5:42 AM']);
  for(const k of [32161,32221]){
    const r=v.log.find(r=>r.game.steps===k);
    eq([r.game.phase,r.game.tablet,r.tabletWords.lines],['hidden',true,
      ['4:28 AM    Camera 2 of 9: Great Hall','Broken: Open case (Antiquities)']]);
  }
  for(const k of feeds.slice(-2)){
    const r=v.log.find(r=>r.game.steps===k);
    eq([r.game.tablet,r.nightClock,r.tabletWords.camera,r.tabletWords.sheet,r.tabletWords.jobs,r.tabletWords.noPicture],
      [true,'5:42 AM',2,'Nothing broken right now.',[],null]);
  }
  if(continuation)return continuation(v,p,ref,jobs);
  let distance=0;
  for(let i=split;i<steps.length;i++){
    const [x,z,,,pace,phase,,torch,tablet,use]=steps[i],[a,b]=steps[i-1],d=Math.hypot(x-a,z-b);
    eq([phase,torch,tablet,!!use],['free',false,false,false]);
    if(pace!=='still')eq(pace,['tomb','near','bull'].includes(p.mode)?'sneak':p.mode);
    assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7);
    distance+=d;
  }
  if(['hold','look'].includes(p.mode))eq(distance,0);
  for(const r of v.log.slice(packets-1)){
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),jobs);
    eq([r.game.torch,r.game.tablet,r.game.phase,r.outage],[false,false,'free',false]);
  }
  const events=ref.events.filter(a=>a.step>split&&a.type!=='aware').map(a=>[a.step,a.type,a.who??null]);
  const near=ref.observed.filter(q=>q.k>split);
  const closest=near[0].who.map(([id],i)=>{
    const q=near.reduce((a,b)=>a.who[i][5]<=b.who[i][5]?a:b);
    return [id,q.k,q.t,q.who[i][5]];
  });
  return {path:summary.body,rules:summary.rules,continuation:p.continuation,distance:round(distance),
    room:end.player.room,at:[end.game.x,end.game.z].map(round),events,closest};
}

export function ending(v,p,{seed=1180,hide=p.watchShrine?'H18':null}={}){
  const {interruption:h,final:f,log}=v,end=log[h.i],at=endAge[h.phase],d=rules.stage.dawn;
  const {win,reason,caughtBy,jobs,jobsFixed,endT}=h.result;
  eq(h,{i:h.i,clock:end.clock,step:end.game.steps,phase:end.phase,t:end.t,result:end.result,catch:end.catch});
  const clock=win?'6:00 AM':clockText(endT,rules.night);
  const line=win?'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.':
    'Night 1: '+map.creatures[p.enemy].name+' caught you at '+clock+', with 3 of 3 faults fixed.';
  const saved={night:1,seed,win,reason,caughtBy,endT,clock,jobs,jobsFixed,order:v.first.order,shut:v.first.hides.shut,line};
  const words='6 AM. The chain drops from the front doors.';
  const title=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  const before=log[h.i-1];
  eq([before.phase,before.game.steps,before.result,before.reports,end.controls.n],['night',p.last-1,null,[],1]);
  const links=[],panels=[];
  if(win){
    eq([p.last,before.nightClock,endT],[dawn,'5:59 AM',rules.night-rules.dt]);
    links.push(chain(before,0));
  }
  for(const r of log.slice(h.i,-2)){
    const age=r.clock-h.clock,home=age>=at,close=win&&!home&&age/hz>d.doors*.35;
    const label=p.mode+' at '+age;
    eq([r.game,r.t,r.nightClock,r.result,r.reports,r.player,r.actors,r.alerts,r.isTitle,r.prompt],
      [end.game,endT,clock,h.result,[saved],end.player,end.actors,end.alerts,home,null],label);
    eq([r.summaryLine,r.screen,r.title,r.closing],[home?line:'',home?'title':close?'words':null,
      home?title:close?[words]:[],close?words:''],label);
    if(!home&&!win){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.black,r.caught.since],
        [age,p.enemy,caughtBy,age>black,+(age/hz).toFixed(3)],label);
    }else{
      eq([r.catch,r.caught],[null,null],label);
      // At the case the head is still turned. Body.place subtracts the
      // local head yaw from the requested world look, not from the pitch.
      const [x,y,z,w]=r.controls.head.slice(3);
      let yaw=Math.atan2(2*(x*z+y*w),1-2*(x*x+y*y))*180/Math.PI;
      if(p.homeward){
        // R702 keeps the over-shoulder look through the report. Replay
        // the XRFrame Float32 transform before extracting the Euler yaw;
        // using the raw quaternion skips two of the headset roundings.
        const m=mat4.fromRotationTranslation(mat4.create(),[x,y,z,w],r.controls.head);
        const q=mat4.getRotation(quat.create(),m);
        yaw=new Euler().setFromQuaternion(new Quaternion(...quat.normalize(q,q)),'YXZ').y*180/Math.PI;
      }
      eq([r.rig.x,r.rig.z,r.rig.yaw,r.fit.body.look].map(round),
         [...(home?office:doors),180-yaw,180].map(round),label);
      assert(Math.abs(Math.abs(r.head.yaw)-180)<1e-5,label+' world look');
    }
    if(win){
      // Going directly from H18 to the doors resets hideEye and the
      // rig height. Even a tiny lift change holds the entire first frame
      // black (R250). A dawn outside and the title still fade immediately.
      const reset=hide!==null&&age===0;
      if(reset){
        eq([before.game.phase,before.player.hidden,before.fit.body.hideEye,
            r.fit.body.hideEye,r.fit.body.lift],['hidden',hide,1.62,null,0]);
        assert(before.fit.body.lift!==r.fit.body.lift);
      }
      const cut=reset?1:age===0||age===at?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
      const fade=home?0:.85*Math.min(1,Math.max(0,(age/hz-d.doors)/.6));
      eq([r.veil.cut,r.veil.dark].map(round),[cut,Math.max(fade,cut)].map(round),label);
      links.push(chain(r,home?0:age));
    }
    panels.push([age,r.phase,r.screen,round(r.veil.dark)]);
  }
  const [show,wait,press,release]=log.slice(-4);
  eq([show.phase,show.titleSteps,wait.clock-show.clock,wait.phase,wait.titleSteps,wait.veil.dark],
    ['title',1,hz,'title',hz+1,0]);
  eq([wait,press,release].map(r=>[r.phase,r.controls.left.buttons[0],r.controls.n,r.game.steps,r.clock-wait.clock]),
    [['title',0,hz,p.last,0],['night',1,0,0,0],['night',0,15,15,15]]);
  for(const r of [press,release]){
    eq([r.player.room,r.reports,r.game.phase,r.result,r.alerts,r.catch,r.caught,r.isTitle,r.game.tablet],
      ['office',[saved],'free',null,[],null,null,false,false]);
    eq([r.game.x,r.game.z].map(round),office.map(round));
  }
  eq([f.phase,f.step,f.t,f.result,f.player,f.creatures,f.seed,f.night,f.brain,f.faults],
    ['night',1,0,null,release.player,release.actors,seed+1,2,null,[]]);
  eq(v.nextBeats.map(b=>[b.step,b.witness.t,b.jobs]),[[0,0,[]]]);
  return {endT,clock,caughtBy,line,panels,links:links.map(q=>[q.age,q.first,q.lock]),next:[f.night,f.seed,release.game.steps]};
}

export async function replay(v,p,e,expected){
  eq([expected.game,v.mode],[game,p.mode]);
  if(v.mode==='probe')return probe(v,p,e,expected);
  return verifyNight(v,p,e,expected);
}

// R663 reuses the full night checks after pinning its own two builds.
// Keep replay() itself locked to the R662 game and its recorder probe.
export async function verifyNight(v,p,e,expected){
  return verifyVisit(v,p,e,expected,null);
}

// Retain the full common prefix, displays, dual replay, ending and
// restart checks. A hiding route must prove its own post-repair steps
// instead of satisfying the old "free, no grip through dawn" invariant.
export async function verifyVisit(v,p,e,expected,continuation){
  eq([v.mode,p.daybreak,v.summary],[p.mode,true,expected]);
  const stats=displays(v,p,expected),ref=await play(e.api,p);
  const one={...v,log:v.log.slice(0,p.rows.length),shots:v.shots.filter(s=>s.age===undefined)};
  return {...stats,callbacks:v.beats.length,...callbacks(one,ref,work),...poses(one,ref),...path(one,p,ref,continuation),
    shutter:shutter(one,false,feeds),...ending(v,p)};
}

// The first 1,212 reads and all three shared moving images must agree
// across separate full-length hardware visits before comparing any ending.
export function pairs(visits){
  eq(Object.keys(visits),order);
  const reference=visits.hold;
  const prefix=v=>v.log.slice(0,packets).map(r=>[r.controls,r.game,r.t,r.player,r.actors,r.alerts,r.rig,
    r.veil,r.grasp,r.recorder,r.signal,r.tabletWords,r.nightClock,r.prompt,r.pulses]);
  const frames=v=>v.shots.filter(s=>s.step>=41073&&s.step<=split).map(s=>[s.step,s.frames[0].rgb]);
  const state=hash(prefix(reference)),rgb=frames(reference);
  eq(rgb.map(q=>q[0]),[41073,41103,split]);
  const beats=v=>hash(v.beats.filter(b=>b.step<split));
  for(const m of choices){
    const v=visits[m];
    eq([hash(prefix(v)),beats(v),v.cameras,frames(v)],[state,beats(reference),reference.cameras,rgb],m);
  }
  return {state,rgb:hash(rgb),beats:beats(reference),feeds:hash(reference.cameras),size:packets,visits:choices.length};
}
