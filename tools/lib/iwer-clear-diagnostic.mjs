// Isolate a WebGL-loss diagnostic without the game, renderer or any deployed assets.
// The control is explanatory only. Do not disable clearing to turn a live test green.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const {launch}=await import(resolve('tools/lib/harness.mjs'));
const tag=process.argv[2];
assert(typeof tag==='string'&&/^[a-zA-Z0-9-]+$/.test(tag));
const dir='out/work/clear-isolation-'+tag;
mkdirSync(dir);
const lib=readFileSync('node_modules/iwer/build/iwer.min.js');
const report={iwer:JSON.parse(readFileSync('node_modules/iwer/package.json')).version,
 sha256:createHash('sha256').update(lib).digest('hex'),pages:[],isolated:false};
const save=()=>writeFileSync(dir+'/report.json',JSON.stringify(report,null,2)+'\n');
const browser=await launch();
try{
 // Intercept the entire origin. Return only a canvas and the pinned package.
 for(const mode of ['webgl','default','no-clear']){
  const page=await browser.newPage({viewport:{width:160,height:80},deviceScaleFactor:1});
  const row={mode,requests:[],errors:[],console:[]};report.pages.push(row);
  const home='http://127.0.0.1:4199/';
  await page.route('**/*',async route=>{
   const url=route.request().url();
   if(url===home){
    row.requests.push('canvas');
    await route.fulfill({contentType:'text/html',body:'<!doctype html><link rel="icon" href="data:,"><body><canvas id="test" width="160" height="80"></canvas></body>'});
   }else if(url===home+'iwer.min.js'&&mode!=='webgl'){
    row.requests.push('emulator');
    await route.fulfill({contentType:'application/javascript',body:lib});
   }else{row.requests.push('unexpected');await route.abort();}
  });
  page.on('pageerror',e=>row.errors.push({message:e.message,stack:e.stack?.replaceAll(home,'')}));
  page.on('console',e=>{if(e.type()==='error')row.console.push(e.text().slice(0,240));});
  await page.goto(home);
  if(mode!=='webgl')await page.addScriptTag({url:home+'iwer.min.js'});
  const result=await page.evaluate(async mode=>{
   const c=document.querySelector('#test'),gl=c.getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
   const r={game:!!window.__game,three:!!window.THREE,oneCanvas:document.querySelectorAll('canvas').length===1,
    loss:0,returned:0,ended:0,events:[],xrFrames:0,clear:null};
   const frames=async n=>{for(let i=0;i<n;i++)await new Promise(ok=>requestAnimationFrame(()=>ok()));};
   const colour=()=>{const v=gl.getParameter(gl.COLOR_CLEAR_VALUE);return v===null?null:Array.from(v)};
   let phase='start',session;
   addEventListener('error',e=>r.events.push([phase,e.message,e.filename.split('/').at(-1),e.lineno,e.colno,gl.isContextLost()]));
   c.addEventListener('webglcontextlost',e=>{e.preventDefault();r.loss++;r.trustedLoss=e.isTrusted});
   c.addEventListener('webglcontextrestored',e=>{r.returned++;r.trustedReturn=e.isTrusted});
   if(mode!=='webgl'){
    const device=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
    if(mode==='no-clear')device.frameClearEnabled=false;
    r.clear=device.frameClearEnabled;
    device.installRuntime({forceInstall:true});
    session=await navigator.xr.requestSession('immersive-vr');
    session.addEventListener('end',()=>r.ended++);
    session.updateRenderState({baseLayer:new XRWebGLLayer(session,gl)});
    session.requestAnimationFrame(()=>r.xrFrames++);
   }
   await frames(6);r.before=colour();r.startFrames=r.xrFrames;
   phase='unavailable';ext.loseContext();
   await frames(10);r.during=colour();r.lost=gl.isContextLost();r.beforeRestore=r.events.length;
   phase='restoring';ext.restoreContext();
   for(let i=0;i<100&&!r.returned;i++)await frames(1);
   phase='restored';await frames(6);r.after=colour();r.okNow=!gl.isContextLost();
   if(session)await session.end();
   await frames(3);
   return r;
  },mode);
  row.result=result;
  await page.close();save();
  console.log(mode,JSON.stringify({clear:result.clear,loss:result.loss,returned:result.returned,colour:result.during,
    ended:result.ended,errors:row.errors.length,first:row.errors[0]??null,console:row.console.length}));
  assert(!result.game&&!result.three&&result.oneCanvas);
  assert.deepEqual(row.requests,mode==='webgl'?['canvas']:['canvas','emulator']);
  assert(result.trustedLoss&&result.trustedReturn&&result.loss===1&&result.returned===1&&result.lost&&result.okNow);
  assert.equal(result.startFrames,mode==='webgl'?0:1);
  assert.equal(result.ended,mode==='webgl'?0:1);
  assert(Array.isArray(result.before)&&result.during===null&&Array.isArray(result.after));
 }
 const [plain,defaultXR,off]=report.pages;
 const message="Cannot read properties of null (reading '0')";
 assert(defaultXR.result.clear&&!off.result.clear);
 assert(report.pages.every(row=>!row.console.length));
 assert(!plain.errors.length&&!off.errors.length);
 assert(defaultXR.errors.length>0&&defaultXR.errors.every(e=>e.message===message&&e.stack?.includes('iwer.min.js:')));
 assert.equal(defaultXR.result.events.length,defaultXR.errors.length);
 assert(defaultXR.result.events.every(([phase,msg,file,line,col,lost])=>phase!=='restored'&&msg.endsWith(message)&&file==='iwer.min.js'&&line>0&&col>0&&lost));
 report.isolated=true;
 console.log('ISOLATED in the emulator without the game. Not a pass for the game or a diagnosis of older stackless errors.');
}finally{save();await browser.close();}
