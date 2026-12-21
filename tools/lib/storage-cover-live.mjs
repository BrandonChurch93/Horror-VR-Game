// R539. One visit, one renderer slot. See FLOWS.md for the paired runs.
// node tools/lib/storage-cover-live.mjs lamp|listener run|sneak out/work/NEW
// Listener also accepts look (R542) and ease (R545).
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,existsSync,statfsSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {prepare,approach,game,nights} from './storage-cover-plan.mjs';
import {walkIn,headset} from './storage-cover-page.mjs';
import {serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {sha} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {watch,enterEyes} from './mist-page.mjs';
import {installHand} from '../xrfixdo.mjs';
import {driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {steer,samples,controls} from './storage-turn-input.mjs';
import * as mix from './storage-paced-input.mjs';

const eq=assert.deepEqual,[name,mode,out,...extra]=process.argv.slice(2);
const lookBack=mode==='look',paced=mode==='ease',pace=lookBack?'run':mode;
if(lookBack||paced)eq(name,'listener');
assert(Object.hasOwn(nights,name)&&['run','sneak','ease'].includes(pace)&&!extra.length);
eq(dirname(resolve(out)),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt')&&!existsSync(out));
const pack=await prepare(),{files,summary}=pack,{keys,plan}=approach(pack,name);
const {seed,period,hz}=plan,size={width:1280,height:640},query={mode:'live',tier:'quest',seed,sound:0};
const iwer=read('node_modules/iwer/build/iwer.min.js');eq(sha(iwer),driver);
const save=(file,b)=>{
  const st=statfsSync('.');
  assert(st.bavail*st.bsize-b.length>2101248*1024);
  writeFileSync(join(out,file),b,{flag:'wx',flush:true});
};
const srv=await serve(files,'/');
const errors=[],shots=[],actions=[];
const log={summary,driver,plan,query,size,pace,errors,shots,actions,requests:srv.requests};
if(lookBack){log.lookBack=true;eq(pack.m.xr.stick.dead,.15);}
if(paced)eq([pack.m.xr.stick.dead,pack.m.xr.stick.walkAt],[.15,.7]);
let browser,page,row;
const stopped={};
async function picture(label,checkActor=false){
  const s={label,step:row.game.steps,clock:row.clock,index:null,frames:[]};
  if((lookBack||paced)&&checkActor)s.headPixels=await page.evaluate(n=>window.__court.headPixels(n),size.height);
  async function group(dst,words){
    for(const [i,mask] of (checkActor?[false,true,false]:[false]).entries()){
      const {probe:gl,...f}=await page.evaluate(a=>window.__court.photo(...a),[mask,words&&i<2]);
      s.index??=f.index;eq([f.index,f.clock],[s.index,s.clock]);dst.frames.push({...f,gl});
    }
    await store(dst,save,size.height);
  }
  await group(s,false);
  if((lookBack||paced)&&checkActor&&row.prompt){
    // Complete the four-way comparison. No words / neither / ordinary.
    // Keep both triplets independently decodable and restore twice.
    s.text={label:label+'-text',frames:[]};
    await group(s.text,true);
    eq(s.text.frames[2].image.rgb,s.frames[0].image.rgb);
  }
  shots.push(s);
  console.log('STEREO',label,s.clock,row.t,row.game.phase,row.phase,
    row.actor?.mode,row.actor?.far,JSON.stringify(s.frames[0].eyes),row.prompt);
}
async function act(tag,n,controls={},closing=false){
  const a={tag,n,...controls};actions.push(a);
  row=await page.evaluate(a=>window.__court.act(a),a);
  if(!closing&&row.phase!=='night'){
    eq(row.phase,'caught');
    log.interruption={tag,clock:row.clock,step:row.game.steps,t:row.t,result:row.result,catch:row.catch};
    await picture('contact',true);
    for(const k of [4,10,18]){
      if(k<=row.catch.steps)continue;
      await act('lunge-'+k,k-row.catch.steps,{},true);
      await picture('lunge-'+k);
    }
    throw stopped;
  }
  return row;
}
async function wheel(){
  const a=i=>-90+Math.sign(log.wheel.sweep)*plan.arc*i;
  await act('reach',1,{wheel:a(0),reach:true,grip:0,aim:true});
  await act('take',1,{wheel:a(0),grip:1});
  for(let i=1;i<=(paced?22:24);i++){
    await act('arc-'+i,period,{wheel:a(i)});
    if(i===12){
      await act('release',period,{wheel:a(i),grip:0});
      await act('retake',1,{wheel:a(i),grip:1});
      await act('still',hz,{wheel:a(i)});
      await picture('half');
    }
  }
  if(!paced)await act('end-turn',2*period,{wheel:a(24)});
  else eq(row.job.fixedAt,125.75);
  await act('green',paced?period:2*period,{grip:0});
  await picture('green');
  eq([row.job.code,row.job.worked,row.game.torch,row.game.tablet],['J4',row.job.secs,true,false]);
  assert(row.job.fixedAt>=0&&!row.water.length);
  console.log('FIXED',JSON.stringify(row.job),row.game.steps,row.game.yaw);
}
async function leave(){
  // Raw controller inputs only. Head level, light off on both approaches.
  const tx=1+plan.current[2]/(Math.PI/2);
  await act('extinguish',1,{home:true,turn:tx,trigger:1});
  await act('east',hz-1,{trigger:0});
  assert(!row.game.torch&&Math.abs(row.game.yaw+90)<.0001);
  log.depart=row.game.steps;
  if(paced)eq(log.depart,mix.depart);
  const fast=pace==='run',tilt=fast?1:.5;
  // Photography instants chosen from the *flat* pilot. They do not drive
  // the actor. Never assume it saw the guard because the pilot did.
  // A rules callback labelled k observes the body BEFORE step k+1.
  // Include k+1 explicitly so the first catch is not skipped by a long batch.
  const times=paced?mix.marks:lookBack?[...samples,7906]:name==='lamp'?
    (fast?[6480,6495,6504,6510,6525]:[6480,6555,6570,6585,6600,6614,6615,6616]):
    (fast?[7710,7800,7845,7860,7875,7890,7904,7905,7906]:[7710,7800,7890,7920,7980,8040,8220,8460]);
  const masks=paced?mix.masks:lookBack?controls:name==='lamp'?(fast?[6480,6495,6510]:[6555,6585,6600,6614]):(fast?[7860,7904]:[7890,7980]);
  for(const [j,leg] of plan.routes.entries()){
    const target=paced?mix.stops[j]:row.game.steps+leg.counts[pace],move=j===1?[tilt,0]:[0,-tilt];
    if(!j){
      await act('first',1,{move:paced?mix.control(row.game.steps,j).move:move,turn:0,run:+fast});
      eq(row.game.pace,paced?'walk':pace);
    }
    while(row.game.steps<target){
      const at=row.game.steps,cmd=paced?mix.control(at,j):lookBack?steer(at,j):null;
      const k=Math.min(at+hz,target,cmd?.next??Infinity,...times.filter(t=>t>at));
      const input=cmd?{move:cmd.move,look:cmd.look}:{move};
      await act('leg-'+j+'-'+k,k-at,{...input,run:0});
      eq(row.game.pace,cmd?.pace??pace);
      if(times.includes(k))await picture('step-'+k,masks.includes(k));
    }
    const b=row.game;
    console.log('LEG',j,b.steps,b.x,b.z,b.pace,b.yaw);
    assert(Math.hypot(b.x-leg.x,b.z-leg.z)<.0001,'missed corner');
  }
  await act('north',hz,{move:[0,0],turn:-1});
  await act('offer',1,{turn:0});
  await picture('offer');
  eq([row.way.cur?.code,row.way.cur?.kind,row.way.cur?.open,row.way.pulses],['H4','take',true,0]);
  await act('at-edge',1,{edge:'in',grip:0});
  await act('squeeze',1,{grip:1});
  eq(row.way.pulses,1);
  const accept=Math.ceil(row.game.steps/period)*period;
  // R540. On the second night keep the original squeeze down during the
  // entire move inside and while finding the bar on the way back out.
  const hold=name==='listener'&&!fast,afterGrip=hold?{}:{grip:0,home:true};
  if(accept>row.game.steps)await act('pending',accept-row.game.steps,afterGrip);
  await picture('last-free');
  // The grip pulse is queued. The rules consume it at the start of
  // the NEXT step and the body starts following the rules in that step.
  eq([row.player.gettingIn,row.game.phase,row.way.pulses],[false,'free',1]);
  await act('inside-cut',1,afterGrip);
  eq([row.player.gettingIn,row.game.phase,row.veil.cut],[true,'entering',1]);
  const duration=Math.ceil(plan.hiding*hz/period)*period;
  for(let n=duration-1;n>0;n-=hz)await act('entering-'+n,Math.min(n,hz));
  await act('inside',1);
  eq([row.game.phase,row.player.hidden],['hidden','H4']);
  // The cut decays only after the body's height has settled. Capture
  // the last nonzero sample as well as the first unobscured one.
  const fade=Math.round(plan.cut*hz);
  if(row.veil.cut>0){
    const before=Math.ceil(row.veil.cut*fade-1e-8)-1;
    if(before>0)await act('fade',before);
    for(let i=0;i<fade+2&&row.veil.cut>1e-8;i++)await act('clear-'+i,1);
  }
  await picture('first-clear',true);
  assert(row.veil.cut<1e-8&&row.veil.dark<1e-8);
  if(hold){
    await act('at-out',1,{edge:'out'});
    eq([row.way.cur.mode,row.way.pulses,row.game.phase],['out',1,'hidden']);
  }
  const end=row.game.steps+(paced?mix.watch:name==='lamp'?10:4)*hz;
  const look=paced?mix.peeks:name==='lamp'?[6960,7020,7065,7080,7110,7140,7185,7200,7245]:[];
  for(const k of [...look,end]){
    if(k> end||k<=row.game.steps)continue;
    while(row.game.steps<k)await act('watch-'+row.game.steps,Math.min(hz,k-row.game.steps));
    if(look.includes(k))await picture('step-'+k,(paced?mix.masks:[7020,7080,7140,7185,7200]).includes(k));
  }
  await picture('held');
  if(hold){
    eq([row.way.pulses,row.game.phase,row.player.hidden],[1,'hidden','H4']);
    await act('release-edge',period,{grip:0});
    eq([row.way.pulses,row.game.phase],[1,'hidden']);
    await act('fresh',1,{grip:1});
    eq(row.way.pulses,2);
    const due=Math.ceil(row.game.steps/period)*period;
    await act('out-cut',due+1-row.game.steps,{grip:0,home:true});
    eq([row.game.phase,row.veil.cut],['exiting',1]);
    await act('back',Math.ceil(plan.speed.hideExit*hz/period)*period);
    eq([row.player.hidden,row.game.phase],[null,'free']);
    await act('back-clear',fade+1);
    await picture('out');
    eq([row.game.phase,row.way.pulses,row.veil.dark],['free',2,0]);
  }
}

try{
  browser=await launch();log.browser=browser.version();
  const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
  await ctx.route('**/*',r=>{
    const q=r.request(),fail=admit(q.url(),srv.origin,'/',q.method());
    if(!fail)return r.continue();
    errors.push(fail);return r.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('unexpected socket');return s.close();});
  const p=page=await ctx.newPage();
  await p.addInitScript(watch);
  await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  p.on('pageerror',e=>{errors.push(String(e));console.error(String(e));});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.error(e.text());}});
  p.on('requestfailed',r=>errors.push([new URL(r.url()).pathname,r.failure()?.errorText]));
  const js=p.waitForResponse(srv.url+summary.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  eq(sha(await (await js).body()),summary.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:90000});await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());log.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[game.slice(0,7),'quest','live',seed]);
  log.title=await p.evaluate(title);eq(log.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  mkdirSync(out);
  console.log('START',name,pace,game,summary.manifest,log.card,plan.start);
  const b=log.flat=await p.evaluate(walkIn,{keys,plan,size});
  eq([b.step,b.job.code,b.hide,b.order[0]],[plan.start,'J4',plan.open,name]);
  console.log('FLAT',b.step,b.room,b.pose,b.job);
  log.entry=await p.evaluate(enterEyes,{height:plan.eye,pitch:b.pose[3],steps:20,dark:false});
  eq([log.entry.from,log.entry.to],[plan.start,plan.start+20]);
  await installHand(p,plan.eye,false);
  await p.evaluate(n=>window.__court.advanceXR(n),2*period);
  log.wheel=await p.evaluate(headset,plan);
  console.log('WHEEL',log.wheel.r,log.wheel.sweep,log.wheel.aim);
  try{await wheel();await leave();}catch(e){if(e!==stopped)throw e;}
  log.history=await p.evaluate(()=>window.__court.history);
  for(const x of srv.requests)eq([x.method,x.status,x.hash],['GET',200,files.get(x.key).hash]);
  eq(errors,[]);eq(log.history.moves,plan.start);log.completed=true;
  console.log('DONE',name,pace,row.t,row.phase,row.game.phase,row.result?.caughtBy,shots.length,'samples',srv.requests.length,'replies');
}finally{
  if(existsSync(out)&&!log.history)log.history=await page.evaluate(()=>window.__court.history).catch(()=>null);
  await browser?.close();await srv.close();
  if(existsSync(out)){
    const z=gzipSync(JSON.stringify(log)+'\n');
    save('record.json.gz',z);console.log('RECORD',sha(z),JSON.stringify(errors));
  }
}
