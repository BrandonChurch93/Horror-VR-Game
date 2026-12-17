// Can a real title key start a night behind the cover? Local private-format packet only.
// node tools/lib/preview-early-input-check.mjs <fresh-label> <revision> Enter|Space|click [--before] [--repeat]
// --before requires a reproduction, NOT a pass. The ordinary case requires a fresh start at the title.
// --repeat starts holding the key before any title is present, then repeats it on the visible title.
import {preview} from 'vite';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {parseArgs} from 'node:util';
import assert from 'node:assert/strict';
import {ROOT,launch} from './harness.mjs';
import {officePixels,presented} from './preview-office-pixels.mjs';

const {values:{before,repeat},positionals:args}=parseArgs({
  options:{before:{type:'boolean',default:false},repeat:{type:'boolean',default:false}},allowPositionals:true
});
const [label,rev,key]=args;
assert.equal(args.length,3);
assert(/^[a-zA-Z0-9-]+$/.test(label) && /^[a-f0-9]{7,40}$/.test(rev));
assert(['Enter','Space','click'].includes(key));
if(before || repeat)assert.notEqual(key,'click');
const dir='out/work/early-'+label+'/',packet='out/work/play-preview';
const html=readFileSync(packet+'/index.html','utf8');
assert(html.includes('data-controls="committed"'));
const app=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const bytes=readFileSync(packet+'/'+app);
assert(bytes.includes(rev));
const hash=b=>createHash('sha256').update(b).digest('hex');
mkdirSync(dir);
const viewport={width:1280,height:720};
const r={rev,app,hash:hash(bytes),before,repeat,key,viewport,packResponses:0,errors:[],bad:[],images:{},passed:false};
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
      const row={name,code:e.code??'mouse',trusted:e.isTrusted,repeat:e.repeat??false,
        target:e.target?.tagName,insideOpening:!!e.target?.closest?.('#opening'),before:state()};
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
  // Regular input: wait for the actual warm-up. For a repeat the first keydown
  // must precede the title itself; a down during warm-up would test two things.
  try {
    if(repeat)await wait(()=>window.__earlyInput.read().front);
    else await wait(()=>!!window.__play?.built || window.__earlyInput?.ready ||
      document.getElementById('note')?.textContent.startsWith('Could not start:'),null,150000);
  } catch(error) {
    r.noInput=await read().catch(e=>({observationError:clean(e.message)}));
    throw error;
  }
  r.beforeFocus=await read();save();
  await click();
  r.during=await read();save();
  console.log('Loading and focus click',r.beforeFocus,r.during);
  assert(r.during.front && !r.during.ready);
  if(repeat){
    assert(!r.during.built && !r.during.title,'too late to begin holding the key');
    await page.keyboard.down(key);
  }else{
    assert(r.during.built && r.during.loading);
    await press();
  }
  r.immediate=await read();save();console.log('After early input',r.immediate);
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
  const focus=r.observed.events[0];
  assert(focus.trusted && focus.name==='click' && focus.insideOpening && focus.before.front);
  assert.equal(r.observed.commit,rev);assert.equal(r.observed.tier,'desktop');
  assert.equal(early.name,key==='click'?'click':'keydown');assert.equal(early.code,key==='click'?'mouse':key);
  assert(early.trusted && !early.repeat && early.before.focused && !early.before.ready &&
    early.before.cover && early.before.front && !early.before.pictures);
  if(repeat)assert(!early.before.built && !early.before.title && !early.before.phase);
  else assert(early.before.loading && early.before.title);
  if(key==='click')assert(early.insideOpening);
  for(const x of [r.first,r.later])assert(x.ready && x.warm && !x.loading && !x.note && !x.lost && !x.hidden);
  assert(r.later.pictures>=r.first.pictures+12);
  if(before && !repeat){
    for(const x of [r.first,r.later])assert(x.phase==='night' && x.room==='office' && x.front && x.cover===r.during.cover);
    assert(r.later.step>r.first.step && r.later.body>r.first.body);
    assert.equal(r.images.first,r.images.later);
  }else{
    for(const x of [r.first,r.later])assert(x.phase==='title' && x.title && !x.front && !x.cover);
    if(repeat){
      // A second real down without up must arrive as a trusted repeat. A tap
      // that arrived after the title would be a perfectly legitimate start.
      assert.equal(r.observed.events.length,2);
      await page.keyboard.down(key);
      await presented(game,page);
      r.afterRepeat=await read();
      r.repeatEvents=await game.evaluate(()=>window.__earlyInput.events);
      save();
      assert.equal(r.repeatEvents.length,3);
      const e=r.repeatEvents[2];
      assert(e.name==='keydown' && e.code===key && e.trusted && e.repeat);
      assert(e.before.focused && e.before.ready && e.before.title && !e.before.front && !e.before.cover);
      assert(!r.afterRepeat.lost && !r.afterRepeat.note && !r.afterRepeat.hidden);
      console.log('After trusted repeat, still held',r.afterRepeat);
      if(before)assert.equal(r.afterRepeat.phase,'night');
      else{
        assert(r.afterRepeat.title && r.afterRepeat.phase==='title');
        await page.keyboard.up(key);
        await presented(game,page);
        r.released=await read();await shot('released');
        assert(r.released.title && r.released.phase==='title' && !r.released.front);
      }
    }
    if(!before)await press();
    await wait(()=>window.__game.screen().phase==='night' && window.__game.night().step>=2,null,90000);
    r.office=await read();await shot('office');
    assert(!r.office.front && !r.office.cover && !r.office.note && !r.office.lost && !r.office.hidden && r.office.room==='office');
    assert.equal(r.office.holding,null);assert.notEqual(r.images.later,r.images.office);
    r.centre=officePixels(dir+'later.png',dir+'office.png',viewport);
    r.finalEvents=await game.evaluate(()=>window.__earlyInput.events);
    const start=r.finalEvents.filter(e=>e.name==='click'||e.name==='keydown').at(-1);
    assert(start.trusted && start.before.title && start.before.ready && !start.before.cover);
    assert.equal(start.code,key==='click'?'mouse':key);
    assert.equal(start.repeat,before && repeat);
    if(repeat && before){
      assert.equal(r.finalEvents.length,3);
      await page.keyboard.up(key);
    }
  }
  assert(r.packResponses>0);assert.deepEqual(r.errors,[]);assert.deepEqual(r.bad,[]);
  r.passed=true;
  console.log(!before?'Fresh, visible start worked':repeat?'Held key started play on repeat, not a fix':'Observed a covered running night, not a fix');
} finally {
  save();await browser?.close();
  await new Promise(done=>service.httpServer.close(done));
}
