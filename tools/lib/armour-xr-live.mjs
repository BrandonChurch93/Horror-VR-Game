// R579. Preserve the R578 escape; change only the continuation and observations.
// Record the entire patrol at every rules callback. Never
// select a branch or change the input in response to the browser.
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
import {candidate,observer as court,waitIndices} from './court-xr-live.mjs';
import {itinerary as original} from './trolley-xr-route.mjs';
import {itinerary,eye,seed,visits} from './armour-xr-route.mjs';
const eq=assert.deepEqual,tree='f9e332d4102893298fee460a1eabf8be7ea01058';
// R578 already drew the original crossing. Extend its canvas-only
// omission to the unsaved, repeated part of that exact tape. Keep
// the title, first night frame, safe endpoint and entire continuation.
// No changes to steps, offscreen targets, projections, or photographs.
export function repeat(plan){
  eq(plan.rows.slice(0,plan.cut),original('quiet').rows);
  const ids=plan.timeline.slice(3,plan.cut-1);
  assert(ids.every(t=>!plan.payload.marks.includes(t.k)));
  return ids.map(t=>t.i);
}
export function observer(plan){
  assert(visits.includes(plan.mode));
  let s=court(plan);
  const idle='idle=new Set('+JSON.stringify(waitIndices(plan))+')';
  eq(s.split(idle).length,2);
  s=s.replace(idle,'idle=new Set('+JSON.stringify(repeat(plan))+')');
  const insert=(from,more)=>{
    eq(s.split(from).length,2,from);
    s=s.replace(from,()=>from+more);
  };
  insert('direct:c.eP,guardNode:n.P.node,',`
      sensor:{job:n.jobs.find(j=>j.code==='J6'),strobe:n.F.strobe,fixing:n.P.fixing,leaving:n.P.exiting},
      track:n.C.map(a=>[a.id,a.awake,a.mode,a.node,n.posOf(a),a.last,a.heardAt,a.heardHide,a.ep?.player??false]),
      options:[4,8,9].map(i=>n.hideOpen[i]),
      climate:{work:n.jobs.find(j=>j.code==='J3'),fixing:n.P.fixing,haze:n.F.haze,
        leaving:n.P.exiting,lamp:n.P.flash,tablet:n.P.tablet},`);
  insert('boardState:t.tablet,',`
      sensor:{panel:t.fix?.pieces?.J6,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J6'):[],
        strobe:a.effects?.strobe,clock:a.clock},
      climate:{panel:t.fix?.pieces?.J3,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J3'):[],
        tablet:screen.tablet,words:screen.tabletWords,onHand:t.hands.tabletOnHand,
        drawn:screen.feed?.drawn,said:screen.said,eyes:t.tablet?.eyes,
        tell:a.player?G.things().tellLight:null},`);
  // Keep the Listener's original coarse rays through step 17192.
  // For the later crossing isolate only the Lamplighter's geometry,
  // not its light. Compare and restore while the game clock is held.
  if(plan.mode==='pass'){
    const change=(a,b,n=1)=>{
      eq(s.split(a).length,n+1,a);s=s.replaceAll(a,b);
    };
    change("state.creatures[2].id==='listener'","state.creatures[1].id==='lamp'");
    change('X.headIn(2,eye,eye)','X.headIn(1,eye,eye)');
    change('X.headIn(2,64,64)','X.headIn(b.steps>17192?1:2,64,64)');
    change('X.leaveOut(2,','X.leaveOut(1,',2);
  }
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
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrArmour[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrArmour slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Armour',mode,JSON.stringify(summary),commands,sha(code));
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
