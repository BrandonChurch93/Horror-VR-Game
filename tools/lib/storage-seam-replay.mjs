// R546. Replay the signed R542/R545 actions with the replacement Storage
// asset, preserving all the original sampling instants and mask redraws.
// node tools/lib/storage-seam-replay.mjs release.json sourceDir out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read,mkdirSync,existsSync,statfsSync,writeFileSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {approach} from './storage-cover-plan.mjs';
import {walkIn,headset} from './storage-cover-page.mjs';
import {serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {sha} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {watch,enterEyes} from './mist-page.mjs';
import {installHand} from '../xrfixdo.mjs';
import {driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';

import {museum,tapes} from './storage-seam-plan.mjs';
import {open} from './storage-cover-check.mjs';

// The reference came back through JSON, so undefined object fields and
// negative zero must cross the same boundary on this side of a comparison.
const plain=x=>JSON.parse(JSON.stringify(x));
const eq=assert.deepEqual,[file,source,out,...extra]=process.argv.slice(2);
eq(extra,[]);
const {v:prior,id}=open(source),{pace}=prior,name='listener';
assert(prior.completed&&id===tapes[pace]);
const lookBack=pace==='run',paced=pace==='ease';
eq(dirname(resolve(out)),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt')&&!existsSync(out));
const pack=await museum(JSON.parse(read(file))),{files,summary}=pack,{keys,plan}=approach(pack,name);
const {game}=summary,{seed,period,hz}=plan,size={width:1280,height:640},query={mode:'live',tier:'quest',seed,sound:0};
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

eq(plain([plan,query,size,driver]),[prior.plan,prior.query,prior.size,prior.driver]);
log.previous=id;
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
  eq(plain(log.wheel),prior.wheel);
  eq(plain([log.browser,log.card,log.title,log.flat,log.entry]),[prior.browser,prior.card,prior.title,prior.flat,prior.entry]);
  const wanted=new Map(prior.shots.map(s=>[s.index,s]));
  for(const a of prior.actions){
    actions.push(a);
    const packet=await page.evaluate(async a=>{
      const d=window.__court,row=await d.act(a);
      return {row,index:d.history.packets.length-1};
    },a);
    row=packet.row;
    const prev=prior.history.packets[packet.index];
    eq([row.tag,row.clock,row.game.steps,row.phase,row.game.phase,row.t],
       [prev.tag,prev.clock,prev.game.steps,prev.phase,prev.game.phase,prev.t],a.tag);
    if(a.tag==='east')log.depart=row.game.steps;
    if(row.phase==='caught'&&!log.interruption){
      log.interruption={tag:a.tag,clock:row.clock,step:row.game.steps,t:row.t,result:row.result,catch:row.catch};
    }
    const s=wanted.get(packet.index);
    if(s)await picture(s.label,s.frames.length===3);
  }
  eq(shots.length,prior.shots.length);
  eq(plain([log.depart,log.interruption]),plain([prior.depart,prior.interruption]));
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
