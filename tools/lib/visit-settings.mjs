// R534. A real reload of a served, compiled game, not a new makeSettings()
// with a fabricated store. Only the refusal control interferes with a write.
// The two short nights use the same local length override as tools/xrtest.
// node tools/lib/visit-settings.mjs old|test|saved|retry DIR GAME OUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import sharp from 'sharp';
import {media,serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {driver} from './van-xr-live.mjs';
import {sha,hash} from './listener-walk.mjs';

const [mode,dir,game,out,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const read=fs.readFileSync,pack=['old','test'].includes(mode);
eq(extra,[]);assert(pack||['saved','retry'].includes(mode));
assert(/^[0-9a-f]{40}$/.test(game));eq(dirname(resolve(out)),resolve('out/work'));
assert(fs.existsSync('out/work/slot.lock/who.txt'));
eq(fs.realpathSync(dir),resolve(dir));
const files=new Map(),list=[];
for(const k of fs.readdirSync(dir,{recursive:true}).sort()){
  const path=join(dir,k);eq(fs.realpathSync(path),resolve(path));
  if(fs.lstatSync(path).isDirectory())continue;
  assert(fs.statSync(path).isFile()&&media(k));
  const b=read(path);files.set(k,{b,type:media(k),hash:sha(b)});list.push([k,b.length,sha(b)]);
}
const html=files.get('index.html').b.toString(),entry=html.match(/src="(?:[.])?\/(assets\/index-[-\w]+\.js)"/)[1];
const js=files.get(entry).b.toString(),seal=hash(list);
assert(js.includes(game.slice(0,7)));
eq(js.includes('__previewPreferences'),pack);
eq(/localStorage/.test(js),!pack);
if(mode==='old')eq(seal,'fbc5520a9943eef23b889d9429a7d4f0d92e50f5ffec9c4b2ca13c25fee1e85f');
const src=read('node_modules/iwer/build/iwer.min.js');eq(sha(src),driver);
fs.mkdirSync(out);
const site=await serve(files,'/'),errors=[],screens=[],events=[];
const proof={mode,game,seal,entry,js:files.get(entry).hash,html:files.get('index.html').hash,
  errors,screens,events,requests:site.requests,driver};
const put=(k,b)=>fs.writeFileSync(join(out,k),b,{flag:'wx',flush:true});
let browser;
try{
  browser=await launch();proof.browser=browser.version();
  const page=await browser.newPage({viewport:{width:1280,height:640},deviceScaleFactor:1,serviceWorkers:'block'});
  await page.route('**/*',route=>{
    const r=route.request(),reject=admit(r.url(),site.origin,'/',r.method());
    if(!reject)return route.continue();
    errors.push(reject);return route.abort();
  });
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
  page.on('requestfailed',r=>errors.push([new URL(r.url()).pathname,r.failure()?.errorText]));
  await page.addInitScript({content:src.toString()+'\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
  await page.addInitScript(()=>{
    // The board is rendered into a real canvas texture. Read the last text
    // drawn there, not just the Settings controller's report.
    const ctx=CanvasRenderingContext2D.prototype,paint=ctx.fillText;
    const watch=window.__boardWatch={canvas:null,printed:[],deny:false,attempts:[]};
    ctx.fillText=function(...args){
      if(args[0]==='Settings'&&this.canvas.width===1024){watch.canvas=this.canvas;watch.printed=[];}
      if(this.canvas===watch.canvas)watch.printed.push(String(args[0]));
      return Reflect.apply(paint,this,args);
    };
    const set=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      if(k==='horror-vr-game.vr.settings'){
        watch.attempts.push({deny:watch.deny,value:JSON.parse(v)});
        if(watch.deny)throw new DOMException('Refused for this test','QuotaExceededError');
      }
      return Reflect.apply(set,this,[k,v]);
    };
  });
  const go=async reload=>{
    const opts={waitUntil:'domcontentloaded',timeout:120000};
    const response=await (reload?page.reload(opts):page.goto(site.url+'?mode=live&tier=quest&seed=1&sound=0',opts));
    eq(sha(await response.body()),proof.html);
    await page.waitForFunction(()=>window.__gameXR&&window.__game?.screen()?.title&&!document.querySelector('#opening'),null,{timeout:150000});
    const flat=await page.evaluate(()=>{
      const H=window.__headset,X=window.__gameXR;
      X.hold(true,1);H.position.set(0,1.7,0);
      H.controllers.left.position.set(-0.3,1.45,-0.45);H.controllers.right.position.set(0.3,1.25,-0.3);
      return [window.__game.info().commit,H.name,window.isSecureContext,performance.getEntriesByType('navigation')[0].type,X.numbers.hands.light];
    });
    eq(flat,[game.slice(0,7),'Meta Quest 3',true,reload?'reload':'navigate','right']);
    const btn=page.locator('#enter-vr');await btn.waitFor({state:'visible'});eq(await btn.innerText(),'Enter VR');
    await btn.click({timeout:60000});
    await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{polling:100,timeout:90000});
    eq(await btn.innerText(),'Leave VR');events.push({flat});
    const run=await page.evaluate(async({mode,reload,pack})=>{
      const H=window.__headset,X=window.__gameXR,G=window.__game,W=window.__boardWatch;
      const {left:L,right:R}=H.controllers;
      const snaps=[],rows=[];
      const require=(v,s)=>{if(!v)throw Error(s);};
      const draw=async(n,tag)=>{
        X.hold(true,n||1);
        const [t,p,f]=await Promise.all([X.after(n),tag?X.probe():null,tag?X.picture('image/png'):null]);
        require(t.presenting&&t.views===2&&t.wish.hands===2&&t.seen.now==='visible','stereo lost');
        if(tag){
          require(p.state.step===t.step&&f.state.step===t.step,'split frame');
          const s=t.settings,key=X.numbers.settings.key;
          const kept=JSON.parse((window.__previewPreferences??window.localStorage).getItem(key));
          const info={tag,phase:t.phase,step:t.step,starts:t.counts.started,room:G.night().player?.room,
            row:s.row?.key,now:s.now,swapped:s.mirrored,save:s.save,refused:s.refused,unsaved:s.unsaved,flag:s.flag,notes:s.notes,
            reads:s.reads,writes:s.writes,printed:s.shown?[...W.printed]:null,kept,attempts:[...W.attempts],
            eyes:p.eyes,unlike:p.unlike,light:X.numbers.hands.light,flash:G.night().player?.flashlight};
          snaps.push({info,url:f.url,board:s.shown?W.canvas?.toDataURL('image/png'):null});
        }
        rows.push([t.step,t.phase,t.counts.started,t.settings.sel,t.settings.open,t.settings.now.light,t.settings.save,tag]);
        return t;
      };
      const press=async(c,k,tag)=>{
        c.setButtonValueImmediate(k,1);await draw(2);
        c.setButtonValueImmediate(k,0);return draw(2,tag);
      };
      const down=async()=>{
        L.updateAxes('thumbstick',0,1);await draw(2);
        L.updateAxes('thumbstick',0,0);return draw(2);
      };
      await draw(2);let t=await draw(60);
      require(t.phase==='title'&&t.counts.titleSteps>=60,'title not ready');
      const left=reload&&!pack;
      t=await press(left?R:L,left?'b-button':'y-button',reload?'reload':undefined);
      require(t.settings.shown&&t.settings.now.light===(left?'left':'right'),'unexpected board on entry');
      if(!reload){
        for(let i=0;i<5;i++)t=await down();
        require(t.settings.row.key==='light','wrong row');
        W.deny=mode==='retry';
        t=await press(L,'trigger',W.deny?'refusal':'changed');
        require(t.settings.shown&&t.phase==='title'&&X.numbers.hands.light==='left','swap failed');
        if(W.deny){
          W.deny=false;L.updateAxes('thumbstick',0,-1);await draw(2);
          L.updateAxes('thumbstick',0,0);t=await draw(2);
          require(t.settings.row.key==='buzz','wrong retry');
          t=await press(R,'trigger','retry');
        }
        if(mode==='test'){
          H.position.y=1.2;await draw(2);t=await down();
          require(t.settings.row.key==='seat','wrong seat row');
          await press(R,'trigger');await draw(60,'seated');
          await press(R,'trigger');H.position.y=1.7;await draw(60);
        }
        if(pack){
          t=await press(R,'b-button');require(!t.settings.open&&t.phase==='title','close board');
          const duration=X.rules.night;X.rules.night=12;
          t=await press(R,'trigger');require(t.phase==='night'&&t.counts.started===1,'first night missed');
          for(let i=0;i<40&&t.phase!=='title';i++)t=await draw(60);
          require(t.phase==='title'&&rows.some(r=>r[1]==='dawn'),'no return from short night');
          X.rules.night=duration;await draw(60);
          t=await press(R,'trigger');require(t.phase==='night'&&t.counts.started===2,'second night missed');
          t=await draw(60,'second');
          require(t.game.torch,'first beam absent');
          t=await press(L,'trigger');require(!t.game.torch,'left trigger did not switch flashlight off');
        }
      }
      return {snaps,rows};
    },{mode,reload,pack});
    events.push({rows:run.rows});
    for(const {info:r,url,board} of run.snaps){
      console.log(mode,r.tag,r.starts,r.phase,r.light,r.save,r.flag,r.notes[1],r.kept);
      eq(r.eyes.map(e=>e.eye),['left','right']);assert(r.eyes.every(e=>e.lit>.01&&e.mean>1)&&r.unlike>.01);
      const src=Buffer.from(url.split(',')[1],'base64'),png=sharp(src),m=await png.metadata();
      eq([m.width,m.height,m.format],[1280,640,'png']);r.readback=sha(src);
      const pic=await png.jpeg({quality:96,chromaSubsampling:'4:4:4'}).toBuffer();
      put(r.tag+'.jpg',pic);r.pic=sha(pic);
      if(r.printed){
        const image=Buffer.from(board.split(',')[1],'base64');put(r.tag+'.png',image);r.board=sha(image);
        for(const line of [...r.notes,r.flag].filter(Boolean))assert(r.printed.includes(line),line);
        assert(r.printed.includes('the '+r.light+' hand'));
      }
      screens.push(r);
    }
  };
  await go(false);await go(true);
  eq(errors,[]);
  for(const q of site.requests)eq([q.method,q.status,q.hash],['GET',200,files.get(q.key).hash]);
  for(const k of ['index.html',entry])eq(site.requests.filter(r=>r.key===k).length,2);
  const by=Object.fromEntries(screens.map(r=>[r.tag,r])),{changed,refusal,retry,second,reload,seated}=by;
  eq(reload.light,pack?'right':'left');eq(reload.reads,1);
  eq(reload.kept,pack?null:mode==='retry'?{light:'left',buzz:false}:{light:'left'});
  if(pack){
    eq([second.starts,second.room,second.light,second.kept.light,second.flash],[2,'office','left','left',true]);
    assert(screens.every(r=>!r.attempts.length));
  }
  if(mode==='retry'){
    eq([refusal.save,refusal.kept,refusal.unsaved,refusal.refused],['unsaved',null,{light:'left'},1]);
    eq([retry.save,retry.kept,retry.unsaved,retry.attempts.map(r=>r.deny)],['kept',reload.kept,{},[true,false]]);
  }else eq([changed.light,changed.kept,changed.writes],['left',{light:'left'},1]);
  const promise='Kept in this browser for the next visit.';
  if(mode==='test'){
    for(const r of [changed,reload,seated]){
      assert(/reload/i.test(r.flag)&&!r.printed.includes(promise));eq(r.unsaved,{});
    }
    assert(/reload/i.test(changed.notes[1])&&seated.notes[1].startsWith('Seated:'));
  }else for(const r of [changed??retry,reload])assert(r.printed.includes(promise));
  proof.passed=true;
  console.log('Verified',mode,proof.browser,proof.js,site.requests.length,'responses',screens.map(r=>r.tag));
}finally{
  await browser?.close();await site.close();
  const b=Buffer.from(JSON.stringify(proof)+'\n');put('report.json',b);
  console.log('Record',sha(b),'errors',errors);
}
