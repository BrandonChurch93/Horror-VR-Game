// R560–561. Verify a whole filmed-input visit before comparing outcomes.
// The browser was driven by the tape, NOT by the replay or its answers.
// node tools/lib/tree-xr-valve-check.mjs ten DIR [short DIR now DIR]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {mat4,quat} from 'gl-matrix';
import {engine} from './dock-throw-replay.mjs';
import {controls,gesture,row} from './tree-xr-check.mjs';
import {device,rawGrips} from './tree-xr-device.mjs';
import {apparatus,findings} from './tree-xr-pipe.mjs';
import {load,network,candidate} from './tree-xr-valve-live.mjs';
import {hash,hz,per,rules,map} from './listener-walk.mjs';
import {examine} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,clean=v=>JSON.parse(JSON.stringify(v));
const job=map.jobs.find(j=>j.code==='J4'),wet=[1,5],rooms=wet.map(i=>map.rooms[i].id);
eq([job.secs,job.loud,rooms,hz,per,rules.dt],[6,true,['storage','corridor'],60,15,.25]);
const near=(a,b,tol,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,id+': '+a+' / '+b);
const deg=180/Math.PI;
const fields=(a,keys)=>keys.map(k=>a[k]);
// IWER makes a Float32 viewer matrix, extracts its quaternion and
// normalizes that result. The game's YXZ reader then takes asin(2*x*w)
// on this pitch-only path. The input replay uses atan2 directly.
function checkPitch(head,body,observed,id){
  const q=head.slice(3);
  eq(q.slice(1,3),[0,0]);
  near(body,2*Math.atan2(q[0],q[3]),1e-14,id+' replay pitch');
  const m=mat4.fromRotationTranslation(mat4.create(),q,head);
  const view=mat4.getRotation(quat.create(),m);quat.normalize(view,view);
  near(observed,Math.asin(2*view[0]*view[3])*deg,2e-14,id+' viewer pitch');
}
// Independent R559 predictions. These are rules times, not video clocks.
const expected={now:[5.5,-1,121.25,'fix'],short:[6,129.25,130.5,'idle'],ten:[6,131.75,154.75,null]};

function callbacks(v,ref){
  eq(v.beats.length,ref.beats.length);
  eq(v.beats.length,Math.ceil(ref.summary.steps/per));
  let earned=0,fixed=-1;
  const work=[],events=[];
  for(const [i,b] of v.beats.entries()){
    const {t,mode,at,guard,hidden,entering,dist,heard}=b.witness;
    const {step,rule,phase,input,sounds,events:told,jobs}=b;
    const id='rules '+i;
    eq([step,t],[i*per,i*rules.dt],id);
    const actual=clean({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events:told,sounds,input,jobs});
    const target=ref.beats[i];
    // Same three beam-component bounds as R553. Check all other fields
    // exactly, including the heard position, guard, sound events and use.
    for(const k of ['fx','fy','fup']){
      if(Object.is(actual.input[k],target.input[k]))continue;
      near(actual.input[k],target.input[k],3e-11,id+' '+k);
      actual.input[k]=target.input[k];
    }
    eq(actual,target,id);
    for(const e of told)events.push({step,t,...e});
    for(const e of sounds.filter(s=>s.what==='fixing')){
      eq([e.job,fixed],['J4',-1],id);
      earned+=rules.dt;work.push(t);
    }
    if(earned===job.secs&&fixed<0)fixed=t;
    const begun=t>=26;
    eq([jobs,b.progress,b.wet],[begun?[['J4',fixed]]:[],begun?[['J4',earned]]:[],begun&&fixed<0?wet:[]],id);
  }
  eq(events,ref.events);
  eq(work,Array.from({length:earned/rules.dt},(_,i)=>116+ref.plan.seconds+i*rules.dt));
  eq(v.beats.filter(b=>b.input.fix===0).map(b=>b.witness.t),work);
  eq(events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),fixed<0?[]:[['J4',fixed]]);
  return {count:v.beats.length,digest:hash(v.beats),earned,fixed,work,events};
}

// The Listener only catches a guard in the open if both distance tests
// and the hearing test pass together. Check the rules clock, not the
// renderer clock, the age of the tablet view or apparent screen size.
// `guard` is the moving body's position and the Listener is interpolated
// on the graph; neither is a picture of surface-to-surface contact.
export function hearing(v,p){
  const {touch,memory}=rules.listener;
  eq([touch,memory],[.8,2.5]);
  const take=row(v,p,'take-rim'),samples=[];
  for(const b of v.beats){
    if(b.step<take.game.steps)continue;
    const {t,mode,heard,at,guard,dist,hidden,entering}=b.witness;
    eq([hidden,entering>0,b.phase,b.awake.includes('listener')],[-1,false,'free',true]);
    eq(guard,[take.game.x,take.game.z]);
    const direct=Math.hypot(at[0]-guard[0],at[1]-guard[1]);
    const age=t-heard,active=['chase','goto','search','hunt','open'].includes(mode);
    const inReach=direct<=touch&&dist<=touch+1.2,fresh=active&&age<=memory;
    const caught=b.events.some(e=>e.type==='caught'&&e.who==='listener');
    eq(caught,inReach&&fresh,p.mode+' contact at '+t);
    samples.push({t,mode,heard,age,direct,route:dist,inReach,fresh,caught});
  }
  const inside=samples.filter(q=>q.inReach),first=inside[0];
  assert(first);
  const nearest=samples.reduce((a,b)=>a.direct<=b.direct?a:b);
  const lastFresh=samples.findLast(q=>q.t<=first.t&&q.fresh);
  if(p.mode==='ten'){
    eq([lastFresh.t,lastFresh.age,first.t,first.age,first.heard,nearest.t,nearest.mode],
      [134.25,2.5,134.75,3,131.75,135.25,'search']);
    near(nearest.direct,.1,1e-6,'closest pass');
    eq(inside.map(q=>q.t),[134.75,135,135.25,135.5,138.25,138.5,138.75]);
    assert(inside.every(q=>!q.fresh&&!q.caught));
  }else{
    eq([inside.length,first.t,first.fresh,first.caught],[1,expected[p.mode][2],true,true]);
  }
  return {first,nearest,lastFresh,inside};
}

function trace(v,p,ref){
  const {interruption:hit,log}=v,{summary:s}=ref;
  const f=findings(ref),last=log.at(-1);
  eq([f.work,f.repaired,f.at,f.result?.catchWhile??null],expected[p.mode]);
  eq([s.hand,s.tape,s.slide,s.offer,s.warning],['left',p.commands,2535,2481,39]);
  eq([s.steps,s.t,ref.publicResult],[last.game.steps,last.t,hit?.result??null]);
  eq(ref.frames.length,(hit?.i??p.rows.length-1)-1);
  eq(s.changes,[[2536,42.25,'entering'],[2611,43.5,'hidden'],[3766,62.75,'exiting'],[3811,63.5,'free']]);
  const pulses=log.flatMap((r,i)=>i>2&&r.pulses>log[i-1].pulses?[[r.game.steps,r.game.phase]]:[]);
  eq(pulses,[[2535,'free'],[3761,'hidden']]);
  eq(s.uses.filter(([k])=>k<=3860),pulses);
  eq(hash(ref.steps.slice(0,3860)),'11b7d2b94f3bcdb1b759a0748e66ecebd3773d2d2fd90783d82a06d4a6866cce');
  const opened=[],prompts=[];
  for(const a of ref.frames){
    const r=log[a.i],g=r.game,id=p.mode+' packet '+a.i;
    eq([g.steps,r.t,g.x,g.z,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.x,a.z,a.phase,a.pace,a.torch,a.tablet],id);
    // The first full turn reaches 180 degrees. From 128 to 256 degrees
    // adjacent doubles are 2^-45 apart; the tree's 2e-14 bound is less
    // than one representable step there. Only allow the adjacent value.
    const yaw=a.yaw*deg;
    assert(Math.abs(yaw)<256);
    near(g.yaw,yaw,Math.abs(yaw)>=128?2**-45:2e-14,id+' yaw');
    if(g.steps>3860)checkPitch(p.rows[a.i].head,a.pitch,g.pitch,id);
    else near(g.pitch,a.pitch*deg,1.3e-6,id+' pitch');
    if(r.phase!=='night')continue;
    const keys=['pulses','last','near','cur','bar','inner','panel'];
    eq(fields(r,keys),fields(a,keys),id+' tree');
    eq(r.lines.join(' | ')||null,r.prompt,id+' words');
    if(r.prompt)assert(r.board&&r.inside?.length===2,id+' layout');
    if(r.prompt&&g.steps>3860){
      eq(r.inside.map(e=>e.whole),[true,true],id+' clipped prompt');
      prompts.push(g.steps);
    }
    eq(g.prompt??'',a.prompt??'',id+' request');
    eq(!!r.tabletWords,g.tablet,id+' sheet');
    if(g.tablet){
      const q=r.tabletWords,active=r.alerts.filter(j=>j.fixedAt<0);
      eq([r.tablet,r.onGlove,q.noPicture,q.camera],[true,true,null,g.cam+1],id);
      eq(q.jobs.map(j=>j.code),active.map(j=>j.code),id+' tablet');
      if(active.length)eq(q.jobs,[{code:'J4',words:'Burst pipe (Storage)',row:2}],id);
      if(!active.length&&r.alerts.length)eq(q.sheet,'Nothing broken right now.',id);
      opened.push([a.k,q.sheet]);
    }
  }
  const start=row(v,p,'pipe'),arrive=row(v,p,'valve');
  eq([start.tabletWords.jobs[0].code,arrive.t,arrive.player.room,arrive.game.torch,arrive.game.pace],
    ['J4',115+p.seconds,'storage',false,'still']);
  if(hit){
    eq([v.beats.at(-1).caught,hit.phase,hit.result.caughtBy,last.phase],[f.result.catchWhile,'caught','listener','title']);
    eq(log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85,120]);
  }else{
    eq([last.phase,s.steps,last.player.room],['night',9300,'storage']);
    eq(f.events.filter(e=>e.type==='giveup'&&e.who==='listener').map(e=>e.t),[145.25]);
  }
  return {steps:s.steps,body:s.body,rules:s.rules,uses:pulses,changes:s.changes,opened,prompts:prompts.length,
    stop:s.t,loss:f.result?.catchWhile??null,position:[arrive.game.x,arrive.game.z],pursuit:f.pursuit,nearest:f.nearest};
}

function mechanism(v,p,ref){
  const lookup=new Map(ref.log.map(o=>[o.k,o])),samples=[];
  const took=row(v,p,'take-rim'),half=row(v,p,'half-turn-wheel');
  eq([took.wheel.left.held,half.wheel.left.held,half.wheel.work],[true,true,3]);
  // A squeezed grip on its own is not a turn. Read the device and the
  // credited quarter seconds on both sides of every packet boundary.
  const sweep=v.log.filter(r=>r.phase==='night'&&r.i>=took.i&&r.game.steps<=p.labels['end-turn']);
  eq(sweep.length,p.mode==='now'?22:25);
  for(const [i,r] of sweep.entries()){
    const {wheel:g,game:b}=r;
    eq([b.steps,r.t,g.work,g.left.held,g.left.takes,g.left.lets],
      [took.game.steps+per*i,took.t+rules.dt*i,rules.dt*i,i<24,1,+(i===24)]);
    near(g.left.travel,5*i,5e-5,'left hand turn '+i);
    near(g.left.far,0,1e-6,'rim gap '+i);
    if(i)assert(g.value<sweep[i-1].wheel.value,'wheel stopped on step '+b.steps);
  }
  const tags=['valve','take-rim','half-turn-wheel','end-turn','off-rim','check-jobs','after-wheel','look-south','wait'];
  const track=new Map(tags.map(k=>[p.labels[k],k]));
  let matched=0;
  for(const r of v.log){
    if(r.i===null||r.game.steps<3860)continue;
    const k=r.game.steps,a=lookup.get(k),g=r.wheel,id=p.mode+' valve '+k;
    assert(a,id);
    eq([r.t,r.water,r.alerts],[a.t,a.wet.map(n=>map.rooms[n].id),[{code:'J4',room:job.room,
      brokeAt:26,fixedAt:a.job,worked:a.worked,secs:job.secs,loud:job.loud}]],id+' water and fault');
    if(r.phase!=='night')continue;
    eq([g.real,g.adopted,g.drawn,g.body,g.sweep,g.work,g.broken,g.use,g.right.held],
      [true,true,false,'valve_wheel@J4',120,a.worked,a.job<0,a.request,false],id+' binding');
    eq([g.left.held,g.left.takes,g.left.lets,g.tookAt,g.letAt],
      [a.free.held,a.free.takes,a.free.lets,a.at,a.let],id+' hand');
    eq([r.rim.length,r.rim[0].body,r.rim[0].value],[1,g.body,g.value],id+' model');
    near(g.angle+g.value,0,1e-6,id+' model angle');
    near(g.angle+g.sweep,a.angle,1e-6,id+' replay angle');
    if(g.left.held){
      near(g.left.travel,a.free.travel,1e-6,id+' travel');
      near(g.lag,a.lag,1e-6,id+' lag');
    }
    matched++;
    if(track.has(k)||k===p.labels['end-turn']-3*per||k===p.labels['end-turn']-per){
      samples.push({label:track.get(k)??'step-'+k,k,t:r.t,work:g.work,fixed:a.job,water:r.water,
        held:g.left.held,travel:g.left.travel,degrees:g.angle+g.sweep,word:r.prompt,fit:r.inside?.map(e=>e.whole),
        status:r.tabletWords?.sheet,listener:r.actors[2].mode,far:r.actors[2].far});
    }
  }
  if(p.mode!=='now'){
    const end=row(v,p,'end-turn'),release=row(v,p,'off-rim'),tablet=row(v,p,'check-jobs');
    eq([end.wheel.work,end.water,release.wheel.left.held,tablet.tabletWords.sheet],[6,[],false,'Nothing broken right now.']);
  }
  for(const s of v.shots){
    const r=v.log[s.index];eq(s.wheels.length,s.frames.length);
    for(const q of s.wheels){
      eq([q.water,q.tablet],[r.water,r.tablet],s.label+' state');
      eq([q.piece,q.grip],[r.wheel,r.grasp],s.label+' hand on redraw');
    }
  }
  return {matched,wheel:hash(ref.log),samples,gripped:sweep.length,
    peakGap:Math.max(...sweep.map(r=>r.wheel.left.far))};
}

// Negative controls use copies of individual observations. Do not
// tamper with the recording, the model, the commands or the live game.
function negatives(v,p,ref,contact){
  const edit=(key,test,patch)=>{
    const i=v[key].findIndex(test);assert(i>=0);
    const rows=v[key].slice();
    const item=rows[i]=structuredClone(rows[i]);patch(item);
    return {...v,[key]:rows};
  };
  const half=r=>r.game.steps===p.labels['half-turn-wheel'];
  const onRim=b=>b.witness.t===row(v,p,'half-turn-wheel').t;
  const touch=b=>b.witness.t===contact.first.t;
  const bad=[];
  const reject=(name,fn,match)=>{
    assert.throws(fn,match,name);bad.push(name);
  };
  reject('dry before repair',()=>callbacks(edit('beats',onRim,b=>{b.wet=[];}),ref),/rules/);
  reject('unearned work',()=>callbacks(edit('beats',onRim,b=>{b.progress[0][1]+=.25;}),ref),/rules/);
  reject('stationary grip',()=>mechanism(edit('log',half,r=>{r.wheel.left.travel=0;}),p,ref),/hand turn/);
  reject('detached mesh',()=>mechanism(edit('log',half,r=>{r.rim[0].value+=1;}),p,ref),/model/);
  reject('stale hearing',()=>hearing(edit('beats',touch,b=>{
    b.witness.heard=b.witness.t-(contact.first.fresh?3:2.5);
  }),p),/contact at/);
  reject('clipped prompt',()=>trace(edit('log',half,r=>{r.inside[1].whole=false;}),p,ref),/clipped prompt/);
  return bad;
}

export async function check(items){
  const build=await candidate(),{api}=await engine();
  const results=[],modes=new Set();
  try{
    let common;
    for(const [mode,dir] of items){
      assert(Object.hasOwn(expected,mode)&&!modes.has(mode));modes.add(mode);
      const {v,plan:p,visit,observations}=load(dir,mode);
      const net=network(v,build),timing=controls(v,p),profile=rawGrips(v,p);
      // A late catch here is NOT a late slide at the tree.
      const tree=gesture(v,{...p,late:false});
      const prefix={card:v.card,version:v.version,query:v.query,first:v.first,
        packets:hash(v.log.slice(2,142).map(({clock,count,...r})=>r)),
        callbacks:hash(v.beats.filter(b=>b.step<p.labels.settle5))};
      common??=prefix;eq(prefix,common,'visits diverged before the wait');
      const play=await apparatus({api:device(api,p.hand)}),ref=play(p);
      const rules=callbacks(v,ref),path=trace(v,p,ref),valve=mechanism(v,p,ref);
      const contact=hearing(v,p),photos=await examine(v,dir);
      const rejected=negatives(v,p,ref,contact);
      if(p.late){
        eq(photos.filter(x=>x.black).map(x=>x.catchStep),[85,120]);
        eq(photos.slice(-2).map(x=>[x.phase,x.black]),[['title',false],['title',false]]);
      }
      results.push({mode,commands:p.commands,visit,observations,net,timing,profile,
        tree:hash(tree),rules,path,valve,contact,photos,rejected});
    }
    return {build:build.summary,common,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),items=[];
  assert(args.length&&args.length%2===0);
  while(args.length)items.push(args.splice(0,2));
  const report=await check(items);
  console.log(JSON.stringify(report));
  console.log('Verified valve visits',hash(report));
}
