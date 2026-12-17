// Can a real title key start a night behind the cover? Local private-format packet only.
// node tools/lib/preview-early-input-check.mjs <fresh-label> <revision> Enter|Space|click [--before]
// --before requires a reproduction, NOT a pass. The ordinary case requires a fresh start at the title.
import {preview} from 'vite';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {parseArgs} from 'node:util';
import assert from 'node:assert/strict';
import {ROOT,launch} from './harness.mjs';
import {officePixels,presented} from './preview-office-pixels.mjs';

const {values:{before},positionals:args}=parseArgs({
  options:{before:{type:'boolean',default:false}},allowPositionals:true
});
const [label,rev,key]=args;
assert.equal(args.length,3);
assert(/^[a-zA-Z0-9-]+$/.test(label) && /^[a-f0-9]{7,40}$/.test(rev));
assert(['Enter','Space','click'].includes(key));
if(before)assert.notEqual(key,'click');
const dir='out/work/early-'+label+'/',packet='out/work/play-preview';
const html=readFileSync(packet+'/index.html','utf8');
assert(html.includes('data-controls="committed"'));
const app=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const bytes=readFileSync(packet+'/'+app);
assert(bytes.includes(rev));
const hash=b=>createHash('sha256').update(b).digest('hex');
mkdirSync(dir);
const viewport={width:1280,height:720};
const r={rev,app,hash:hash(bytes),before,key,viewport,packResponses:0,errors:[],bad:[],images:{},passed:false};
const save=()=>writeFileSync(dir+'report.json',JSON.stringify(r,null,2)+'\n');
const service=await preview({configFile:false,root:ROOT,logLevel:'error',build:{outDir:packet},
  preview:{host:'127.0.0.1',port:4195,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
let browser;
try {
  const base=service.resolvedUrls.local[0];assert.equal(new URL(base).hostname,'127.0.0.1');
  browser=await launch();
  const page=await browser.newPage({viewport,deviceScaleFactor:1});
  const clean=s=>String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,210);
  page.on('pageerror',e=>r.errors.push(clean(e.message)));
  page.on('console',m=>{if(m.type()==='error')r.errors.push(clean(m.text()));});
  page.on('requestfailed',q=>r.bad.push([q.resourceType(),clean(q.failure()?.errorText)]));
  page.on('response',q=>{
    if(q.status()>=400)r.bad.push([q.request().resourceType(),q.status()]);
    if(new URL(q.url()).pathname.includes('/packs/'))r.packResponses++;
  });
  // Only observe. In particular, do not change the render or simulation clock,
  // fulfil ready, remove the cover, dispatch a key or touch the player state.
  await page.addInitScript(()=>{
    if(self===top || location.hostname!=='127.0.0.1')return;
    const p=window.__earlyInput={ready:false,events:[],lost:0};
    const state=()=>{
      const g=window.__game, c=g?.clock?.(), s=g?.screen?.(), n=g?.night?.(), audio=window.__sound?.facts?.();
      const cover=document.getElementById('opening');
      return {ready:p.ready,phase:s?.phase,title:s?.title,step:n?.step,room:n?.player?.room,
        holding:n?.player?.holding,pictures:c?.pictures,body:c?.steps,context:audio?.context,sound:audio?.steps,
        focused:document.hasFocus(),hidden:document.hidden,loading:!!document.getElementById('loading'),
        cover:cover?.querySelector('p')?.innerText??null,
        front:!!cover?.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)),
        note:document.getElementById('note')?.textContent?.slice(0,180),
        built:!!window.__play?.built,warm:window.__play?.loaded?.()?.ran,lost:p.lost};
    };
    p.read=state;
    addEventListener('webglcontextlost',()=>{p.lost++;},true);
    for(const name of ['click','keydown','keyup'])addEventListener(name,e=>{
      const row={name,code:e.code??'mouse',trusted:e.isTrusted,before:state()};
      p.events.push(row);
      // After event propagation, before the next animation callback if possible.
      setTimeout(()=>{row.after=state();},0);
    },true);
    const watch=()=>{
      if(!window.__game){requestAnimationFrame(watch);return;}
      window.__game.ready.then(info=>{p.ready=true;p.commit=info.commit;p.tier=info.tier;p.atReady=state();});
    };
    requestAnimationFrame(watch);
  });
  await page.setContent('<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" '+
    'style="border:0;width:100vw;height:100vh" src="'+base+'?mode=live&amp;tier=desktop&amp;seed=5&amp;warm=1"></iframe>',
    {waitUntil:'domcontentloaded',timeout:90000});
  const game=page.frames().find(f=>f!==page.mainFrame());assert(game);
  const wait=(fn,n,timeout=60000)=>game.waitForFunction(fn,n,{timeout});
  const read=()=>game.evaluate(()=>window.__earlyInput.read());
  const shot=async name=>{
    await presented(game,page);
    r.images[name]=hash(await page.screenshot({path:dir+name+'.png',timeout:60000}));save();
  };
  const click=()=>page.mouse.click(viewport.width/2,viewport.height/2);
  const press=()=>key==='click'?click():page.keyboard.press(key);
  await wait(()=>window.__earlyInput && document.querySelector('#opening img')?.naturalWidth>0);
  // The image can load before the browser has presented the frame. Wait for the
  // actual warm-up and use one real click on the image to request focus. Do
  // not require a particular state merely to be able to take an observation.
  await wait(()=>!!window.__play?.built || window.__earlyInput?.ready ||
    document.getElementById('note')?.textContent.startsWith('Could not start:'),null,150000);
  r.beforeFocus=await read();save();
  await click();
  r.during=await read();save();
  console.log('Loading and focus click',r.beforeFocus,r.during);
  assert(r.during.front && r.during.built && r.during.loading && !r.during.ready);
  await press();
  r.immediate=await read();save();console.log('During warm-up, after early input',r.immediate);
  const input=await game.evaluate(()=>window.__earlyInput.events);
  r.input=input;save();
  assert(input.length>=2,'early input did not reach the embedded game');
  await wait(()=>window.__earlyInput.ready || document.querySelector('#note')?.textContent.startsWith('Could not start:'),null,240000);
  await wait(()=>window.__game.clock().pictures>=4);
  r.first=await read();await shot('first');
  const more=()=>wait(n=>window.__game.clock().pictures>=n,r.first.pictures+12,90000);
  await more();r.later=await read();await shot('later');
  r.observed=await game.evaluate(()=>{const {events,commit,atReady,tier}=window.__earlyInput;return {events,commit,atReady,tier};});
  save();
  console.log('Before and after twelve more pictures',JSON.stringify([r.first,r.later]));
  console.log('Screenshots match:',r.images.first===r.images.later);
  const early=r.observed.events[1];
  assert.equal(r.observed.commit,rev);assert.equal(r.observed.tier,'desktop');
  assert.equal(early.name,key==='click'?'click':'keydown');assert.equal(early.code,key==='click'?'mouse':key);
  assert(early.trusted && early.before.focused && early.before.title && !early.before.ready &&
    early.before.loading && early.before.cover && early.before.front && !early.before.pictures);
  for(const x of [r.first,r.later])assert(x.ready && x.warm && !x.loading && !x.note && !x.lost && !x.hidden);
  assert(r.later.pictures>=r.first.pictures+12);
  if(before){
    for(const x of [r.first,r.later])assert(x.phase==='night' && x.room==='office' && x.front && x.cover===r.during.cover);
    assert(r.later.step>r.first.step && r.later.body>r.first.body);
    assert.equal(r.images.first,r.images.later);
  }else{
    for(const x of [r.first,r.later])assert(x.phase==='title' && x.title && !x.front && !x.cover);
    await press();
    await wait(()=>window.__game.screen().phase==='night' && window.__game.night().step>=2,null,90000);
    r.office=await read();await shot('office');
    assert(!r.office.front && !r.office.cover && !r.office.note && r.office.room==='office');
    assert.equal(r.office.holding,null);assert.notEqual(r.images.later,r.images.office);
    r.centre=officePixels(dir+'later.png',dir+'office.png',viewport);
  }
  assert(r.packResponses>0);assert.deepEqual(r.errors,[]);assert.deepEqual(r.bad,[]);
  r.passed=true;console.log(before?'Observed a covered running night, not a fix':'Second, visible start worked');
} finally {
  save();await browser?.close();
  await new Promise(done=>service.httpServer.close(done));
}
