// R420/R424 combined QA only. Live production page, real browser WebGL loss, simulated Quest.
// The one delayed part is the answer to end(). The page, not this test, must call XR's stop.
import q from 'node:assert/strict';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const {ROOT,serve,launch}=await import(resolve('tools/lib/harness.mjs'));
const {BODY_HZ}=await import(resolve('src/core/time.js'));
const [tag,rev,what]=process.argv.slice(2);
q.equal(process.cwd(),ROOT);
q(/^[a-zA-Z0-9-]+$/.test(tag)&&/^[0-9a-f]{7,40}$/.test(rev));
q(['late','decline','normal'].includes(what));
const dir='out/work/xrlost-'+tag+'/';
fs.mkdirSync(dir);
const view={width:800,height:400};
const r={tag,rev,what,view,emulator:'iwer Meta Quest 3',errors:[],network:[],shots:{},pass:false};
const save=()=>fs.writeFileSync(dir+'report.json',JSON.stringify(r,null,2)+'\n');
const site=await serve({dist:true});
let browser;
try{
  q.equal(new URL(site.url).hostname,'127.0.0.1');
  browser=await launch();
  const page=await browser.newPage({viewport:view,deviceScaleFactor:1});
  const clean=s=>String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,200);
  page.on('pageerror',e=>r.errors.push(clean(e.message)));
  page.on('console',e=>{if(e.type()==='error')r.errors.push(clean(e.text()));});
  page.on('response',s=>{if(s.status()>=400)r.network.push([s.request().resourceType(),s.status()]);});
  page.on('requestfailed',a=>r.network.push([a.resourceType(),clean(a.failure()?.errorText)]));
  page.on('request',a=>{if(/^https?:/.test(a.url())&&!a.url().startsWith(site.url))r.network.push(['outside',a.resourceType()]);});
  const lib=fs.readFileSync(resolve('node_modules/iwer/build/iwer.min.js'),'utf8');
  await page.addInitScript({content:lib+'\n;('+function(where){
    const d=window.__headset=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
    d.installRuntime({forceInstall:true});
    const qa=window.__qa={asked:0,ends:0,events:0,held:false,losses:0,returns:0,bad:0,resizes:[],writes:[],inputs:[]};
    const orig=navigator.xr.requestSession.bind(navigator.xr);
    navigator.xr.requestSession=async function(...args){
      qa.asked++;
      const s=await orig(...args),end=s.end.bind(s);
      qa.headsetEnd=end;
      s.addEventListener('end',()=>qa.events++);
      s.end=function(){
        qa.ends++;
        if(where==='normal')return end();
        return new Promise((ok,no)=>{
          qa.held=true;
          qa.release=()=>{if(!qa.held)throw Error('answer twice');qa.held=false;
            if(where==='late')end().then(ok,no);
            else no(new DOMException('QA refused the request','InvalidStateError'));
          };
        });
      };
      return s;
    };
    addEventListener('unhandledrejection',()=>qa.bad++);
    addEventListener('resize',e=>{if(qa.before)qa.resizes.push([innerWidth,innerHeight,e.isTrusted]);},true);
    for(const name of ['keydown','click'])addEventListener(name,e=>{
      qa.inputs.push([e.type,e.code||e.target.id,e.isTrusted,qa.losses,qa.returns]);
    },true);
    addEventListener('webglcontextlost',e=>{if(e.target.id==='view'){qa.losses++;qa.trustedLoss=e.isTrusted;}},true);
    addEventListener('webglcontextrestored',e=>{if(e.target.id==='view'){qa.returns++;qa.trustedReturn=e.isTrusted;}},true);
    d.position.set(0,1.7,0);d.quaternion.set(0,0,0,1);
    d.controllers.left.position.set(-.3,1.45,-.45);d.controllers.right.position.set(.3,1.25,-.3);
    const gl=()=>document.getElementById('view').getContext('webgl2');
    const sample=qa.read=()=>{
      const v=window.__gameXR.state(),g=window.__game,s=g.screen(),a=window.__sound.facts(),n=g.night();
      const alert=document.getElementById('interrupted'),c=document.getElementById('view'),b=document.getElementById('enter-vr');
      return {at:performance.now(),phase:s.phase,night:s.night,step:n?.step,room:n?.player?.room,
        onTitle:s.title,starts:s.starts,tablet:s.tablet,tier:v.tier,source:v.source,views:v.views,presenting:v.presenting,
        clock:g.clock(),interrupted:g.interrupted(),xr:v.stop,
        counts:v.counts,visibleHands:[v.hands.leftShown,v.hands.rightShown],
        client:{x:v.game.x,z:v.game.z,torch:v.game.torch,tablet:v.game.tablet},
        buttonVisible:b.checkVisibility(),disabled:b.disabled,note:document.getElementById('note')?.textContent,
        audio:{steps:a.steps,stopped:a.stopped,state:a.context,close:a.clockClose,made:a.made},
        alert:alert?{count:document.querySelectorAll('#interrupted').length,words:alert.textContent,role:alert.getAttribute('role'),
          top:document.elementFromPoint(innerWidth/2,innerHeight/2)===alert,visible:alert.checkVisibility(),
          others:[...document.body.children].every(el=>el===alert||el.inert),
          lines:document.body.innerText.split('\n').filter(t=>/reload|refresh/i.test(t))}:null,
        lost:gl().isContextLost(),losses:qa.losses,returns:qa.returns,trustedLoss:qa.trustedLoss,trustedReturn:qa.trustedReturn,
        asked:qa.asked,ends:qa.ends,events:qa.events,held:qa.held,unhandled:qa.bad,buffer:[c.width,c.height],
        // IWER temporarily parents the canvas inside its own fullscreen container.
        // On exit the browser's canvas comes back, outside that inert container.
        extras:[...document.body.children].filter(el=>el!==alert&&!el.inert).map(el=>[el.tagName,el.id,el===c,el.tabIndex]),
        noticeCoversPage:!!alert&&[[1,1],[innerWidth-2,1],[1,innerHeight-2],[innerWidth-2,innerHeight-2],
          [innerWidth/2,innerHeight/2]].every(p=>document.elementFromPoint(...p)===alert),
        sizes:qa.resizes,writes:qa.writes,inputs:qa.inputs};
    };
    qa.trip=()=>{
      if(qa.before)throw Error('once only');
      const c=document.getElementById('view'),ext=gl().getExtension('WEBGL_lose_context');
      new MutationObserver(rows=>{for(const el of rows)qa.writes.push([el.attributeName,el.oldValue,c.getAttribute(el.attributeName),qa.events]);})
        .observe(c,{attributeFilter:['height','width'],attributeOldValue:true});
      qa.restore=()=>ext.restoreContext();
      qa.before=sample();
      ext.loseContext();
      return {before:qa.before,lost:gl().isContextLost()};
    };
  }.toString()+')('+JSON.stringify(what)+');'});
  const wait=(fn,arg,timeout=100000)=>page.waitForFunction(fn,arg,{timeout,polling:80});
  const frames=n=>page.evaluate(n=>new Promise(done=>{
    const step=()=>--n?requestAnimationFrame(step):done();requestAnimationFrame(step);
  }),n);
  const sample=async(key,shot=false)=>{
    const s=r[key]=await page.evaluate(()=>window.__qa.read());
    console.log(key,s.phase,s.room,s.step,s.clock,s.counts.pictures,'XR',s.xr.cameraOn,s.xr.on,'end calls, events',s.ends,s.events,
      'leaves',s.xr.leaves,'sound',s.audio.steps,s.audio.state,'size writes',s.writes.length);
    save();
    if(shot){
      const img=await page.screenshot({path:dir+key+'.png',timeout:60000});
      r.shots[key]=createHash('sha256').update(img).digest('hex');save();
    }
    return s;
  };
  const press=value=>page.evaluate(value=>window.__headset.controllers.right.setButtonValueImmediate('trigger',value),value);
  await page.goto(site.url+'?mode=live&tier=quest&seed=5',{waitUntil:'load',timeout:90000});
  await wait(()=>window.__game?.ready&&window.__gameXR&&document.getElementById('enter-vr')?.checkVisibility()&&
     window.__game.screen().starts?.click&&window.__game.clock().pictures>=3,undefined,180000);
  const info=await page.evaluate(()=>window.__game.ready);
  q.equal(info.commit,rev);q.equal(info.tier,'quest');
  const t=await sample('title');
  q(t.onTitle&&!t.presenting&&t.buttonVisible&&!t.interrupted&&!t.alert&&!t.lost);
  await page.locator('#enter-vr').click({timeout:60000});
  await wait(f=>{const x=window.__gameXR.state();return x.presenting&&x.views===2&&x.counts.pictures>=3&&
    x.counts.titleSteps>=window.__gameXR.numbers.words.startAfter*f+2;},BODY_HZ,180000);
  const headset=await sample('headset');
  q(headset.xr.cameraOn==='rig'&&headset.asked===1&&headset.phase==='title'&&headset.xr.on);
  await press(1);
  await wait(()=>window.__gameXR.state().phase==='night');
  await press(0);
  await wait(()=>window.__game.night()?.step>=2&&window.__sound.facts().steps>0);
  const live=await sample('office',true);
  q(live.presenting&&live.views===2&&live.source==='VR sticks and hands'&&live.night===1&&live.room==='office');
  q(live.audio.state==='running'&&!live.audio.stopped&&!live.interrupted&&!live.xr.stopped);
  await wait(n=>window.__gameXR.state().counts.pictures>=n+2,live.counts.pictures);
  r.trip=await page.evaluate(()=>window.__qa.trip());save();
  const start=r.trip.before;
  q(r.trip.lost&&!start.lost&&start.step>live.step&&start.audio.steps>live.audio.steps&&!start.interrupted);
  q(start.xr.on&&start.xr.cameraOn==='rig'&&start.presenting&&start.views===2&&start.ends===0&&start.events===0);
  await wait(()=>window.__qa.losses&&window.__game.interrupted()&&window.__gameXR.state().stop.stopped&&window.__qa.ends,undefined,30000);
  await frames(10);
  const lost=await sample('lost',true);
  await page.setViewportSize({width:496,height:352});
  await wait(()=>window.__qa.resizes.length);
  await press(1);
  await page.locator('#interrupted').click({timeout:30000});await page.keyboard.press('Tab');
  await page.evaluate(()=>{window.__headset.controllers.left.updateAxes('thumbstick',0,-1);});
  await frames(20);await press(0);
  await page.evaluate(()=>window.__headset.controllers.left.updateAxes('thumbstick',0,0));
  const waiting=await sample('waiting');
  if(what!=='normal'){
    q(waiting.held&&waiting.events===0&&waiting.ends===1&&waiting.xr.endsByHeadset===0&&waiting.xr.leaves===1);
    q(waiting.xr.grant.endInFlight&&!waiting.xr.grant.ended&&waiting.xr.threeShows);
    q.deepEqual(waiting.writes,[]);
  }
  await page.evaluate(()=>window.__qa.restore());
  await wait(()=>window.__qa.returns===1,undefined,30000);
  await frames(15);
  const back=await sample('back');
  await page.setViewportSize(view);
  await wait(()=>window.__qa.resizes.length>=2);
  await page.locator('#interrupted').click({timeout:30000});await page.keyboard.press('Enter');
  await page.evaluate(()=>document.getElementById('enter-vr').click());
  await frames(12);
  const still=await sample('still',true);
  if(what!=='normal'){
    q(still.held&&still.events===0&&still.ends===1&&still.xr.grant.endInFlight&&!still.xr.grant.ended);
    q.deepEqual(still.writes,[]);
    await page.evaluate(()=>window.__qa.release());
    if(what==='decline'){
      await wait(()=>window.__gameXR.state().stop.endsRefused===1,undefined,20000);
      await frames(10);
      const refused=await sample('refused');
      q(!refused.events&&!refused.xr.endsByHeadset&&refused.ends===1&&refused.xr.leaves===1&&!refused.xr.grant.ended);
      await page.evaluate(()=>window.__qa.headsetEnd());
    }
  }
  await wait(()=>window.__qa.events===1&&!window.__gameXR.state().stop.threeShows,undefined,30000);
  await frames(18);
  await page.keyboard.press('Space');await press(1);await frames(8);await press(0);
  const end=await sample('end',true);
  // IWER 2.9.2 onSessionEnd (XRDeviceBase.js) restores the saved width/height,
  // appends the canvas and dispatches a synthetic resize. Three r187 restores
  // pixel ratio (which calls setSize) and size. None may resize the actual buffer.
  const trustedSizes=[[496,352,true],[view.width,view.height,true]];
  q.deepEqual(end.sizes.filter(x=>x[2]),trustedSizes);
  if(what!=='normal'){
    q.deepEqual(still.sizes,trustedSizes);
    q.deepEqual(end.sizes,[...trustedSizes,[view.width,view.height,false]]);
    q.deepEqual(start.buffer,[view.width,view.height]);
    const same=[['width',String(view.width),String(view.width),1],['height',String(view.height),String(view.height),1]];
    q.deepEqual(end.writes,[...same,...same,...same]);
  }else{
    q.deepEqual(end.sizes.filter(x=>!x[2]),[[view.width,view.height,false]]);
  }
  q.deepEqual(end.inputs.filter(a=>a[2]).map(([type,id,,l,h])=>[type,id,l,h]),[
    ['click','enter-vr',0,0],['click','interrupted',1,0],['keydown','Tab',1,0],
    ['click','interrupted',1,1],['keydown','Enter',1,1],['keydown','Space',1,1]]);
  q(end.trustedReturn&&end.events===1&&end.xr.endsByHeadset===1&&end.xr.grant.ended&&!end.xr.threeShows);
  q(!end.xr.grant.endInFlight&&!end.held&&end.xr.endsRefused===(what==='decline'?1:0));
  q(lost.lost&&waiting.lost&&!lost.returns&&!waiting.returns&&!back.lost&&!end.lost&&end.returns===1);
  q(lost.interrupted&&lost.interrupted.pictures===start.clock.pictures&&lost.interrupted.steps===start.clock.steps);
  const words='Graphics interrupted. Reload this page to start again.';
  for(const s of [lost,waiting,back,still,r.refused,end].filter(Boolean)){
    for(const prop of ['clock','counts','phase','night','room','step','source','tier','client'])q.deepEqual(s[prop],start[prop],prop);
    q.deepEqual(s.interrupted,lost.interrupted);
    q.equal(s.audio.steps,start.audio.steps);q(s.audio.stopped&&s.audio.state==='closed');
    q(s.trustedLoss&&s.losses===1&&s.asked===1&&s.ends===1&&s.xr.requests===1&&s.xr.grants===1);
    q(s.xr.stopped&&s.xr.leaves===1&&s.xr.cameraOn==='scene'&&!s.xr.on&&!s.presenting&&!s.xr.button);
    q(s.xr.endsAsked===1&&s.xr.grant.asks===1&&s.xr.grant.left&&s.disabled&&!s.buttonVisible);
    q(!s.onTitle&&!s.tablet&&!s.unhandled&&!s.note);
    q.deepEqual(s.starts,{click:false,key:false});
    q.deepEqual(s.buffer,start.buffer);
    if(!s.events)q.deepEqual(s.writes,[]);
    q.deepEqual(s.extras,s.events?[['CANVAS','view',true,-1]]:[]);
    q(s.noticeCoversPage);
    q.deepEqual(s.alert,{count:1,words,role:'alert',top:true,visible:true,others:!s.events,lines:[words]});
  }
  q.deepEqual(r.errors,[]);q.deepEqual(r.network,[]);
  r.pass=true;
  console.log('XR LIVE LOSS PASS',what,'Single stop; no new picture, night, sound, player step or session. Emulation only.');
}finally{
  save();await browser?.close();await site.close();
}
