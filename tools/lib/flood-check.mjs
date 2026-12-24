// R656. Independent rules replay with the installed J4 mesh, plus checks
// of the actual tablet, grip, water, pursuit and unbroken 1180 recording.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {apparatus} from './tree-xr-pipe.mjs';
import {replay as wheel} from './valve-glance-check.mjs';
import {game} from './impact-id.mjs';
import {hash,hz,per,map,rules} from './listener-walk.mjs';
import {feeds,exposures} from './tablet-motion-pixels.mjs';
import {managed,order,plans} from './flood-live.mjs';
import {escaped} from './flood-route.mjs';
const eq=assert.deepStrictEqual,near=(x,y,d,m)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=d,m+': '+x+' vs '+y);
const round=x=>+x.toFixed(6),alert='Broken: Burst pipe (Storage)',clear='Nothing broken right now.';
const job=map.jobs.find(j=>j.code==='J4'),wet=[1,5].map(i=>map.rooms[i].id);
eq([job.loud,job.secs,wet,hz,per,rules.dt],[true,6,['storage','corridor'],60,15,.25]);
// The original neutral hold crossed a security-camera refresh between
// layer tests. Prove the split holds merge back to the identical inputs.
const unsplit={
  probe:'a40734d3a00a4a484ca5e01a16cfa763fc200d79b48f681210fff3ac13cb4504',
  run:'6f83709ae053759be80016d3d56b34886d955a6540f5d5361c5cbf415e244ad2',
  back:'76f9cf87b38e147d5b9fe88c2dbdb1ec75b487347fc230fa1c974040f7e53b21',
  walk:'63cfb369a502e4a745dccc635cb9f7954be09b917037c6789d5d6dba5ec80a7f',
  palm:'fbfb5f8d5ec4c028643017a0db262b79652a5fb43c8be41a52e5c4dccfe599d3'
};
function inputs(p){
  const list=[...p.rows];
  for(const {i,k} of [...p.timeline].reverse())if(k===4729||k===7637){
    const [a,b,c]=list.splice(i-2,3);
    eq([a.n,b.n,c.n],[6,6,47]);
    eq({...c,n:6},a);eq(a,b);list.splice(i-2,0,{...c,n:59});
  }
  eq(hash(list),unsplit[p.mode]);
  eq([p.timeline[210].k,hash(p.rows.slice(0,211)),p.query.seed,p.query.xrlight],[4609,escaped,1180,'right']);
}
function path(v,p){
  const {summary:s,steps,beats,log,frames}=v,m=p.mode,take=m==='walk',fail=p.caught;
  inputs(p);
  eq([hash(steps.slice(0,4609)),hash(beats.filter(b=>b.step<4609))],
    ['d4243948245231fa20bc2d8b4c7b89c3c0b13ddd91c5eeeb2866d2cd94add266',
     '278a451e5f3974e8c6d4a5b22ce7ac536fbb8b2de05731bf0bce4d2e1401032d']);
  // The two cover commands are pulses. A valve grip is a continuous
  // use for 6 x 60 steps, until the installed repair releases itself.
  const uses=[[2679,'free'],[3735,'hidden']];
  if(take)for(let i=0;i<job.secs*hz;i++)uses.push([7156+i,'free']);
  eq([s.steps,s.wakes,s.uses,s.changes.map(([k,,state])=>[k,state])],
    [p.last,[['listener',30],['statue',270],['lamp',510]],uses,
     [[2686,'entering'],[2761,'hidden'],[3736,'exiting'],[3781,'free']]]);
  eq([v.publicResult?.caughtBy??null,s.t],[fail?'listener':null,fail?112.75:m==='probe'?78.75:130.5]);
  const after=beats.filter(b=>b.step>4609);
  const changed=after.filter((q,i)=>!i||q.mode!==after[i-1].mode).map(b=>[b.step,b.mode]);
  eq(changed,[[4620,'patrol'],...fail?[[6390,'hunt']]:take?[[7230,'hunt']]:[]]);
  const fix=after.filter(b=>b.sounds.some(s=>s.what==='fixing'&&s.job==='J4'));
  eq(fix.map(b=>b.step),Array.from({length:take?24:0},(_,i)=>7170+i*per));
  const turn=log.filter(b=>b.free.held),end=log.at(-1);
  eq([turn.length,end.worked,end.job],[take?24:0,take?6:0,take?125.25:-1]);
  for(const [i,r] of turn.entries()){
    eq([r.k,r.worked,r.wet,r.free.takes,r.free.lets],[7156+per*i,i*rules.dt,[1,5],1,0]);
    // The recorded hand transforms use Float32 world coordinates around
    // x=16.4 m. A micrometre on this 146 mm radius is ~0.0004 degrees.
    near(r.free.travel,5*i,.0004,m+' hand');
  }
  const last=frames.at(-1);
  if(m!=='probe'){
    const a=frames.find(f=>f.label==='J4-valve');
    eq([a.k,a.pace,a.torch,last.phase],[fail?6745:7109,fail?'run':'walk',false,'free']);
    for(const b of [a,last]){
      near(b.x,16.4,.00001,m+' x');near(b.z,.85,.00001,m+' z');
    }
    if(m!=='back')eq(a.focus,'J4');
    eq(steps.slice(6381,a.k).every(x=>x[4]===a.pace),true);
  }
  // A discontinuity in the replay cannot be justified by a receipt.
  let length=0,maxStep=0;
  for(let i=4609;i<steps.length;i++){
    const [x,z,,,pace,phase]=steps[i],prev=steps[i-1];
    eq(phase,'free');const distance=Math.hypot(x-prev[0],z-prev[1]);
    assert(distance<=(pace==='still'?0:rules.player[pace])/hz+1e-7,m+' at '+(i+1));
    length+=distance;maxStep=Math.max(maxStep,distance);
  }
  return {m,steps:s.steps,t:s.t,changed,grip:turn.length,paid:fix.length,work:end.worked,
    fixed:end.job,angle:round(end.angle),caught:v.publicResult?.caughtBy??null,
    length:round(length),maxStep:round(maxStep),x:round(last.x),z:round(last.z),body:s.body,rules:s.rules};
}
export function shutter(v,{report=v.mode==='walk'||v.mode==='palm',cleared=v.mode==='walk'}={}){
  const q={...v,cams:v.cameras},passes=[],times=feeds(q,passes),active=exposures(q);
  eq(times,report?[1516,4670,4729,7578,7637]:[1516,4670,4729]);
  eq(passes,[]);
  for(const s of v.shots){
    const {step,draw:d,frames}=s,r=v.log[s.index];
    eq([d.drawn,d.camera,d.strip],[step===4729||step===7637,active.get(r.count),r.tabletWords?.lines??[]],s.label);
    for(const f of frames)eq(active.get(f.frame),d.camera,'exposure drift '+s.label);
    if(!d.drawn)continue;
    eq([times[d.camera],d.tiles,d.strip[1]],[step,Array.from({length:9},(_,i)=>String(i+1)),
      step===7637&&cleared?clear:alert]);
    for(const name of ['picture','strip','tiles'])eq(d.calls.filter(([key])=>key===name).map(([,side])=>side),[0,1]);
  }
  return {times,passes};
}
export function guard(v,p){
  const m=p.mode,did=m==='walk',fail=p.caught,lookup=k=>v.log.find(r=>r.game.steps===k);
  const press=[4670,4676,4682,4729],report=[7578,7584,7590,7637];
  const prior=v.log.filter(r=>r.game.tablet&&r.game.steps<=4609);
  eq(prior.map(r=>[r.game.steps,r.tabletWords.lines[1],r.alerts]),[1516,1561].map(k=>[k,'Nothing broken yet.',[]]));
  const visible=v.log.filter(r=>r.game.tablet&&r.game.steps>4609);
  eq(visible.map(r=>r.game.steps),p.last===7833?[...press,...report]:press);
  for(const r of visible){
    const q=r.tabletWords,ok=did&&r.game.steps>=7578;
    eq([r.tablet,r.onGlove,q.camera,q.name,q.noPicture,q.lines[1],q.jobs],[true,true,1,'Lobby',null,
      ok?clear:alert,ok?[]:[{code:'J4',words:'Burst pipe (Storage)',row:2}]]);
  }
  const after=v.beats.filter(b=>b.step>4609);
  const hunt=after.find(b=>b.witness.mode==='hunt'),contact=after.filter(b=>b.events.some(e=>e.type==='caught'));
  eq([hunt?.step??null,contact.map(b=>b.step),v.interruption?.step??null],
    [fail?6390:did?7230:null,fail?[6765]:[],fail?6766:null]);
  eq(v.beats.find(b=>b.jobs.length).step,3105);
  for(const b of after){
    eq(b.awake,['listener']);
    const units=did?Math.max(0,Math.min(24,1+(b.step-7170)/per)):0;
    eq([b.progress,b.jobs,b.wet],[ [['J4',units/4]],[['J4',units===24?125.25:-1]],units===24?[]:[1,5]]);
  }
  for(const r of v.log.filter(r=>r.game.steps>=4609)){
    const k=r.game.steps,fixed=did&&k>=7516;
    eq([r.water,r.alerts[0].fixedAt,r.wheel.left.held],[fixed?[]:wet,fixed?125.25:-1,did&&k>=7156&&k<7516],m+' '+k);
    if(r.phase==='night')eq(r.game.phase,'free');
  }
  if(p.last===7833){
    for(let i=0;i<=24;i++){
      const k=7156+i*per,r=lookup(k),g=r.wheel;
      eq([r.controls.left.buttons[1],g.work,g.left.takes,g.left.lets,g.broken,g.right.held],
        [+did,did?i/4:0,+did,+(did&&i===24),!did||i<24,false],m+' turn '+i);
      const [x,y,z]=r.grasp.grip,a=i*5*Math.PI/180;
      near(x,16.4-.146*Math.cos(a),.00001,'hand x');near(y,1.25+.146*Math.sin(a),.00001,'hand y');
      near(z,.34,.00001,'hand z');
      if(did){
        near(g.left.travel,i*5,.0004,'glove angle');
        near(g.left.far,.05,.000001,'axial gap');
        if(i===1)eq(g.value,lookup(k-per).wheel.value);
        if(i>1)assert(g.value<lookup(k-per).wheel.value,'stopped at '+k);
      }
      // The first earned quarter starts the interpolator. The mesh
      // traverses its arc in the remaining secs - RULES_DT, not in
      // 24 equal jumps. The open palm must leave it at the start.
      eq(g.sweep,120);
      const moved=did?Math.max(0,i-1)*g.sweep/(job.secs/rules.dt-1):0;
      near(g.angle+g.sweep,moved,.0001,m+' arc '+i);
      near(g.value,g.sweep-moved,.0001,m+' rim '+i);
    }
    eq(lookup(7547).controls.left.buttons[1],0);
    eq([lookup(7501).prompt,lookup(7516).prompt],did?['Turn the wheel valve shut (0.3 s)',null]:
      Array(2).fill('Turn the wheel valve shut (6.0 s)'));
  }
  const {times,passes}=shutter(v);
  const a=after.at(-1).witness;
  return {hunt:hunt?.step??null,caught:v.interruption?.step??null,wet:v.log.at(-1).water,
    range:round(Math.hypot(a.guard[0]-a.at[0],a.guard[1]-a.at[1])),lastMode:a.mode,
    tablets:visible.filter(r=>[4729,7637].includes(r.game.steps)).map(r=>r.tabletWords.lines),
    shutter:times,boardPasses:passes};
}
export async function replay(v,p,e,expected){
  eq(expected.game,game);inputs(p);
  const stats=await wheel(v,p,e,expected);
  eq([stats.earned,stats.fixed,stats.held],p.mode==='walk'?[6,125.25,24]:[0,-1,0]);
  return {...stats,...guard(v,p)};
}
export async function matrix(){
  plans();
  const e=await engine(),results=[],tapes={};
  for(const m of order){
    const p=managed(m),v=(await apparatus(e))(p);
    const r=path(v,p);console.log('Outcome',JSON.stringify(r));
    results.push(r);tapes[m]=v;
  }
  const {walk,palm,run,back}=tapes;
  // x, z, yaw, pitch, pace, phase, cover, torch and tablet stay
  // identical. The last field, use, must differ ONLY during the repair.
  const expected=structuredClone(palm.steps);
  for(let k=7156;k<7516;k++){
    eq([expected[k-1].length,expected[k-1][9]],[10,false]);
    expected[k-1][9]=true;
  }
  eq(walk.steps,expected);
  eq(walk.beats.slice(0,478),palm.beats.slice(0,478));
  eq([walk.beats[478].step,walk.beats[478].input.fix,palm.beats[478].input.fix],[7170,0,-1]);
  eq(walk.steps.slice(0,6381),run.steps.slice(0,6381));eq(run.steps.slice(0,6681),back.steps.slice(0,6681));
  let max=0;
  for(let i=6681;i<run.steps.length;i++){
    const a=run.steps[i],b=back.steps[i];
    max=Math.max(max,Math.hypot(a[0]-b[0],a[1]-b[1]));
    eq(a.slice(4),b.slice(4));
  }
  assert(max<.00001);
  console.log('Max shoulder position delta',max);
  console.log('Rules and grips',results.length,hash(results));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await matrix();
