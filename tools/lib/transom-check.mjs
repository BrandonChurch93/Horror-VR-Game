// R695: two full title starts. No resumed night, changes to the
// opponents or reliance on what a controller plan says it should do.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {current,candidate} from './sill-build.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {landmarks,point,close} from './crossing-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route as before,watch,door} from './bolt-route.mjs';
import {schedule as prior} from './bolt-live.mjs';
import {play} from './bolt-play.mjs';
import {first,start,fault,job} from './wick-exit.mjs';
import {ending} from './wick-play.mjs';
import {order,isolate,free,contact,out} from './transom-route.mjs';
import {open,folder} from './transom-run.mjs';
import {schedule} from './transom-live.mjs';
import {eyes} from './transom-eyes.mjs';
const eq=assert.deepStrictEqual;
const near=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);
const awake=t=>['statue','lamp','listener'].filter((_,j)=>t>=rules.wakes[j]);
const seal='35337aa2f56145c354ed96569b06ebd62b7467c6625f604f4ec6a1ea07df40af';
// Body and rule hashes from the *unsplit* R694 controller plays.
const controls={
  early:['e8d8ddb6c27f86c9cdc4dc830da0057dfc4b35c1d6ade88344ba85dcd61464e5',
    '918ce59e4bcceb245af065519b682e1a29fa8d5161f5c3e44e8e3d09a787d61e'],
  wait:['461bec4dc63b7deabd706274102e918fe534c79d1558c52349586571485a46d8',
    '358c80ae55571695ee30167f3a41b729943717ac84c9ecddc30be54d6980c5f2']
};
export function baseline(dir='out/work/bolt540/dash'){
  const {visits:[v],records}=JSON.parse(gunzipSync(readFileSync(dir+'/room.json.gz')));
  eq([records.dash,sha(JSON.stringify(v)+'\n'),v.mode,v.commands,v.log.length],[seal,seal,'dash',start,first]);
  observe(v,prior('dash'),current);
  return v;
}
export function same(v,base){
  // The two visits take different sets of pictures. Check the actual
  // canvas/skipped split for each schedule, then require the same
  // number of requested calls. observe() verifies every draw ordinal.
  function packets(a){
    const marked=new Set(a.shots.map(s=>s.index));
    return a.log.slice(0,first).map(({count,draws,windowPart,windowGrip,windowSignal,...r})=>{
      const {omit,canvas,skipped,other,error}=draws;
      eq([omit,canvas>0,skipped>0,error],[r.i>=5&&!marked.has(r.i),!omit,omit,0],a.mode+' draw '+r.i);
      return {...r,draws:{requests:canvas+skipped,other,error}};
    });
  }
  const n=base.beats.length,states=hash(packets(v));
  eq(states,hash(packets(base)),'prior escape');
  eq(hash(v.beats.slice(0,n)),hash(base.beats),'earlier rule callbacks');
  eq(hash(v.cameras.slice(0,base.cameras.length)),hash(base.cameras),'earlier camera images');
  const shots=v.shots.filter(s=>s.step<=watch),layers=[];
  eq(shots.map(s=>s.step),[17806,18001,watch]);
  for(const s of shots){
    const old=base.shots.find(q=>q.step===s.step);
    eq([s.index,s.clock,s.draw.eyes,s.drawnPose,s.head],[old.index,old.clock,old.draw.eyes,old.drawnPose,old.head]);
    for(const f of s.frames){
      const g=old.frames.find(x=>x.mode===f.mode);
      eq([f.rgb,f.gl],[g.rgb,g.gl],'R693 '+s.step+' '+f.mode);
      layers.push([s.step,f.mode,f.rgb]);
    }
  }
  return {seal,packets:first,states,calls:n,shots:shots.length,layers:layers.length,rgb:hash(layers)};
}
const request=30477,exit=30481;
export function push(v){
  const {inside:g}=XR.way,offset=shift('left'),rows=[],fade=[];
  const rest=[door.x+g.aside,rules.hand.eye-g.under,door.y+g.far];
  const depth=[0,0,.05,.1,g.push-.001,g.push+.001,g.push+.001];
  const hand=v.log.filter(r=>r.game.steps>=request-5&&r.game.steps<=request+1);
  eq([hand.length,exit,free-exit],[depth.length,1+per*Math.ceil(request/per),45]);
  for(const [i,r] of hand.entries()){
    const {left}=r.controls,k=r.game.steps,c=r.cur,t=depth[i],held=i>0&&i<6,used=k===request,id='handle '+k;
    eq([k,left.rot,left.buttons[1],r.game.phase,r.game.hidden,c.code,c.mode,c.kind,c.need,c.held,c.spent],
      [request-5+i,[0,0,0,1],+held,'hidden',5,'H6','out','shut',g.push,held,used],id);
    eq(r.raw,left.pos.map((x,j)=>Math.fround(x+offset[j])),id+' offset');
    // At H6 the player faces south. The tracked grip continues to
    // 151 mm, but the handle is clamped and springs back upon release.
    // The browser's game snapshot gives angles in degrees, not radians.
    close(r.game.yaw,180,id+' yaw',2e-7);
    const world=[r.game.x-r.raw[0],r.raw[1],r.game.z-r.raw[2]];
    near(world,r.intent.hand,id+' hand');near(world,r.grasp.grip,id+' source');
    near(world,[rest[0],rest[1],rest[2]+t],id+' reach');
    near(c.rest,rest,id+' rest');near(c.way,[0,0,1],id+' axis');
    const released=k===request+1;
    if(released)eq(r.controls.n,1,id+' first open hand');
    const d=released?g.push*(1-r.controls.n/(hz*XR.way.back)):held?Math.min(g.push,t):0;
    close(c.d,d,id+' travel',5e-8);
    near(r.inner,[rest[0],rest[1],rest[2]+d],id+' mesh');
    eq([c.handle,r.intent.use],[r.inner,used],id);
    rows.push([k,world[2]-rest[2],c.d,c.held,c.spent,r.pulses]);
  }
  let cut=0;
  for(const r of v.log.slice(first)){
    const k=r.game.steps,id='exit '+k,sent=k>=request,leaving=k>=exit&&k<free;
    eq([r.pulses,!!r.intent.use,r.game.phase,r.game.hidden,r.game.torch,r.game.pace,r.phase],
      [sent?6:5,k===request,leaving?'exiting':k>=free?'free':'hidden',k>=free?-1:5,false,'still','night'],id);
    if(sent)eq(r.last,{code:'H6',mode:'out',kind:'shut',open:true,step:request-1},id);
    cut=leaving?1:Math.max(0,cut-r.controls.n/(hz*XR.dark.cut));
    close(r.veil.cut,cut,id+' cut',1e-8);close(r.veil.dark,cut,id+' dark',1e-8);
    if(k>=exit)fade.push([k,r.t,r.game.phase,r.veil.cut,r.game.x,r.game.z]);
  }
  eq(v.beats.filter(b=>b.input.leave&&b.step>=watch).map(b=>b.step),[exit-1]);
  eq(fade.find(q=>q[0]===free-1).slice(4),fade.find(q=>q[0]===free).slice(4));
  eq(fade.at(-1).slice(0,4),[out,509.75,'free',0]);
  return {rows,fade};
}
export function alarm(v){
  const later=v.mode==='wait',records=[];
  for(const b of v.beats.filter(b=>b.step>=watch)){
    const k=b.step,on=k>=fault-1;
    eq([b.witness.staff,b.input.fix,b.jobs,b.progress],
      [1,-1,[['J6',111.75],['J2',296.75],...on?[['J8',-1]]:[]],
        [['J6',4],['J2',4],...on?[['J8',0]]:[]]],'jobs '+k);
  }
  for(const r of v.log.slice(first)){
    const k=r.game.steps,on=k>=fault;
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),[['J6',111.75],['J2',296.75],...on?[['J8',-1]]:[]],'alerts '+k);
    if(on){
      const a=r.alerts[2];
      eq([a.room,a.brokeAt,a.secs,a.worked,a.loud],[job.room,(fault-1)/hz,job.secs,0,job.loud]);
      records.push([k,r.t,r.windowSignal,r.windowPart]);
    }
  }
  eq(records.length>0,later);
  if(later)eq(records[0].slice(0,2),[fault,506.5]);
  return {frames:records.length,first:records[0]?.slice(0,3)??null,hash:hash(records)};
}
export function outcome(v,ref){
  const last=v.log.at(-1),hit=v.interruption;
  if(v.mode==='early'){
    eq([hit.step,hit.t,hit.result.caughtBy,last.catch.steps,last.caught.black,last.game.phase,last.game.hidden],
      [contact,333.75,'lamp',85,true,'hidden',5]);
    for(const [key,value] of Object.entries(hit.result))eq(value,ref.summary.result[key],key);
    for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports],
      [hit.step,hit.t,last.rule,hit.result,last.reports]);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
  }else eq([hit,last.phase,last.game.steps,last.game.phase,last.t,last.result],[null,'night',out,'free',509.75,null]);
  return [last.game.steps,last.t,last.phase,last.game.phase,hit?.result.caughtBy??null];
}
// Prove that the exit checks reject plausible bad snapshots. Clone only
// the edited packet. Nothing in the recording or runtime is modified.
export function challenge(v){
  eq(v.mode,'wait');
  push(v);alarm(v);
  const rejected=[];
  function test(label,k,change,check=push){
    const log=v.log.slice(),i=log.findIndex(r=>r.game.steps===k);
    assert(i>=0,label);
    const r=log[i]=structuredClone(log[i]);
    change(r);
    assert.notDeepStrictEqual(r,v.log[i],label);
    assert.throws(()=>check({...v,log}),assert.AssertionError,label);
    rejected.push([k,label]);
  }
  test('missing alert',fault,r=>r.alerts.pop(),alarm);
  test('already repaired',fault,r=>r.alerts[2].fixedAt=r.t,alarm);
  test('bearing in radians',request-5,r=>r.game.yaw=Math.PI);
  test('grip open',request-4,r=>r.controls.left.buttons[1]=0);
  test('premature pulse',request-1,r=>r.intent.use=true);
  test('lost pulse',request,r=>r.intent.use=false);
  test('unclamped handle',request,r=>r.inner[2]+=.001);
  test('instant return',request+1,r=>r.cur.d=0);
  test('second pulse',request+1,r=>r.pulses++);
  test('missing cut',exit,r=>r.veil.cut=0);
  test('jump at handoff',free,r=>r.game.z+=.001);
  test('stuck in black',out,r=>r.veil.dark=1);
  return rejected;
}
export async function verify(a,site,base,ref,original,log=false){
  const {v,visit,store}=a,id=v.mode,p=schedule(id);
  eq([sha(JSON.stringify(v)+'\n'),p.program,p.commands],[visit,sha(p.code),hash(p.rows)]);
  const stats=observe(v,p,current),net=network(v,site),common=same(v,base);
  const body=ending(ref,original);
  eq([body.body,body.rules],controls[id],'R694 controller play');
  const match=matchPlay(v,{...p,points:landmarks('clear')},ref,awake),actors=witness(v,ref);
  eq([match.orders,body.calls],[[[4200,70,15],[7740,129,11],[17925,298.75,5]],v.beats.length]);
  const alert=alarm(v),end=outcome(v,ref),edge=id==='wait'?push(v):null;
  const rejected=id==='wait'?challenge(v):[];
  const result={id,visit,storage:hash(store),...stats,net,common,body,actors,alert,end,edge,rejected,
    clipped:match.clipped,errors:match.errors,modes:match.motions,observer:v.program,commands:v.commands};
  if(log)console.log('Comparison',JSON.stringify(result));
  const pixels=eyes(a,p,log);
  return {...result,pixels};
}
export async function check(ids=order,log=false,dirs={},priorDir){
  const base=baseline(priorDir),{api}=await engine(),original=await play(api,before('dash'));
  const site=await candidate(),report={},changed=isolate();
  try{
    for(const id of ids){
      const a=await open(id,dirs[id]??folder(id)),ref=await play(api,schedule(id));
      report[id]=await verify(a,site,base,ref,original,log);
    }
  }finally{site.site.clean();}
  if(ids.length===2){
    eq(ids,order);eq(report.early.common,report.wait.common);
    eq(report.early.pixels.first,report.wait.pixels.first);
  }
  const totals=Object.values(report).reduce((x,r)=>x.map((n,i)=>n+
    [r.packets,r.steps,r.body.calls,r.shots,r.frames,r.pixels.lcd.times.length,r.net.requests][i]),Array(7).fill(0));
  return {current,changed,report,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [id='both',early,wait,old,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['both',...order].includes(id));
  const a=await check(id==='both'?order:[id],true,{early,wait},old);
  console.log('Transom',...a.totals,hash(a));
}
