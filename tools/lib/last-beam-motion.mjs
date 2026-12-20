// R478/479/480. Reduced-resolution GAMEPLAY proof, not a film take.
// node tools/lib/last-beam-motion.mjs GAME VISITS REPORT NEW_DIR [--sprint|--arc]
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
import {sprint} from './last-beam-sprint.mjs';
import {arc,arcLabel} from './last-beam-arc.mjs';
import {observeBeam,collectBeam} from './last-beam-page.mjs';
import {load,pageCheck} from './last-beam-read.mjs';

const eq=assert.deepEqual,[dir,visits,report,out,option,...rest]=process.argv.slice(2);
const rolling=option==='--arc',running=option==='--sprint'||rolling;assert(!option||running);
eq(rest,[]);eq(dirname(resolve(out)),resolve('out/work'));assert(!existsSync(out));
const cfg=JSON.parse(readFileSync('config/showcase.json')),width=cfg.film.previewWidth,height=width*size.height/size.width;
const step=2,fps=hz/step,start=575.25,from=hz*start+1,count=(running?6:4)*fps;
const until=from+step*(count-1);
eq([width,height,fps,from],[960,540,30,34516]);
const name=cfg.export.preview.replace('NN',rolling?'05':running?'04':'03').replace('<what it shows>',
  rolling?arcLabel:running?'Outrunning the Lamplighter stand-in to the campaign tent':'Looking back at the Lamplighter stand-in in the Armour hall')
  .replace('<width>',width).replace('<height>',height);
assert(!existsSync(join('deliver',name)));
const tape=rolling?arc():running?sprint(576):glance(),pkg=inspectBuild(dir);eq(pkg.summary.game,pin.game);
const id=rolling?'arc':running?'sprint':'glance',prior=load(visits,id),b=readFileSync(report),tested=JSON.parse(b);
const expectedVisit=running?tested.measured:tested.turned;
eq([prior.page,prior.views,digest(tape.commands)],[expectedVisit.page,expectedVisit.views,tested.commands]);
if(running)eq([tested.prefix.firstDifferent,tested.tent.night.win],[34561,true]);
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
  const entry=await page.evaluate(observeBeam,{commands:tape.commands,hz,period,seed,speed,width,height,
    cadence:{from,step,until},lookUntil:rolling?578.75:577.25});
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
    // Preserve the observed mesh transforms and render calls. The movie
    // reader can then locate the actual last in-frame pursuit sample
    // between two rules readings, without approximating an actor pose.
    const observed={};
    if(rolling&&f.view){
      const {eye,view,...lamp}=f.view;
      Object.assign(observed,{eye,view,lamp});
    }
    frames.push({i,clock,phase,body,t,torch,black,age:caught?.since??null,rgb:sha(rgb),thumb:thumb.toString('base64'),
      ...(running?{cover:screen.hidden,spot:f.player.hidden,prompt:screen.prompt,dom:f.dom}:{}),
      ...observed});
    if(i%10===0||i===count-1)console.log('Frame',i,clock.steps,t,phase,body,screen.black,sha(rgb));
  }
  if(running){
    // No skip or loading a state. All callbacks and body steps continue
    // from the last picture. Nothing after the excerpt enters the video.
    const {end,title}=await page.evaluate(speed=>{
      window.__game.speed(speed);
      const inspect=window.__court.inspect;
      const end=inspect({t:719.75,full:false,name:'doors'});
      let f=end;
      while(f.phase==='dawn'&&f.clock.steps-end.clock.steps<600)f=inspect({name:'leaving'});
      if(f.phase!=='title')throw Error('did not return to title');
      return {end,title:inspect({name:'report'})};
    },speed);
    eq([end.phase,end.t,end.body],['dawn',719.75,43186]);
    eq([title.phase,title.screen.starts,title.screen.last,title.clock.steps],
      ['title',{key:true,click:true},tested.tent.night.line,prior.r.ending.steps]);
    receipt.clip={draw:first.clock.pictures-3,until,dawn:end.clock,continuedTo:title.clock,report:title.screen.last};
  }
  const r=JSON.parse(gunzipSync(Buffer.from(await page.evaluate(collectBeam),'base64')));
  const v={id,identity,query,start:initial,entry,requests:server.requests,errors,bad,commands:digest(tape.commands)};
  eq(pageCheck({pkg},{r,v},tape),expectedVisit.replies);
  eq([errors,bad],[[],[]]);
  eq(r.keys.slice(2),prior.r.keys.slice(2));
  eq(r.keys.slice(0,2).map(k=>k.slice(0,4)),prior.r.keys.slice(0,2).map(k=>k.slice(0,4)));
  const same={};
  for(const k of ['traces','beats','senses','inputs','story','history','final']){
    same[k]=digest(r[k]);eq(same[k],digest(prior.r[k]),k);
  }
  if(running){
    eq([r.traces.length,r.final.result.reason,r.history[0].win],[43186,'dawn',true]);
    eq(r.phases.map(p=>p.slice(0,2)),prior.r.phases.map(p=>p.slice(0,2)));
    eq(r.ending,receipt.clip.continuedTo);
    assert(frames.every(f=>f.phase==='night'&&!f.torch&&!f.black));
    eq([frames[60].body,frames[60].spot],[tested.prefix.oldHit,null]);
    eq([frames[104].body,frames[104].prompt],[34724,tested.tent.offer.text]);
    eq([frames[105].body,frames[105].prompt],[34726,tested.tent.press.text]);
    eq(frames.find(f=>f.cover===1).i,150);
    eq(frames[150].prompt,tested.tent.hidden.text);
    eq(frames.at(-1).spot,'H12');
  }else{
    eq(r.traces.length,34636);eq(r.final.result.caughtBy,'lamp');
    eq(frames.find(f=>f.phase==='caught').i,60);
    eq(frames.at(-1).black,true);
  }
  eq(new Set(frames.filter(f=>!f.black).map(f=>f.rgb)).size,frames.filter(f=>!f.black).length);
  const startDraw=first.clock.pictures-3;
  eq(r.draws.slice(startDraw,startDraw+count).map(a=>a.slice(2,5)),frames.map((f,i)=>[f.clock.steps,i?step:speed,width]));
  Object.assign(receipt,{identity,same,commands:v.commands,draws:r.draws,story:r.story,
    controls:r.keys.length,poses:r.traces.length,updates:r.beats.length,requests:v.requests.length,result:r.history[0]});
  console.log('Compared all poses, rule updates and game events',same,receipt.result);
}finally{await browser?.close();await server.close();pkg.site.clean();}
// Use only the stopped, native frames. For the escape, set the H.264
// colour fields at the encoder as well as in the MP4 container.
// The browser is closed before encoding. Do not put a cache in Git.
assert(free()>9e6);mkdirSync(out);
const file=join(out,name);
const args=['-loglevel','error','-n','-threads','1','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-i','pipe:0',
  '-an','-filter_threads','1','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','2',
  ...running?['-crf','20','-maxrate','5400k','-bufsize','4800k','-bsf:v',
    'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1',
    '-movflags','+faststart+write_colr']:['-crf','17','-movflags','+faststart'],file];
execFileSync('ffmpeg',args,{input:Buffer.concat(images)});
const encoded=readFileSync(file);
Object.assign(receipt,{ffmpeg:execFileSync('ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0],
  args:args.slice(0,-1),sha:sha(encoded),bytes:encoded.length});
const saved=gzipSync(JSON.stringify(receipt)+'\n',{level:9});
assert(free()>saved.length);writeFileSync(join(out,'frames.json.gz'),saved,{flag:'wx',flush:true});
console.log('Gameplay proof',name,receipt.bytes,receipt.sha,'frames',sha(saved));
process.exit(0);
