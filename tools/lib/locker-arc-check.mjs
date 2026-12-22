// R595. Two controller arcs to the same tile with the Listener awake.
// Compare with a third, already checked visit before the first wake.
// node tools/lib/locker-arc-check.mjs GAME_ROOT TOSS LOW HIGH
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {load} from './cover-audit.mjs';
import {plan} from './cover-plan.mjs';
import {near,same} from './hiding-first.mjs';
import {arcScript,challenge} from './locker-arc-live.mjs';
import {design} from './locker-carry-live.mjs';
import {inspect} from './locker-carry-check.mjs';
import {player} from './locker-carry-route.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,only=(a)=>{eq(a.length,1);return a[0];};
const clean=o=>JSON.parse(JSON.stringify(o));
const {hand,noise}=JSON.parse(readFileSync('config/rules.json'));
const crop=(log,key)=>log.slice(0,1+log.findIndex(f=>f.key===key));
// The release sample is part of the common route. Its velocity is not:
// each measured swing must produce its own physical launch, checked below.
const walking=f=>[f.key,f.n,f.sticks,f.pad,f.triggerValue,f.head,f.light,f.beam,f.x,f.z,f.look,
  f.phase,f.spot,f.use,f.take,!!f.release,f.squeeze,f.pulses,f.cut];

// Use the controller trace and step size, not a path inferred from the sound.
function landing(v,c){
  const {log}=only(v.visits),arm=only(log.filter(f=>f.n&&f.release)),r=arm.thrown;
  const {hz,period}=c.times;
  eq([arm.step,r.thing,r.foot,arm.squeeze,arm.thing.holding],[4091,30,arm.foot,0,-1]);
  eq(arm.release,{dir:r.dir,speed:r.speed});
  same(r.dir,c.swing.map(d=>d*hz));near(r.speed,Math.hypot(...r.dir));
  assert(r.speed<hand.throwMax);same(r.from,arm.hand);
  let k=0,land,stepIndex=arm.step;
  const flight=[];
  for(const f of log.slice(log.indexOf(arm))){
    if(!f.n)continue;
    eq([f.n,f.step,f.thrown,f.thing.holding],[1,stepIndex++,r,-1]);
    if(!land){
      k++;
      const [x,y,z]=r.foot.map((a,i)=>a+r.dir[i]*k/hz);
      const height=y-hand.gravity*k*(k+1)/(2*hz*hz);
      same(f.thing.at,[x,Math.max(0,height),z]);
      eq([f.thing.air,f.thing.broken,f.thing.moved],[height>0,height<=0,true]);
      flight.push(f.thing.at);
      if(height<=0)land=f;
    }
    if(land)eq(f.thing,land.thing);
  }
  assert(land);const [x,,z]=land.thing.at,step=Math.ceil(land.step/period)*period;
  same([x,z],[23.92,36.604]);
  const receipt=only(v.events.filter(q=>q.input.throws.length));
  eq([receipt.step,receipt.input.throws,land.phase],[step,[{i:30,x,y:z}],'entering']);
  const find=(key,fn)=>v.events.flatMap(q=>q[key].filter(fn).map(a=>[q.step,a]));
  eq(find('ev',e=>e.type==='thrown'),[[step,{type:'thrown',what:'N31',x:23.92,y:36.6}]]);
  eq(find('noise',e=>e.what==='thrown'),[[step,{node:7385,r:noise.room,loud:true,byPlayer:false,hide:-1,what:'thrown'}]]);
  eq(find('sounds',e=>e.what==='landed'),[[step,{what:'landed',thing:'N31',kind:'shatter',name:v.initial.name,x:23.92,z:36.6}]]);
  // finishEnter uses "forced" for an awake creature nearby. The guard
  // still has to pull the door; the input and request are checked separately.
  eq(find('ev',e=>e.type==='hide'),[[4185,{type:'hide',hide:'H22',forced:true}]]);
  const close=only(v.events.filter(q=>q.step===4185));
  assert(close.noise.some(n=>n.node===7832&&n.hide===21&&n.byPlayer&&!n.loud));
  return {release:arm.step,k,break:land.step,x,z,packet:step,t:receipt.t,arc:hash(flight),heard:receipt.ear,close:close.ear};
}
async function inspectVisit(record,config,ref,sim){
  const {v,visit,part}=record,base=only(ref.visits),a=only(v.visits);
  const {log,watch,entry}=a,{delay,arc,times:t,eye}=config;
  eq([v.config,v.program,v.errors,v.blocked,v.failed,v.stop],[clean(config),sha(arcScript()),[],[],[],null]);
  for(const k of ['summary','version','scope','card','iwer','hook','meter','script','initial','first'])
    eq(v[k],ref[k],k);
  eq([v.begin.source,v.begin.light,v.begin.at],[ref.begin.source,'right',[23,37.4]]);
  assert(v.requests.every(r=>!r.rejected&&r.method==='GET'&&r.status===200));
  for(const [key,h] of [['index.html',v.summary.html],[v.summary.asset,v.summary.js]])
    eq(v.requests.filter(r=>r.key===key).map(r=>r.hash),[h]);
  eq(delay,3600);const waiting=log.slice(0,delay/t.hz);
  for(const f of waiting)
    eq([f.n,f.x,f.z,f.sticks.flat(),f.triggerValue,f.squeeze],[t.hz,23,37.4,[0,0,0,0],0,0]);
  const walk=log.slice(waiting.length),authored=crop(base.log,'in-clear');
  eq(walk.length,authored.length);
  for(const [i,f] of walk.entries()){
    const g=authored[i];eq(walking(f),walking(g),f.key+' travel');eq(f.step,delay+g.step);
    if(arc==='low'||g.step<=487||g.step>=497)eq([f.pos,f.trace],[g.pos,g.trace],f.key+' controller');
  }
  eq([entry.request,entry.acceptance,entry.finish,log.at(-1).step],
    [{...base.entry.request,step:4099},4111,4186,4205]);
  eq([walk.filter(f=>f.n&&f.use).length,walk.at(-1).spot,walk.at(-1).cut],[1,'H22',0]);
  const flight=landing(v,config),tape=v.events.map(q=>q.input),replay=sim(config.seed,tape,v.events);
  eq([replay.end,replay.hidden,replay.result],[v.final.t,21,v.final.result?.reason??null]);
  const high=arc==='high';
  eq([flight.k,flight.break,flight.t],high?[82,4172,69.75]:[50,4140,69]);
  eq(flight.heard.slice(0,3),['hunt',7385,-1]);
  eq(flight.close.slice(0,3),high?['hunt',7385,-1]:['hunt',7832,21]);
  eq([v.final.player.hidden,v.final.over,v.final.phase,v.final.t,v.final.result?.caughtBy??null],
    high?['H22',false,'night',82,null]:['H22',true,'caught',70.5,'listener']);
  const marks=high?[[71.25,'search',7385,-1],[81.25,'patrol',7385,-1]]:[[69.75,'hunt',7832,21]];
  for(const m of marks)eq(replay.changes.find(q=>q[0]===m[0]),m);
  const pictures=[],frames=new Map();let elapsed=0,frame=v.begin.frame;
  for(const f of [...log,...watch]){
    const label='toss-'+f.key,show=config.photos.includes(label);
    elapsed+=f.n;eq([f.step??f.elapsed,f.frame],[elapsed,++frame]);
    eq([f.draws.omit,f.draws.error,f.draws.canvas>0,f.draws.skipped>0],[!show,0,show,!show]);
    assert(!frames.has(label));frames.set(label,f);
    if(f.elapsed){
      eq([f.session,f.views,f.source,f.actor.id,f.actor.awake,f.spot],[true,2,v.begin.source,'listener',true,'H22']);
      if(f.phase==='caught')eq([f.over,f.catchView?.who,f.catchView?.shown],[true,2,true]);
      else eq([f.phase,f.shell,f.cut,f.over,f.game.steps],['night',true,0,false,elapsed]);
    }
  }
  eq(v.shots.map(s=>s.label),config.photos);
  for(const s of v.shots){
    const f=frames.get(s.label),img=only(s.frames);
    eq([img.frame,img.rig,s.step],[f.frame,f.rig,f.step??f.elapsed]);
    const pixels=only(await unpack(s,part,eye));assert(pixels.some(x=>x>0));
    pictures.push({label:s.label,step:s.step,rgb:sha(pixels),phase:f.phase,range:f.actor?.far??null});
  }
  record.complete();
  return {arc,visit,flight,packets:replay.packets,replay:replay.checks,story:replay.story,
    moves:hash(walk.map(walking)),samples:frames.size,pictures};
}
export async function run(root,toss,low,high){
  const p=await plan(),reference=load(toss);
  await inspect(reference,design(p,'left','toss'));
  const sim=await player(root),a=load(low),b=load(high),runs=[];
  for(const [record,arc] of [[a,'low'],[b,'high']])
    runs.push(await inspectVisit(record,challenge(p,arc),reference.v,sim));
  const plain=v=>v.events.map(({input:{throws,...rest}})=>rest);
  const pair=plain(a.v);
  eq(pair,plain(b.v).slice(0,pair.length));
  eq(runs[0].moves,runs[1].moves);
  const positions=v=>v.visits[0].watch.map(r=>[r.elapsed,r.pose,r.rig]);
  eq(positions(a.v)[0],positions(b.v)[0]);
  const report={runs,common:pair.length,controls:hash(pair)};
  return {...report,digest:hash(report)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2);eq(args.length,4);
  const {runs,common,controls,digest}=await run(...args);
  for(const r of runs)console.log('Chase',JSON.stringify(r));
  console.log('Shared inputs',common,controls);
  console.log('Pursuit evidence',digest);process.exit(0);
}
