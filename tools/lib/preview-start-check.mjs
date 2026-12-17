// R415. Test a LOCAL production packet only. No deployed page or user tab.
// node tools/lib/preview-start-check.mjs <fresh-tag> <short-revision> <case> [--before]
// Prerequisite: tools/lib/private-preview.mjs produced out/work/play-preview.
// runtime and running (--before) are separate diagnostics after readiness.
// Compare two repeats at the SAME held step before comparing different states.
import {preview} from 'vite';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import assert from 'node:assert/strict';
import {launch,ROOT} from './harness.mjs';
import {officePixels} from './preview-office-pixels.mjs';

const {values:{before},positionals} = parseArgs({
  options:{before:{type:'boolean',default:false}},allowPositionals:true
});
const [tag,rev,mode] = positionals;
assert.equal(positionals.length,3);
assert(/^[a-zA-Z0-9-]+$/.test(tag) && /^[a-f0-9]{7,40}$/.test(rev));
assert(['control','viewport','lost','restored','runtime','running'].includes(mode));
const runtime = mode==='runtime';
const running = mode==='running';
assert(!(running || runtime) || before,'after-ready modes are baseline diagnostics only');
const packet = 'out/work/play-preview', out = 'out/work/start-'+tag;
const html = readFileSync(packet+'/index.html','utf8');
assert(html.includes('data-controls="committed"'));
const entry = html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1];
const bytes = readFileSync(packet+'/'+entry);
assert(bytes.includes(rev));
mkdirSync(out);
const viewport = {width:960,height:540};
function difference(a,b) {
  const size = viewport.width*viewport.height;
  const pixels = png => execFileSync('magick',[out+'/'+png+'.png','-alpha','off','-depth','8','rgb:-'],
    {maxBuffer:4*size});
  const p = pixels(a), q = pixels(b);
  assert.equal(p.length,size*3); assert.equal(q.length,p.length);
  let changed=0, overTwo=0, peak=0, sum=0, nonBlack=0;
  for (let i=0;i<p.length;i+=3) {
    const r=Math.abs(p[i]-q[i]),g=Math.abs(p[i+1]-q[i+1]),b=Math.abs(p[i+2]-q[i+2]);
    const d=Math.max(r,g,b);
    sum+=r+g+b; peak=Math.max(d,peak);
    if (d>0) changed++;
    if (d>2) overTwo++;
    if (q[i] || q[i+1] || q[i+2]) nonBlack++;
  }
  return {size,changed,overTwo,peak,meanAbsoluteRGB:sum/p.length,nonBlack};
}
const report = {rev,mode,before,entry,viewport,sha256:createHash('sha256').update(bytes).digest('hex'),
  errors:[],warnings:[],badRequests:[],packs:0,passed:false};
const save = () => writeFileSync(out+'/report.json',JSON.stringify(report,null,2)+'\n');
const server = await preview({configFile:false,root:ROOT,logLevel:'error',build:{outDir:packet},
  preview:{host:'127.0.0.1',port:4194,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
let browser;
try {
  const base = server.resolvedUrls.local[0];
  assert.equal(new URL(base).hostname,'127.0.0.1');
  browser = await launch();
  const page = await browser.newPage({viewport,deviceScaleFactor:1});
  const short = s => String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,210);
  page.on('pageerror',e=>report.errors.push(short(e.message)));
  page.on('console',m=>{
    if (m.type()==='error') report.errors.push(short(m.text()));
    else if (/Context (Lost|Restored)/i.test(m.text())) report.warnings.push(short(m.text()));
  });
  page.on('requestfailed',r=>report.badRequests.push([r.resourceType(),short(r.failure()?.errorText)]));
  page.on('response',r=>{
    if (r.status()>=400) report.badRequests.push([r.request().resourceType(),r.status()]);
    if (new URL(r.url()).pathname.includes('/packs/')) report.packs++;
  });
  // Distinguish an unavailable diagnostic on a live context from genuine loss.
  // Start neither intervention before the application's warm-up has begun.
  await page.addInitScript(({mode})=>{
    if (self===top || location.hostname!=='127.0.0.1') return;
    const t = window.__bootCheck = {ready:false,warm:false,lost:0,restored:0,nulls:0,asked:false};
    if (mode==='viewport') {
      const proto = WebGL2RenderingContext.prototype, original = proto.getParameter;
      proto.getParameter = function(key) {
        if (key===this.MAX_VIEWPORT_DIMS && window.__play?.loaded && !this.isContextLost()) {
          t.nulls++; return null;
        }
        return original.call(this,key);
      };
    }
    let watch = false, canvas;
    function frame() {
      if (!watch && window.__game) {
        watch = true;
        window.__game.ready.then(info=>{
          t.ready=true; t.commit=info.commit; t.tier=info.tier; t.maxViewport=info.gl.maxViewport;
        });
      }
      if (!canvas && document.getElementById('view')) {
        canvas = document.getElementById('view');
        canvas.addEventListener('webglcontextlost',()=>{t.lost++;});
        canvas.addEventListener('webglcontextrestored',()=>{t.restored++;});
      }
      if (window.__play?.loaded) {
        t.warm=true;
        if ((mode==='lost' || mode==='restored') && !t.asked) {
          t.asked=true;
          t.ranAtLoss=!!window.__play.loaded().ran;
          const gl=canvas.getContext('webgl2'), ext=gl.getExtension('WEBGL_lose_context');
          if (!ext) { t.unsupported=true; return; }
          if (mode==='restored') canvas.addEventListener('webglcontextlost',()=>{
            requestAnimationFrame(()=>{t.requestedRestore=true; ext.restoreContext();});
          },{once:true});
          ext.loseContext();
        }
      }
      if (!t.ready && !document.querySelector('#note')?.textContent.startsWith('Could not start:'))
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  },{mode});
  await page.setContent('<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" '+
    'style="border:0;width:100vw;height:100vh" src="'+base+'?mode=live&amp;tier=desktop&amp;seed=5&amp;warm=1"></iframe>',
    {waitUntil:'domcontentloaded',timeout:90000});
  const game = page.frames().find(f=>f!==page.mainFrame());
  assert(game);
  const wait = (fn,a,timeout=60000)=>game.waitForFunction(fn,a,{timeout});
  const inspect = () => game.evaluate(()=>{
    const g = window.__game, gl = document.getElementById('view')?.getContext('webgl2');
    const warm = window.__play?.loaded?.();
    return {probe:{...window.__bootCheck},framed:self!==top,active:gl && !gl.isContextLost(),
      pictures:g?.clock?.()?.pictures,phase:g?.screen?.()?.phase,title:g?.screen?.()?.title,
      loading:!!document.querySelector('#loading'),cover:document.querySelector('#opening p')?.innerText ?? null,
      note:document.querySelector('#note')?.textContent?.slice(0,220),ran:warm?.ran,lost:warm?.lost,
      programs:window.__play?.built?.().programs};
  });
  const shot = name => page.screenshot({path:out+'/'+name+'.png',timeout:60000});
  await wait(()=>{
    const t=window.__bootCheck;
    return t?.unsupported || (t?.ready && !document.querySelector('#opening')) ||
      (document.querySelector('#note')?.textContent.startsWith('Could not start:') &&
      !document.querySelector('#opening p')?.textContent.includes('Loading'));
  },null,240000);
  report.first = await inspect(); save();
  console.log('First',JSON.stringify(report.first));
  assert(!report.first.probe.unsupported,'WEBGL_lose_context unavailable');
  if (mode==='restored') await wait(()=>window.__bootCheck.restored>0);
  const frames = count => game.evaluate(n=>new Promise(done=>{
    const frame=()=>--n===0 ? done() : requestAnimationFrame(frame); requestAnimationFrame(frame);
  }),count);
  // A rules step can become visible to the script before the compositor
  // presents its picture in the containing page. Wait on both clocks.
  const presented = async () => {
    await frames(4);
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  };
  await frames(12);
  report.later = await inspect(); save();
  await shot('start');
  const x=report.later, t=x.probe;
  console.log('After 12 animation callbacks',JSON.stringify(x));
  assert(x.framed && t.warm && report.packs>0);
  assert.deepEqual(report.badRequests,[]);
  if (mode==='viewport') assert(t.nulls>0 && !t.lost && x.active);
  if (mode==='lost' || mode==='restored') {
    assert(t.asked && !t.ranAtLoss && t.lost===1);
    assert.equal(t.restored,Number(mode==='restored'));
    assert.equal(x.active,mode==='restored');
  }
  if (mode==='control' || runtime || running || (mode==='viewport' && !before)) {
    assert(!t.lost && t.ready && x.active && x.title && x.ran && !x.loading && !x.cover && !x.note);
    assert.equal(t.commit,rev); assert.equal(t.tier,'desktop');
    assert(x.pictures>report.first.pictures);
    if (mode==='viewport') assert.equal(t.maxViewport,null);
    else assert(t.maxViewport.length===2 && t.maxViewport.every(v=>v>0));
    if (runtime) assert.equal(await game.evaluate(()=>window.__game.holdAt(40)),40);
    await page.mouse.click(viewport.width/2,viewport.height/2);
    await wait(n=>window.__game.screen().phase==='night' && window.__game.night().step>=n,
      runtime ? 40 : 2,runtime ? 120000 : 60000);
    await presented();
    report.office = await game.evaluate(()=>{
      const n=window.__game.night();
      return {phase:n.phase,room:n.player.room,holding:n.player.holding,step:n.step};
    });
    await shot('office');
    report.centre=officePixels(out+'/start.png',out+'/office.png',viewport);
    assert.equal(report.office.room,'office'); assert.equal(report.office.holding,null);
    assert.deepEqual(report.errors,[]);
    if (running) {
      // R420. Leave the night at ordinary speed and do not hold a single step.
      // Start counting only AFTER both the lost event and a blank picture.
      const state = () => game.evaluate(()=>{
        const g=window.__game, n=g.night(), s=window.__sound?.facts();
        const gl=document.getElementById('view').getContext('webgl2');
        return {phase:n.phase,room:n.player.room,step:n.step,...g.clock(),hidden:document.hidden,
          events:window.__bootCheck.lost,returns:window.__bootCheck.restored,active:!gl.isContextLost(),
          sound:s ? {on:s.on,context:s.context,steps:s.steps,letGo:s.letGo} : null};
      });
      const r=report.running={visible:await state()};
      assert(r.visible.active && !r.visible.hidden && !r.visible.events && r.visible.phase==='night');
      await game.evaluate(()=>{
        const gl=document.getElementById('view').getContext('webgl2');
        const ext=gl.getExtension('WEBGL_lose_context');
        if (!ext) throw Error('WEBGL_lose_context unavailable');
        window.__bootCheck.asked=true;
        ext.loseContext();
      });
      await wait(()=>window.__bootCheck.lost===1);
      await frames(30); await presented();
      await shot('dark');
      r.black=difference('office','dark');
      r.start=await state(); save();
      await frames(60);
      r.end=await state();
      await shot('dark-repeat');
      r.repeat=difference('dark','dark-repeat');
      save();
      console.log('Unheld loss',JSON.stringify(r));
      for (const v of [r.start,r.end]) {
        assert(!v.active && v.events===1 && v.returns===0 && !v.hidden && v.phase==='night');
      }
      assert(r.black.nonBlack<r.black.size/100 && r.repeat.changed===0);
      assert(r.end.pictures>r.start.pictures && r.end.steps>r.start.steps && r.end.step>r.start.step,
        'old running night did not reproduce progress while the picture was lost');
      assert.deepEqual(report.errors,[]); assert.deepEqual(report.badRequests,[]);
    }
    if (runtime) {
      assert.equal(report.office.step,40);
      const held = () => game.evaluate(()=>{
        const g=window.__game,n=g.night();
        return {phase:n.phase,step:n.step,body:g.clock().steps,player:n.player};
      });
      const baseline=await held();
      await presented(); await shot('repeat');
      const r=report.runtime={baseline,control:difference('office','repeat')};
      save();
      assert.deepEqual(await held(),baseline);
      assert(r.control.nonBlack>0 && r.control.changed===0,'held control must repeat exactly');
      await game.evaluate(()=>{
        const t=window.__bootCheck;
        const gl=document.getElementById('view').getContext('webgl2');
        const ext=gl.getExtension('WEBGL_lose_context');
        if (!ext) throw Error('WEBGL_lose_context unavailable');
        window.__restoreTest=()=>ext.restoreContext();
        t.asked=true; t.ranAtLoss=window.__play.loaded().ran;
        ext.loseContext();
      });
      await wait(()=>window.__bootCheck.lost===1);
      await frames(30);
      r.lost=await inspect(); await shot('lost'); r.dark=difference('office','lost');
      save();
      await game.evaluate(()=>window.__restoreTest());
      await wait(()=>window.__bootCheck.restored===1);
      await frames(8); await presented();
      r.back=await inspect(); await shot('back');
      await presented(); await shot('back-repeat');
      r.after=await held();
      r.delta=difference('office','back'); r.repeat=difference('back','back-repeat');
      save();
      console.log('Held control, loss, restored, restored repeat',JSON.stringify([r.control,r.dark,r.delta,r.repeat]));
      assert.deepEqual(r.after,baseline);
      assert(!r.lost.active && r.lost.probe.ranAtLoss && r.back.active);
      assert(r.back.probe.lost===1 && r.back.probe.restored===1);
      assert.equal(r.repeat.changed,0,'restored view must have settled');
      assert(r.delta.overTwo>0,'old night did not reproduce the change after restoration');
    }
  } else if (before && mode==='restored') {
    assert(t.ready && !x.cover && x.active && x.ran && x.pictures>report.first.pictures,
      'old build did not reproduce early restoration with false readiness');
  } else if (before) {
    assert(!t.ready && x.title && x.cover && x.pictures>report.first.pictures);
    assert.match(x.note,/Could not start: object null is not iterable/);
  } else {
    assert(!t.ready && !x.pictures && x.cover && !x.ran && x.lost);
    assert.match(x.note,/^Could not start: .*graphics.*reload/i);
    assert.match(x.cover,/refresh|reload/i);
    assert(!x.note.includes('not iterable'));
  }
  report.passed=true;
  console.log(JSON.stringify({mode,before,packs:report.packs,errors:report.errors,office:report.office,
    result:before?'baseline reproduced, not a product pass':'expectations met'}));
} finally {
  save();
  await browser?.close();
  await new Promise(resolve=>server.httpServer.close(resolve));
}
