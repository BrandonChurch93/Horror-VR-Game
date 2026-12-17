// R420, live desktop, local committed preview only. No holdAt, clock override,
// fake webglcontextlost, navigation, mutation of the game or edited packet.
// node tools/lib/preview-interrupt-check.mjs <fresh-tag> <rev> ready|office [--before]
import {preview} from 'vite';
import {createHash} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import q from 'node:assert/strict';
import {ROOT,launch} from './harness.mjs';
import {presented,officePixels} from './preview-office-pixels.mjs';

const {positionals,values:{before}}=parseArgs({
  options:{before:{type:'boolean',default:false}},allowPositionals:true
});
const [tag,rev,at]=positionals;
q.equal(positionals.length,3);
q(/^[a-zA-Z0-9-]+$/.test(tag)&&/^[a-f0-9]{7,40}$/.test(rev));
q(['ready','office'].includes(at));
const packet='out/work/play-preview',dir='out/work/interrupt-'+tag+'/';
const html=readFileSync(packet+'/index.html','utf8');
q(html.includes('data-controls="committed"'));
const entry=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const bytes=readFileSync(packet+'/'+entry),hash=b=>createHash('sha256').update(b).digest('hex');
q(bytes.includes(rev));
const wide={width:1280,height:720},narrow={width:375,height:520};
const m={rev,entry,hash:hash(bytes),at,before,wide,narrow,images:{},packs:0,errors:[],bad:[],observed:false,passed:false};
mkdirSync(dir);
const save=()=>writeFileSync(dir+'report.json',JSON.stringify(m,null,2)+'\n');
const site=await preview({configFile:false,root:ROOT,logLevel:'error',build:{outDir:packet},
  preview:{host:'127.0.0.1',port:4197,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
let browser;
try{
  const url=site.resolvedUrls.local[0];
  q.equal(new URL(url).hostname,'127.0.0.1');
  browser=await launch();
  const page=await browser.newPage({viewport:wide,deviceScaleFactor:1});
  const clean=s=>String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,180);
  page.on('pageerror',e=>m.errors.push(clean(e.message)));
  page.on('console',e=>{if(e.type()==='error')m.errors.push(clean(e.text()));});
  page.on('requestfailed',r=>m.bad.push([r.resourceType(),clean(r.failure()?.errorText)]));
  page.on('response',r=>{
    if(r.status()>=400)m.bad.push([r.request().resourceType(),r.status()]);
    if(new URL(r.url()).pathname.includes('/packs/'))m.packs++;
  });
  await page.addInitScript(at=>{
    if(self===top||location.hostname!=='127.0.0.1')return;
    const t=window.__stopProbe={lost:0,restored:0,sizes:[],writes:[],inputs:[]};
    let gl,ext,canvas;
    const read=t.read=()=>{
      const g=window.__game,s=g.screen(),n=g.night(),a=window.__sound?.facts?.(),op=document.getElementById('opening');
      const words=document.body.innerText.split('\n').map(x=>x.trim()).filter(x=>/reload|refresh/i.test(x));
      return {ready:t.ready,pictures:g.clock().pictures,body:g.clock().steps,phase:s.phase,night:s.night,
        title:s.title,tablet:s.tablet,step:n?.step,room:n?.player?.room,holding:n?.player?.holding,
        sound:a?.steps,context:a?.context,hidden:document.hidden,focus:document.hasFocus(),
        cover:op?.querySelector('p')?.innerText??null,front:!!op?.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)),
        note:document.getElementById('note')?.textContent?.slice(0,160),words,
        loading:!!document.getElementById('loading'),warm:window.__play?.loaded?.()?.ran,
        viewport:[innerWidth,innerHeight],buffer:[canvas.width,canvas.height],writes:t.writes.length,
        lost:t.lost,restored:t.restored,active:!gl.isContextLost(),pace:window.__play?.pace?.()};
    };
    t.lose=()=>{
      if(t.start||!ext||gl.isContextLost())throw Error('Need one fresh context at interruption');
      t.start=read();
      new MutationObserver(rows=>{
        for(const r of rows)t.writes.push({key:r.attributeName,from:r.oldValue,to:canvas.getAttribute(r.attributeName),
          active:!gl.isContextLost(),viewport:[innerWidth,innerHeight]});
      }).observe(canvas,{attributeFilter:['width','height'],attributeOldValue:true});
      ext.loseContext();
      t.requested=read();
    };
    t.restore=()=>ext.restoreContext();
    addEventListener('webglcontextlost',e=>{
      if(e.target===canvas){t.lost++;t.onLoss=read();}
    },true);
    addEventListener('webglcontextrestored',e=>{
      if(e.target===canvas){t.restored++;t.onReturn=read();}
    },true);
    addEventListener('resize',e=>{
      if(t.start)t.sizes.push({trusted:e.isTrusted,viewport:[innerWidth,innerHeight],active:!gl.isContextLost()});
    },true);
    for(const k of ['click','keydown','keyup'])addEventListener(k,e=>{
      t.inputs.push({type:e.type,code:e.code??'mouse',trusted:e.isTrusted,repeat:e.repeat??false,
        tag:e.target.tagName,cover:!!e.target.closest?.('#opening'),lost:t.lost,restored:t.restored});
    },true);
    const listen=()=>{
      if(!window.__game){requestAnimationFrame(listen);return;}
      window.__game.ready.then(info=>{
        t.ready=true;t.commit=info.commit;t.tier=info.tier;
        canvas=document.getElementById('view');
        gl=canvas.getContext('webgl2');ext=gl.getExtension('WEBGL_lose_context');
        t.atReady=read();
        if(at==='ready')t.lose();
      });
    };
    requestAnimationFrame(listen);
  },at);
  await page.setContent('<!doctype html><body style="margin:0;overflow:hidden"><iframe sandbox="allow-scripts" '+
    'style="border:0;width:100vw;height:100vh" src="'+url+'?mode=live&amp;tier=desktop&amp;seed=5&amp;warm=1&amp;pace=1"></iframe>',
    {waitUntil:'domcontentloaded',timeout:90000});
  const frame=page.frames().find(f=>f!==page.mainFrame());q(frame);
  const wait=(fn,arg,timeout=90000)=>frame.waitForFunction(fn,arg,{timeout});
  const frames=n=>frame.evaluate(n=>new Promise(done=>{
    const next=()=>--n===0?done():requestAnimationFrame(next);requestAnimationFrame(next);
  }),n);
  const record=async(name,picture=true)=>{
    if(picture)await presented(frame,page);
    const state=m[name]=await frame.evaluate(()=>window.__stopProbe.read());
    if(picture)m.images[name]=hash(await page.screenshot({path:dir+name+'.png',timeout:60000}));
    m.probe=await frame.evaluate(()=>JSON.parse(JSON.stringify(window.__stopProbe)));
    save();
    console.log(name,state.phase,'pictures',state.pictures,'body',state.body,'night',state.step,
      'sound',state.sound,state.context,'canvas',state.buffer,'size writes',state.writes,'retry lines',state.words.length);
    return state;
  };
  const click=()=>page.mouse.click(wide.width/2,wide.height/2);
  await wait(()=>window.__stopProbe&&document.querySelector('#opening img')?.naturalWidth>0);
  await click(); // focus the frame, not a title or a control
  await wait(()=>window.__stopProbe?.ready,null,240000);
  if(at==='office'){
    await wait(()=>window.__game.clock().pictures>=3&&!document.getElementById('opening'));
    const title=await record('title');q(title.title&&!title.front&&!title.lost&&!title.hidden);
    await click();
    await wait(()=>window.__game.night()?.step>=2);
    const office=await record('office');q(office.room==='office'&&!office.holding&&office.context==='running');
    m.centre=officePixels(dir+'title.png',dir+'office.png',wide);
    await frame.evaluate(()=>window.__stopProbe.lose());
  }
  await wait(()=>window.__stopProbe.lost===1);
  await frames(12);
  const lost=await record('lost');
  const {start,atReady,requested,onLoss,commit,tier}=m.probe;
  q.equal(commit,rev);q.equal(tier,'desktop');
  q(start.active&&start.ready&&start.focus&&!start.hidden&&!start.loading&&start.warm&&start.pace.on);
  q(!requested.active&&!onLoss.active&&onLoss.lost===1&&!lost.active&&!lost.restored);
  q(m.probe.inputs[0].trusted&&m.probe.inputs[0].type==='click'&&m.probe.inputs[0].cover);
  if(at==='ready'){
    q.deepEqual(start,atReady);
    q(start.title&&start.front&&start.pictures===0&&start.phase==='title');
  }else q(start.room==='office'&&start.step>=2&&!start.front&&start.sound>0);
  const resize=async size=>{
    await page.setViewportSize(size);
    await wait(({width,height})=>window.__stopProbe.sizes.some(x=>x.trusted&&x.viewport[0]===width&&x.viewport[1]===height),size);
  };
  await resize(narrow);
  const key=at==='ready'?'Enter':'Tab';
  await page.keyboard.press(key);
  await frames(20);
  const small=await record('small');
  await frames(40);
  const still=await record('still',false);
  q(!still.active&&!still.hidden&&!still.restored);
  q(m.probe.inputs.some(e=>e.trusted&&e.type==='keydown'&&e.code===key&&!e.repeat&&e.lost===1&&!e.restored));
  await frame.evaluate(()=>window.__stopProbe.restore());
  await wait(()=>window.__stopProbe.restored===1);
  const back=await record('back');
  await resize(wide);
  await page.keyboard.press('Space');
  await frames(12);
  const end=await record('end');
  q(end.active&&end.lost===1&&end.restored===1&&!end.hidden);
  q(m.probe.inputs.some(e=>e.trusted&&e.type==='keydown'&&e.code==='Space'&&e.restored===1));
  q(m.probe.sizes.some(e=>!e.active&&e.viewport[0]===narrow.width));
  q(m.probe.sizes.some(e=>e.active&&e.viewport[0]===wide.width));
  q(m.packs>0);q.deepEqual(m.bad,[]);q.deepEqual(m.errors,[]);
  if(before){
    q(lost.pictures>start.pictures&&still.pictures>small.pictures&&end.pictures>still.pictures);
    q(small.writes>0&&end.writes>back.writes);
    q(still.step>small.step&&still.sound>small.sound);
    if(at==='ready')q(small.phase==='night'&&small.room==='office');
    q.equal(lost.words.length,0);q.equal(end.words.length,0);
    m.observed=true;
    console.log('Old behaviour reproduced; no interruption fix claimed.');
  }else{
    for(const v of [onLoss,lost,small,still,m.probe.onReturn,back,end]){
      for(const field of ['pictures','body','night','step','sound','room','holding','writes','buffer'])
        q.deepEqual(v[field],start[field],field);
      q.equal(v.pace?.share,start.pace.share);
    }
    for(const v of [lost,small,still,back,end]){
      q(v.context==='closed'||v.context==='not started');
      q.equal(v.words.length,1,'one visible retry instruction required; also inspect the actual images');
      q(!v.loading&&(!v.front||/reload|refresh/i.test(v.cover)));
      q(!v.tablet);
    }
    q.deepEqual(m.probe.writes,[]);
    m.passed=true;
    console.log('Stop, resizing and return checks passed. Inspect every picture for a legible notice.');
  }
}finally{
  save();await browser?.close();await new Promise(done=>site.httpServer.close(done));
}
