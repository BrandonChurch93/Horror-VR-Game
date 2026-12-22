// R558. Compare the right-hand visit on the pinned production package
// to the same 92 input packets on the isolated XR cloth revision.
// From the candidate checkout, with this file and the sibling checkers:
// node tools/lib/tree-xr-fold-live.mjs record NEW-DIRECTORY
// node tools/lib/tree-xr-fold-live.mjs compare DIRECTORY ORIGINAL-RIGHT
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store,examine,unpack} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {route,eye,seed} from './tree-xr-route.mjs';
import {saved,controls} from './tree-xr-check.mjs';
import {scriptFor,packed,strip} from './tree-xr-live.mjs';
import {apart} from './xr-booth-meter.mjs';

const eq=assert.deepEqual,mode='fold';
export const fold={game:'d9d7629dde5a469fff0023dd55ec667279d313fd',tree:'450e5adc7669e662aced7388a6092aabd4035a42'};
const original='341ab04acf903bfa8a62dd88e7c7a0278b81f53e42dafe207b8f813a3d5d3ae9';
export function prefix(){
  const p=route('right'),end=p.labels.toward;
  const timeline=p.timeline.filter(t=>t.k<=end),rows=p.rows.slice(0,timeline.length);
  const commands=hash(rows),marks=p.payload.marks.filter(k=>k<=end);
  eq([end,timeline.at(-1).label,rows.length,marks.length,commands],
    [2611,'toward',92,12,'66bb32f75adf1e4ac91a70aa7ded7c521963b5cd0a842412823a12fd7e2df40f']);
  return {...p,mode,rows,timeline,commands,payload:{...p.payload,rows,marks}};
}
async function candidate(){
  const build=await compile(fold.game,fold.tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  return {...build,iwer};
}
function network(v,{files,site,summary}){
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
async function capture(out,build){
  const plan=prefix(),{query,commands}=plan,code=scriptFor(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrTree[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrTree slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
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

export function readFold(dir){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),v=JSON.parse(gunzipSync(bytes)),plan=prefix();
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(scriptFor(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[fold.game,fold.tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&get('observations.json.gz').equals(packed(strip(v))));
  const timing=controls(v,plan);
  eq([timing.packets,timing.shots,timing.frames,v.beats.length,v.log.at(-1).game.phase],[92,12,36,175,'hidden']);
  return {v,plan,timing,dir,visit:sha(bytes)};
}
export async function compare(dir,base){
  const {v,plan,timing,visit}=readFold(dir),build=await candidate();
  const usage=network(v,build);eq([usage.requests,usage.distinct],[121,120]);
  const previous=saved(base,'right'),a=previous.v;eq(previous.visit,original);
  const before=controls(a,previous.plan);
  eq([v.version,v.card,v.first,v.device,v.before,v.query],[a.version,a.card,a.first,a.device,a.before,a.query]);
  eq(v.beats,a.beats.slice(0,175));
  const offset=timing.origin-before.origin,count=v.log[0].count-a.log[0].count;
  for(const [i,r] of v.log.entries()){
    const q=a.log[i];eq(r,{...q,clock:q.clock+offset,count:q.count+count},'frame '+i);
  }
  const records=await examine(v,dir),views=[];
  const pixels=(q,d)=>unpack(q,f=>read(join(d,f)),eye);
  for(const [i,s] of v.shots.entries()){
    const t=a.shots[i],r=v.log[s.index];
    eq([s.index,s.label,s.step,s.parts,s.head],[t.index,t.label,t.step,t.parts,t.head]);
    const [p,b,c]=await pixels(t,base),[u,w,z]=await pixels(s,dir);
    assert(p.equals(c)&&u.equals(z));
    const changes=apart(p,u,eye),unchanged=p.equals(u);
    const panel=r.edge?.code==='H15'&&!!r.panel;
    if(!panel)assert(unchanged&&b.equals(w),'difference away from H15, '+s.label);
    let delta=0;
    for(let k=0;k<p.length;k++)if(p[k]-b[k]!==u[k]-w[k])delta++;
    eq(delta,0,'Listener response at '+s.label);
    if(s.step===plan.labels.hover||s.step===plan.labels.half)
      assert(panel&&changes.every(q=>q.changed>0),'no visible fold, '+s.label);
    views.push({step:s.step,tag:s.label,panel,unchanged,delta,
      eyes:changes.map(q=>[q.changed,q.bounds]),before:t.frames[0].image.rgb,after:records[i].rgb});
  }
  build.site.clean();
  return {visit,original,usage,summary:v.summary,timing,count,offset,rules:hash(v.beats),packets:hash(v.log),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [action,dir,base,...extra]=process.argv.slice(2);eq(extra,[]);
  if(action==='record'){assert(!base);await capture(dir,await candidate());}
  else {eq(action,'compare');const r=await compare(dir,base);console.log(JSON.stringify(r));console.log('Verified folded visit',hash(r));}
}
