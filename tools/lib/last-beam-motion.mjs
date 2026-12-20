// R478. Separate, reduced-resolution GAMEPLAY proof, not a film take.
// node tools/lib/last-beam-motion.mjs GAME VISITS GLANCE_REPORT NEW_DIR
// Play only the keys. Compare with the audited visit AFTER the last frame.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,statfsSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {digest,sha,size} from './locker-night.mjs';
import {introGame as pin,inspectBuild} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {stamp} from './sunrise-route.mjs';
import {query,sense,seed,hz,period,speed} from './last-beam-plan.mjs';
import {glance} from './last-beam-glance.mjs';
import {observeBeam,collectBeam} from './last-beam-page.mjs';
import {load,pageCheck} from './last-beam-read.mjs';

const eq=assert.deepEqual,[dir,visits,report,out,...rest]=process.argv.slice(2);
eq(rest,[]);eq(dirname(resolve(out)),resolve('out/work'));assert(!existsSync(out));
const cfg=JSON.parse(readFileSync('config/showcase.json')),width=cfg.film.previewWidth,height=width*size.height/size.width;
const step=2,fps=hz/step,start=575.25,from=hz*start+1,count=4*fps;
eq([width,height,fps,from],[960,540,30,34516]);
const name=cfg.export.preview.replace('NN','03').replace('<what it shows>','Looking back at the Lamplighter stand-in in the Armour hall')
  .replace('<width>',width).replace('<height>',height);
assert(!existsSync(join('deliver',name)));
const tape=glance(),pkg=inspectBuild(dir);eq(pkg.summary.game,pin.game);
const prior=load(visits,'glance'),b=readFileSync(report),tested=JSON.parse(b);
eq([prior.page,prior.views,digest(tape.commands)],[tested.turned.page,tested.turned.views,tested.commands]);
const free=()=>{const s=statfsSync('.');return s.bsize*s.bavail-2101248*1024;};
assert(free()>10e6);sharp.concurrency(1);sharp.cache(false);
const {launch,openGame}=await pkg.site.load('tools/lib/harness.mjs');
const server=await serve(pkg.files,'/'),bad=[],responses=new Map(),frames=[],images=[];
const receipt={name,width,height,fps,step,start,from,count,silent:true,compared:sha(b),frames};
let browser;
try{
  browser=await launch();
  const context={async newPage(options){
    const p=await browser.newPage({...options,serviceWorkers:'block'});
    await p.addInitScript(observePage);
    await p.addInitScript({content:'window.__stamp=('+stamp+');window.__sense=('+sense+');'});
    p.on('response',r=>{
      const k=new URL(r.url()).pathname.slice(1)||'index.html';
      if(!r.ok()||responses.has(k))bad.push([k,r.status()]);
      responses.set(k,r);
    });
    p.on('requestfailed',r=>bad.push([r.url(),r.failure()?.errorText]));
    p.on('websocket',s=>bad.push(['websocket',s.url()]));
    await p.route('**/*',route=>{
      const q=route.request(),why=admit(q.url(),server.origin,'/',q.method());
      if(why){bad.push([q.url(),why]);return route.abort();}
      return route.continue();
    });
    return p;
  }};
  const {page,info,errors}=await openGame(context,server.url,query,{width,height});
  const identity={game:pkg.summary.game,manifest:pkg.summary.manifest,version:browser.version(),
    html:sha(await responses.get('index.html').body()),js:sha(await responses.get(pin.asset).body()),
    commit:info.commit,mode:info.mode,seed:info.seed,tier:info.tier,card:info.gl.card};
  eq(identity,prior.v.identity);eq(info.gl.webgl2,true);
  eq(await page.evaluate(title),[true,'statue',true,12]);
  await page.mouse.move(width/2,height/2);
  const entry=await page.evaluate(observeBeam,{commands:tape.commands,hz,period,seed,speed,width,height,cadence:{from,step}});
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
  const initial=await page.evaluate(()=>{
    const g=window.__game,n=g.night();return [g.clock(),n.step,n.brain,n.seed,g.speed(),n.player.room,g.mouse().locked];
  });
  eq(initial,prior.v.start);console.log('Enter. Independent motion pass',identity,initial);
  const first=await page.evaluate(({start,step})=>{
    const d=window.__court,g=window.__game;
    const f=d.inspect({t:start,full:true,name:'frame0'});
    g.holdAt();g.speed(step);
    return f;
  },{start,step});
  for(let i=0;i<count;i++){
    const f=i?await page.evaluate(i=>window.__court.inspect({full:true,name:'frame'+i}),i):first;
    const {clock,phase,body,t,screen,torch,caught}=f;
    const expected=entry.base+from+i*step;
    eq([clock.steps,clock.pictures,clock.alpha],[expected,first.clock.pictures+i,0]);
    assert(['night','caught'].includes(phase));
    const png=await page.screenshot({type:'png',timeout:60000});
    eq(await page.evaluate(()=>window.__game.clock()),clock);
    const {data:rgb,info:s}=await sharp(png,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([s.width,s.height,s.channels],[width,height,3]);
    const black=screen.black===1;
    eq(!rgb.some(x=>x!==0),black);
    const thumb=await sharp(rgb,{raw:{width,height,channels:3}}).resize(64,36).raw().toBuffer();
    images.push(png);
    frames.push({i,clock,phase,body,t,torch,black,age:caught?.since??null,rgb:sha(rgb),thumb:thumb.toString('base64')});
    if(i%10===0||i===count-1)console.log('Frame',i,clock.steps,t,phase,body,screen.black,sha(rgb));
  }
  const r=JSON.parse(gunzipSync(Buffer.from(await page.evaluate(collectBeam),'base64')));
  const v={id:'glance',identity,query,start:initial,entry,requests:server.requests,errors,bad,commands:digest(tape.commands)};
  eq(pageCheck({pkg},{r,v},tape),tested.turned.replies);
  eq([errors,bad],[[],[]]);
  eq(r.keys.slice(2),prior.r.keys.slice(2));
  eq(r.keys.slice(0,2).map(k=>k.slice(0,4)),prior.r.keys.slice(0,2).map(k=>k.slice(0,4)));
  const same={};
  for(const k of ['traces','beats','senses','inputs','story','history','final']){
    same[k]=digest(r[k]);eq(same[k],digest(prior.r[k]),k);
  }
  eq(r.traces.length,34636);eq(r.final.result.caughtBy,'lamp');
  eq(frames.find(f=>f.phase==='caught').i,60);
  eq(frames.at(-1).black,true);
  eq(new Set(frames.filter(f=>!f.black).map(f=>f.rgb)).size,frames.filter(f=>!f.black).length);
  eq(r.draws.slice(-count).map(a=>a.slice(2,5)),frames.map((f,i)=>[f.clock.steps,i?step:speed,width]));
  Object.assign(receipt,{identity,same,commands:v.commands,draws:r.draws,story:r.story,
    controls:r.keys.length,poses:r.traces.length,updates:r.beats.length,requests:v.requests.length,result:r.history[0]});
  console.log('Compared all poses, rule updates and game events',same,receipt.result);
}finally{await browser?.close();await server.close();pkg.site.clean();}
// Use only the stopped, native frames, including the real cut to black.
// The browser is closed before encoding. Do not put a cache in Git.
assert(free()>9e6);mkdirSync(out);
const file=join(out,name);
const args=['-loglevel','error','-n','-threads','1','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0',
  '-an','-filter_threads','1','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','2',
  '-crf','17','-movflags','+faststart',file];
execFileSync('ffmpeg',args,{input:Buffer.concat(images)});
const encoded=readFileSync(file);
Object.assign(receipt,{ffmpeg:execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0],
  args:args.slice(0,-1),sha:sha(encoded),bytes:encoded.length});
const saved=gzipSync(JSON.stringify(receipt)+'\n',{level:9});
assert(free()>saved.length);writeFileSync(join(out,'frames.json.gz'),saved,{flag:'wx',flush:true});
console.log('Gameplay proof',name,receipt.bytes,receipt.sha,'frames',sha(saved));
process.exit(0);
