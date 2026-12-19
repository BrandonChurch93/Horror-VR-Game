// R442. Test-only positions in the Great Hall, nobody hunts. The option
// comes from the game's URL. No tuning or change to the running game.
// node tools/lib/xr-edge-live.mjs <checkout> --plan
// node tools/lib/xr-edge-live.mjs <checkout> <new-tag> [320|800] [--align-title] [--pack-rgb]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import {frameWriter, packed} from './xr-edge-storage.mjs';
import { actors, pose, readPair, sha, turnBuild } from './xr-edge-pair.mjs';

const [checkout,tag,count='320',mode,storage,...extra]=process.argv.slice(2),n=Number(count);
assert(!mode||mode==='--align-title');
assert(!extra.length && (!storage||storage==='--pack-rgb'));
assert(checkout && (tag==='--plan'||/^[a-z][a-z0-9-]*$/.test(tag)) && [320,800].includes(n));
const root=realpathSync(checkout),out=resolve('out/work/edge-'+tag);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const load=name=>import(pathToFileURL(join(root,name)).href);
const read=name=>readFileSync(join(root,name)),json=name=>JSON.parse(read(name));
const pin=turnBuild(git('rev-parse','HEAD'));
const {game:rev,tree,js:script}=pin;
const path=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('rev-parse','HEAD^{tree}'),tree);
  assert.equal(sha(read('dist/index.html')),pin.html);
  assert.equal(path,pin.asset);
  assert.equal(git('status','--porcelain','--','src','data','config','public','tools','package*.json','index.html','vite.config.js'),'');
  assert.equal(sha(read('dist/'+path)),script);
  assert.equal(json('node_modules/iwer/package.json').version,'2.9.2');
  assert.equal(json('node_modules/three/package.json').version,'0.187.0');
}
clean();
const { BODY_DT }=await load('src/core/time.js'),{ XR }=await load('src/xr/numbers.js');
const { makeBody }=await load('src/xr/body.js'),{ makeInput }=await load('src/xr/input.js');
const { serve,launch,openGame,ROOT }=await load('tools/lib/harness.mjs');
assert.equal(ROOT,root);
const grid=json('data/nav.json'),rules=json('config/rules.json'),free=read('data/free.u8'),sight=read('data/sight.u8');
const settle=Math.ceil(XR.dark.cut/BODY_DT)+2;
const x=pose.x,z=pose.z,target=z-pose.distance;
function preflight(){
  assert.equal(rules.hand.eye,pose.eye);
  assert.deepEqual([BODY_DT,XR.turn.mode,XR.turn.smooth,XR.edge.on],[1/60,'smooth',pose.speed,false]);
  assert(settle*BODY_DT>XR.edge.time && (pose.step+settle)*actors.length*BODY_DT<Math.min(...rules.wakes));
  const rect=json('data/map.json').rooms.find(r=>r.id==='hall').rects;
  const body=makeBody({grid,free,sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  for(let j=0;j<=120;j++){
    const y=target+j*pose.distance/120;
    assert(rect.some(([a,b,c,d])=>a<x && x<c && b<y && y<d));
    const k=Math.floor(y/grid.res)*grid.NX+Math.floor(x/grid.res);
    assert(!body.solid(x,y) && free[k]===1 && sight[k]===0);
  }
  body.setHead(0,pose.eye,0,0,0); body.place(x,z,0);
  const input=makeInput(),pad={handedness:'right',gamepad:{
    axes:[0,0,-1,0],buttons:Array.from({length:6},()=>({value:0,pressed:false}))}};
  for(let k=1;k<=pose.step;k++){
    const b={x,z,phase:'free',yaw:body.state.look,pitch:0};
    const wish=input.read({inputSources:[pad]},null,null,BODY_DT);
    assert.equal(wish.turn,-1);
    body.ask(wish,b); body.after(b,false);
    assert(Math.abs(body.rig(0).yaw*180/Math.PI-(k-1)*BODY_DT*pose.speed)<1e-6);
    assert(Math.abs(body.state.look*180/Math.PI-k*BODY_DT*pose.speed)<1e-6);
    assert.equal(body.state.dark,0);
  }
  assert.equal((pose.step-1)*BODY_DT*pose.speed,pose.degrees);
  const show=read('src/xr/index.js').toString();
  for(const needle of ['clock.alpha = 0;', 'const r = body.rig(clock.alpha);','numbers: XR,','leaveOut: (who','probe: () =>']) assert(show.includes(needle));
  console.log('QA preflight only:',rev,path,pose,'settle',settle,'body yaw',body.state.look*180/Math.PI,
    'held drawing yaw',body.rig(0).yaw*180/Math.PI,'121 clear floor and sight samples');
}
preflight();

// holdAt(0) holds the night, not the title. game.frame still uses all the
// steps since the page started, including time on the title (e.g. dust).
// In the paired control issue a fixed display timestamp only once the
// title opens, and release before XR entry. Don't set a game clock or
// change any game code. The original unaligned trial remains reproducible.
function titleFrames(){
  const original=window.requestAnimationFrame;
  let opened=null,active=true;
  const tick=fn=>original.call(window,ms=>{
    if(active && opened===null && window.__game?.screen()?.starts.click)opened=ms;
    fn(active && opened!==null ? opened:ms);
  });
  window.requestAnimationFrame=tick;
  window.__releaseTitle=()=>{
    if(!active || opened===null || window.requestAnimationFrame!==tick)throw Error('Title not aligned');
    active=false;
    window.requestAnimationFrame=original;
    delete window.__releaseTitle;
    return window.__game.clock().steps;
  };
}

// Runs in a clean emulated session. The only mask is leaveOut, which skips
// this rig's geometry and keeps its lights. Nothing advances between shots.
async function sample({a,i,settle,turned}){
  const G=window.__game,X=window.__gameXR,H=window.__headset;
  const check=(ok,msg)=>{if(!ok)throw new Error(msg);};
  if(!turned){
    H.controllers.right.updateAxes('thumbstick',0,0);
    if(i)check(G.stand(i-1),'release prior stand-in');
    check(X.place(a.x,a.z,0),'player fixture');
    check(G.stand(i,a.x,a.z-a.distance,a.x,a.z),'stand-in fixture');
    X.hold(true,settle); await X.after(settle);
  }else{
    H.controllers.right.updateAxes('thumbstick',-1,0);
    X.hold(true,4); await X.after(a.step);
  }
  const compact=s=>{
    const night=G.night();
    return {figure:G.screen().creatures[i],phase:s.phase,player:s.game.phase,seed:night.seed,rule:night.step,
      awake:night.creatures[i].awake,source:s.source,presenting:s.presenting,views:s.views,hands:s.wish.hands,
      steps:s.game.steps,asked:s.asked,head:s.head,bodyYaw:s.body.look,turn:s.wish.turn,
      pageStep:s.step,alpha:G.clock().alpha,beam:s.torch,
      tablet:s.game.tablet,torch:s.game.torch,veil:s.veil,
      option:X.numbers.edge.on,speed:X.numbers.turn.smooth,mode:X.numbers.turn.mode};
  };
  const result={frames:[]};
  let masked=false;
  try{
    for(const mask of [false,true,false]){
      if(mask!==masked){
        const value=X.leaveOut(i,mask); masked=mask;
        result.parts??=value; check(value>0 && value===result.parts,'mask count');
      }
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      check(f.state.counts.pictures===p.state.counts.pictures,'GL is not from this picture');
      const s=compact(f.state); result.state??=s;
      check(JSON.stringify(s)===JSON.stringify(result.state),'movement during held frame');
      result.frames.push({masked:mask,url:f.url,gl:p.eyes,step:s.steps,picture:p.state.counts.pictures});
    }
  }finally{if(masked)X.leaveOut(i,false);}
  return result;
}

async function capture(){
  assert(!existsSync(out)); mkdirSync(out);
  const report={rev,tree,script,pose,actors,eyePixels:n,title:mode?'aligned':'live',visits:[]};
  if(storage)report.storage=packed;
  const save=frameWriter(out,n,report.storage);
  const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(f=>f.slice(7)));
  const init=read('node_modules/iwer/build/iwer.min.js').toString()+
    '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
  const site=await serve({dist:true});
  let browser;
  try{
    browser=await launch();
    for(const edge of [false,true]){
      const v={edge,cases:[],network:[]};report.visits.push(v);
      let js;
      const ctx={newPage:async opts=>{
        const p=await browser.newPage(opts);
        await p.addInitScript({content:init});
        if(mode)await p.addInitScript(titleFrames);
        p.on('response',r=>{if(r.url()===site.url+path)js=r;if(r.status()>=400)v.network.push([r.url(),r.status()]);});
        p.on('requestfailed',r=>v.network.push([r.url(),r.failure()?.errorText]));
        await p.route('**/*',route=>{
          const r=route.request(),u=new URL(r.url()),key=decodeURIComponent(u.pathname).slice(1);
          if(r.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
          if(!key||key.startsWith('assets/'))return route.continue();
          // Also works with a dist made with copyPublicDir:false.
          if(!files.has(key))return route.abort();
          const disk=realpathSync(join(root,'public',key));
          if(!disk.startsWith(join(root,'public')+sep))return route.abort();
          return route.fulfill({path:disk});
        });
        return p;
      }};
      const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:pose.seed,
        ...(edge?{xredge:1}:{})},{width:2*n,height:n});
      v.errors=errors;v.bundle=sha(await js.body());assert.equal(v.bundle,script);assert(rev.startsWith(info.commit));
      if(mode)await page.waitForFunction(()=>window.__game.clock().pictures>0 && window.__game.screen()?.starts.key);
      assert.equal(await page.evaluate(()=>window.__game.holdAt(0)),0);
      await page.keyboard.press('Enter');
      await page.waitForFunction(()=>window.__game.night()?.phase==='night');
      v.titleSteps=await page.evaluate(aligned=>aligned?window.__releaseTitle():window.__game.clock().steps,!!mode);
      if(mode)assert.equal(v.titleSteps,0);
      console.log('title',report.title,'step',v.titleSteps);
      assert(await page.evaluate(async a=>{
        const X=window.__gameXR,H=window.__headset;
        if(X.state().game.steps!==0)return false;
        H.position.set(0,a.eye,0); H.quaternion.set(0,0,0,1);
        for(const side of ['left','right']){
          const c=H.controllers[side];c.position.set(side==='left'?-.2:.2,1.05,-.25); c.quaternion.set(0,0,0,1);
        }
        X.hold(true,1);if(!await X.enter())return false;
        const r=await X.after(0);return r.presenting && r.views===2 && r.game.steps===0;
      },pose),'session start at body step zero');
      for(const [i,actor] of actors.entries())for(const turned of [false,true]){
        const r=await page.evaluate(sample,{a:pose,i,settle,turned});
        await save(r.frames,turned?(edge?'rim':'turn'):'front');
        v.cases.push(r);
        console.log(edge?'on':'off',actor,turned?'turn':'front',r.state.steps,r.state.head.yaw,r.state.veil);
        writeFileSync(join(out,[Number(edge),actor,Number(turned)].join('-')+'.json'),JSON.stringify(r)+'\n',{flag:'wx'});
      }
      await page.close();
    }
  }finally{await browser?.close(); await site.close();}
  clean();
  writeFileSync(join(out,'study.json'),JSON.stringify(report,null,2)+'\n',{flag:'wx'});
  console.log(JSON.stringify(await readPair(out),null,2));
}
if(tag!=='--plan')await capture();
