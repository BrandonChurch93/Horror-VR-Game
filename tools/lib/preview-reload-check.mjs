// R415: fail during warm-up, then reload the SAME local embedded document once.
// No intervention in the second page except an optional missing screen-size reading.
// node tools/lib/preview-reload-check.mjs <new-tag> <short-revision> [--missing]
import {preview} from 'vite';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseArgs} from 'node:util';
import assert from 'node:assert/strict';
import {launch,ROOT} from './harness.mjs';
import {officePixels,presented} from './preview-office-pixels.mjs';
const {positionals:argv,values:{missing}}=parseArgs({
  allowPositionals:true,options:{missing:{type:'boolean',default:false}}
});
assert.equal(argv.length,2);
const [label,rev]=argv;
assert(/^[a-zA-Z0-9-]+$/.test(label)&&/^[a-f0-9]{7,40}$/.test(rev));
const packet='out/work/play-preview',out='out/work/reload-'+label+'/';
const html=readFileSync(packet+'/index.html','utf8');
assert(html.includes('data-controls="committed"'));
const entry=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1],application=readFileSync(packet+'/'+entry);
assert(application.includes(rev));
const hash=b=>createHash('sha256').update(b).digest('hex');
const viewport={width:1280,height:720};
const report={rev,entry,hash:hash(application),missing,viewport,images:{},packs:[0,0],
  errors:[[],[]],bad:[],passed:false};
mkdirSync(out);
const save=()=>writeFileSync(out+'report.json',JSON.stringify(report,null,2)+'\n');
const site=await preview({configFile:false,root:ROOT,logLevel:'error',build:{outDir:packet},
  preview:{host:'127.0.0.1',port:4196,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
let browser,attempt=0;
try {
  const url=site.resolvedUrls.local[0];
  assert.equal(new URL(url).hostname,'127.0.0.1');
  browser=await launch();
  const page=await browser.newPage({viewport,deviceScaleFactor:1});
  const clean=s=>String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,195);
  page.on('pageerror',e=>report.errors[attempt].push(clean(e.message)));
  page.on('console',m=>{if(m.type()==='error')report.errors[attempt].push(clean(m.text()));});
  page.on('requestfailed',r=>report.bad.push([attempt,r.resourceType(),clean(r.failure()?.errorText)]));
  page.on('response',r=>{
    if(r.status()>=400)report.bad.push([attempt,r.request().resourceType(),r.status()]);
    if(new URL(r.url()).pathname.includes('/packs/'))report.packs[attempt]++;
  });
  await page.addInitScript(()=>{
    if(self===top||location.hostname!=='127.0.0.1')return;
    const t=window.__reopen={ready:false,lost:0,restored:0};
    addEventListener('webglcontextlost',()=>{t.lost++;},true);
    addEventListener('webglcontextrestored',()=>{t.restored++;},true);
    const listen=()=>{
      if(!window.__game){requestAnimationFrame(listen);return;}
      window.__game.ready.then(info=>{
        t.ready=true;t.commit=info.commit;t.tier=info.tier;t.maxViewport=info.gl.maxViewport;
      });
    };
    requestAnimationFrame(listen);
  });
  await page.setContent('<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" '+
    'style="border:0;width:100vw;height:100vh" src="'+url+'?mode=live&amp;tier=desktop&amp;seed=5&amp;warm=1"></iframe>',
    {waitUntil:'domcontentloaded',timeout:90000});
  const frame=page.frames().find(f=>f!==page.mainFrame());
  assert(frame);
  const wait=(fn,timeout=90000)=>frame.waitForFunction(fn,null,{timeout});
  const state=()=>frame.evaluate(()=>{
    const g=window.__game,p=window.__play,s=g?.screen(),n=g?.night(),a=document.querySelector('#opening');
    return {navigation:performance.getEntriesByType('navigation')[0]?.type,
      ...window.__reopen,nulls:window.__nulls??0,framed:self!==top,
      active:!document.getElementById('view').getContext('webgl2').isContextLost(),
      loading:!!document.getElementById('loading'),ran:p?.loaded?.()?.ran,
      note:document.getElementById('note')?.textContent?.slice(0,180),
      cover:a?.querySelector('p')?.innerText??null,front:!!a?.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)),
      ...g?.clock(),title:s?.title,phase:s?.phase,dot:s?.dot,step:n?.step,room:n?.player?.room,holding:n?.player?.holding};
  });
  // A frame count in the game does not prove the outer compositor has painted it.
  const shot=async name=>{
    await presented(frame,page);
    report[name]=await state();
    const png=await page.screenshot({path:out+name+'.png',timeout:60000});
    report.images[name]=hash(png);
    save();console.log(name,JSON.stringify(report[name]));
    return report[name];
  };
  await wait(()=>window.__play?.loaded&&!window.__play.loaded().ran&&window.__reopen&&!window.__reopen.ready,150000);
  report.interruption=await frame.evaluate(()=>{
    const gl=document.getElementById('view').getContext('webgl2'),ext=gl.getExtension('WEBGL_lose_context');
    if(!ext||gl.isContextLost()||window.__reopen.ready||window.__play.loaded().ran)throw Error('Not during active warm-up');
    ext.loseContext();
    return {asked:true};
  });
  await wait(()=>window.__reopen.lost===1&&/^Could not start:/.test(document.getElementById('note').textContent)&&
    /refresh|reload/i.test(document.querySelector('#opening p')?.innerText),240000);
  const retry=await shot('retry');
  assert(retry.framed&&retry.front&&retry.lost===1&&!retry.active&&!retry.ready&&!retry.ran);
  assert.equal(retry.pictures,0);assert.match(retry.note,/graphics.*reload/i);
  assert(report.packs[0]>0);assert.deepEqual(report.bad,[]);
  for(const e of report.errors[0])assert.match(e,/graphics were lost while the game was loading/i);
  // Install this *only* on the next navigation, not on the failed page.
  if(missing)await page.addInitScript(()=>{
    if(self===top||location.hostname!=='127.0.0.1')return;
    window.__nulls=0;
    const proto=WebGL2RenderingContext.prototype,read=proto.getParameter;
    proto.getParameter=function(k){
      if(k===this.MAX_VIEWPORT_DIMS&&window.__play?.loaded&&!this.isContextLost()){
        window.__nulls++;return null;
      }
      return read.call(this,k);
    };
  });
  const firstURL=frame.url();
  attempt=1;
  await Promise.all([frame.waitForNavigation({waitUntil:'domcontentloaded',timeout:90000}),
    frame.evaluate(()=>location.reload())]);
  assert.equal(frame.url(),firstURL);assert.equal(page.frames().filter(f=>f!==page.mainFrame())[0],frame);
  await wait(()=>window.__reopen?.ready&&!document.querySelector('#opening')&&window.__game?.clock()?.pictures>=2,240000);
  const title=await shot('title');
  assert.equal(title.navigation,'reload');assert.equal(title.commit,rev);assert.equal(title.tier,'desktop');
  assert(title.framed&&title.active&&title.ran&&title.ready&&title.title&&!title.lost&&!title.loading&&!title.note&&!title.cover);
  if(missing){assert(title.nulls>0);assert.equal(title.maxViewport,null);}
  else {assert.equal(title.nulls,0);assert(title.maxViewport?.every(v=>v>0));}
  await page.mouse.click(viewport.width/2,viewport.height/2);
  await wait(()=>window.__game.screen().phase==='night'&&window.__game.night().step>=2);
  const office=await shot('office');
  assert(!office.title&&!office.front&&!office.cover&&!office.note&&office.active&&office.dot>0&&!office.lost);
  assert(office.pictures>title.pictures);assert.equal(office.room,'office');assert.equal(office.holding,null);
  assert.equal(office.phase,'night');assert.equal(office.commit,rev);
  assert.deepEqual(report.bad,[]);assert.deepEqual(report.errors[1],[]);
  assert.equal(new Set(Object.values(report.images)).size,3);
  // A different file is not proof that the room is on screen.
  report.centre=officePixels(out+'title.png',out+'office.png',viewport);
  report.passed=true;
  console.log('Retry shown. Reloaded the same frame; fresh title and click into office. No automatic restart.');
} finally {
  save();await browser?.close();await new Promise(done=>site.httpServer.close(done));
}
