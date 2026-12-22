// R600. Emulated Touch Plus from the title in the compiled R599 client.
// node tools/lib/passage-live.mjs crate out/work/NEW
// Keep the route, clock, grip and room intact. The XR rig omissions here
// follow the Statue rather than the Listener and only run at a stopped clock.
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
import {compile} from './swing-live.mjs';
import {observer as prior,waitIndices} from './court-xr-live.mjs';
import {route as crate,eye} from './court-crate.mjs';
import {route as lowered} from './passage-lean.mjs';
import {route as sheet} from './court-scaffold.mjs';

const eq=assert.deepStrictEqual;
export const joined='5f2dfc410eb895698785cab0af681222b18d7a36';
export const tree='785846fe7d07575a5c4e857e0f3fdd9358be4b86';
export async function candidate(){
  const b=await compile(joined,tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  eq([b.summary.tree,b.summary.js,b.summary.manifest],[tree,
    '3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212',
    '040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20']);
  return {...b,iwer};
}
// The R576 reader can skip only canvas draw calls on whole idle packets.
// Nothing is skipped in the simulation, in the cameras, on entry or from
// the start of the sampled patrol through the last frame. Never use a
// location, line of sight, score or patrol event to steer the two sticks.
export function planFor(mode,p,marks,stop,patrol){
  const {timeline,rows,query,commands}=p;
  eq([eye,hz,per,query.xrlight,commands],[640,60,15,'right',hash(rows)]);
  eq(marks,[...new Set(marks)].sort((a,b)=>a-b));
  eq(timeline.filter(({k})=>marks.includes(k)).map(t=>t.k),marks);
  const after=[6,18,36,72,84,85,120,180,240];
  const plan={...p,mode,eye,seed:query.seed,labels:{...p.labels,stop,patrol},after,
    payload:{rows,marks,after,eye,handsAndFloor:true}};
  const idle=waitIndices(plan);
  assert(idle.length>0);
  return plan;
}
export function itinerary(mode){
  if(mode==='cross'||mode==='stay'){
    const across=mode==='cross',p=sheet(across?24:21,true),L=p.labels;
    eq([p.commands,p.rows.length],across?
      ['666dff87b86b4b5f12629aae56450d1ebe447a62674f0abbb2d75ea449ef5f8c',109]:
      ['02e7fd2a21c7bf3c76209745f8a234188226eed46805fc99b5f2266ba848f75f',177]);
    // 'inside' is the end of the gesture, not the end of entry.
    // Draw past the first hidden step and sample the forward view.
    const stop=L.inside+3*hz,patrol=across?L.leaves:L.comes;
    eq([p.slide,L.inside,stop,patrol],[871,956,1136,across?3435:7395]);
    const marks=p.timeline.filter(t=>t.k>=patrol).map(t=>t.k);
    return planFor(mode,p,[...(across?[L.court,L.lane,L.take,L.under,L.pull,stop]:[]),...marks],stop,patrol);
  }
  if(mode==='lean'){
    const plan=lowered(),base=itinerary('crate');
    eq([plan.commands,plan.rows.length,plan.crate],
      ['eedf8406fda9da5b298519d3dd666c83358345f902e58d1ed81b25efd2eebadc',224,base.commands]);
    // Keep the identical centred witness just before the first lean packet.
    return planFor(mode,plan,base.payload.marks.slice(6),plan.labels.inside,plan.labels.east);
  }
  eq(mode,'crate');
  const p=crate(),L=p.labels;
  eq([p.commands,p.rows.length,p.seed,p.slide],['7fef0dd0c4f589c35247c0f63a7adf4af57f9840b19407fa3bd0f1132b4e1659',219,29,296]);
  return planFor(mode,p,[122,L.west,L.take,L.under,L.pull,L.inside,
    L.east,10635,10695,10755,L.approach,L.pass,10875,10935,10995,11055,L.westEnd,L.shelter],L.inside,L.east);
}
export function observer(plan){
  let s=prior(plan);
  function swap(a,b,n=1){eq(s.split(a).length,n+1,a);s=s.replaceAll(a,b);}
  swap('first.seed===19','first.seed==='+plan.seed);
  swap("state.creatures[2].id==='listener'","state.creatures[0].id==='statue'");
  swap("q=>q.id==='listener'","q=>q.id==='statue'");
  swap('X.headIn(2,','X.headIn(0,',2);
  swap('X.leaveOut(2,','X.leaveOut(0,',2);
  swap('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
  if(plan.cover==='H13')swap('hide:c.heardHide,','hide:c.heardHide,knows:c.knowsHide,');
  // Save the actual drawing as well as the rules position. They may be
  // separated by interpolation; neither of these observations is an input.
  swap('edgeShown:w.shown,','edgeShown:w.shown,glove:t.hands.right,tabletState:screen.tablet,');
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye)\(/.test(s));
  return s;
}

// R560 local-only transport. Keep an observations-only receipt as
// well as the full record with hashes for the separate lossless eyes.
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands,seed}=plan,code=observer(plan);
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
    eq([script,info.commit,info.seed],[summary.js,joined.slice(0,7),seed]);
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
  eq([v.summary.game,v.summary.tree,v.script],[joined,tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);assert(dir);
  await capture(mode,dir,await candidate());
}
