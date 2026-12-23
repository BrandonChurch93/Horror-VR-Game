// R639. Use a fresh tab and a fresh controller pair on each route. Store
// lossless key frames plus the actual eye matrices of every moving sample.
// node tools/lib/repair-line-live.mjs ROOT PACKAGE MODE NEW_FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {driver,space} from './van-xr-live.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {plan,init,watch} from './repair-line-route.mjs';
import {game} from './corner-id.mjs';
import {compile as before} from './corner-build.mjs';
const eq=assert.deepStrictEqual,rd=fs.readFileSync;
const pack=v=>gzipSync(JSON.stringify(v)+'\n',{level:9});
const png=data=>{
  const prefix='data:image/png;base64,';
  assert(data.startsWith(prefix));return Buffer.from(data.slice(prefix.length),'base64');
};
export function read(dir){
  const bytes=rd(join(dir,'visit.json.gz')),v=JSON.parse(gunzipSync(bytes));
  const frame=s=>{const f=s.frames[0].image,b=rd(join(dir,f.file));eq(sha(b),f.webp);return b;};
  return {v,dir,frame,visit:sha(bytes)};
}
export function check(v,p){
  eq([v.device,v.stop,v.errors,v.failed,v.blocked,v.interruption??null,v.final.phase],
    ['Meta Quest 3',null,[],[],[],null,'night']);
  eq([sha(p.code),p.commands,p.eye,p.query,driver],[v.program,v.commands,v.eye,v.query,v.iwer]);
  eq([v.script,v.init],[v.summary.js,sha(init)]);
  if(p.rows)eq(v.log.map(t=>t.controls),p.rows);
  if(v.eye===640){
    eq(v.shots.map(s=>s.step),watch);eq(v.log.map(q=>q.game.steps),p.timeline.map(t=>t.k));
    eq([v.first.seed,v.first.player.room,v.log.length,v.beats.length],[425,'office',696,1507]);
    assert(v.log.every(r=>!r.draws.error&&r.views===2));
  }
  for(const s of v.shots){
    eq(s.frames.length,1);const f=s.frames[0],r=v.log[s.index];
    eq([s.step,f.draw.step,f.draw.eyes.length,f.draw.mode,f.frame],[r.game.steps,s.step,2,'moving',r.count]);
    if(f.draw.board)eq(f.draw.calls.filter(([k])=>k==='board').map(([,i])=>i).sort(),[0,1]);
  }
  for(const cam of v.cams){eq(cam.calls,[]);assert(cam.lit&&cam.hash.length===64);}
}
async function save(v,out){
  const store=(file,bytes)=>{space(bytes.length);fs.writeFileSync(join(out,file),bytes,{flag:'wx',flush:true});};
  const kept=new Map();let n=0;
  for(const s of v.shots){
    const f=s.frames[0],a=f.draw,eye=v.eye;
    if(a.ink){
      const bytes=png(a.ink),key=sha(bytes);
      if(!kept.has(key)){kept.set(key,bytes);store(key+'.png',bytes);}
      a.ink=key;
    }
    if(!f.url)continue;
    const image=sharp(png(f.url),{failOn:'warning',limitInputPixels:eye*eye*2}).removeAlpha();
    const {data:rgb,info}=await image.raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[eye*2,eye,3]);
    eq([gl(rgb,eye,0),gl(rgb,eye,1)],f.gl);
    f.rgb=sha(rgb);
    if(eye===640||v.mode==='key'&&[7172,7189,7199,7203,7204,7205,7210,7220,7409].includes(s.step)||
      ['ready','grip','inspect','lower','fall-1','fall-4','turn-12','checked'].includes(s.label)){
      const file='step-'+s.step+'.webp';
      const b=await sharp(rgb,{raw:{width:2*eye,height:eye,channels:3}}).webp({lossless:true,effort:4}).toBuffer();
      assert((await sharp(b).raw().toBuffer()).equals(rgb));store(file,b);f.image={file,webp:sha(b)};n++;
    }
    delete f.url;
  }
  const bytes=pack(v);store('visit.json.gz',bytes);
  console.log('Recorded',v.mode,sha(bytes),bytes.length,'bytes,',n,'lossless pairs,',v.shots.length,'tracked pairs,',v.cams.length,'feeds');
}
export async function record(out,p,b){
  const {mode,code,commands,query,eye}=p,{files,site,summary,iwer}=b;
  eq([sha(iwer),query.sound,summary.files],[driver,0,134]);
  eq(dirname(resolve(out)),resolve('out/work'));eq(fs.realpathSync(dirname(out)),resolve('out/work'));
  const owner=rd('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(owner)?.[1];
  assert(pid);process.kill(+pid,0);space(16*1024*1024);fs.mkdirSync(out);
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  console.log('Package',JSON.stringify(summary),'program',sha(code),'controls',commands);
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(/^(Van XR packet|Van XR STOP|R506 |Van XR step-(22182|22509|22567|22597))/.test(m.text()))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n'+init});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),query.seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
      page.on('console',m=>{if(m.type()==='error')reject(new Error(m.text()));});
    });
    if(p.prepare)await Promise.race([p.prepare(page),fault]);
    const data=await Promise.race([page.evaluate(code),fault]),version=browser.version();
    await browser.close();browser=null;
    const v={summary,script,version,card:info.gl.card,iwer:sha(iwer),init:sha(init),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    console.log('Observed',mode,v.log.length,v.shots.length,v.cams.length,v.stop,errors,failed,blocked);
    assert(info.gl.card.includes('SwiftShader'));
    for(const r of srv.requests){
      const f=files.get(r.key);assert(f,r.key);eq([r.hash,r.n,r.type],[f.hash,f.b.length,f.type]);
    }
    eq([v.stop,errors,failed,blocked],[null,[],[],[]]);
    await save(v,out);site.clean();check(read(out).v,p);
  }finally{await browser?.close();await srv.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,file,key,out,...rest]=process.argv.slice(2);eq(rest,[]);
  const pin=JSON.parse(rd(file)),p=plan(key);
  const compile=pin.game===game?before:(await import('./repair-line-build.mjs')).compile;
  const b=await compile(root,pin.game);eq(b.summary,pin);await record(out,p,b);
}
