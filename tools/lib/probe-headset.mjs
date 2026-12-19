// R465/466. Short, real WebXR code path in IWER, not a device benchmark.
// Two independent callback streams. Do not read pixels in either timed lap.
// node tools/lib/probe-headset.mjs GAME OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {visit} from './report-page.mjs';
import {sha} from './locker-night.mjs';

const [dir,out,...extra]=process.argv.slice(2);
assert(dir&&out&&!extra.length);
const size={width:1280,height:640};
// Same shortened route and cut envelope as the owner's xrtest part 3.
const query={mode:'live',probe:1,tier:'quest',sound:0,seed:1,warm:0,
  frames:12,xrprobehold:4,xrprobeblack:1,xrproberise:1,xrprobetrail:1};
const device=read('node_modules/iwer/build/iwer.min.js','utf8');
const witness=read(new URL('./probe-browser.js',import.meta.url),'utf8');
assert.equal(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init={content:device+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});'+
  'h.installRuntime({forceInstall:true});window.__headset=h;}\n'+witness};

async function begin(){
  const H=window.__headset,X=window.__gameXR;
  const ink=[],original=CanvasRenderingContext2D.prototype.fillText;
  window.__ink=ink;
  CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...tail){
    const result=original.call(this,text,x,y,...tail),{width,height}=this.canvas;
    if(width===2048&&this.textAlign==='center'&&this.textBaseline==='top'){
      const m=this.measureText(text);
      ink.push({text,width,height,font:this.font,box:[
        x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,
        x+m.actualBoundingBoxRight,y+m.actualBoundingBoxDescent]});
    }
    return result;
  };
  H.position.set(0,1.62,0);H.quaternion.set(0,0,0,1);
  const right=H.controllers.right;
  right.setButtonValueImmediate('trigger',1);
  if(!await X.enter())throw Error('Could not enter');
  const session=H.activeSession;
  // Schedule our own callbacks after the game's. Never intercept a frame
  // or manufacture a time. Hold the trigger through the start guard.
  const frame=()=>new Promise(resolve=>session.requestAnimationFrame(t=>resolve(t)));
  const held=[];
  do {
    const t=await frame(),p=X.state().probe;
    held.push([t,p.n,p.armed,p.phase,right.inputSource.gamepad.buttons[0].pressed]);
  }while(held.length<120&&(held.length<3||held.at(-1)[0]-held[0][0]<1100));
  right.setButtonValueImmediate('trigger',0);
  const released=[];
  do{
    const t=await frame(),p=X.state().probe;
    released.push([t,p.n,p.armed,p.phase,right.inputSource.gamepad.buttons[0].pressed]);
  }while(released.length<120&&!released.at(-1)[2]);
  return {held,released,advertised:session.frameRate??null,ink:ink.splice(0)};
}
async function trace(){
  const X=window.__gameXR,H=window.__headset,R=H.controllers.right,s=H.activeSession;
  R.setButtonValueImmediate('trigger',1);
  const stamps=[];
  await new Promise((resolve,reject)=>{
    function now(t){
      const p=X.state().probe;
      stamps.push([t,p.n,p.phase,p.dark,R.inputSource.gamepad.buttons[0].pressed]);
      if(p.n===1)R.setButtonValueImmediate('trigger',0);
      if(p.done)return resolve();
      if(stamps.length>p.total+3)return reject(Error('Did not advance'));
      s.requestAnimationFrame(now);
    }
    s.requestAnimationFrame(now);
  });
  return {stamps,facts:window.__play.probe()};
}
const panel=()=>{
  const p=document.getElementById('probe'),box=p.getBoundingClientRect(),style=getComputedStyle(p);
  return {text:p.textContent,position:[box.x,box.y,box.width,box.height],overflow:style.overflow,
    scroll:[p.clientWidth,p.scrollWidth,p.clientHeight,p.scrollHeight],visibility:document.visibilityState};
};
await visit({dir,out,key:'probe',query,size,init,run:async (page,store)=>{
  page.setDefaultTimeout(180000);
  const photo=async name=>{
    const {url,state}=await page.evaluate(()=>window.__gameXR.picture('image/png'));
    assert(url.startsWith('data:image/png;base64,'));
    await store(name,Buffer.from(url.split(',')[1],'base64'));
    const {probe,step,views,tier,words,head,presenting}=state;
    return {probe,step,views,tier,words,head,presenting};
  };
  await page.waitForFunction(()=>window.__play?.probe?.()?.done);
  const flat=await page.evaluate(()=>window.__walkRead());
  console.log('Report flat',flat.trace.stamps.length,flat.facts.text);
  const before=await page.evaluate(panel);
  await store('flat',await page.screenshot({type:'png'}));
  const trigger=await page.evaluate(begin);
  const start=await photo('start');
  console.log('Report board',start.probe.phase,start.probe.armed,start.probe.places);
  const xr=await page.evaluate(trace);
  await page.waitForFunction(()=>window.__gameXR.state().words.screen==='probe');
  const finish=await photo('result');
  const ink=await page.evaluate(()=>window.__ink);
  console.log('Report XR',xr.stamps.length,finish.probe.text);
  await page.evaluate(()=>window.__gameXR.leave());
  await page.waitForFunction(()=>!window.__gameXR.state().presenting);
  const after=await page.evaluate(panel);
  await store('after',await page.screenshot({type:'png'}));
  return {device:sha(device),witness:sha(witness),flat,before,trigger,start,xr,finish,ink,after};
}});
