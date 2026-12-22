// R586. Record the same two runs on the new tree. Use R585's exact
// observer, poses, extra lunge samples, browser and drawing code. The
// earlier file is referenced only after comparing every byte to a new
// render; no earlier pixels are supplied to the browser.
// node tools/lib/statue-stride-live.mjs plan|rush|wait PREFIX GAME TREE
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
import {candidate,itinerary,observer,load as earlier} from './statue-return-live.mjs';
import {eye,seed,visits} from './return-xr-route.mjs';
export {candidate,itinerary,observer};
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const previous={game:'56f06c8e38633a698564ca41e527f3b6e8b6d6dc',tree:'6ca0c8e9e959bb674f1bdc925e681e35252c1800'};
const seals={
  rush:['729610e73c771cd9da679b286d2813e7fa0a8215d99ed7436b8b4b7b8c73a281','1944dad52a0b1a1a18f4cf24b42a98e8eadc4dab0fbf8f132c0e325070ef86cb'],
  wait:['8f0e4ad5ac03724566bd0eece6e94d1ecf06fc2fdd468155c8d62a1117219f1f','fc53e27bca988c4a7c8b353c3de178e100f1381b4453f49d4f6de221453f7905']
};
export function baseline(mode){
  assert(visits.includes(mode));
  const dir=join(work,'lunge443-'+mode),old=earlier(dir,mode,previous);
  eq([old.visit,sha(observer(old.plan))],seals[mode]);
  eq(old.v.summary.js,'e50fca8cbeb9c706cb6a19d6b0e8dbb5bdf911c07745c03ed6fc88f5ae52b1c2');
  const known=new Map();
  for(const s of old.v.shots)for(const [i,{image}] of s.frames.entries()){
    if(!image.webp)continue;
    const name=s.label+(i?'-xor'+i:'')+'.webp';
    assert(!known.has(name));known.set(name,image.webp);
  }
  const get=name=>{
    if(!known.has(name))return null;
    const b=old.part(name);eq(sha(b),known.get(name));return b;
  };
  return {...old,dir,get};
}

async function capture(mode,out,build){
  const old=baseline(mode),plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrStride[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrStride slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  eq(old.plan.rows,plan.rows);eq(old.plan.payload.marks,plan.payload.marks);
  console.log('Statue stride',mode,JSON.stringify(summary),commands,sha(code));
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
      eq(p,old.plan);eq(p.rows,old.plan.rows);eq(p.payload.rows,old.plan.payload.rows);eq(p.payload.marks,old.plan.payload.marks);
      eq(p.commands,hash(p.rows));eq(p.commands,old.plan.commands);
      assert(typeof new Function('return '+code)==='function');
      console.log(type,p.commands,sha(code),old.visit,p.payload.marks.length,p.after);
    }
    b.site.clean();
  }else{
    assert(visits.includes(mode));await capture(mode,prefix+'-'+mode,b);
  }
}
