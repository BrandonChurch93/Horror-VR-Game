// R553–554. The production app, local-only. Compile in memory and write
// lossless eye pairs with observations. One visit per exclusive slot:
// node tools/lib/tree-xr-live.mjs left|right|later|right-later out/work/NEW
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {visit,driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {pin} from './pipe-window-live.mjs';
import {compile} from './stride-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {route,eye,seed} from './tree-xr-route.mjs';

const eq=assert.deepEqual;
export async function production(){
  const site=await compile(pin.game,pin.tree);
  for(const [k,v] of Object.entries(pin))eq(site.summary[k],v,k);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  return {...site,iwer};
}
// Preserve R493's unmodified stop-clock eye/GL reads, mesh omission,
// restoration, crash handling and caught-to-title sequence. Add only
// the tablet button, hand selection, seed and read-only observations.
export function scriptFor(plan){
  // The game's inRig.left and hands.left name the USE role, not the
  // physical pad. input.js maps the right grip to that role when the
  // flashlight is on the left. Preserve the original recording code.
  let s=visit.toString();
  const once=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  once("['thumbstick',3]", "['thumbstick',3],[c===L?'x-button':'a-button',4]");
  const titleSeed=plan.watchRail&&[621,1180].includes(plan.query.seed)?plan.query.seed:seed;
  once('first.seed===1','first.seed==='+titleSeed);
  once("r.light==='right'",'r.light==='+JSON.stringify(plan.query.xrlight));
  once('sounds,events,witness,holding:',`sounds,events,witness,jobs:n.jobs.map(j=>[j.code,j.fixedAt]),holding:`);
  once('pulses:w.pulses,last:w.last,',`pulses:w.pulses,last:w.last,panel:w.panel,bar:w.bar,inner:w.inner,
      drawn:X.handsDrawn(),boardState:t.tablet,display:t.words.screenLines,alerts:a.faults,`);
  if(plan.watchRail)once('inner:w.inner,',`inner:w.inner,
      coats:a.player?G.things().covers.find(c=>c.code==='H21'):null,
      grip:w.grips.given.H21,refused:w.grips.refused,absent:w.absent.includes('H21'),`);
  once('log.push(r);',`log.push(r);
    if(i!==null&&i%40===0)console.log('Van XR packet',i,b.steps,r.phase,r.t);`);
  assert(!/\.(stand|put|place|startNight|setSource|setPose|carry)\(/.test(s));
  return '('+s+')('+JSON.stringify(plan.payload)+')';
}

export function network(v,{files,site,summary}){
  eq(v.summary,summary);eq(v.script,pin.js);
  eq([v.failed,v.blocked,v.errors,v.stop],[[],[],[],null]);
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  const seen=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const u=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[u,'GET',200,null,f.type,f.b.length,f.hash]);
    const n=(seen.get(r.key)??0)+1;
    assert(n===1||(n===2&&/^assets\/sight-[-\w]+\.u8$/.test(r.key)),r.key);
    seen.set(r.key,n);
  }
  const needed=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen.keys()].sort(),[...files.keys()].filter(needed).sort());
  eq(v.requests.filter(r=>r.key===site.asset).map(r=>r.hash),[pin.js]);
  return {requests:v.requests.length,distinct:seen.size};
}
export function packed(data){return gzipSync(JSON.stringify(data)+'\n',{level:9});}
export function strip(v){
  return {...v,shots:v.shots.map(({frames,...shot})=>({...shot,frames:frames.map(({url,image,...f})=>f)}))};
}
async function capture(mode,out){
  const plan=route(mode),{query,commands}=plan,code=scriptFor(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrTree[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrTree slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const build=await production(),{files,site,summary,iwer}=build;
  console.log('Tree',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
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
    eq(scripts.length,1);
    const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[pin.js,pin.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);
  assert(mode&&out&&!extra.length);await capture(mode,out);
}
