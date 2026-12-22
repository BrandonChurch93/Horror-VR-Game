// R582. Keep the compiled game, the old recorder and the real controls.
// Extend the observer, not the session. Dawn and a catch have different
// clocks. Capture what actually happened, including a losing run.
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
import {joined} from './carry-shared-live.mjs';
import {candidate} from './court-xr-live.mjs';
import {itinerary as previous} from './return-xr-route.mjs';
import {repeat as priorIdle,observer as priorObserver} from './return-xr-live.mjs';
import {itinerary,eye,seed,visits} from './vigil-xr-route.mjs';

const eq=assert.deepEqual,tree='f9e332d4102893298fee460a1eabf8be7ea01058';
export function repeat(plan){
  const {rows,timeline,labels:L,payload:{marks}}=plan;
  eq(rows.slice(0,plan.cut),previous('wait').rows);
  // Render the last old pose, every gesture and all samples. During the
  // long motionless watch, suppress only unsaved main-canvas draws.
  // Every packet, offscreen draw, frame callback and rule tick still runs.
  const earlier=timeline.slice(3,plan.cut-1);
  const waiting=timeline.filter(t=>t.k>(plan.mode==='stay'?L['after-j11']:L['look-out'])&&
    t.k<(plan.mode==='stay'?40768:L['last-look'])&&!marks.includes(t.k)&&
    !rows[t.i].head[4]&&!rows[t.i-1].head[4]);
  for(const {i} of waiting){
    const a=rows[i];eq(a,{...rows[plan.cut-1],n:a.n});
    for(const h of ['left','right'])assert(![...a[h].axes,...a[h].buttons].some(Boolean));
  }
  return [...earlier,...waiting].map(t=>{assert(!marks.includes(t.k));return t.i;});
}
export function observer(plan){
  assert(visits.includes(plan.mode));
  const prev=previous('wait'),s0=priorObserver(prev),suffix='('+JSON.stringify(prev.payload)+')';
  assert(s0.endsWith(suffix));
  let s=s0.slice(0,-suffix.length)+'('+JSON.stringify(plan.payload)+')';
  const change=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  change('idle=new Set('+JSON.stringify(priorIdle(prev))+')','idle=new Set('+JSON.stringify(repeat(plan))+')');
  change('handsAndFloor=false','handsAndFloor=false,afterDawn');
  change('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
      watch:{t:n.t,seen:n.C.map(a=>[a.sees,a.lit,a.dP,a.eP,a.knowsHide]),
        office:n.hideOpen[21],room:n.P.node,hidden:n.P.hidden,entering:n.P.entering,mode:n.P.mode},`);
  change('boardState:t.tablet,',`boardState:t.tablet,
      clockText:a.clock,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,screen:t.words.screen,
      links:(i===null||i>=rows.length-2)?G.boxes()[0][0].slice(-160):null,`);
  // Age zero is a body step, not necessarily the end of the packet.
  // Keep the real elapsed time in the first drawing and the tail labels.
  change('r.clock-interruption.clock+interruption.catch.steps',
    'r.clock-log[2].clock-interruption.step');
  change("check(interruption.phase==='caught'&&t.catch,'not a recorded catch');",
    "check(interruption.phase==='caught'&&t.catch||interruption.phase==='dawn'&&!t.catch,'unexpected ending');");
  change('let at=t.catch.steps;',`let at=interruption.clock-log[2].clock-interruption.step;
      check(at>=0&&at<rows[interruption.i].n&&(!t.catch||at===t.catch.steps),'bad presentation offset');`);
  change('for(const k of after){',"for(const k of (interruption.phase==='dawn'?afterDawn:after)){");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(s));
  return s;
}

// R560 local-only transport. Keep an observations-only receipt as
// well as the full record with hashes for the separate lossless eyes.
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrWatch[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrWatch slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Watch',mode,JSON.stringify(summary),commands,sha(code));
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
