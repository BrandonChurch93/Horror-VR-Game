// Lead 945. Fresh loopback context for each trial. Serve only the
// inspected production files and check the actual response body.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,digest} from './locker-night.mjs';
import {inspectBuild} from './comfort-release.mjs';
import {beat} from './report-route.mjs';

const eq=assert.deepEqual;
export async function visit({dir,out,key,query,size,init,run}){
  const target=join(out,key),pkg=inspectBuild(dir),{site,summary}=pkg;
  const {game}=summary,entry=site.asset,js=pkg.files.get(entry).hash;
  mkdirSync(out,{recursive:true});mkdirSync(target);
  const bad=[],scripts=[],photos=[];
  const save=(name,buf)=>write(join(target,name),buf,{flag:'wx'});
  const server=await serve(pkg.files,'/');let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript(init);
      p.on('console',m=>{if(m.text().startsWith('Report '))console.log(m.text());});
      p.on('response',r=>{if(r.url()===server.url+entry)scripts.push(r);});
      p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),server.origin,'/',req.method());
        if(why){bad.push([req.url(),why]);return route.abort();}
        return route.continue();
      });return p;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,size);
    eq([info.mode,info.seed,info.tier,scripts.length],['live',query.seed,query.tier,1]);
    const served=sha(await scripts[0].body());eq(served,js);assert(game.startsWith(info.commit));
    await page.evaluate('window.__reportBeat=('+beat.toString()+');void 0');
    const identity={game,manifest:summary.manifest,files:summary.files,served,version:browser.version(),card:info.gl.card};
    console.log('Report',key,identity);
    // Do not JPEG-compress a night report before measuring its pixels.
    async function store(name,png,crop=null){
      const im=sharp(png),m=await im.metadata();
      eq([m.format,m.width,m.height],['png',size.width,size.height]);
      const full=await im.removeAlpha().raw().toBuffer();
      const a={name,png:sha(png),full:sha(full),size,crop};
      if(crop)im.extract(crop);
      const rgb=await im.removeAlpha().raw().toBuffer();
      const buf=await im.webp({lossless:true,effort:5}).toBuffer();
      save(name+'.webp',buf);
      const decoded=await sharp(read(join(target,name+'.webp'))).removeAlpha().raw().toBuffer();
      assert(rgb.equals(decoded));
      photos.push({...a,rgb:sha(rgb),length:buf.length,stored:sha(buf)});
      return full;
    }
    const result=await run(page,store);
    await browser.close();browser=null;
    const requests=server.requests;
    eq([bad,errors,requests.filter(r=>r.rejected||r.status!==200)],[[],[],[]]);
    site.clean();
    const record={identity,key,query,size,requests,bad,errors,photos,...result};
    const bytes=gzipSync(JSON.stringify(record)+'\n',{level:9});
    save('visit.json.gz',bytes);
    console.log('Report saved',key,requests.length,'local replies',photos.map(v=>[v.name,v.length]),digest(result),sha(bytes));
  }finally{await browser?.close();await server.close();}
}
