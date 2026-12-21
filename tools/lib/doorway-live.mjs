// R497. Reuse the exact R493 IWER driver. In addition to its stationary
// comparisons, read both eyes ON the input frame, not a later redraw.
// node tools/lib/doorway-live.mjs early|late|control NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {visit,space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {game,build} from './cupboard-live.mjs';
import {plan} from './doorway-route.mjs';

const eq=assert.deepEqual;
// This view belongs to the observer alone. No game object, global,
// clock, shader or method on the running page is replaced. All three
// requests are queued synchronously before the next XR picture.
function observer(app){
  const xr=app.__gameXR,displays=[],images=[];
  const after=async n=>{
    const [t,p,f]=await Promise.all([xr.after(n),xr.probe(),xr.picture('image/png')]);
    const aligned=[p.state,f.state].every(s=>s.counts.pictures===t.counts.pictures&&
      s.step===t.step&&s.game.steps===t.game.steps&&s.phase===t.phase);
    displays.push({n,aligned,count:t.counts.pictures,clock:t.step,phase:t.phase,
      body:t.game.steps,eyes:p.eyes,unlike:p.unlike});
    images.push(f.url);
    return t;
  };
  const view={__game:app.__game,__headset:app.__headset,
    __gameXR:Object.create(xr,{after:{value:after}})};
  return {view,finish(data){
    // If a stationary redraw differs, keep the evidence instead of
    // silently substituting the redrawn picture for the moving frame.
    for(const s of data.shots){
      const d=displays[s.index],url=images[s.index];
      d.samePNG=s.frames[0]?.url===url;
      if(!d.samePNG)d.original=url;
    }
    return {...data,displays};
  }};
}
// Playwright serializes a page function without its module bindings.
// Give the existing driver a lexical window with ONLY its test readers.
// The two functions and numeric plan here are local, not page content.
export function scriptFor(payload){
  return '(async(app,input)=>{const o=('+observer.toString()+')(app);const window=o.view;'+
    'return o.finish(await ('+visit.toString()+')(input));})(globalThis,'+JSON.stringify(payload)+')';
}

export async function capture(mode,route,out){
  assert(/^(early|late|control|clear)$/.test(mode));
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use a single '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {commands,payload}=route;
  eq(hash(payload.rows),commands);
  const {site,files,summary}=await build();
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const code=scriptFor(payload);
  console.log('R497',mode,JSON.stringify(summary),commands,sha(code));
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
    const data=await page.evaluate(code);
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
    console.log('Checked',JSON.stringify(packets(rec,route)));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  eq(extra,[]);await capture(mode,plan(mode),out);
}
