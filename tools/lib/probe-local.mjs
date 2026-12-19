// Software-only witness of the probe route. The two short laps exercise the
// observer; the photographs are redraws of the FULL route *after* each test.
// No hardware receipt or performance claim can be made from this directory.
// node tools/lib/probe-local.mjs GAME NEW_DIRECTORY [--cold]
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {inspect,serve,admit} from './static-night-package.mjs';
import {plan,script} from './probe-plan.mjs';
import {digest,sha} from './locker-night.mjs';
import {recount} from './probe-time.mjs';

const [game,path,...extra]=process.argv.slice(2);
const cold=extra.length===1&&extra[0]==='--cold';
assert(game&&path&&(!extra.length||cold)&&!process.env.GAME_GPU,'software only: GAME NEW_DIRECTORY [--cold]');
const dest=resolve(path),p=plan(game);
assert(dest.startsWith(resolve('out/work')+'/'));
assert.equal(digest(p),'1b50417113df512488a74a123d246f6784a6bc8d98f11d88948a29b3b57ce9f7');
const {site,files}=inspect(game),{launch}=await site.load('tools/lib/harness.mjs');
const [width,height]=p.size;
mkdirSync(dest);
function save(name,bytes) {
  writeFileSync(join(dest,name),bytes,{flag:'wx'});
}
const browser=await launch(),result={kind:'software-only',cold,game:p.game,manifest:p.manifest,
  plan:digest(p),version:browser.version(),rows:[]};
try {
  for(const [pilot,tier] of [[true,'desktop'],[false,'desktop'],[false,'quest']]){
    const n=(pilot||cold)?2:8;
    const query='?mode=probe&tier='+tier+'&warm='+Number(!pilot&&!cold)+'&frames='+n;
    const row={tier,pilot,query,softwareFrames:n,errors:[],console:[],outside:0,sockets:0,shots:[]};
    result.rows.push(row);
    const s=await serve(files,p.mount);
    const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,serviceWorkers:'block'});
    try {
      await ctx.route('**/*',route=>{
        const req=route.request();
        if(admit(req.url(),s.origin,p.mount,req.method())){row.outside++;return route.abort('blockedbyclient');}
        return route.continue();
      });
      await ctx.routeWebSocket('**/*',async ws=>{row.sockets++;await ws.close();});
      await ctx.addInitScript({content:script});
      const page=await ctx.newPage();
      page.on('pageerror',e=>row.errors.push(e.message.slice(0,180)));
      page.on('console',m=>{if(m.type()==='error')row.console.push(m.text().slice(0,180));});
      const response=await page.goto(s.url+query,{waitUntil:'load',timeout:60000});
      assert.equal(response.status(),200);
      await page.waitForFunction(()=>window.__play?.probe?.()?.done===true,null,{polling:250,timeout:150000});
      const obs=row.observed=await page.evaluate(()=>window.__walkRead());
      const {facts,trace,rawCard}=obs;
      console.log(query,rawCard,trace.stamps.length,'callbacks,',s.requests.length,'GETs');
      assert(/swiftshader/i.test(rawCard));
      assert.deepEqual([facts.card,obs.info.gl.card,obs.webgl2,obs.drawn,obs.words,obs.focus],
        [rawCard,rawCard,true,p.size,true,'visible']);
      assert(!trace.lost&&!trace.hidden&&!obs.lost);
      for(const frame of pilot?[p.pilot]:p.sample){
        const shot=await page.evaluate(o=>window.__walkPicture(o),{frame,frames:p.frames,quality:p.quality});
        const {url,...meta}=shot;
        assert(/^data:image\/jpeg;base64,/.test(url));
        const name=(pilot?'pilot':tier)+'-'+frame+'.jpg',bytes=Buffer.from(url.split(',')[1],'base64');
        assert(shot.hi>shot.lo&&!shot.error&&!shot.lost&&shot.counts.calls>0&&shot.counts.triangles>0);
        assert.deepEqual([meta.w,meta.h,meta.opaque],[width,height,width*height]);
        save(name,bytes);
        row.shots.push({...meta,name,jpeg:sha(bytes),length:bytes.length});
        console.log(name,meta.counts.calls,'calls,',meta.counts.triangles,'triangles,',bytes.length,'bytes');
      }
      assert.deepEqual(await page.evaluate(()=>window.__play.probe()),facts);
    }finally{
      await ctx.close();
      await s.close();
      row.requests=s.requests.map(r=>[r.key,r.status,r.n]);
    }
  }
}finally{
  await browser.close();
  const record=Buffer.from(JSON.stringify(result));
  save('software.json',record);
  console.log('Software witness SHA-256',sha(record));
  site.clean();
}
for(const r of result.rows){
  assert.deepEqual([r.errors,r.outside,r.sockets],[[],0,0]);
  const {facts,trace}=r.observed;
  recount(trace.stamps,facts,r.softwareFrames);
}
console.log('Short software clocks agree. Hardware speed UNKNOWN.');
