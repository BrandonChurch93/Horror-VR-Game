// R560. Each walk begins on the title screen of the same compiled game.
// node tools/lib/tree-xr-valve-live.mjs ten|short|now out/work/NEW
// Never continue from a saved scene or refill the night at the valve.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';
import {fold} from './tree-xr-fold-live.mjs';
import {scriptFor,packed,strip} from './tree-xr-live.mjs';
import {onward} from './tree-xr-pipe.mjs';
import {hz,per} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const cases={
  ten:[10,'59d413437213d9063ceb8af12530c9094b9771207113b31cb7556e046e0e7d2d'],
  short:[7.5,'ca98c5a5cb609112f4a5f6d5f0705fa23da6b6d5b494d32cfc725f5c47160037'],
  now:[0,'90bffef264446fc78c165786d48fa9e6669e0c4db644299eca356896028b7911']
};
export function itinerary(mode){
  assert(Object.hasOwn(cases,mode));
  const [seconds,commands]=cases[mode],delay=seconds*hz;
  const p=onward('left','sneak',{path:'corners',delay});
  const {rows,labels:L,timeline,after}=p;
  eq([hz,per,p.commands,p.prefix,L['outside-again'],hash(rows.slice(0,p.prefix))],
    [60,15,commands,137,3860,'08696866325654aeb5a6898b99aeb4b83d72d96296dd8edcdf6f3603215d502e']);
  const immediate=onward('left','sneak',{path:'corners'});
  const waiting=(_,i)=>delay>0&&timeline[i].k>L.settle5&&timeline[i].k<=L['wait-outside'];
  eq(rows.filter((r,i)=>!waiting(r,i)),immediate.rows);
  eq(rows.filter(waiting).reduce((n,r)=>n+r.n,0),delay);
  for(const r of rows.filter(waiting))eq({...r,n:0},{...rows[141],n:0});
  // No new controller boundary, including at a catch. Read a small
  // number of eye pairs on the way back. Keep the full packet trace.
  const walk=mode==='ten'?[L['wait-outside'],L.leg1,L.leg8,L.leg14,L.leg20,L.valve]:[];
  const hand=[L['take-rim'],L['half-turn-wheel'],L['end-turn']-3*per];
  const finish=mode==='now'?[]:[L['end-turn']-per,L['end-turn'],L['off-rim'],L['check-jobs']];
  const back=L['look-south'];
  const search=mode==='ten'?[L['after-wheel'],back,...[2,4,6,8,9,11,14,18].map(n=>back+n*hz)]:[];
  const marks=[...walk,...hand,...finish,...search];
  eq(timeline.filter(r=>marks.includes(r.k)).map(r=>r.k),marks);
  return {...p,mode,seconds,late:mode!=='ten',payload:{rows,marks,after,eye,handsAndFloor:true}};
}

// The earlier observer already records incoming pad values and every
// rules callback. Extend its read set; never use the readouts as input.
export function observer(plan){
  let s=scriptFor(plan);
  const once=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  once('jobs:n.jobs.map(j=>[j.code,j.fixedAt]),',`jobs:n.jobs.map(j=>[j.code,j.fixedAt]),
      progress:n.jobs.map(j=>[j.code,j.prog]),wet:[...(n.F.water??[])],`);
  once('alerts:a.faults,',`alerts:a.faults,water:a.effects?.water,
      wheel:t.fix.pieces.J4,grasp:t.fix.hand,other:t.fix.right,
      rim:a.player?G.things().grips.filter(g=>g.code==='J4'):null,
      tablet:screen.tablet,tabletWords:screen.tabletWords,onGlove:t.hands.tabletOnHand,`);
  once('const a=f.state;',`const a=f.state;
        s.wheels??=[];s.wheels.push(structuredClone({piece:a.fix.pieces.J4,
          tablet:a.hands.tabletShown,grip:a.fix.hand,water:G.night().effects?.water}));`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(s));
  return s;
}

export async function candidate(){
  const build=await compile(fold.game,fold.tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.js,build.summary.manifest,build.summary.files],
    ['be7854c6ce44b34001f8e10ea0bf53ccc2eab18a2b101b08673dc4534ac3a41b',
     '7869fd81bc06822c41b35ee0486d3b6d5cd57a50e50b47ea1afb1a134598b238',130]);
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  return {...build,iwer};
}
export function network(v,{files,site,summary}){
  eq(v.summary,summary);eq(v.script,summary.js);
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
  eq(v.requests.filter(r=>r.key===site.asset).map(r=>r.hash),[summary.js]);
  return {requests:v.requests.length,distinct:seen.size};
}
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPipe[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPipe slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Valve',mode,JSON.stringify(summary),commands,sha(code));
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
    eq([script,info.commit,info.seed],[summary.js,fold.game.slice(0,7),seed]);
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

export function load(dir,mode){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[fold.game,fold.tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);assert(dir);
  await capture(mode,dir,await candidate());
}
