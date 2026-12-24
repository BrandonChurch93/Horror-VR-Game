// R659. Check the body, rules, prop and warning actually reported by
// the compiled game against a second play of the same controller inputs.
import assert from 'node:assert/strict';
import {observe} from './valve-glance-check.mjs';
import {play,report} from './relay-replay.mjs';
import {shutter} from './relay-shutter.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,deg=180/Math.PI;
const near=(a,b,d,s)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=d,s+': '+a+' / '+b);
const clean=a=>JSON.parse(JSON.stringify(a));
const at=(v,k)=>v.log.find(q=>q.game.steps===k);
const west=['trolley','shallow','restart'];
const reached=['shallow','restart'];
const red='#ff2a1a',dim='#400000',green='#30d060';
eq([per,hz,rules.dt,XR.fix.in,hz*XR.dark.cut],[15,60,.25,.006,18]);

export function callbacks(v,ref,caseSteps=null){
  const success=caseSteps!==null||['restart','short','locker'].includes(v.mode),last=v.log.at(-1);
  eq([v.beats.length,ref.beats.length],[1,1].map(()=>Math.ceil(last.game.steps/per)));
  let valve=0,restart=0,work=0;
  for(const [i,b] of v.beats.entries()){
    const {t,mode,at,guard,hidden,entering,dist,heard}=b.witness;
    const {step,rule,phase,input,sounds,events,jobs}=b;
    const key=v.mode+' callback '+i;
    eq([step,t],[i*per,i*rules.dt],key);
    const a=clean({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,input,jobs});
    const target=ref.beats[i];
    for(const k of ['fx','fy','fup']){
      if(Object.is(a.input[k],target.input[k]))continue;
      near(a.input[k],target.input[k],3e-11,key+' '+k);a.input[k]=target.input[k];
    }
    eq(a,target,key);
    if(input.fix===0)valve+=rules.dt;
    if(input.fix===1)restart+=rules.dt;
    const fixed=success&&step>=21495,down=step>=16830&&!fixed;
    eq(input.fix===1,success&&step>=21030&&step<=21495,key+' button');
    eq([b.storageOpen,b.awake,b.wet,b.outage],[[0,1],
      step<1800?[]:step<16200?['listener']:step<30600?['statue','listener']:['statue','lamp','listener'],
      step>=3105&&step<7515?[1,5]:[],down],key);
    const active=step<3105?[]:[['J4',step<7515?-1:125.25]];
    if(step>=16830)active.push(['J11',fixed?358.25:-1]);
    if(caseSteps!==null){
      eq(input.fix===2,caseSteps.includes(step),key+' case');
      if(input.fix===2)work+=rules.dt;
    }
    if(step>=31020)active.push(['J7',work===3?caseSteps.at(-1)/hz:-1]);
    eq([jobs,b.progress],[active,active.map(([id])=>[id,id==='J4'?valve:id==='J11'?restart:work])],key);
  }
  eq([valve,restart],[6,success?8:0]);
  if(caseSteps!==null)eq(work,caseSteps.length*rules.dt);
  return {valve,restart,...(caseSteps!==null?{work}:{})};
}

export function poses(v,ref){
  const panels=new Map(ref.panels.map(r=>[r.k,r]));
  let maxDegrees=0,maxDrift=0;
  for(const a of ref.frames){
    const r=v.log[a.i],g=r.game,id=v.mode+' pose '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['yaw','pitch']){
      near(g[k],a[k]*deg,3e-5,id+' '+k);
      maxDegrees=Math.max(maxDegrees,Math.abs(g[k]-a[k]*deg));
    }
    for(const k of ['x','z']){
      near(g[k],a[k],1e-7,id+' '+k);
      maxDrift=Math.max(maxDrift,Math.abs(g[k]-a[k]));
    }
    if(a.k<9436)continue;
    const b=panels.get(a.k),m=r.recorder,j=r.alerts.find(j=>j.code==='J11');
    eq([g.cam,r.water,r.outage,j?.worked??null,j?.fixedAt??null,r.signal.code,r.signal.set],
      [b.cam,[],b.outage,b.work,b.fixed,'J11',b.signal],id);
    if(j)eq([j.brokeAt,j.room,j.secs,j.loud],[280.5,'office',8,false],id);
    if(r.phase!=='night')continue;
    const u=m.parts[0];
    eq([m.real,m.drawn,m.broken,m.pressed,m.use,u.body,u.back],
       [true,false,b.outage,b.pressed,b.use,'recorder_restart@J11',true],id);
    near(u.fromRest??0,b.depth,1e-6,id+' pressure');
    near(u.value,b.travel,1e-6,id+' travel');
    for(const [i,t] of b.tip.entries())near(r.grasp.tip[i],t,1e-6,id+' fingertip '+i);
    // The shrine opens on the very last step before the rules tick.
    // The input still has the grip for that step. The newly entering
    // body has already suppressed the drawing of the outside handle.
    const crossing=ref.plan?.watchShrine&&g.phase==='entering'&&g.hidden===17;
    if(crossing)eq([r.edge,r.bar,r.inner,r.panel],[null,null,null,null],id+' drawing');
    eq([r.pulses,r.last,(crossing?r.cur:r.edge)?.held??false],[a.pulses,a.last,a.cur?.held??false],id+' grip');
  }
  return {maxDegrees,maxDrift};
}

function route(v,ref){
  const {mode:m}=v,end=v.log.at(-1),late=west.includes(m),stayed=m==='open',landed=m==='restart';
  const expected={probe:[7637,127.25],open:[10320,171.75],soft:[10320,171.75],walk:[10230,170.25],
    sprint:[9631,160.5],trolley:[20596,343.25],shallow:[21722,362],restart:[21722,362]};
  eq([end.game.steps,end.t],expected[m]);
  const tail=v.beats.filter(b=>b.step>9436),q=report(ref);
  const events=q.events.filter(x=>x.type!=='aware').map(x=>[x.step,x.type,x.who??x.what??x.job??null]);
  if(m!=='probe'){
    const k=late?17913:9467,r=at(v,k),prev=at(v,k-1);
    eq([prev.controls.left.buttons[1],r.controls.left.buttons[1],r.edge.code,r.edge.mode,r.edge.held,r.pulses],
      [0,+!stayed,'H4','out',!stayed,stayed?3:4],m+' left grip');
    const begin=late?17926:9481;
    eq(tail.filter(b=>b.input.leave).map(b=>b.step),stayed?[]:[begin-1]);
    eq(ref.summary.changes.filter(([k])=>k>9436).map(([k,,s])=>[k,s]),
      stayed?[]:[[begin,'exiting'],[begin+45,'free']]);
    eq([q.result,q.heard],[m==='sprint'||m==='trolley'?'listener':null,
      m==='sprint'?159.75:m==='trolley'?343.25:125.25]);
  }
  const changes=late?[[16200,'wake','statue'],[16830,'break','J11'],[17970,'unhide',null]]:
    stayed||m==='probe'?[]:[[9525,'unhide',null]];
  if(m==='sprint')changes.push([9540,'hunt','listener'],[9630,'caught','listener']);
  if(m==='trolley')changes.push([20325,'bump','N21'],[20325,'hunt','listener'],[20595,'caught','listener']);
  if(landed)changes.push([21495,'fixed','J11']);
  eq(events,changes,m+' events');
  if(late){
    eq([q.oldBody,q.oldRules],['0ac56477222696ee87f1c0558e892844b1c6e19e2631a4814e486cd2a9d6733e',
      '2237c7ecafb479c2cb9634600ef7860177bd47227a73516a491c1865fb2b8c9b']);
    for(const k of [17761,17821]){
      const r=at(v,k);eq([r.game.phase,r.nightClock,r.outage,r.game.tablet],['hidden','2:28 AM',true,true]);
    }
    for(const k of [17925,17926,17940,17955,17970,17971,17972,17985,17986,18165]){
      const r=at(v,k);assert(r);
      eq(r.game.phase,k<17926?'hidden':k<17971?'exiting':'free');
      near(r.veil.cut,k<17926?0:k<17971?1:Math.max(0,1-(k-17970)/18),1e-12,'exit fade '+k);
    }
    eq([at(v,18165).game.pace,at(v,18165).game.phase],['sneak','free']);
    near(at(v,18165).game.z,5.75,1e-7,'end of aisle');
  }
  if(reached.includes(m)){
    eq(q.travel,61.466667);
    const short=at(v,21016),complete=at(v,21496);
    eq([short.recorder.pressed,short.recorder.use,short.outage],[-1,false,true]);
    near(short.recorder.parts[0].fromRest,.005,1e-7,'first touch');
    for(let i=1;i<=32;i++){
      const r=at(v,21016+i*per),u=r.recorder.parts[0];
      eq([r.game.focus,r.game.pace,r.recorder.pressed,r.recorder.use,r.alerts[1].worked],
        [landed&&i===32?null:{kind:'job',i:10},'still',landed?0:-1,landed,landed?i/4:0],m+' hold '+i);
      near(u.fromRest,landed?.008:.005,1e-7,'hold depth');
      near(r.grasp.tip[2],36.2-u.fromRest,1e-7,'tip at measured face');
    }
    eq([at(v,21481).signal.set,complete.signal.set,complete.outage,complete.prompt,
        at(v,21511).signal.set,at(v,21511).recorder.pressed],
       [red,landed?green:dim,!landed,landed?null:'Hold the recorder button until the timer ends (8.0 s)',
        landed?green:red,-1]);
    for(const k of [21601,21602,21661]){
      const r=at(v,k);
      eq([r.game.cam,r.nightClock,r.tabletWords.noPicture===null],[k<21602?0:1,'3:00 AM',landed]);
    }
  }
  return {path:q.body,rules:q.rules,events,heard:q.heard,walk:q.travel,endAt:end.t};
}
export async function replay(v,p,e,expected){
  const stats=observe(v,p,expected),ref=await play(e.api,p),last=v.log.at(-1);
  eq([ref.publicResult,ref.summary.t,ref.summary.steps,ref.frames.length],
    [last.result,last.t,last.game.steps,p.rows.length-2]);
  return {...stats,callbacks:v.beats.length,...callbacks(v,ref),...poses(v,ref),...route(v,ref),shutter:shutter(v)};
}

// Compare outcomes within one renderer. A changed clock origin or number
// of held draws is not a change in player or creature state.
export function pairs(visits){
  const {open,soft,walk,sprint,trolley,shallow,restart}=visits;
  const prefix=v=>v.beats.slice(0,630);
  for(const a of [soft,walk,sprint,trolley,shallow,restart])eq(prefix(a),prefix(open),a.mode+' to cover');
  eq(trolley.beats.slice(0,1252),restart.beats.slice(0,1252));
  eq(shallow.beats.slice(0,1402),restart.beats.slice(0,1402));
  const fixed=v=>v.log.slice(2).map(r=>[r.game.steps,r.game.x,r.game.z,r.game.yaw,r.game.pitch,
    r.game.phase,r.game.pace,r.game.tablet,r.game.cam,r.game.torch,r.actors]);
  eq(fixed(shallow),fixed(restart),'no steering or patrol change from the extra 3 mm');
  const tablet=v=>v.log.filter(r=>r.game.tablet&&r.game.steps>=21542).map(r=>r.tabletWords.noPicture===null);
  eq(tablet(shallow),Array(8).fill(false));eq(tablet(restart),Array(8).fill(true));
  for(const r of [sprint,trolley]){
    eq(r.shots.filter(s=>s.age).map(s=>s.age),[6,22,42,85]);
    eq(r.log.at(-1).caught.black,true);
  }
  return {first:hash(prefix(open)),throughWait:hash(restart.beats.slice(0,1252)),
    before:hash(shallow.beats.slice(0,1402)),movement:hash(fixed(restart))};
}
