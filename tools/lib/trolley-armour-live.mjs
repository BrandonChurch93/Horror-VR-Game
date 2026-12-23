// R609–611. Seed 20, from the first title to either dawn or a catch.
// node tools/lib/trolley-armour-live.mjs plan | walk|run|sneak PREVIOUS NEW_DIR
// No load point: replay the 916 original input packets on each visit.
import assert from 'node:assert/strict';
import {mkdirSync,linkSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {eye} from './court-crate.mjs';
import {candidate,joined,tree,planFor} from './passage-live.mjs';
import {schedules as earlier,saved as last,repeated as oldSkip,observer as previous} from './trolley-return-live.mjs';
import {onward,repaired,from,tape} from './trolley-third.mjs';
import {keyed} from './trolley-keys.mjs';
import {leave} from './trolley-sentry.mjs';
import {afterDawn} from './vigil-xr-route.mjs';

const eq=assert.deepStrictEqual,J=JSON.stringify;
export const order=['walk','run','sneak'];
export const referenceVisit='92c30484afa9654c4eb959d77497aace866352b73b5fe4b96821a750ffe3e7c9';
export const endings={
  walk:{step:43186,draw:43186,who:null,t:719.75,why:'dawn',rig:0},
  run:{step:31111,draw:31114,who:'listener',t:518.5,why:'idle',rig:2},
  sneak:{step:32191,draw:32207,who:'statue',t:536.5,why:'travel',rig:0}
};
// Packet end points, not arbitrary body or wall-clock times. The opening
// image at 24921 is also on R608. No added X press to get a better view.
const marks={
  walk:[30621,30953,31080,31240,31370,31446,31545,31605,31796,31893,31959,32019,32079,
    32120,32131,32176,32206,32251,32281,32326,32356,32386,32401,32435,
    32651,32831,32955,32974,32986,33003,33004,33037,33097,33157,33217,33277,33397,43185],
  run:[30621,30752,30784,30863,30888,30939,30947,31008,31023,31029,31036,31094,31095],
  sneak:[30621,31134,31363,31551,31675,31688,31748,31808,31868,31922,31942,31949,
    32009,32048,32080,32087,32147]
};
export async function schedules(){
  const base=await repaired(),plans={};
  eq([hash(base.rows),base.commands,base.rows.length,base.timeline.at(-1).k],[tape,tape,916,from]);
  for(const mode of order){
    const path=onward(base,{pace:mode}),p=mode==='walk'?leave(keyed(path)):path;
    const {step,draw}=endings[mode],hit=p.timeline.find(t=>t.k>=step);
    eq(hit.k,draw);
    const sample=[from,...marks[mode],draw],L=p.labels;
    eq(p.rows.slice(0,916),base.rows);eq(p.timeline.slice(0,916),base.timeline);
    assert(p.rows.slice(916).every(r=>!r.left.buttons[4]&&!r.right.buttons[4]));
    const q=planFor(mode,p,sample,L.dark,L.waits);
    const liveAt=q.timeline.filter(t=>sample.includes(t.k)).map(t=>t.i);
    eq([q.query.sound,q.query.xrlight,q.seed,liveAt.length,liveAt.at(-1)],[0,'right',20,sample.length,hit.i]);
    q.after=mode==='walk'?afterDawn:[18,24,30,36,48,60,72,84,85,120,179,180,240];
    Object.assign(q.payload,{after:q.after,liveAt,inspect:[],layers:{}});
    plans[mode]=q;
  }
  for(const mode of order.slice(1))eq(plans[mode].rows.slice(0,1012),plans.walk.rows.slice(0,1012));
  return plans;
}

// Suppress default-canvas draws only for the verified repeated sequence
// and long motionless waits. All inputs, offscreen work and both clocks
// run. Insist on normal canvas calls for every photo and new gesture.
export function repeated(p){
  eq(hash(p.rows.slice(0,916)),tape);
  const list=[];
  for(const {i,k,label} of p.timeline){
    if(i<3||p.payload.liveAt.includes(i))continue;
    if(i<915){list.push(i);continue;}
    if(k>from&&k<p.labels.thirdHeld||k>p.labels.boxSlit&&k<p.labels.beforeDawn){
      if(label||p.rows[i].n!==hz)continue;
      const q=p.rows[i];
      eq(q,{...p.rows[k<p.labels.thirdHeld?915:1126],n:hz},'moving wait '+k);
      for(const hand of ['left','right'])assert(![...q[hand].buttons,...q[hand].axes].some(Boolean));
      list.push(i);
    }
  }
  return list;
}

// Read the one installed point light, not the simulation's strobe bit.
// This read-only observer never changes intensity, colour or scene layers.
function watch(){
  const scenes=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene)scenes.add(o);});
  let found;
  window.__armourLight=()=>{
    if(!found){
      const a=[];
      for(const s of scenes)if(s.getObjectByName('night creatures'))s.traverse(o=>{
        if(o.isPointLight&&o.distance===24&&o.color.getHexString()==='e8f0ff')a.push(o);
      });
      if(a.length!==1)return {matches:a.length};
      found=a[0];
    }
    return {at:found.position.toArray(),intensity:found.intensity,visible:found.visible};
  };
}
export function observer(p){
  let s=previous(p);
  const swap=(a,b,n=1)=>{eq(s.split(a).length,n+1,a);s=s.replaceAll(a,()=>b);};
  swap('idle=new Set('+J(oldSkip(p))+')','idle=new Set('+J(repeated(p))+')');
  // Preserve the old ray readings and rule witnesses. Only switch the
  // subject of the *paused* comparison to match the pursuing figure.
  const subject=p.mode==='walk'?'(b.steps>32555?1:0)':String(endings[p.mode].rig);
  swap("state.creatures[2].id==='listener'","state.creatures[r.target].id===['statue','lamp','listener'][r.target]");
  swap('X.headIn(2,eye,eye)','X.headIn(r.target,eye,eye)');
  swap('X.leaveOut(2,','X.leaveOut(r.target,',4);
  swap('r.actors?.[2]?.mode','r.actors?.[r.target]?.mode');
  swap('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
    armour:{job:n.jobs.find(j=>j.code==='J6'),strobe:n.F.strobe,open:n.hideOpen[10]},`);
  swap('desk:obs?',`target:${subject},targetRays:a.player&&t.phase!=='title'&&b.steps>=24921?X.headIn(${subject},64,64)?.map(v=>v.length)??null:null,
      keys:obs&&b.steps>=24921?{panel:t.fix?.pieces?.J6,hand:t.fix?.hand,grips:obs.grips.filter(q=>q.code==='J6'),
        signal:obs.tellLight.tells.find(q=>q.code==='J6'),strobe:a.effects?.strobe,light:window.__armourLight()}:null,
      clockText:a.clock,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,screen:t.words.screen,
      links:(i===null||i>=rows.length-2)?G.boxes()[0][0].slice(-160):null,
      desk:obs?`);
  // An input can cross a catch or dawn. The closing interval is defined
  // by the real duration since the last body step, not an added reset.
  swap('r.clock-interruption.clock+interruption.catch.steps','r.clock-log[2].clock-interruption.step');
  swap("check(interruption.phase==='caught'&&t.catch,'not a recorded catch');",
    "check(interruption.phase==='caught'&&t.catch||interruption.phase==='dawn'&&!t.catch,'unexpected end');");
  swap('let at=t.catch.steps;',`let at=interruption.clock-log[2].clock-interruption.step;
      check(at>=0&&at<rows[interruption.i].n&&(!t.catch||at===t.catch.steps),'presentation offset');`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|hideEye|handsOut|lightOut|feedAgain)\(/.test(s));
  return s;
}
// R560 local-only transport. Keep an observations-only receipt as
// well as the full record with hashes for the separate lossless eyes.
export async function capture(plan,out,build){
  const {mode}=plan;
  eq(plan.mode,mode);
  const {query,commands,seed}=plan,code=observer(plan);
  assert(!build.summary.copy);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space((16+(mode==='walk'?14:8))*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Patrol',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  // Repeated views within this single new session can share storage,
  // never data from another recording. Require byte equality first.
  const stored=new Map();
  const save=(p,b)=>{
    const name=join(out,p),key=sha(b);
    if(p.endsWith('.webp')&&stored.has(key)){
      const original=stored.get(key);assert(read(original).equals(b));linkSync(original,name);return;
    }
    space(b.length);writeFileSync(name,b,{flag:'wx'});stored.set(key,name);
  };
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
      await page.addInitScript(watch);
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

export function saved(dir,plan){
  const {mode}=plan;
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  assert(v.card.includes('SwiftShader'));eq(v.version,'159.0.8154.6');
  eq([v.summary.game,v.summary.tree,v.script],[joined,tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
export async function prior(path){
  const item=last(path,(await earlier()).press),{v}=item;
  eq([item.visit,v.log.length,v.log[915].game.steps,v.final.result],[referenceVisit,921,from,null]);
  eq(hash(v.log.slice(0,916).map(r=>r.controls)),tape);
  eq(v.log.slice(916).map(r=>r.controls.left.buttons[4]),[1,0,0,1,0]);
  return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,path,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(mode==='plan'?!path&&!dir:order.includes(mode)&&path&&dir);
  const all=await schedules();
  for(const m of mode==='plan'?order:[mode]){
    const p=all[m],s=observer(p);
    new Function('return '+s);
    console.log('Armour path',m,J({commands:p.commands,program:sha(s),rows:p.rows.length,
      end:p.timeline.at(-1).k,marks:p.payload.marks,omit:repeated(p).length,watch:sha(watch.toString())}));
  }
  if(dir){
    const p=all[mode],old=await prior(path),build=await candidate();
    network(old.v,build);
    eq(old.v.log.slice(0,916).map(r=>r.controls),p.rows.slice(0,916));
    await capture(p,dir,build);
    const r=saved(dir,p);console.log('Armour visit',mode,r.visit,r.observations);
  }
}
