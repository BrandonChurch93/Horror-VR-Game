// R481. Record only the missing windows in a single playthrough.
// node tools/lib/last-beam-record.mjs GAME VISITS ARC MOTION DECODE INDEX NEW_DIR [--plan]
// Keep both compressed runs and every observed clock. Never feed an
// observed transform, time cursor or result back into the game.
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
import {arc,arcDigest} from './last-beam-arc.mjs';
import {observeBeam,collectBeam} from './last-beam-page.mjs';
import {load,pageCheck} from './last-beam-read.mjs';


import {indexNight,nightFrames} from './last-beam-night.mjs';
import {local} from './inset-saved.mjs';
const eq=assert.deepEqual;
const [dir,visits,report,clip,decoded,file,out,opt,...extra]=process.argv.slice(2);
assert(!opt||opt==='--plan');eq(extra,[]);local(visits,report,clip,decoded,file,out);
eq(dirname(resolve(out)),resolve('out/work'));assert(!existsSync(out));
const cfg=JSON.parse(readFileSync('config/showcase.json')),width=cfg.film.previewWidth,height=width*size.height/size.width;
const b=readFileSync(report),tested=JSON.parse(b),id='arc',prior=load(visits,id);
const z=readFileSync(join(clip,'frames.json.gz')),movie=JSON.parse(gunzipSync(z)),data=readFileSync(decoded);
const indexBytes=readFileSync(file),index=JSON.parse(indexBytes);
const expected=indexNight(prior,tested,movie,JSON.parse(data));
eq(index,{...expected,walk:sha(b),motion:sha(z),decode:sha(data)});
const rows=nightFrames(index),need=rows.filter(f=>f.reuse===null);
const {step,fps,shots,base,unrecorded}=index;
const ranges=shots.filter(s=>s.source==='to capture').map(s=>[s.from,s.until]);
const chase=shots.find(s=>s.source==='Preview 05');
eq([width,height,step,hz/step,base,unrecorded,need.length,ranges.length,rows.length],
   [960,540,2,fps,12,600,600,12,780]);
eq([digest(need),chase.output,chase.count],[index.captureList,435,180]);
eq(index.captureList,'be3c0ce4624b135d34a65a05cd4bb081a3b4132aca529a5d27620962f764d1e0');
eq(sha(readFileSync(join(clip,movie.name))),index.reuse);
const tape=arc(),expectedVisit=tested.measured;
eq([prior.page,prior.views,digest(tape.commands),tested.commands],
   [expectedVisit.page,expectedVisit.views,arcDigest,arcDigest]);
const free=()=>{const s=statfsSync('.');return s.bsize*s.bavail-2101248*1024;};
const pkg=inspectBuild(dir);eq(pkg.summary.game,pin.game);
console.log('Recording targets',digest(need),need.length,'new, original',index.reuse,'at',chase.output);
if(opt){pkg.site.clean();console.log('Plan only',ranges,free());process.exit(0);}
assert(free()>17e6);sharp.concurrency(1);sharp.cache(false);
const {launch,openGame}=await pkg.site.load('tools/lib/harness.mjs');
const server=await serve(pkg.files,'/'),bad=[],responses=new Map(),frames=[],images=[];
const receipt={width,height,fps,step,silent:true,index:sha(indexBytes),captureList:digest(need),
  source:movie.sha,commands:arcDigest,frames};
let browser,log,problem;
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
  const entry=await page.evaluate(observeBeam,{commands:tape.commands,hz,period,seed,speed,width,height,
    cadence:{ranges,step},allowEarlyEnd:true,lookUntil:578.75});
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.mouse().locked);
  const initial=await page.evaluate(()=>{
    const g=window.__game,n=g.night();return [g.clock(),n.step,n.brain,n.seed,g.speed(),n.player.room,g.mouse().locked];
  });
  eq(initial,prior.v.start);console.log('Enter. Continuous night',identity,initial);

  for(const target of need){
    const {output,shot}=target,s=shots.find(a=>a.name===shot),first=output===s.output;
    // inspect(t) waits for step 1 after a rule; the other samples keep
    // moving at two steps per frame. The gaps, including the already
    // filmed chase, get no exported images and no extra full-size draws.
    const f=await page.evaluate(({name,t,speed,step})=>{
      const d=window.__court,g=window.__game;
      if(t!==null)g.speed(speed);
      const f=d.inspect({name,full:true,...(t===null?{}:{t})});
      const {tabletWords,tabletTiles,feed}=g.screen(),cam=d.cam;
      if(t!==null){g.holdAt();g.speed(step);}
      return {...f,tabletWords,tabletTiles,feed,eye:cam.position.toArray(),
        viewMatrix:cam.matrixWorldInverse.toArray()};
    },{name:shot+':'+output,t:first?s.t:null,speed,step});
    const {clock,phase,body,t,screen,torch}=f;
    const png=await page.screenshot({type:'png',timeout:60000});
    eq(await page.evaluate(()=>window.__game.clock()),clock);
    const {data:rgb,info:sz}=await sharp(png,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([sz.width,sz.height,sz.channels],[width,height,3]);
    const thumb=await sharp(rgb,{raw:{width,height,channels:3}}).resize(64,36).raw().toBuffer();
    images.push(png);
    frames.push({output,shot,clock,phase,body,t,step:f.step,gameClock:f.gameClock,screen,torch,
      dom:f.dom,spot:f.player.hidden,tablet:f.tabletWords,tiles:f.tabletTiles,feed:f.feed,links:f.links,
      eye:f.eye,viewMatrix:f.viewMatrix,rgb:sha(rgb),thumb:thumb.toString('base64')});
    if(first||output%15===0||output===s.output+s.count-1)
      console.log('Frame',output,shot,clock.steps,t,phase,body,screen.prompt||f.tabletWords?.clock||screen.words||'-',sha(rgb));
    eq([clock.steps,clock.alpha,phase,body],[target.clock,0,s.phase,target.body]);
    if(!first)eq(clock.pictures,frames.at(-2).clock.pictures+1);
  }
  const end=await page.evaluate(speed=>{
    const d=window.__court,g=window.__game,from=g.clock().steps;
    g.speed(speed);
    while(g.screen().phase==='dawn'&&g.clock().steps-from<600)d.inspect({name:'leaving'});
    return d.inspect({name:'report'});
  },speed);
  receipt.end={clock:end.clock,phase:end.phase,screen:end.screen,dom:end.dom};
  log=Buffer.from(await page.evaluate(collectBeam),'base64');
  const v={id,identity,query,start:initial,entry,requests:server.requests,errors,bad,commands:digest(tape.commands)};
  receipt.visit=v;
  console.log('After the cut',end.clock,end.phase,end.screen.last);
  const r=JSON.parse(gunzipSync(log));
  eq(pageCheck({pkg},{r,v},tape),expectedVisit.replies);
  eq([end.phase,end.screen.starts,end.screen.last,end.clock.steps],
    ['title',{key:true,click:true},index.reportAfterCut,prior.r.ending.steps]);
  eq(r.keys.slice(2),prior.r.keys.slice(2));
  eq(r.keys.slice(0,2).map(k=>k.slice(0,4)),prior.r.keys.slice(0,2).map(k=>k.slice(0,4)));
  const same={};
  for(const k of ['traces','beats','senses','inputs','story','history','final']){
    same[k]=digest(r[k]);eq(same[k],digest(prior.r[k]),k);
  }
  eq(r.phases.map(p=>p.slice(0,2)),prior.r.phases.map(p=>p.slice(0,2)));
  eq(r.ending,end.clock);eq(r.draws.filter(d=>d[4]===width).map(d=>d[2]),need.map(f=>f.clock));
  eq([r.traces.length,r.beats.length,r.final.result.reason,r.history[0].win],[43186,2880,'dawn',true]);
  Object.assign(receipt,{same,log:sha(log),result:r.history[0]});
  console.log('Compared every step and game event',same,receipt.result);
}catch(err){problem=err;console.error('Interrupted visit:',err.message.slice(0,1000));}
finally{await browser?.close();await server.close();pkg.site.clean();}
// Keep any actual loss or interrupted take for diagnosis. A failed take
// never qualifies for assembly. There is no silent retry from a checkpoint.
if(!frames.length)throw problem||Error('no footage');
assert(free()>17e6);mkdirSync(out);
const save=(k,bytes)=>{assert(free()>bytes.length+2e6);writeFileSync(join(out,k),bytes,{flag:'wx',flush:true});};
receipt.ffmpeg=execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0];
receipt.args=['-loglevel','error','-n','-threads','1','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0',
  '-an','-filter_threads','1','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','2',
  '-crf','20','-maxrate','5400k','-bufsize','4800k','-bsf:v',
    'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1',
    '-movflags','+faststart+write_colr'];
eq(receipt.args,movie.args);
const segments=[];
for(const [name,part] of [['before.mp4',images.slice(0,chase.output)],['after.mp4',images.slice(chase.output)]]){
  if(!part.length)continue;
  const file=join(out,name);
  execFileSync('ffmpeg',[...receipt.args,file],{input:Buffer.concat(part)});
  const b=readFileSync(file);
  segments.push({name,n:part.length,bytes:b.length,sha:sha(b)});
}
receipt.segments=segments;
if(log)save('page.gz',log);
if(problem)receipt.problem=problem.message.slice(0,1000);
const packed=gzipSync(JSON.stringify(receipt)+'\n',{level:9});
save('screens.gz',packed);
console.log('Stored',frames.length,'frames',sha(packed),'visit',receipt.log,segments);
if(problem)throw problem;
process.exit(0);
