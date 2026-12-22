// R585. Replay the same title-to-sentry inputs as R584. No checkpoint,
// camera swap or forced catch. Hold the step clock only for the three
// diagnostic draws. After a loss, observe more of the actual flicker.
// node tools/lib/statue-return-live.mjs plan|rush|wait PREFIX GAME TREE
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {fileURLToPath} from 'node:url';
import {existsSync} from 'node:fs';
import {candidate,itinerary as sentry,load as loadSentry} from './sentry-exit-live.mjs';
import {observer as visit} from './return-xr-live.mjs';
import {readFrame} from './locker-cue-pixels.mjs';
import {eye,seed,visits} from './return-xr-route.mjs';
export {candidate};
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const previous={game:'d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15',tree:'b573f303743e5ccb7161dc06b2cd4bc1a98f8afd'};
const pins={rush:'07b627419efafde95fcce8a03dd5be60a5f1a66ecb72e195ba39fa49ab2fca59',
  wait:'8a8a65340ddff5cf6d84c81e9e5f4457786dae49decec1014ad67470527c1520'};
export function baseline(mode){
  assert(visits.includes(mode));
  const dir=join(work,'after442-'+mode),prior=join(work,'return439-'+mode);
  const old=loadSentry(dir,mode,'after',previous);eq(old.visit,pins[mode]);
  const labels=new Set(old.v.shots.flatMap(s=>s.frames.flatMap(({image},i)=>
    image.webp?[s.label+(i?'-xor'+i:'')+'.webp']:[])));
  const get=f=>labels.has(f)?readFrame(dir,prior,old.v,f):null;
  return {...old,dir,prior,get};
}
export const extraSteps=[3,12,15,24,32,42,50];
export function itinerary(mode){
  const p=sentry(mode,'after');
  eq(p.after,p.payload.after);eq(p.after,[6,18,36,72,84,85,120,180,240]);
  if(mode==='wait')return p;
  const after=[...p.after,...extraSteps].sort((a,b)=>a-b);
  eq(new Set(after).size,after.length);
  return {...p,after,payload:{...p.payload,after}};
}
export function observer(p){
  const s=visit(p),point='s.head=X.headIn(0,eye,eye)?.map(ranges)??null;';
  eq(s.split(point).length,2);
  const code=s.replace(point,point+'\n      if(r.phase==="caught"||r.game.steps>=32726)s.clearance=X.partsNear(0,12);');
  assert(!/\.(put|stand|place|setSource|startNight|setPose|wake|carry)\(/.test(code));
  return code;
}

async function capture(mode,out,build){
  const old=baseline(mode),plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrLunge[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrLunge slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  eq(old.plan.rows,plan.rows);eq(old.plan.payload.marks,plan.payload.marks);
  console.log('Statue catch',mode,JSON.stringify(summary),commands,sha(code));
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
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),prior:old.visit,errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    const reuse=[];
    for(const s of data.shots)await store(s,(name,b)=>{
      if(old.get(name)?.equals(b))reuse.push(name);
      else save(name,b);
    },eye);
    rec.reuse=reuse.sort();console.log('Exact saved frames reused',reuse.length);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}


export function load(dir,mode,target){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode),{reuse,...data}=v,old=baseline(mode);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script,v.prior],[target.game,target.tree,v.summary.js,old.visit]);
  eq(reuse,[...new Set(reuse)].sort());
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(data))));
  const part=f=>{
    assert(/^[a-z0-9-]+\.webp$/.test(f));
    if(!reuse.includes(f))return get(f);
    assert(!existsSync(join(dir,f)));const b=old.get(f);assert(b,f);return b;
  };
  return {v,plan,old,part,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,prefix,game,tree,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(prefix&&game&&tree);eq(dirname(resolve(prefix)),work);
  const b=await candidate({game,tree});
  if(mode==='plan'){
    console.log(JSON.stringify({build:b.summary}));
    for(const type of visits){
      const p=itinerary(type),code=observer(p),old=baseline(type);
      eq(p.rows,old.plan.rows);eq(p.payload.rows,old.plan.payload.rows);eq(p.payload.marks,old.plan.payload.marks);
      eq(p.commands,hash(p.rows));eq(p.commands,old.plan.commands);
      assert(typeof new Function('return '+code)==='function');
      console.log(type,p.commands,sha(code),old.visit,p.payload.marks.length,p.after);
    }
    b.site.clean();
  }else{
    assert(visits.includes(mode));await capture(mode,prefix+'-'+mode,b);
  }
}
