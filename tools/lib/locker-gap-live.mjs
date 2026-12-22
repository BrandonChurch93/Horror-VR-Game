// R594. An input source missing for an XR frame is not the same test
// as a grip pose returning null. The actor always starts empty-handed.
// node tools/lib/locker-gap-live.mjs plan|left|right|pair DIR [GAME TREE]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {candidate} from './sentry-exit-live.mjs';
import {plan,hands} from './cover-plan.mjs';
import {pages,scope} from './cover-live.mjs';
import {meter,program} from './cover-sample.mjs';

const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const prior={
  game:'bdf9071b23d39777adc978c337cf8a876a94fab0',tree:'ad2345e2878c757f73b5df31ee4e8187f0dc5573',
  asset:'assets/index-CPyMuQxY.js',js:'aa6586e51adfb9e0f971f54fd2908069e8d8bee11c9885b3f4ad562ecec48cc4',
  html:'c0fb65556153b80b2fab2cf41962e8b8ef7836841f00ef0f6e82a1ee4ef04216',files:130,
  manifest:'322628c0326bfb6eb9a5b98735de3b3c6bab3bf6eae600e971ef16514ff57355'};
export const card='ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)';
export const tests=['gone','step','both','ray','grip','intact'];
export function choose(p,hand){
  const cfg=pages(p).find(q=>q.name==='loss-'+hand+'-1'),locker=cfg.rows.find(r=>r.code==='H22');
  eq([locker.need,locker.push],[.2,.15]);
  const rows=tests.map(kind=>({...locker,kindIn:kind,kindOut:kind,id:'h22-'+kind}));
  const photos=(hand==='left'?['in-half','in-lost','in-returned','in-closed','in-clear','out-returned']:
    ['in-returned','in-clear','out-half','out-lost','out-returned','out-closed','out-clear']).map(k=>'h22-gone-'+k);
  return {...cfg,name:'gap-'+hand,suite:'gap',rows,photos};
}
// Read the actual session, not the gamepad level retained by the game.
export function observe(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),renderers=new Set();
  hub.addEventListener('observe',({detail:r})=>{if(r.isWebGLRenderer)renderers.add(r);});
  let session;
  window.__pads=(c,h)=>{
    const active=[...renderers].filter(r=>r.xr.isPresenting);
    if(active.length!==1)throw Error('XR session count');
    const s=active[0].xr.getSession();
    session??=s;
    if(!s||session!==s)throw Error('XR session changed');
    const list=Array.from(s.inputSources),src=list.find(q=>q.handedness===h);
    return {connected:c.connected,sources:list.map(q=>q.handedness).sort(),
      squeeze:src?.gamepad?.buttons[1]?.value??null,physical:c.inputSource.gamepad.buttons[1].value,
      same:src===c.inputSource,visibility:s.visibilityState};
  };
}
export function script(config){
  let code=program(config);
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once('loss=missing;trace=',"const link=missing!=='source';if(C.connected!==link)C.connected=link;loss=missing;trace=");
  once('key,draws:draw.read(),','key,pad:window.__pads(C,hand),draws:draw.read(),');
  once("await call('lost',kind==='between'?0:1,{at:need?point(need/2):at,squeeze:1,missing:kind==='both'?'both':'grip'});",
    "const mask=kind==='step'||kind==='gone'?'source':kind==='intact'?null:kind;\n"+
    "      await call('lost',kind==='step'?1:0,{at:point(need/2),squeeze:1,missing:mask});");
  // In the uninterrupted control this is deliberate travel. It is
  // recorded as a continuation, not as a bad input.
  once('{kind,base,falsePress,request,acceptance,finish}',"{kind,base,continued:falsePress,request,acceptance,finish}");
  once('attempt.entry?.falsePress,attempt.exit?.falsePress','attempt.entry?.continued,attempt.exit?.continued');
  return code;
}

// Keep the local-only response checks and the reversible lossless
// readbacks used for the earlier grip test. A stopped visit is not a pass.
export async function record(config,code,hook,out,browser,b,processExtra){
  const {eye,name,query,seed}=config,{files,site,summary,iwer}=b;
  const srv=await serve(files,'/'),folder=join(out,name);
  const failed=[],scripts=[],blocked=[];
  mkdirSync(folder);
  const save=(f,bytes)=>{space(bytes.length);writeFileSync(join(folder,f),bytes,{flag:'wx'});};
  let current;
  try{
    const ctx={newPage:async opts=>{
      const page=current=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Cover')||m.type()==='error')console.log(name,m.text());});
      page.on('pageerror',e=>console.log(name,'page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.addInitScript(hook);
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const js=sha(await scripts[0].body());
    eq([js,info.commit,info.seed,info.gl.card],[summary.js,summary.game.slice(0,7),seed,card]);
    eq(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('page crash')));
    });
    const data=await Promise.race([page.evaluate('('+code+')('+JSON.stringify(config)+')'),fault]);
    await page.close();current=null;
    const v={scope,config,summary,script:js,version:browser.version(),card:info.gl.card,iwer:sha(iwer),
      program:sha(code),base:sha(program(config)),hook:sha(hook.toString()),meter:sha(meter.toString()),
      errors,failed,blocked,requests:srv.requests,...data};
    for(const s of v.shots)await store(s,save,eye);
    if(processExtra)await processExtra(v,save);
    const bytes=gzipSync(Buffer.from(JSON.stringify(v)+'\n'),{level:9});save('visit.json.gz',bytes);
    console.log('Saved',name,sha(bytes),v.visits.length,v.shots.length,v.final.t,errors,failed,blocked);
    eq([errors,failed,blocked,srv.requests.filter(v=>v.rejected||v.status!==200)],[[],[],[],[]]);
    eq(v.stop,null);eq(v.shots.map(s=>s.label),config.photos);site.clean();
  }finally{await current?.close();await srv.close();}
}
export async function start(out,target,task){
  eq(realpathSync(dirname(out)),work);eq(dirname(resolve(out)),work);
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrCover[A-Za-z0-9]+ /.exec(read(join(work,'slot.lock/who.txt'),'utf8'))?.[1];
  assert(pid,'Use the exclusive xrCover slot');process.kill(+pid,0);
  space(16*1024*1024);
  const b=await candidate(target);
  if(target.game===prior.game)eq(b.summary,prior);
  console.log('Gap build',JSON.stringify(b.summary));mkdirSync(out);
  const browser=await launch();
  try{eq(browser.version(),'159.0.8154.6');await task(browser,b);}
  finally{await browser.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,out,game=prior.game,tree=prior.tree,...extra]=process.argv.slice(2);
  eq(extra,[]);assert([...hands,'pair','plan'].includes(mode));
  const p=await plan(),todo=hands.filter(h=>!hands.includes(mode)||mode===h).map(h=>choose(p,h));
  for(const c of todo)console.log(c.name,hash(c),sha(script(c)),c.rows.map(r=>r.id),c.photos.length);
  if(mode!=='plan')await start(out,{game,tree},async(browser,b)=>{
    for(const c of todo)await record(c,script(c),observe,out,browser,b);
  });
  process.exit(0);
}
