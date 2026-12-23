// R601. On loopback only. Repeat a title-to-hide visit from R600, with
// one different HTTP body in memory. No writing the copy into a checkout.
// node tools/lib/slat-live.mjs crate|lean NEW_FOLDER
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {byName} from './static-night-package.mjs';
import {candidate,itinerary,observer,joined,tree} from './passage-live.mjs';
import {slat} from './board9-slat.mjs';
import {eye} from './court-crate.mjs';

const eq=assert.deepStrictEqual;
export const room='rooms/sculpture.glb';
export const original='c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837';
export const changed='55bcfe6bc341b2dbabb6f3859715bc76a1fdc6a7d9e68d68c88029f9129bb56c';
const manifest=files=>hash([...files].sort(byName).map(([name,f])=>{
  eq(sha(f.b),f.hash,name);
  return [name,f.b.length,f.hash,f.type];
}));
const pinned={
  crate:'6b7bad8ddd12f94b280e5f2d166ee66ad305d803cca05ef355287b3b68fec58d',
  lean:'d40b9c568a287340b930ca04b1531fb45350c0c4b6edd56c49a2aa96401053be'
};
export function variant(stock){
  const {files:old,summary:base}=stock;
  eq([old.size,manifest(old),JSON.parse(read('data/rooms.json')).sculpture.file],[132,base.manifest,room]);
  const src=old.get(room),{bytes,report}=slat(src.b);
  const b=Buffer.from(bytes);
  eq([sha(src.b),src.hash,b.length,sha(b)],[original,original,src.b.length,changed]);
  assert(!b.equals(src.b)&&b.buffer!==src.b.buffer);
  const files=new Map(old);
  files.set(room,{b,hash:changed,type:src.type});
  eq([...files].filter(([k,f])=>!f.b.equals(old.get(k).b)).map(([k])=>k),[room]);
  const summary={...base,control:base.manifest,manifest:manifest(files),copy:{room,original,changed}};
  assert.notEqual(summary.control,summary.manifest);
  eq(manifest(old),base.manifest);
  return {...stock,summary,files,report};
}

export function stockIntact(){
  eq(sha(read('public/'+room)),original);
}
// Keep the R600 recorder apart from checking the actual downloaded room
// body before the first packet. A new browser per visit, no persistent cache.
export async function capture(plan,out,build){
  const {mode,query,commands,seed}=plan,code=observer(plan);
  stockIntact();
  eq([plan.eye,commands],[eye,hash(plan.rows)]);
  if(Object.hasOwn(pinned,mode)){
    eq([sha(code),build.files.get(room).hash],[pinned[mode],changed]);
    eq(plan,itinerary(mode));
  }
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Patrol',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],rooms=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);if(r.url()===srv.url+room)rooms.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq([scripts.length,rooms.length],[1,1]);
    const downloaded=sha(await rooms[0].body());
    eq(downloaded,files.get(room).hash);
    eq(browser.version(),'159.0.8154.6');
    assert(info.gl.card.includes('SwiftShader'));
    console.log('Room response',downloaded,'renderer',info.gl.card);
    const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,joined.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,downloaded,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();stockIntact();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function loadCopy(dir,plan){
  const {mode}=plan;
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq(v.requests.filter(r=>r.key===room).map(r=>r.hash),[v.downloaded]);
  if(Object.hasOwn(pinned,mode))eq([v.program,v.downloaded],[pinned[mode],changed]);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[joined,tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);eq(extra,[]);assert(Object.hasOwn(pinned,mode)&&out);
  const stock=await candidate(),copy=variant(stock);
  await capture(itinerary(mode),out,copy);
}
