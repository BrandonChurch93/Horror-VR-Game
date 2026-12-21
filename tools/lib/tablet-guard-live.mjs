// R507. Replay the exact R506 programs through the compiled two-parent
// game, with no camera hooks beyond those already in the original visits.
// node tools/lib/tablet-guard-live.mjs early|left|right|rail NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,realpathSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {launch,openGame} from './harness.mjs';
import {driver,space} from './van-xr-live.mjs';
import {sha} from './listener-walk.mjs';
import {install} from './tablet-motion-observer.mjs';
import {saveFrames} from './tablet-motion-store.mjs';
import {plan,program} from './tablet-motion-live.mjs';
import {control} from './tablet-motion-stand.mjs';
import {target,pins} from './tablet-guard-target.mjs';

const eq=assert.deepEqual;
export function runFor(mode){
  assert(['early','left','right','rail'].includes(mode));
  if(mode!=='early')return control(mode);
  const p=plan(mode);
  return {mode,slot:'xrEarly',eye:p.payload.eye,query:p.query,code:program(p),commands:p.commands};
}

// Keep this entry point separate: the original recorder must still reject
// this game. The fifth, deliberately interrupted visit never saves a frame
// as game evidence and cannot run as one of the ordinary four.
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
export async function capture({mode,slot,eye,out,query,code,commands,prepare,run}){
  if(mode!=='throw'){
    const p=runFor(mode);
    eq([commands,sha(code)],pins[mode].inputs);
    eq([slot,eye,query,code,commands,run],[p.slot,p.eye,p.query,p.code,p.commands,undefined]);
    prepare=p.prepare;
  }else eq(slot,'xrThrow');
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(owner)?.[1];
  assert(pid,'Use the single '+slot+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {site,files,summary}=await compile(target.game,target.tree);
  eq(summary,target);eq(query.sound,0);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const init=iwer.toString()+'\n;('+install.toString()+')();';
  console.log('R507',mode,JSON.stringify(summary),commands,sha(code));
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
    eq([script,info.commit],[summary.js,target.game.slice(0,7)]);assert(card.includes('SwiftShader'));eq(version,'159.0.8154.6');
    const data=await watch(page,code,prepare,run);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,init:sha(init),query,eye,mode,commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    eq([errors,failed,blocked],[[],[],[]]);
    for(const r of server.requests){
      const f=files.get(r.key);assert(f,r.key);eq([r.hash,r.n,r.type,r.status],[f.hash,f.b.length,f.type,200]);
    }
    site.clean();
    if(mode==='throw'){
      const raw=Buffer.from(JSON.stringify(rec)+'\n');save('exception.json',raw);
      console.log('Exception',sha(raw));return rec;
    }
    console.log('Observed',data.log.length,data.shots.length,data.cams.length,data.stop);
    const obs=pack({...rec,shots:rec.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',obs);
    await saveFrames(rec,save);
    const bytes=pack(rec);save('visit.json.gz',bytes);
    console.log('Saved',sha(bytes),sha(obs),mode,rec.shots.length,'stereo sets',failed,blocked,errors);
    eq([data.stop,data.device],[null,'Meta Quest 3']);eq([data.log.length,data.shots.length,data.cams.length],pins[mode].counts);
    return rec;
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);assert(out&&!extra.length);
  const v=await capture({...runFor(mode),out});
  console.log('Cameras',JSON.stringify(v.cams.map(c=>[c.step,c.calls.length,c.prompt.length])));
  if(mode==='early'){
    const p=plan(mode);
    eq([v.interruption,v.first.seed,v.first.brain],[null,p.seed,null]);
    eq(v.displays.filter(d=>!d.aligned).length,0);
    eq([v.log.at(-1).game.steps,v.shots.map(s=>s.step)],[p.end,p.payload.marks]);
  }
}
