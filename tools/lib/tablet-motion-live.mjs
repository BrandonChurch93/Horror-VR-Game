// R506. Keep the R505 controller path bit for bit, but ask the emulator
// to draw each step through both inspections. No steps in the controls.
// node tools/lib/tablet-motion-live.mjs early|full NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,realpathSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {launch,openGame} from './harness.mjs';
import {driver,space} from './van-xr-live.mjs';
import {scriptFor} from './case-finish-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {route,modes} from './case-finish-route.mjs';
import {target} from './case-green-live.mjs';
import {expanded,interval,split} from './doorway-route.mjs';
import {install,probeCode} from './tablet-motion-observer.mjs';
import {saveFrames} from './tablet-motion-store.mjs';

const eq=assert.deepEqual;
export const visits=[interval(7172,7220),interval(7367,7415)];
export function plan(mode){
  const p=route(mode),marks=visits.flat();
  const a=split(p,7172,7220,marks),b=split(a,7367,7415,marks);
  eq(hash(expanded(b.payload.rows)),p.held);
  eq([b.timeline.at(-1).k,b.end,b.payload.eye,b.query.sound],[7444,7444,320,0]);
  return b;
}
export function program(p){
  let js=scriptFor(p);
  function once(a,b){eq(js.split(a).length,2,a);js=js.replace(a,()=>b);}
  // Keep a live GL probe for every input packet. Request lossless PNG
  // only for frames we actually retain, rather than 516 redundant reads.
  once('const xr=app.__gameXR,displays=[],images=[];',`const xr=app.__gameXR,displays=[],images=[];
    let motion=null,selected=false,live=null;`);
  once("const [t,p,f]=await Promise.all([xr.after(n),xr.probe(),xr.picture('image/png')]);",`
    if(selected)motion.arm('moving');
    const [t,p,f]=await Promise.all([xr.after(n),xr.probe(),selected?xr.picture('image/png'):null]);
    if(selected)live=motion.take(t);`);
  once('[p.state,f.state].every','[p.state,f?.state??t].every');
  once('images.push(f.url);','images.push(f?.url);');
  once('return {view,finish(data){',`return {view,
    start(){motion=${probeCode()};},
    select(v){selected=v;},
    async sample(t){return {live,frames:await motion.compare(t)};},
    async finish(data){`);
  once('return {...data,displays};','return {...data,displays,cams:await motion.finish()};');
  // 'o' is the test wrapper; the local 'o' in frame is the game's prop
  // table. Bind the observer separately, before invoking the page driver.
  once('const window=o.view;','const window=o.view,sight=o;');
  once('first=G.night();','first=G.night();sight.start();');
  once('X.hold(true,n||1);t=await X.after(n);',`sight.select(i!==null&&i>=3&&marks.includes((log.at(-1)?.game.steps??0)+n));
    X.hold(true,n||1);t=await X.after(n);`);
  const start=js.indexOf('shots.push(s);{ const mask=false;'),end=js.indexOf('check(JSON.stringify(state)',start);
  assert(start>0&&end>start);
  js=js.slice(0,start)+`const sample=await sight.sample(t);
    s.moving=sample.live;s.frames=sample.frames;shots.push(s);
    `+js.slice(end);
  once('return {...data,displays,cams:await motion.finish()};',`
    for(const s of data.shots){
      const d=displays[s.index];
      s.frames.unshift({frame:d.count,gl:d.eyes,url:images[s.index],draw:s.moving});
      delete s.moving;delete d.original;
    }
    return {...data,displays,cams:data.stop?[]:await motion.finish()};`);
  assert(!/\.stand\(|\.place\(|\.leaveOut\(|\.startNight\(/.test(js));
  return js;
}
// A thrown error inside WebXR's frame callback can strand an asynchronous
// read. Stop this visit instead of holding the renderer until its timeout.
async function watch(page,code,prepare,run){
  let reject;
  const failed=new Promise((_,no)=>{reject=no;});
  const crash=()=>reject(new Error('XR page crashed'));
  const consoleError=m=>{if(m.type()==='error')reject(new Error(m.text()));};
  page.once('pageerror',reject);page.once('crash',crash);page.on('console',consoleError);
  try{
    if(prepare)await Promise.race([prepare(page),failed]);
    return await Promise.race([run?run(page,code):page.evaluate(code),failed]);
  }finally{
    page.off('pageerror',reject);page.off('crash',crash);page.off('console',consoleError);
  }
}
export async function record({mode,slot,eye,out,query,code,commands,prepare,run}){
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(owner)?.[1];
  assert(pid,'Use the single '+slot+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {site,files,summary}=await compile(target.game,target.tree);
  eq(summary,target);eq(query.sound,0);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const init=iwer.toString()+'\n;('+install.toString()+')();';
  console.log('R506',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(name,b)=>{space(b.length);writeFileSync(join(out,name),b,{flag:'wx'});};
  const pack=v=>gzipSync(JSON.stringify(v)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(/^(Van XR|R506)/.test(m.text()))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:init});
      await page.route('**/*',r=>{
        const q=r.request(),reason=admit(q.url(),server.origin,'/',q.method());
        if(!reason)return r.continue();
        blocked.push([q.url(),reason]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,target.game.slice(0,7)]);assert(card.includes('SwiftShader'));
    const data=await watch(page,code,prepare,run);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,init:sha(init),query,eye,mode,commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    console.log('Observed',data.log.length,data.shots.length,data.cams.length,data.stop);
    const obs=pack({...rec,shots:rec.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',obs);
    await saveFrames(rec,save);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),sha(obs),mode,rec.shots.length,'stereo sets',failed,blocked,errors);
    for(const r of server.requests){
      const f=files.get(r.key);assert(f,r.key);eq([r.hash,r.n,r.type],[f.hash,f.b.length,f.type]);
    }
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    return rec;
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  assert(modes.includes(mode)&&out&&!extra.length);
  const p=plan(mode),{query,commands,payload}=p,code=program(p);
  const v=await record({mode,query,eye:payload.eye,commands,code,out,slot:mode==='early'?'xrEarly':'xrFull'});
  eq([v.interruption,v.first.seed,v.first.brain],[null,p.seed,null]);
  eq(v.displays.filter(d=>!d.aligned).length,0);
  eq([v.log.length,v.log.at(-1).game.steps,v.shots.map(s=>s.step)],[payload.rows.length,p.end,payload.marks]);
  console.log('Moving / held differences',v.shots.filter(s=>!v.displays[s.index].samePNG).map(s=>s.step));
}
