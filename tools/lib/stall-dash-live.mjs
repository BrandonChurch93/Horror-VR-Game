// R503. One local emulated Quest visit on the corrected, pinned game.
// node tools/lib/stall-dash-live.mjs sprint|beam NEW_DIRECTORY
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
import {game,tree,pin} from './tap-cover-live.mjs';
import {route,modes,pair} from './stall-dash-route.mjs';

const eq=assert.deepEqual;
// The page driver reads a moving frame first. Then, while game time
// is held, it draws normally, hides ONLY the Statue's meshes for one
// separate diagnostic, and restores them. The game is never advanced
// with meshes missing. No override of the scene, the light or the AI.
export function scriptFor(p){
  let js=wrist(p);
  const once=(a,b)=>{eq(js.split(a).length,2,a);js=js.replace(a,b);};
  once('const compare=false;', "const compare=t.phase==='night'||(t.phase==='caught'&&!state.caught?.black);");
  once("state.creatures[2].id==='listener'","state.creatures[0].id==='statue'");
  for(const m of ['mask','false'])once('X.leaveOut(2,'+m+')','X.leaveOut(0,'+m+')');
  for(const m of ['64,64','eye,eye'])once('X.headIn(2,'+m+')','X.headIn(0,'+m+')');
  once('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
  // The witness from the shared rig remains a Listener observation.
  // This separate record is the Statue as of the end of each update.
  once('sounds,events,witness,holding:',`sounds,events,witness,
    actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees]),
    statue:{lit:n.C[0].lit,spot:n.beamOn(n.C[0]),flash:n.P.flash,exposed:n.playerLit(),
      pos:n.posOf(n.C[0]),last:n.C[0].last,node:n.P.node},holding:`);
  assert(!/X\.(headIn|leaveOut)\(2,/.test(js));
  return js;
}

async function capture(mode,out){
  const p=route(mode),{query,commands,payload}=p,{eye}=payload;
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const slot=mode==='sprint'?'xrSprint':'xrBeam';
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(owner)?.[1];
  assert(pid,'Use the single '+slot+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {site,files,summary}=await compile(game,tree);
  eq([summary.manifest,hash(payload.rows),query.sound],[pin,commands,0]);
  const code=scriptFor(p),program=sha(code);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R503',mode,JSON.stringify(summary),commands,program);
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
  if(mode==='check'&&!out){
    for(const p of pair()){
      const code=scriptFor(p);
      // Syntax only: no DOM, renderer or input playback.
      new Function('return '+code);
      console.log('Program',p.mode,p.commands,sha(code),p.payload.marks.length);
    }
  }else{
    assert(modes.includes(mode)&&out&&!extra.length);await capture(mode,out);
  }
}
