// Lead QA, R420. A real Three renderer and WebGL loss; no game, hardware
// timing, actual XR session or film. Only the resize loop's inputs are paced.
// node tools/lib/pace-loss-check.mjs <fresh-label> [--before]
import {createServer} from 'vite';
import {createHash} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {ROOT, launch} from './harness.mjs';

const {positionals,values:{before}}=parseArgs({
  options:{before:{type:'boolean',default:false}},allowPositionals:true
});
assert.equal(positionals.length,1);
const [tag]=positionals;
assert(/^[A-Za-z0-9-]+$/.test(tag));
const dir=ROOT+'/out/work/pace-loss-'+tag;
const inputs=['src/core/pace.js','src/core/pacesteps.js','src/core/renderer.js','src/core/pipeline.js','config/showcase.json'];
const hashes=()=>Object.fromEntries(inputs.map(p=>[p,createHash('sha256').update(readFileSync(ROOT+'/'+p)).digest('hex')]));
const log={revision:execFileSync('git',['rev-parse','HEAD'],{cwd:ROOT,encoding:'utf8'}).trim(),
  inputs:hashes(),before,rows:[],errors:[],observed:false,passed:false};
mkdirSync(dir);
const save=()=>writeFileSync(dir+'/report.json',JSON.stringify(log,null,2)+'\n');
const service=await createServer({
  root:ROOT,configFile:false,publicDir:false,appType:'custom',cacheDir:dir+'/vite',logLevel:'error',
  optimizeDeps:{noDiscovery:true,include:[]},
  server:{host:'127.0.0.1',port:4196,strictPort:true,hmr:false,watch:null},
  plugins:[{name:'pace-check-page',configureServer(server){
    server.middlewares.use('/pace-check',(_,res)=>{
      res.setHeader('Content-Type','text/html');
      res.end('<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,"><canvas></canvas>');
    });
  }}]
});
let browser;
try{
  await service.listen();
  const base=service.resolvedUrls.local[0];assert.equal(new URL(base).hostname,'127.0.0.1');
  browser=await launch();
  for(const tier of ['desktop','quest'])for(const at of ['immediate','lost','quick-return','presenting']){
    const page=await browser.newPage();
    page.on('pageerror',e=>log.errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')log.errors.push(m.text());});
    page.on('response',r=>{if(r.status()>=400)log.errors.push(r.status()+' '+new URL(r.url()).pathname);});
    await page.goto(base+'pace-check');
    const row=await page.evaluate(async({tier,at})=>{
      const [{makeRenderer},{made},{tick,holdPace,paceFacts},{default:SHOW}]=await Promise.all([
        import('/src/core/renderer.js'),import('/src/core/pipeline.js'),
        import('/src/core/pace.js'),import('/config/showcase.json?import')
      ]);
      const canvas=document.querySelector('canvas'),renderer=makeRenderer(canvas,{capture:false});
      const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_lose_context');
      if(!ext||!(gl instanceof WebGL2RenderingContext))throw new Error('Need real WebGL2 and loss extension');
      const spec=SHOW.tiers[tier],p=spec.draw.pace,goal=1000/spec.targetFps;
      const slow=goal*(p.slow+0.5),fast=goal/2;
      if(!(slow<p.pause) || p.steps.length<3)throw new Error('Calibration needs updating');
      const history=[],queue=[],writes=[];
      let ms=0,scheduled=0,restored=0;
      renderer.setSize(400,200,false);
      // Use the actual tier record. This stand-in records calls to the
      // compositor; the renderer, its pixel ratio and the canvas are real.
      made.pipeline={draws:spec.draw,setSize:(w,h)=>writes.push(['pipeline',w,h])};
      for(const k of ['setPixelRatio','setSize']){
        const fn=renderer[k].bind(renderer);
        renderer[k]=(...args)=>{writes.push([k,...args]);return fn(...args);};
      }
      // Only catch callbacks requested synchronously by holdPace and its own
      // callbacks. The browser delivers loss/restoration on its normal clock.
      const capture=fn=>{
        const old=window.requestAnimationFrame;
        window.requestAnimationFrame=cb=>{queue.push(cb);return ++scheduled;};
        try{return fn();}finally{window.requestAnimationFrame=old;}
      };
      const run=dt=>{
        if(queue.length!==1)throw new Error('Expected exactly one sizing callback');
        const cb=queue.shift();capture(()=>cb(ms+=dt));
      };
      const take=name=>history.push({name,facts:paceFacts(),size:[canvas.width,canvas.height],
        ratio:renderer.getPixelRatio(),writes:writes.length,queued:queue.length,scheduled,
        lost:gl.isContextLost(),losses:renderer.contextLosses,restored});
      capture(()=>holdPace({renderer,params:new URLSearchParams('pace=1')}));
      if(!paceFacts().on)throw new Error('Resizing was not enabled');
      take('full');
      window.__play.paceFeed(slow,p.window);take('feed');
      for(let i=0;i<p.window;i++)tick(ms+=slow);
      take('tick');
      for(let i=0;i<p.calm*p.window;i++)run(fast);
      take('loop');
      renderer.setSize(600,320,false);take('resized');
      const event=name=>new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(new Error(name+' timeout')),8000);
        canvas.addEventListener(name,()=>{clearTimeout(timeout);resolve();},{once:true});
      });
      const tryInputs=()=>{
        take('first attempt');
        window.__play.paceFeed(slow,p.window);take('feed after loss');
        // The XR caller reaches tick directly, not via the window callback
        // or the test feed. Supply enough calm windows to force a real change
        // from either lower step if this path still runs.
        const n=paceFacts().waitsFor*p.window;
        for(let i=0;i<n;i++)tick(ms+=fast);
        take('tick after loss');
        if(queue.length)run(fast);
        take('callback after loss');
      };
      const lost=event('webglcontextlost');
      ext.loseContext();take('requested');
      if(at==='immediate')tryInputs();
      await lost;take('loss event');
      if(at==='lost'||at==='presenting'){
        // This is a simulated flag only, not a headset or an XR session.
        if(at==='presenting')renderer.xr.isPresenting=true;
        tryInputs();
        renderer.xr.isPresenting=false;
      }
      // A fulfilled event promise can resume before the loss event has even
      // finished dispatching. Give the browser a turn first. This is a real
      // browser callback: the sizing callback remains in our queue untouched.
      await new Promise(done=>requestAnimationFrame(done));
      const back=event('webglcontextrestored');
      ext.restoreContext();await back;restored++;take('return event');
      if(at==='quick-return')tryInputs();
      window.__play.paceFeed(slow,p.window);take('feed on return');
      if(queue.length)run(slow);
      take('end');
      renderer.dispose();
      return {tier,at,history,writes,steps:p.steps};
    },{tier,at});
    await page.close();
    log.rows.push(row);save();
    const states=Object.fromEntries(row.history.map(h=>[h.name,h]));
    const start=states.resized,test=states['first attempt'],feed=states['feed after loss'],
      tick=states['tick after loss'],callback=states['callback after loss'];
    for(const [name,step] of [['full',0],['feed',1],['tick',2],['loop',1],['resized',1]]){
      const s=states[name],share=row.steps[step];
      assert.equal(s.facts.step,step);assert.equal(s.facts.share,share);
      assert.equal(s.queued,1);assert.equal(s.ratio,share);
      assert.deepEqual(s.size,(name==='resized'?[600,320]:[400,200]).map(v=>Math.floor(v*share)));
    }
    assert.equal(start.facts.changes,3);
    assert(states.requested.lost && states.requested.losses===0);
    assert(states['loss event'].lost && states['loss event'].losses===1);
    assert(!states['return event'].lost && states['return event'].losses===1);
    assert.equal(test.losses,at==='immediate'?0:1);
    assert.equal(test.lost,at!=='quick-return');
    assert.equal(test.restored,at==='quick-return'?1:0);
    assert.equal(test.queued,1);
    assert.deepEqual(test.facts,start.facts);
    const summary={tier,at,shares:[test,feed,tick,callback,states.end].map(s=>s.facts.share),
      newCallbacks:callback.scheduled-test.scheduled,resizeCalls:states.end.writes-start.writes};
    console.log(summary);
    if(before){
      assert.equal(feed.facts.step,2);assert.equal(tick.facts.step,1);
      assert.equal(summary.newCallbacks,1);assert.equal(callback.queued,1);
      assert.equal(states.end.facts.step,2);assert(summary.resizeCalls>0);
    }else{
      for(const s of row.history.slice(row.history.indexOf(start)+1)){
        assert.deepEqual(s.facts,start.facts,s.name);assert.deepEqual(s.size,start.size,s.name);
        assert.equal(s.ratio,start.ratio);assert.equal(s.writes,start.writes);
        assert.equal(s.scheduled,start.scheduled);
      }
      assert.equal(callback.queued,0);assert.equal(states.end.queued,0);
    }
    assert(!states.end.lost && states.end.restored===1 && states.end.losses===1);
    assert.deepEqual(log.errors,[]);
  }
  assert.deepEqual(hashes(),log.inputs);
  assert.equal(log.rows.length,8);
  log.observed=before;log.passed=!before;
  console.log(log.rows.length,before?'reproductions, not a pass':'sizing stops, ordinary changes preserved');
}finally{
  save();await browser?.close();await service.close();
}
