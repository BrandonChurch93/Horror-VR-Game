// R502. One local emulated Quest visit on the corrected, pinned game.
// node tools/lib/tap-cover-live.mjs turn|retake NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,realpathSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {launch,openGame} from './harness.mjs';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {scriptFor as wrist} from './wrist-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {route,modes} from './tap-cover-route.mjs';

const eq=assert.deepEqual;
export const game='7a089a16c0e757d29a39eb2f8df902109ee341c2',tree='0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb';
export const pin='3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c';
// Specialize only the page-side test. Keep R501's simultaneous moving
// read and stationary verification. There is NO rig-omission pass here.
// Head rays locate a region to inspect; they cannot prove visibility.
export function scriptFor(p){
  let js=wrist(p);
  const once=(f,t)=>{eq(js.split(f).length,2,f);js=js.replace(f,t);};
  const a=js.indexOf('const compare=false;'),b=js.indexOf('const [f,p]=await Promise.all',a);
  assert(a>0&&b>a&&js.slice(a,b).includes('X.leaveOut(2,mask)'));
  js=js.slice(0,a)+`
    if(t.phase==='night'||(t.phase==='caught'&&!state.caught?.black)){
      check(state.creatures[0].id==='statue','wrong actor');
      s.head=X.headIn(0,eye,eye)?.map(ranges)??null;
    }
    { const mask=false;
      `+js.slice(b);
  once('}finally{if(omitted)X.leaveOut(2,false);}','');
  once('X.headIn(2,64,64)','X.headIn(0,64,64)');
  once('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
  once('sounds,events,witness,holding:',`sounds,events,witness,
    actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees]),
    holding:`);
  assert(!js.includes('leaveOut')&&!js.includes('X.headIn(2,'));
  return js;
}

async function capture(mode,out){
  const p=route(mode),{query,commands,payload}=p,{eye}=payload;
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const slot=mode==='turn'?'xrCoverTurn':'xrCoverRetake';
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(owner)?.[1];
  assert(pid,'Use the single '+slot+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {site,files,summary}=await compile(game,tree);
  eq([summary.manifest,hash(payload.rows),query.sound],[pin,commands,0]);
  const code=scriptFor(p),program=sha(code);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R502',mode,JSON.stringify(summary),commands,program);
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
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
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
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    const data=await page.evaluate(code);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands,program,
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),JSON.stringify(data.interruption),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    for(const r of server.requests){
      const f=files.get(r.key);assert(f,r.key);
      eq([r.hash,r.n,r.type],[f.hash,f.b.length,f.type]);
    }
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    eq([rec.first.seed,rec.first.brain],[p.seed,null]);
    eq(data.displays.filter(d=>!d.aligned||d.samePNG===false).length,0);
    if(data.interruption)eq(rec.final.phase,'title');
    else eq([data.log.length,data.log.at(-1).game.steps],[payload.rows.length,p.end]);
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  assert(modes.includes(mode)&&out&&!extra.length);await capture(mode,out);
}
