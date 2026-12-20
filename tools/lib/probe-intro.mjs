// R467. Test the two warnings and the actual left + right eye buffers.
// node tools/lib/probe-intro.mjs GAME NEW_DIRECTORY normal|glide|cuts
// Reading these pixels stalls the renderer. Use probe-headset.mjs separately
// for the two timed laps. No calls to a game clock or simulated timestamps.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {visit} from './report-page.mjs';
import {sha} from './locker-night.mjs';

const [dir,out,key,...rest]=process.argv.slice(2);
assert(dir&&out&&!rest.length&&['normal','glide','cuts'].includes(key));
const size={width:1280,height:640};
const query={mode:'live',probe:1,tier:'quest',sound:0,seed:1,warm:0,xrprobetrail:1};
if(key==='glide')Object.assign(query,{frames:6,xrprobeglide:1});
if(key==='cuts')Object.assign(query,{frames:12,xrprobehold:4,xrprobeblack:1,xrproberise:1});
const device=read('node_modules/iwer/build/iwer.min.js','utf8');
assert.equal(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init={content:device+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});'+
  'h.installRuntime({forceInstall:true});window.__headset=h;}'};

async function observe(mode){
  const h=window.__headset,x=window.__gameXR;
  const ink=[],ctx=CanvasRenderingContext2D.prototype,draw=ctx.fillText;
  ctx.fillText=function(text,u,v,...args){
    const r=draw.call(this,text,u,v,...args),{width,height}=this.canvas;
    if(width===2048&&this.textAlign==='center'&&this.textBaseline==='top'){
      const m=this.measureText(text);
      ink.push({text,width,height,font:this.font,box:[u-m.actualBoundingBoxLeft,
        v-m.actualBoundingBoxAscent,u+m.actualBoundingBoxRight,v+m.actualBoundingBoxDescent]});
    }
    return r;
  };
  const left=h.controllers.left,right=h.controllers.right;
  h.position.set(0,1.62,0);h.quaternion.set(0,0,0,1);
  const set=(c,v)=>c.setButtonValueImmediate('trigger',v);
  // The separate timed visit uses the right trigger. Exercise both here,
  // releasing one first. Neither a single release nor a held trigger starts it.
  set(left,1);set(right,1);
  if(!await x.enter())throw Error('No immersive session');
  const session=h.activeSession;
  const down=()=>[left,right].map(c=>c.inputSource.gamepad.buttons[0].pressed);
  const board=[];
  const wait=async()=>{
    const t=await new Promise(ok=>session.requestAnimationFrame(ms=>ok(ms)));
    const {n,armed,phase,cuts,dark}=x.state().probe;
    board.push({t,n,armed,phase,cuts,dark,down:down()});
    if(board.length>240)throw Error('Board guard did not settle');
  };
  do await wait();while(board.length<3||board.at(-1).t-board[0].t<1100);
  set(right,0);await wait();set(left,0);
  do await wait();while(!board.at(-1).armed);
  const [view,picture]=await Promise.all([x.probe(),x.picture('image/png')]);
  const state=({probe,step,views,tier,words,head,presenting})=>({probe,step,views,tier,words,head,presenting});
  const start=state(view.state);
  if(JSON.stringify(start)!==JSON.stringify(state(picture.state)))throw Error('Not the same draw');
  ctx.fillText=draw;
  const frames=[],receipt={start,ink,board,eyes:view.eyes,advertised:session.frameRate,
    png:picture.url,frames};
  if(mode!=='normal'){
    set(left,1);
    for(let i=0;i<=start.probe.total+1;i++){
      const {state:s,eyes}=await x.probe(),{phase,n,dark,cuts,done}=s.probe;
      frames.push({phase,n,dark,cuts,eyes,down:down(),words:s.words.screen});
      if(i===0)set(left,0);
      if(done)break;
    }
    if(!x.state().probe.done)throw Error('Short walk did not finish');
    await x.probe();
    receipt.result=state(x.state());
  }
  receipt.last=state(x.state());
  return receipt;
}
await visit({dir,out,key,query,size,init,run:async(page,store)=>{
  // Finish the flat test for cuts so the same heavy views are requested as
  // in the timed visit. The normal introduction does not require 3,600 draws.
  if(key==='cuts')await page.waitForFunction(()=>window.__play?.probe?.()?.done,null,{timeout:240000});
  const {png,...r}=await page.evaluate(observe,key);
  assert(png.startsWith('data:image/png;base64,'));
  await store('start',Buffer.from(png.split(',')[1],'base64'));
  await page.evaluate(()=>window.__gameXR.leave());
  await page.waitForFunction(()=>!window.__gameXR.state().presenting);
  const after=await page.evaluate(()=>document.getElementById('probe')?.textContent??null);
  console.log('Report intro',key,r.start.words.screenLines,r.start.probe.places,
    r.board.length,r.ink.length,r.frames.length,r.last.probe.cuts,r.last.probe.phase);
  return {...r,device:sha(device),after};
}});
