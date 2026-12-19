// node tools/lib/case-live.mjs CHECKOUT REV quest|desktop|stereo OUT [ORIGINAL_OUT]
// Deliberately no teleport, fixture, accelerated clock, forced fault,
// material change or camera override. Use the normal repair on each path.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {misty,pins} from './comfort-release.mjs';
import {reading,run,visits} from './fault-route.mjs';
import {museum} from './shelter-route.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {gl} from './xr-edge-pair.mjs';
import {watch,eyes,enterEyes} from './mist-page.mjs';
import {store} from './mist-save.mjs';
import {installHand} from '../xrfixdo.mjs';
import {sampleCase} from './case-rays.mjs';
import {beginCase,driveCase} from './case-page.mjs';

const [dir,id,view,out,paired,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const stereo=view==='stereo',old=id===misty.game,release=pins(id);
assert(!extra.length&&['desktop','quest','stereo'].includes(view));
for(const path of [dir,out,paired].filter(Boolean))eq(dirname(resolve(path)),resolve('out/work'));
eq(!!paired,!old);
const m=await museum(dir,release),{hz,pkg}=m;
m.xr=(await pkg.site.load('src/xr/numbers.js')).XR;
const {commands,row}=run(m,visits.find(v=>v.code==='J7')),{shots}=row;
eq(digest(row),'20b83dfa981a05d402c36a3b2373b87cf5846c56933dd7684d9b55fb394c9552');
eq(digest(commands),'b3890de95dae765139e852b8fc602810bc834f4e791f3b247ee67bca8f0d8dd1');
const query={mode:'live',tier:stereo?'quest':view,seed:row.seed,sound:0};
const width=view==='quest'?640:1280,size={width,height:stereo?width/2:width*9/16};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
eq(sha(read('tools/xrfixdo.mjs')),sha(pkg.site.read('tools/xrfixdo.mjs')));
mkdirSync(out);
const storage=store(out,paired),srv=await serve(pkg.files,'/'),errors=[],frames=[],browser=await launch();
const record={release,view,query,size,version:browser.version(),device:stereo?sha(iwer):null,
  row,commands:digest(commands),errors,frames,requests:srv.requests,files:storage.files};
console.log('Case walk',view,release.game,row.seed,row.shots,row.stats.metres);
try{
  const ctx=await browser.newContext({viewport:size,serviceWorkers:'block',deviceScaleFactor:1});
  await ctx.route('**/*',a=>{
    const r=a.request(),denied=admit(r.url(),srv.origin,'/',r.method());
    if(!denied)return a.continue();
    errors.push(denied);return a.abort();
  });
  await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
  const p=await ctx.newPage();
  await p.addInitScript(watch);
  if(stereo)await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
  p.on('pageerror',e=>{errors.push(String(e));console.log(String(e));});
  p.on('console',e=>{if(e.type()==='error'){errors.push(e.text());console.log(e.text());}});
  p.on('requestfailed',r=>errors.push([r.url(),r.failure()?.errorText]));
  const req=p.waitForResponse(srv.url+release.asset,{timeout:90000});
  eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
  record.served=sha(await(await req).body());eq(record.served,release.js);
  await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});
  await p.evaluate(()=>window.__game.ready);
  const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;
  eq([info.commit,info.tier,info.mode,info.seed],[id.slice(0,7),query.tier,'live',97]);
  record.title=await p.evaluate(title);eq(record.title,[true,'statue',true,0]);
  await p.keyboard.press('Enter');await p.waitForFunction(()=>window.__game.night()?.phase==='night');
  if(!old)record.idle=await p.evaluate(()=>{
    const g=window.__game,{tells,lenses}=g.things().tellLight;
    return {step:g.clock().steps,key:tells.find(q=>q.code==='J7'),lenses};
  });
  await p.evaluate('window.__reading=('+reading+');window.__sampleCase=('+sampleCase+');void 0');
  await p.evaluate(beginCase,{commands,hz,size});
  const stop=k=>p.evaluate(k=>window.__court.stop(k),k);
  const step=n=>p.evaluate(n=>window.__court.advanceXR(n),n);
  async function photo(tag){
    let png,obs;
    if(stereo){
      const {url,...result}=await p.evaluate(eyes);obs=result;
      const prefix='data:image/png;base64,';assert(url.startsWith(prefix));
      png=Buffer.from(url.slice(prefix.length),'base64');
    }else{
      obs={state:await p.evaluate(()=>window.__court.state())};
      png=await p.screenshot({type:'png',timeout:90000});
      eq(await p.evaluate(()=>window.__court.state()),obs.state);
    }
    const {rgb,...im}=await storage.save(tag,png,view==='quest'?'red':null);
    eq([im.width,im.height],[width,size.height]);eq(errors,[]);
    if(stereo)eq(obs.gl,[gl(rgb,size.height,0),gl(rgb,size.height,1)]);
    const f={tag,...obs,...im},s=f.state;
    eq([s.room,s.torch,s.tablet,s.job.code,s.views.length],['antiq',true,false,'J7',stereo?2:1]);
    frames.push(f);
    console.log(tag,s.k,s.t,s.job.worked,s.piece.grips.map(a=>a.value),s.piece.colour,im.raw.slice(0,16));
    return f;
  }
  const head=m.data.rules.hand.eye;
  if(stereo){
    const s=shots.red-20;await stop(s);
    const b=await p.evaluate(()=>window.__court.state());
    record.entry=await p.evaluate(enterEyes,{height:head,pitch:b.pose[3],steps:20,dark:false});
    eq([record.entry.from,record.entry.to],[s,shots.red]);
    await installHand(p,head);
  }
  for(const tag of ['red','dim','ready']){
    if(!stereo)await stop(shots[tag]);
    else if(tag!=='red')await step(m.period);
    const f=await photo(tag);eq(f.state.k,shots[tag]);
  }
  if(stereo){
    await p.evaluate(driveCase,3);
    await p.evaluate(async()=>{await window.__fx.touch('J7');});
    await photo('take');
    record.travel=[];
    for(const [tag,work] of [['swing',.75],['half',1.5],['retake',1.75],['key',2.25],['fixed',3]]){
      record.travel.push(await p.evaluate(w=>window.__court.travel(w),work));await photo(tag);
    }
    await p.evaluate(()=>window.__court.finish());await step(hz);await photo('green');
  }else{
    eq(await p.evaluate(()=>window.__game.source(null)),true);
    await p.keyboard.down('e');
    for(const [tag,k] of [['swing',shots.half-3*m.period],['half',shots.half],['key',shots.half+3*m.period],['fixed',shots.fixed]]){
      await stop(k);await photo(tag);
    }
    await p.keyboard.up('e');await stop(shots.green);await photo('green');
  }
  record.history=await p.evaluate(()=>window.__court.history);
  await ctx.close();
}finally{await browser.close();await srv.close();}
pkg.site.clean();eq(errors,[]);
const b=gzipSync(JSON.stringify(record)+'\n',{level:9});
storage.add('session.json.gz',b);
console.log('STORED',view,id,frames.length,'draws',Object.keys(record.files).length,'unique',
  record.requests.length,'requests',record.history.steps.length,'rules',sha(b));
