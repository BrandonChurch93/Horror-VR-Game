// Lead 958. The flashlight trigger also starts a genuine new night.
// Use a clean page and a real emulated trigger, never the handoff fixture.
// node tools/lib/relay-title.mjs CHECKOUT COMMIT right|left FILE.json.gz
import q from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {admit,serve} from './static-night-package.mjs';
import {inspectBuild,pins} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {watch} from './mist-page.mjs';
import {title} from './statue-light-frame.mjs';
const eq=q.deepEqual;

async function start({hand,height,wait}){
  const d=window.__court,x=window.__gameXR,g=window.__game,h=window.__headset;
  const pad=h.controllers[hand],frames=[],screen=[];
  g.onScreen(v=>screen.push(v));
  h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    const c=h.controllers[side];
    c.position.set(side==='left'?-.22:.22,height-.30,-.33);c.quaternion.set(0,0,0,1);
  }
  x.hold(true,1);d.resumeXR();
  if(!await x.enter())throw Error('title entry');
  async function sample(tag,steps,down){
    if(down!==undefined)pad.setButtonValueImmediate('trigger',down);
    const count=x.state().counts.pictures;
    x.hold(true,steps||1);d.calls++;
    const t=await x.after(steps),v=g.night();
    if(!t.presenting||t.views!==2||t.wish.hands!==2||t.settings.light!==hand||
       t.source!=='VR sticks and hands'||t.counts.pictures!==count+1)throw Error('bad display '+tag);
    const c=[...d.renderers[0].xr.getSession().inputSources].find(p=>p.handedness===hand);
    frames.push({tag,k:t.game.steps,n:t.counts.started,screen:t.phase,night:v.night,
      down:c.gamepad.buttons[0].value,wish:t.wish.flashlight,guard:t.game.torch,beam:t.torch.on,
      rules:v.player?.flashlight??null,room:v.player?.room??null,t:v.t,seed:v.seed,views:t.views});
  }
  await sample('arrive',0);await sample('title',wait);
  await sample('start',0,1);await sample('held',16);
  await sample('up',0,0);await sample('pull',1,1);await sample('off',14,0);
  await sample('again',1,1);await sample('lit',14,0);
  return {frames,screen,device:h.name};
}

export function checkTitle(row,release,hand){
  const {frames,screen,served,errors,query,requests}=row;
  // onScreen reports the current screen at subscription as well as each change.
  eq(row.release,release);eq(served,release.js);eq(screen,['title','night']);eq(errors,[]);
  eq([row.device,query],['Meta Quest 3',{mode:'live',tier:'quest',seed:83,sound:0,xrlight:hand}]);
  q(requests.every(r=>r.method==='GET'&&r.status===200&&!r.rejected));
  eq(requests.filter(r=>r.key===release.asset).map(r=>r.hash),[served]);
  eq(frames.slice(0,2).map(f=>[f.tag,f.screen,f.night,f.down]),[['arrive','title',0,0],['title','title',0,0]]);
  const a=frames.slice(2);
  q(a.every(f=>f.screen==='night'&&f.night===1&&f.n===1&&f.views===2&&f.room==='office'&&f.seed===83));
  eq(a.map(f=>[f.tag,f.k,f.down,f.wish,f.guard,f.beam]),[
    ['start',0,1,true,true,true],['held',16,1,true,true,true],['up',16,0,true,true,true],
    ['pull',17,1,false,false,false],['off',31,0,false,false,false],
    ['again',32,1,true,true,true],['lit',46,0,true,true,true]]);
  eq(a.map(f=>[f.t,f.rules]),[[0,false],[.25,true],[.25,true],[.25,true],[.50,false],[.50,false],[.75,true]]);
  return frames;
}

async function main(){
  const [dir,id,hand,out,...extra]=process.argv.slice(2);
  q(!extra.length&&['left','right'].includes(hand));eq(dirname(resolve(out)),resolve('out/work'));
  const release=pins(id),{site,files,summary}=inspectBuild(dir);eq(summary.game,id);
  const {XR}=await site.load('src/xr/numbers.js'),{BODY_HZ}=await site.load('src/core/time.js');
  const height=JSON.parse(site.read('config/rules.json')).hand.eye,wait=XR.words.startAfter*BODY_HZ;
  eq([wait,height],[60,1.62]);
  const iwer=read('node_modules/iwer/build/iwer.min.js'),errors=[];
  const srv=await serve(files,'/'),browser=await launch();
  const query={mode:'live',tier:'quest',seed:83,sound:0,xrlight:hand};
  const record={release,query,iwer:sha(iwer),errors,requests:srv.requests,version:browser.version()};
  try{
    const ctx=await browser.newContext({viewport:{width:640,height:320},deviceScaleFactor:1,serviceWorkers:'block'});
    await ctx.route('**/*',a=>{
      const r=a.request(),why=admit(r.url(),srv.origin,'/',r.method());
      if(!why)return a.continue();errors.push(why);return a.abort();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const p=await ctx.newPage();
    p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url()));
    p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
    await p.addInitScript(watch);
    await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
    const req=p.waitForResponse(srv.url+release.asset,{timeout:90000});
    eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
    record.served=sha(await(await req).body());eq(record.served,release.js);
    await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});await p.evaluate(()=>window.__game.ready);
    const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;
    eq(info.commit,id.slice(0,7));eq(await p.evaluate(title),[true,'statue',true,0]);
    Object.assign(record,await p.evaluate(start,{hand,height,wait}));await ctx.close();
  }finally{await browser.close();await srv.close();}
  site.clean();const raw=JSON.stringify(record)+'\n';write(out,gzipSync(raw,{level:9}),{flag:'wx'});
  const b=read(out);eq(gunzipSync(b).toString(),raw);
  console.table(record.frames);checkTitle(JSON.parse(raw),release,hand);
  console.log('TITLE PASS',hand,id,sha(b));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await main();
