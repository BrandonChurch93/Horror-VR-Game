// R420, isolated local desktop experiment only. Do not edit a game or an existing packet.
// From its root: node <this-file> <fresh-tag> <rev> office --reload
// A real browser reload only after all stop checks, never during the control.
import {preview} from 'vite';
import {createHash} from 'node:crypto';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import q from 'node:assert/strict';
import {resolve} from 'node:path';
const {ROOT,launch}=await import(resolve('tools/lib/harness.mjs'));
const {presented,officePixels}=await import(resolve('tools/lib/preview-office-pixels.mjs'));
q.equal(ROOT,process.cwd());

const {positionals,values:{before,reload}}=parseArgs({
  options:{before:{type:'boolean',default:false},reload:{type:'boolean',default:false}},allowPositionals:true
});
const [tag,rev,at]=positionals;
q.equal(positionals.length,3);
q(/^[a-zA-Z0-9-]+$/.test(tag)&&/^[a-f0-9]{7,40}$/.test(rev));
q(['ready','office'].includes(at));
q(!reload||(!before&&at==='office'),'a same-frame reload follows the live office check only');
const packet='out/work/play-preview',dir='out/work/interrupt-'+tag+'/';
const html=readFileSync(packet+'/index.html','utf8');
q(html.includes('data-controls="committed"'));
const entry=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const bytes=readFileSync(packet+'/'+entry),hash=b=>createHash('sha256').update(b).digest('hex');
q(bytes.includes(rev));
const wide={width:1280,height:720},narrow={width:375,height:520};
const m={rev,entry,hash:hash(bytes),at,before,reload,wide,narrow,images:{},packs:0,errors:[],bad:[],observed:false,passed:false};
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
    // A sentence in game state does not establish that it can be read. Require a single
    // live page alert over the host's cover, including its actual line boxes at phone width.
    const alertState=()=>{
      const nodes=[...document.querySelectorAll('#interrupted')], el=nodes[0];
      if(!el)return null;
      const w=innerWidth,h=innerHeight,range=document.createRange();
      range.selectNodeContents(el);
      const lines=[...range.getClientRects()].map(({left,top,right,bottom})=>[left,top,right,bottom]);
      return {count:nodes.length,role:el.getAttribute('role'),words:el.textContent,
        visible:el.checkVisibility({opacityProperty:true,visibilityProperty:true}),
        lines,top:[[1,1],[w-2,1],[1,h-2],[w-2,h-2],[w/2,h/2]].every(([x,y])=>document.elementFromPoint(x,y)===el),
        alone:[...document.body.children].every(e=>e===el||e.inert)};
    };
    const read=t.read=()=>{
      const g=window.__game,s=g.screen(),n=g.night(),a=window.__sound?.facts?.(),op=document.getElementById('opening');
      const words=document.body.innerText.split('\n').map(x=>x.trim()).filter(x=>/reload|refresh/i.test(x));
      return {ready:t.ready,pictures:g.clock().pictures,body:g.clock().steps,phase:s.phase,night:s.night,
        title:s.title,tablet:s.tablet,step:n?.step,room:n?.player?.room,holding:n?.player?.holding,
        alert:alertState(),notice:s.notice,starts:s.starts,stopped:g.interrupted?.()??null,
        sound:a?.steps,context:a?.context,soundStopped:a?.stopped,hidden:document.hidden,focus:document.hasFocus(),
        xr:window.__gameXR?.state?.().stop??null,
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
        tag:e.target.tagName,id:e.target.id,cover:!!e.target.closest?.('#opening'),lost:t.lost,restored:t.restored});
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
  // Do not fire the focus click before the frame is actually hit-testable.
  // Keep the focus observations even when an attempt times out before a screenshot.
  const focusCover=async name=>{
    await wait(()=>window.__stopProbe&&document.querySelector('#opening img')?.naturalWidth>0);
    await presented(frame,page);
    const facts=()=>frame.evaluate(()=>({
      focused:document.hasFocus(),ready:!!window.__stopProbe.ready,
      cover:!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest?.('#opening'),
      events:window.__stopProbe.inputs
    }));
    const t=m[name]={before:await facts()};save();
    q(t.before.cover&&!t.before.ready&&!t.before.events.length,'focus requires the untouched opening image');
    await frame.locator('#opening').click({timeout:45000});
    t.after=await facts();save();
    console.log(name,'focused',t.after.focused,'opening events',t.after.events.length,'ready',t.after.ready);
    q(t.after.focused&&t.after.cover&&t.after.events.length===1);
    const [e]=t.after.events;
    q(e.trusted&&e.type==='click'&&e.cover&&!e.lost&&!e.restored);
  };
  await focusCover('initialFocus');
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
  // Tab can transfer focus out of the child frame. After either resize, wait for
  // the new frame size to be painted, target the notice, and prove one trusted
  // click reached the child before sending a key. Do not add a recovery click.
  const focusAlert=async restored=>{
    await presented(frame,page);
    await frame.locator('#interrupted').click({timeout:30000});
    const focus=await frame.evaluate(()=>({focused:document.hasFocus(),events:window.__stopProbe.inputs}));
    m[restored?'focusWide':'focusSmall']=focus;save();
    const e=focus.events.at(-1);
    q(focus.focused&&e?.trusted&&e.type==='click'&&e.id==='interrupted'&&e.lost===1&&e.restored===restored);
  };
  if(!before)await focusAlert(0);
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
  if(!before)await focusAlert(1);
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
    const instruction='Graphics interrupted. Reload this page to start again.';
    q(!start.alert&&!start.stopped&&!start.notice);
    q(start.xr&&!start.xr.stopped&&!start.soundStopped);
    q(lost.stopped&&lost.stopped.pictures===start.pictures&&lost.stopped.steps===start.body);
    q.deepEqual(m.probe.inputs.filter(e=>e.type==='click'&&e.lost===1)
      .map(e=>[e.id,e.trusted,e.restored]),[['interrupted',true,0],['interrupted',true,1]]);
    for(const v of [onLoss,lost,small,still,m.probe.onReturn,back,end]){
      for(const field of ['pictures','body','night','step','sound','room','holding','writes','buffer'])
        q.deepEqual(v[field],start[field],field);
      q.equal(v.pace?.share,start.pace.share);
    }
    for(const v of [lost,small,still,back,end]){
      q(v.context==='closed'||v.context==='not started');
      q(v.soundStopped&&v.xr?.stopped&&!v.xr.button&&!v.xr.on&&!v.xr.requests&&!v.xr.endsAsked);
      q.equal(v.words.length,1,'one visible retry instruction required; also inspect the actual images');
      q.deepEqual(v.stopped,lost.stopped);
      q.deepEqual(v.starts,{click:false,key:false});
      q(!v.title&&v.notice===instruction);
      const a=v.alert,[w,h]=v.viewport;
      q(a&&a.count===1&&a.role==='alert'&&a.visible&&a.top&&a.alone&&a.words===instruction);
      q(a.lines.length>0&&a.lines.every(([l,t,r,b])=>0<=l&&l<r&&r<=w&&0<=t&&t<b&&b<=h));
      q(!v.loading&&(!v.front||/reload|refresh/i.test(v.cover)));
      q(!v.tablet);
    }
    q.deepEqual(m.probe.writes,[]);
    console.log('Stop, resizing and return checks passed. Inspect every picture for a legible notice.');
    if(reload){
      // The ready test trips the instant ready is signalled. Only reload in the
      // office test, where loss depends on an explicit test action, once.
      const oldURL=frame.url(),firstProbe=m.probe;
      const key='Enter';
      q.equal(firstProbe.lost,1);q.equal(firstProbe.restored,1);
      m.beforeReload={probe:firstProbe,packs:m.packs};
      save();
      await Promise.all([frame.waitForNavigation({waitUntil:'domcontentloaded',timeout:90000}),
        frame.evaluate(()=>location.reload())]);
      q.equal(frame.url(),oldURL,'reload must not replace the URL');
      q.deepEqual(page.frames().filter(f=>f!==page.mainFrame()).map(f=>f===frame),[true]);
      await focusCover('reloadFocus');
      await wait(()=>window.__stopProbe?.ready&&!document.querySelector('#opening')&&
        window.__game.screen().starts?.key&&window.__game.clock().pictures>=4,null,240000);
      const navigation=m.navigation=await frame.evaluate(()=>({
        kind:performance.getEntriesByType('navigation')[0]?.type,framed:self!==top,
        covered:!!document.querySelector('#opening'),closed:window.__stopProbe.start!==undefined
      }));
      q.deepEqual(navigation,{kind:'reload',framed:true,covered:false,closed:false});
      const startAgain=await record('afterReload');
      q.equal(m.probe.commit,rev);q.equal(m.probe.tier,'desktop');
      q.equal(m.probe.inputs.length,1);q(m.probe.inputs[0].cover&&m.probe.inputs[0].trusted);
      await frames(12);
      const waiting=await record('waiting',false);
      q(waiting.pictures>=startAgain.pictures+12);
      for(const v of [startAgain,waiting]){
        q(v.title&&v.phase==='title'&&v.night===0&&v.step===undefined&&v.focus);
        q(!v.alert&&!v.stopped&&!v.notice&&v.starts?.click&&v.starts?.key);
        q(v.ready&&v.active&&v.warm&&v.pace?.on&&!v.hidden&&!v.cover&&!v.front&&!v.lost&&!v.restored);
        q(v.xr&&!v.xr.stopped&&!v.soundStopped);
        q(!v.loading&&!v.note&&!v.words.length);
      }
      await page.keyboard.press(key);
      await wait(()=>window.__game.screen().phase==='night'&&window.__game.night()?.step>=2);
      const office=await record('officeAgain');
      await frames(4);
      const later=await record('advancing',false);
      for(const v of [office,later]){
        q(v.active&&v.phase==='night'&&!v.title&&v.night===1&&v.room==='office'&&v.holding===null);
        q(!v.alert&&!v.notice&&!v.stopped&&!v.starts?.click&&!v.starts?.key);
        q(!v.loading&&!v.front&&!v.cover&&!v.tablet&&!v.words.length&&!v.note&&!v.lost&&!v.restored);
        q(v.context==='running'&&v.pictures>waiting.pictures&&v.step>0);
      }
      q(later.step>office.step&&later.sound>office.sound);
      q.deepEqual(m.probe.inputs.slice(1).map(v=>[v.type,v.code,v.trusted,v.repeat,v.cover]),
        [['keydown',key,true,false,false],['keyup',key,true,false,false]]);
      q.deepEqual(m.bad,[]);q.deepEqual(m.errors,[]);
      q.equal(hash(readFileSync(packet+'/'+entry)),m.hash);
      m.secondCentre=officePixels(dir+'afterReload.png',dir+'officeAgain.png',wide);
      m.reopened=true;
      console.log('After a single same-frame reload: visible title waits, one new Enter starts Night 1 in the office.');
    }
    m.passed=true;
  }
}finally{
  save();await browser?.close();await new Promise(done=>site.httpServer.close(done));
}
