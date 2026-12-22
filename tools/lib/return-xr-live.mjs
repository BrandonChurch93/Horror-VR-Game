// R581. Seed 19 from title, local-only with the compiled game.
// Use the R576 observer and the same read-only patrol and hand telemetry
// as R580. Never load a saved world or feed observations back into play.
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
import {itinerary as original} from './sentry-xr-route.mjs';
import {itinerary,eye,seed,visits} from './return-xr-route.mjs';
const eq=assert.deepEqual,tree='f9e332d4102893298fee460a1eabf8be7ea01058';
// Draw the final old packet, the last resting view and every new action.
// Omit only the main canvas on the earlier approach and unsaved waits.
export function repeat(plan){
  eq(plan.rows.slice(0,plan.cut),original('dash').rows);
  const {rows,timeline,labels:L,payload:{marks}}=plan;
  const prior=timeline.slice(3,plan.cut-1);
  const wait=timeline.filter(t=>t.k>L['last-h11']&&t.k<L['wait-box']);
  eq(wait.length,Math.max(0,plan.wait-1));
  assert(prior.every(t=>!marks.includes(t.k)));
  for(const {k,label,i} of wait){
    assert(!marks.includes(k));eq(label,'');
    eq(rows[i],rows[wait[0].i]);eq(rows[i].n,60);
    for(const h of ['left','right'])assert(![...rows[i][h].axes,...rows[i][h].buttons].some(Boolean));
  }
  return [...prior,...wait].map(t=>t.i);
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
      recorder:{job:n.jobs.find(j=>j.code==='J11'),blind:n.F.nocam,flash:n.P.flash,
        lit:n.C[0].lit,sees:n.C[0].sees,range:n.C[0].dP,office:n.hideOpen[21]},
      sentry:[n.hideOpen[10],n.hideOpen[11]],
      sensor:{job:n.jobs.find(j=>j.code==='J6'),strobe:n.F.strobe,fixing:n.P.fixing,leaving:n.P.exiting},
      track:n.C.map(a=>[a.id,a.awake,a.mode,a.node,n.posOf(a),a.last,a.heardAt,a.heardHide,a.ep?.player??false]),
      options:[4,8,9].map(i=>n.hideOpen[i]),
      climate:{work:n.jobs.find(j=>j.code==='J3'),fixing:n.P.fixing,haze:n.F.haze,
        leaving:n.P.exiting,lamp:n.P.flash,tablet:n.P.tablet},`);
  insert('boardState:t.tablet,',`
      recorder:{panel:t.fix?.pieces?.J11,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J11'):[],
        feed:screen.feed,signal:a.player?G.things().tellLight.tells.find(q=>q.code==='J11'):null},
      sensor:{panel:t.fix?.pieces?.J6,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J6'):[],
        strobe:a.effects?.strobe,clock:a.clock},
      climate:{panel:t.fix?.pieces?.J3,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J3'):[],
        tablet:screen.tablet,words:screen.tabletWords,onHand:t.hands.tabletOnHand,
        drawn:screen.feed?.drawn,said:screen.said,eyes:t.tablet?.eyes,
        tell:a.player?G.things().tellLight:null},`);
  insert('mask,draws:counter.read(),','feed:G.screen().feed,');
  // R580 coarse projections still refer to the original subjects.
  // The new photos compare the Statue with the same light at rest.
  const change=(a,b,n=1)=>{
    eq(s.split(a).length,n+1,a);s=s.replaceAll(a,b);
  };
  change("[c===L?'x-button':'a-button',4]", "[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]");
  change("state.creatures[2].id==='listener'","state.creatures[0].id==='statue'");
  change('X.headIn(2,eye,eye)','X.headIn(0,eye,eye)');
  change('X.headIn(2,64,64)','X.headIn(b.steps>20827?0:b.steps>17192?1:2,64,64)');
  change('X.leaveOut(2,','X.leaveOut(0,',2);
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
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrReturn[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrReturn slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Return',mode,JSON.stringify(summary),commands,sha(code));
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
