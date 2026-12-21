// R446. Ordinary input in a compiled, sound-off game. Record what the
// Listener and guard did; the separate timing test observes requested cues.
// node tools/lib/stride-live.mjs plan GAME TREE
// node tools/lib/stride-live.mjs record GAME TREE NAME MANIFEST NEW_DIR
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {realpathSync,statfsSync,readFileSync as read,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit,media,byName} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {sha,hash,hz,per,meet,active,program,record,foot,note,plain} from './listener-walk.mjs';
import {route} from './stride-route.mjs';
import {verify} from './stride-window.mjs';

const eq=assert.deepEqual;
export const width=1280,height=720,tier='quest';
export const runs={
  dry:[10,'edge'],wet:[514,'edge'],pause:[514,'edge-gap'],early:[514,'early']
};
export const marks=[active-3*per,active+per,meet-2*per,meet-per,meet,meet+1,meet+per+1,meet+2*per+1,meet+4*per+1];
export function input(name){
  assert(Object.hasOwn(runs,name));
  const s=route(...runs[name]),seq=program(s.plan),reference=record(s.plan);
  const expected=verify(s,reference);
  eq([s.commands,reference.commands],[hash(seq),hash(seq)]);
  eq([expected.stale,expected.job,expected.onset,expected.contact,expected.age,expected.catch],
    [false,name==='dry'?'J6':'J4',name==='early'?55:name==='pause'?55.416666667:55.25,
      57.75,name==='early'?2.75:2.5,name==='early'?null:'idle']);
  return {s,seq,reference,expected};
}
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
function clean(game,tree){
  eq(git('rev-parse',game+'^{tree}'),tree);
  eq(git('diff','--name-only',game,'--',...paths),'');
  eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
}
// Use the merge label on the subsequent records-only commit too. Vite
// builds in memory. Load only tracked public files; omit local Film maps.
export async function compile(game,tree){
  assert([game,tree].every(h=>/^[a-f0-9]{40}$/.test(h)));
  clean(game,tree);
  const {build}=await import('vite');
  const result=await build({logLevel:'warn',define:{__COMMIT__:JSON.stringify(game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of result.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const path of git('ls-tree','-r','--name-only',game,'--','public').split('\n')){
    eq(realpathSync(path),resolve(path));
    add(path.slice(7),read(path));
  }
  const html=files.get('index.html');
  const asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,130);
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  clean(game,tree);
  return {summary,files,site:{asset,clean:()=>clean(game,tree)}};
}

// The display clock is not the night clock. At a catch the body stops
// reading inputs; the display continues through the lunge and title.
function drive({hz,width,height,seq}) {
  const g=window.__game,d=window.__court,r=d.renderers[0];
  const check=(v,why)=>{if(!v)throw Error(why);};
  const trace=d.trace={rows:[],feet:[]};
  check(g.night().phase==='night' && g.clock().steps===0,'not a new night');
  d.changes=[];g.onScreen(p=>d.changes.push([p,trace.feet.length]));
  g.onSounds((sounds,told,s)=>{
    check(!d.session||d.session===s,'night changed');
    d.session=s;trace.rows.push(window.__note(sounds,told,s));
  });
  check(g.source({name:'QA 14 corridor',read(b,s){
    check(b.steps===trace.feet.length && d.session===s && seq[b.steps],'missing input');
    trace.feet.push(window.__foot(b));
    return seq[b.steps];
  }}),'source');
  d.to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>d.now,'repeated display');
    d.loops[0](d.now=ms);
    const clock=g.clock();
    check(clock.steps===k && Math.abs(clock.alpha-.5)<1e-8,'display debt '+JSON.stringify(clock));
    check(g.night().phase!=='night'||trace.feet.length===k,'body count');
  };
  d.advance=k=>{
    while(k-g.clock().steps>58)d.to(g.clock().steps+58);
    d.to(k);
  };
  d.sample=k=>{
    d.advance(k);
    const {phase,t,player,caught,result}=g.night(),clock=g.clock();
    const rig=d.scene.getObjectByName('night creatures').getObjectByName('listener');
    check(r.domElement.width===width && r.domElement.height===height,'format');
    check(!r.getContext().isContextLost(),'graphics lost');
    const drawn=rig.position.toArray();
    if(phase==='night'){
      const p=d.session.creature(2,clock.alpha);
      check(Math.hypot(p.x-drawn[0],p.z-drawn[2])<1e-8,'draw and session');
    }
    const {prompt,said,hidden,black,dot,tablet,creatures}=g.screen();
    return {k,clock,body:trace.feet.length,phase,t,player,caught,result,drawn,
      overlay:{prompt,said,hidden,black,dot,tablet},pose:creatures.find(c=>c.name==='listener'),
      mode:d.trace.rows.at(-1).mode,heard:d.trace.rows.at(-1).heardAt,
      image:r.domElement.toDataURL('image/png')};
  };
}

// Store a lossless copy for the intended status panels. Other control
// frames have raw RGB and PNG digests only. No display edits or retries.
export const keep={
  dry:[active-3*per,active+per],wet:[meet-2*per,meet,meet+per+1,meet+2*per+1],
  pause:[],early:[meet+per+1,meet+2*per+1,meet+4*per+1]
};
function room(bytes=0){
  const st=statfsSync('.');return st.bavail*st.bsize-bytes;
}
async function capture(game,tree,name,pin,out){
  const task=read('out/work/slot.lock/who.txt','utf8');
  const id=task.match(/lead pid ([1-9][0-9]*); [0-9]+browser[A-Za-z]+ /);
  assert(id);process.kill(+id[1],0);
  eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  assert(room()>2117696*1024);
  const {s,seq,reference,expected}=input(name),{plan,seed}=s;
  const {files,site,summary}=await compile(game,tree);eq(summary.manifest,pin);
  const query={mode:'live',tier,seed,sound:0};
  const errors=[],failed=[],blocked=[],scripts=[],frames=[],shots=new Map();
  mkdirSync(out);
  function save(file,b){
    assert(room(b.length)>2101248*1024);
    writeFileSync(join(out,file),b,{flag:'wx',flush:true});
  }
  let browser;
  const server=await serve(files,'/');
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage({...opts,serviceWorkers:'block'});
      await p.addInitScript(observePage);
      p.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      p.on('pageerror',e=>console.error('Page error',String(e)));
      p.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return p;
    }};
    const opened=await openGame(ctx,server.url,query,{width,height});
    const {page,info}=opened,version=browser.version(),card=info.gl.card;
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit,info.tier,info.seed,info.mode],[summary.js,game.slice(0,7),tier,seed,'live']);
    assert(card.includes('SwiftShader'));
    const titleState=await page.evaluate(title);
    eq(titleState,[true,'statue',true,0]);
    console.log('Title',name,JSON.stringify({query,card,version,titleState,script}));
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    await page.evaluate('window.__foot=('+foot.toString()+');window.__note=('+note.toString()+');void 0');
    await page.evaluate(drive,{hz,width,height,seq});
    const approach=await page.evaluate(({width,height,k})=>{
      const g=window.__game,d=window.__court;
      g.setFormat({width:width/4,height:height/4});d.advance(k);
      g.setFormat({width,height});
      return {feet:d.trace.feet.length,rows:d.trace.rows.length,first:d.trace.feet[0],t:d.trace.rows.at(-1).t};
    },{width,height,k:marks[0]-per});
    console.log('Approach',name,JSON.stringify(approach));
    for(const k of marks){
      const {image,...f}=await page.evaluate(n=>window.__court.sample(n),k);
      assert(image.startsWith('data:image/png;base64,'));
      // Keep the full page, not just the WebGL buffer. A prompt or
      // opaque HUD panel must not be accidentally left out of the view.
      f.canvas=sha(Buffer.from(image.split(',')[1],'base64'));
      const png=await page.screenshot({type:'png',timeout:15000});
      eq(await page.evaluate(()=>window.__game.clock()),f.clock);
      const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[width,height,3]);
      const rgb=sha(data);f.png=sha(png);f.rgb=rgb;
      if(keep[name].includes(k)){
        const b=await sharp(data,{raw:info}).webp({lossless:true,effort:3}).toBuffer();
        assert((await sharp(b).removeAlpha().raw().toBuffer()).equals(data));
        f.storage={file:k+'.webp',length:b.length,hash:sha(b)};
        shots.set(f.storage.file,b);
      }
      frames.push(f);console.log('Frame',k,f.t,f.phase,f.mode,f.body,f.heard,f.caught?.k,rgb);
    }
    const {trace,changes,end}=await page.evaluate(k=>{
      const g=window.__game,d=window.__court;
      g.setFormat({width:320,height:180});d.advance(k);
      const {phase,t,result}=g.night();
      return {trace:d.trace,changes:d.changes,end:{phase,t,result,clock:g.clock(),nights:g.screen().nights}};
    },plan.end);
    await page.close();await browser.close();browser=null;
    errors.push(...opened.errors);site.clean();
    const requests=server.requests,run={summary,query,card,version,titleState,script,name,width,height,hz,per,
      approach,commands:s.commands,plan,errors,blocked,failed,requests,frames,trace,changes,end};
    const b=gzipSync(JSON.stringify(run)+'\n',{level:9});save('visit.json.gz',b);
    for(const [path,shot] of shots)save(path,shot);
    console.log('Retained',sha(b),name,trace.feet.length,trace.rows.length,requests.length,shots.size,
      [...shots.values()].reduce((n,b)=>n+b.length,0),JSON.stringify(changes));
    eq(plain(trace),plain(reference.trace),'replay');
    eq([errors,failed,blocked],[[],[],[]]);
    for(const r of requests)eq([r.method,r.status,r.rejected,r.hash],['GET',200,null,files.get(r.key).hash]);
    eq(requests.filter(r=>r.key===site.asset).map(r=>r.hash),[summary.js]);
    console.log('Matched',JSON.stringify(expected));
  }finally{
    if(browser)await browser.close();
    await server.close();
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,game,tree,...args]=process.argv.slice(2);
  try{
    if(op==='plan'){
      eq(args,[]);const {summary}=await compile(game,tree);
      const tests=Object.fromEntries(Object.keys(runs).map(n=>[n,input(n).expected]));
      console.log(JSON.stringify({summary,tests,marks,keep}));
    }else{
      eq(op,'record');eq(args.length,3);await capture(game,tree,...args);
    }
  }catch(e){console.error(e);process.exit(1);}
  process.exit(0);
}
