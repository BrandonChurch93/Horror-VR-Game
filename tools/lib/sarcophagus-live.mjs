// R508. One unbroken IWER visit from the title, using the same R507
// shipping bundle and R498 controller driver. The comparisons omit a
// single rig on stopped redraws only; never feed the program a location.
// node tools/lib/sarcophagus-live.mjs dash|hush NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {compile} from './stride-live.mjs';
import {target} from './tablet-guard-target.mjs';
import {scriptFor as original} from './egress-live.mjs';
import {route,modes,count} from './sarcophagus-route.mjs';

const eq=assert.deepEqual;
export function scriptFor(payload){
  let js=original(payload);
  function once(a,b){eq(js.split(a).length,2,a);js=js.replace(a,()=>b);}
  // Keep a GL read on every controller sample. Read a PNG on the
  // moving frame too, starting at the last sample shared with R507.
  once("const [t,p,f]=await Promise.all([xr.after(n),xr.probe(),xr.picture('image/png')]);",
    "const [t,p,f]=await Promise.all([xr.after(n),xr.probe(),displays.length>="+(count-1)+"?xr.picture('image/png'):null]);");
  once('[p.state,f.state].every','[p.state,f?.state??t].every');
  once('images.push(f.url);','images.push(f?.url);');
  // Same fault snapshot as the original lock test (never alter it).
  once('sounds,events,witness,holding:',`sounds,events,witness,
      caseWork:n.jobs.filter(j=>j.code==='J7').map(j=>[j.prog,j.fixedAt]),holding:`);
  once('log.push(r);',`log.push(r);
    if(i!==null&&i%100===0)console.log('Van XR packet',i,r.game.steps,r.phase,r.t);`);
  assert(!/\.stand\(|\.put\(|\.place\(|\.startNight\(/.test(js));
  return js;
}
async function watch(page,code){
  let reject;
  const fault=new Promise((_,r)=>{reject=r;});
  const crash=()=>reject(new Error('XR page crashed'));
  page.once('pageerror',reject);page.once('crash',crash);
  try{return await Promise.race([page.evaluate(code),fault]);}
  finally{page.off('pageerror',reject);page.off('crash',crash);}
}

export async function capture(mode,route,out){
  assert(modes.includes(mode));
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use a single '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {commands,payload}=route;
  eq(hash(payload.rows),commands);
  eq([route.query,payload.eye],[query,eye]);
  const {game,tree}=target;
  const {site,files,summary}=await compile(game,tree);
  eq(summary,target);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const code=scriptFor(payload);
  console.log('R508',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    eq(version,'159.0.8154.6');
    const data=await watch(page,code);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),JSON.stringify(data.interruption),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'samples',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    console.log('Nonidentical displays',JSON.stringify(data.displays.flatMap((d,i)=>
      d.aligned&&d.samePNG!==false?[]:[i])));
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    assert(data.shots.every(s=>s.index>=count-1&&data.displays[s.index].aligned));
    console.log('Checked',JSON.stringify(packets(rec,route)));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  eq(extra,[]);await capture(mode,route(mode),out);
}
