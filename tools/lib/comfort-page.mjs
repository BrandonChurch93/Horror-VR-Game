// Lead 946. A fresh Chromium profile per control scheme, the same tab and
// loopback origin across real reloads. No storage mock, injected preferences
// or fallback server. See FLOWS. Any tested build needs its own byte pins.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync as write} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {inspectBuild} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual;
export const visits=['save','full','return','retry','last'];

// Called only in a disposable off-the-record context. Neither the previous
// value nor the proposed one is set by this probe. Maximise ONE ASCII
// filler, then demand that a one-character extension fails atomically.
export function occupy(key){
  const s=localStorage,fill='lead-946-space',start=s.getItem(key);
  if(!start||s.length!==1||s.getItem(fill)!==null)throw Error('unexpected origin');
  let yes=0,no=1<<20,tries=0;
  function fit(n){
    tries++;
    try{s.setItem(fill,'q'.repeat(n));return true;}
    catch(e){if(e.name!=='QuotaExceededError')throw e;return false;}
  }
  while(fit(no)){
    yes=no;no*=2;
    if(no>16*1024*1024)throw Error('unexpected storage limit');
  }
  while(no-yes>1){
    const mid=Math.floor((yes+no)/2);
    if(fit(mid))yes=mid;else no=mid;
  }
  if(!yes||fit(yes+1)||s.getItem(fill).length!==yes||start!==s.getItem(key))
    throw Error('quota boundary not established');
  return {fill,yes,no,tries,start,refusal:'QuotaExceededError'};
}

export async function runVisits({dir,out,id,init,query,size,run}){
  const pkg=inspectBuild(dir),{site,summary}=pkg;
  const target=join(out,id);
  mkdirSync(out,{recursive:true});mkdirSync(target);
  const save=(name,b)=>write(join(target,name),b,{flag:'wx'});
  const errors=[],responses=[],records=[],bad=[],photos=[];
  const server=await serve(pkg.files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript(init);
      p.on('console',m=>{if(m.text().startsWith('Comfort '))console.log(m.text());});
      p.on('response',r=>{if(r.url()===server.url+site.asset)responses.push(r);});
      p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),server.origin,'/',req.method());
        if(!why)return route.continue();
        bad.push([req.url(),why]);return route.abort();
      });
      return p;
    }};
    const opened=await openGame(ctx,server.url,query,size);
    const {page}=opened;
    let info=opened.info;
    const identity={game:summary.game,tree:summary.tree,manifest:summary.manifest,asset:site.asset,
      files:summary.files,js:pkg.files.get(site.asset).hash,version:browser.version(),card:info.gl.card};
    console.log('Comfort',id,identity);
    async function store(tag,png,eyes=null){
      const name=tag+'.webp';
      const im=sharp(png),m=await im.metadata(),dims=[m.width,m.height];
      eq(m.format,'png');
      if(eyes||id==='flat')eq(dims,[size.width,size.height]);
      const rgb=await im.removeAlpha().raw().toBuffer();
      if(eyes)eq(eyes,[0,1].map(e=>gl(rgb,size.height,e)));
      const b=await sharp(png).removeAlpha().webp({lossless:true,effort:5}).toBuffer();
      save(name,b);
      assert(rgb.equals(await sharp(read(join(target,name))).removeAlpha().raw().toBuffer()));
      photos.push({tag,dims,rgb:sha(rgb),stored:sha(b),bytes:b.length,eyes});
    }
    for(const [i,which] of visits.entries()){
      if(i){
        const res=await page.reload({waitUntil:'load',timeout:90000});
        eq(res.status(),200);
        await page.waitForFunction(()=>window.__game,null,{timeout:90000});
        info=await page.evaluate(()=>window.__game.ready);
      }
      eq([info.mode,info.seed,info.tier,info.gl.card,responses.length],
        ['live',query.seed,query.tier,identity.card,i+1]);
      eq(sha(await responses[i].body()),identity.js);
      assert(identity.game.startsWith(info.commit)&&info.commit.length>=7);
      const nav=await page.evaluate(()=>performance.getEntriesByType('navigation')[0].type);
      eq(nav,i?'reload':'navigate');
      console.log('Comfort',id,which,nav);
      const data=await run(page,which,store);
      const record={id,which,nav,...data};
      records.push(record);
      save(which+'.json.gz',gzipSync(JSON.stringify(record)+'\n'));
      eq([bad,opened.errors],[[],[]]);
    }
    await browser.close();browser=null;
    errors.push(...opened.errors);
    const requests=server.requests;
    eq([bad,errors,requests.filter(r=>r.rejected||r.status!==200)],[[],[],[]]);
    site.clean();
    const log={identity,id,query,size,requests,errors,bad,records,photos};
    const bytes=gzipSync(JSON.stringify(log)+'\n',{level:9});
    save('visits.json.gz',bytes);
    console.log('Comfort saved',id,requests.length,'loopback replies',photos.length,'photos',sha(bytes));
    return log;
  }finally{await browser?.close();await server.close();}
}
