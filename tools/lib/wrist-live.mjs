// R501. One new compiled visit per alarm, based on the R499 recorder.
// node tools/lib/wrist-live.mjs before|after J3|J8|J12 GAME TREE PIN NEW_DIR
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {eye} from './van-xr-route.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {compile} from './stride-live.mjs';
import {scriptFor as earlier} from './egress-live.mjs';
import {plan} from './wrist-visit.mjs';
export const old='06c7a543af1f1e006b6d9faf4119502c331e39dc';
export const base='b282b297cc523b4ab1e8764d25bb491936085e28';
export const original='547d2feb06475c5b9e342dc61aeef606e9ff27ea5ac547522fc3ddb0ef53b239';
const eq=assert.deepEqual;

// Specialize ONLY the local test script, not the game. Keep every
// actor in view: no extra mesh-omission pass for a repair question.
// Capture the moving display and one independent stationary readback.
export function scriptFor({seed,code,payload}){
  assert(['J3','J8','J12'].includes(code)&&Number.isSafeInteger(seed));
  let js=earlier(payload);
  for(const [from,to] of [
    ['first.seed===1&&','first.seed==='+seed+'&&'],
    ['job:t.fix?.pieces?.J7,','job:t.fix?.pieces?.'+code+','],
    ["const compare=t.phase==='night'||(t.phase==='caught'&&!state.caught?.black);","const compare=false;"]
  ]){
    eq(js.split(from).length,2);js=js.replace(from,to);
  }
  return js;
}

async function capture(mode,id,game,tree,pin,out){
  assert(['before','after'].includes(mode));
  if(mode==='before')eq([game,tree,pin],[old,base,original]);
  else assert(game!==old&&tree!==base&&pin!==original);
  const route=plan(id),{query}=route;
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const tag='xr'+id+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use a single '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  const {commands,payload}=route;
  eq(hash(payload.rows),commands);
  const {site,files,summary}=await compile(game,tree);
  eq(summary.manifest,pin);eq(query.sound,0);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  const code=scriptFor(route);
  console.log('R501',mode,JSON.stringify(summary),id,commands,sha(code));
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
    for(const r of server.requests){
      const file=files.get(r.key);assert(file,r.key);
      eq([r.hash,r.n,r.type],[file.hash,file.b.length,file.type]);
    }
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
    eq(data.interruption,null);eq(rec.first.seed,route.seed);eq(rec.first.brain,null);
    eq(data.log.length,payload.rows.length);
    eq(data.shots.map(s=>s.step),payload.marks);
    eq(data.log.at(-1).game.steps,route.end);
    console.log('Checked',id,JSON.stringify(data.shots.map(s=>{
      const a=data.log[s.index],j=a.job,q=j.parts.at(-1);
      return [s.step,a.t,j.real,j.broken,q.value,q.held,q.takes,a.prompt];
    })));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,6);await capture(...args);
}
