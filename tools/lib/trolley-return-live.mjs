// R608. The return to Security on the same running copy of the museum.
// node tools/lib/trolley-return-live.mjs plan | MODE LATER NEW_DIR
// Input-only. The photograph controls never steer the guard or enemies.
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
import {schedules as earlier,saved as last,repeated as oldSkip,observer as previous} from './trolley-outage-live.mjs';
import {back,exit,from,tape} from './trolley-return.mjs';
import {modes,controls,depthPair} from './trolley-return-check.mjs';
import {tape as nextTape,from as nextStep} from './trolley-third.mjs';

const eq=assert.deepStrictEqual,J=JSON.stringify;
export const order=['press','short','run','walk','sneak'];
export const referenceVisit='5e17ca1140e077d5ffb6144917fde7be161806069e7a5371b24f33c88be7dddc';
// Contact is a rule event. The screen may be partway into the catch
// when a display interval ends. Never cut a controller packet in two.
export const catches={run:[20716,20716,0,345.25,'idle'],walk:[21631,21645,14,360.5,'travel']};
const eyes={
  press:[20472,21249,21626,21995,22466,23116,23671,24039,24121,24161,24176,24386,24626,24641,24801,24921,24922,24982,25042,25043,25103],
  short:[24039,24121,24161,24176,24386,24626,24641,24801,24921,24922,24982,25042,25043,25103],
  run:[20259,20421,20553,20584,20629,20630,20688,20708,20709,20715],
  walk:[20330,21078,21325,21421,21481,21509,21525,21585],
  sneak:[21626,22466,23671,24039,24121,24241]
};
// An independent suffix. The original 916 packets stay available for
// onward() without turning on the tablet. The same suffix follows both
// depths: X down, up, wait, down to lower, up. Never call feedAgain().
export function readBack(p){
  eq([p.rows.length,p.timeline.at(-1).k,p.timeline.at(-1).label],[916,nextStep,'backEnd']);
  const rows=p.rows.slice(),timeline=p.timeline.slice(),labels={...p.labels},home=rows.at(-1);
  let k=nextStep;
  for(const [n,key,label] of [[1,1,'lift'],[hz,0,'raised'],[hz,0,'read'],[1,1,'lower'],[hz,0,'down']]){
    const r=structuredClone(home);r.n=n;r.left.buttons[4]=key;
    k+=n;timeline.push({i:rows.length,k,label});rows.push(r);labels[label]=k;
  }
  eq([labels.lift,labels.raised,labels.read,labels.lower,labels.down],[24922,24982,25042,25043,25103]);
  return {...p,rows,timeline,labels,commands:hash(rows),opts:{...p.opts,until:k}};
}
export async function schedules(){
  const base=await exit(),plans={};
  eq([base.commands,hash(base.rows),base.rows.length,base.labels.outsideGap],[tape,tape,721,from]);
  for(const mode of order){
    const original=back(base,modes[mode]);controls(original,mode);
    const p=modes[mode].press?readBack(original):original,L=p.labels,marks=[from,...eyes[mode]];
    if(catches[mode]){
      // The sprint catches on a one-step stick press, the walk partway
      // through a long stride. Sample the FIRST packet reaching contact,
      // not the waypoint at the end of that leg.
      const [contact,draw,age]=catches[mode],hit=p.timeline.find(t=>t.k>=contact);
      eq([hit.k,hit.k-contact],[draw,age]);
      assert(marks.at(-1)<contact);
      marks.push(hit.k);
    }
    const q=planFor(mode,p,marks,L.dark,L.waits);
    const liveAt=q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
    eq(liveAt.length,marks.length);
    q.after=[30,36,48,60,72,84,85,120,179,180,240];
    q.original=original;
    Object.assign(q.payload,{after:q.after,liveAt,inspect:[],layers:{}});
    eq([q.query.sound,q.query.xrlight,q.seed,q.rows.slice(0,721),q.timeline.slice(0,721)],
       [0,'right',20,base.rows,base.timeline]);
    plans[mode]=q;
  }
  const {short,press,sneak}=plans;
  eq(press.original.commands,nextTape);
  eq(press.rows.slice(916),short.rows.slice(916));
  eq(press.rows.slice(0,858),sneak.rows.slice(0,858));
  eq(depthPair(short,press).length,55);
  return plans;
}
// R607 authenticated the first 721 packets. The unphotographed part
// of the repeated sneak to the desk is also present in the press run.
// Skip default canvas calls in those repeats only. Do not skip a
// framebuffer draw, controller, VR callback, rule call or photo.
export function repeated(p){
  eq(hash(p.rows.slice(0,721)),tape);
  const ids=p.timeline.filter(t=>t.i>=3&&t.i<720).map(t=>t.i);
  eq(ids.length,717);
  if(p.mode==='short'||p.mode==='sneak'){
    const same=p.timeline.filter(t=>t.i>720&&t.k<p.labels.backAtJob&&!p.payload.liveAt.includes(t.i));
    for(const t of same)ids.push(t.i);
  }
  for(const i of ids)assert(!p.payload.liveAt.includes(i));
  return ids;
}
export function observer(p){
  let s=previous(p);
  function swap(a,b,n=1){eq(s.split(a).length,n+1,a);s=s.replaceAll(a,()=>b);}
  swap('idle=new Set('+J(oldSkip(p))+')','idle=new Set('+J(repeated(p))+')');
  // The witness and the original 64-square lamp rays stay untouched
  // for the 721-packet comparison. Aim the *diagnostics*, not the eyes,
  // at rig 2 (Listener) on the new pictures.
  swap("state.creatures[1].id==='lamp'","state.creatures[2].id==='listener'");
  swap('X.headIn(1,eye,eye)','X.headIn(2,eye,eye)');
  swap('X.leaveOut(1,','X.leaveOut(2,',4);
  swap('r.actors?.[1]?.mode','r.actors?.[2]?.mode');
  swap('const r=structuredClone({i,controls:sample(n),',`const obs=b.steps>=20170&&a.player?G.things():null;
    const r=structuredClone({i,controls:sample(n),
      earRays:a.player&&t.phase!=='title'&&b.steps>=20170?X.headIn(2,64,64)?.map(v=>v.length)??null:null,
      desk:obs?{panel:t.fix?.pieces?.J11,hand:t.fix?.hand,grips:obs.grips.filter(q=>q.code==='J11'),
        signal:obs.tellLight.tells.find(q=>q.code==='J11'),boot:obs.boots.find(q=>q.code==='J11'),
        feed:screen.feed,tablet:t.hands.tabletAt}:null,`);
  assert(s.includes("q=>q.id==='lamp'")&&s.includes('X.headIn(1,64,64)'));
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
  space((16+(mode==='press'?8:mode==='sneak'?3:6))*1024*1024);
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
  const item=last(path,(await earlier()).later);
  eq([item.visit,item.v.log.length,item.v.log.at(-1).game.steps,item.v.final.result],
    [referenceVisit,721,from,null]);
  return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,path,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(mode==='plan'?!path&&!dir:order.includes(mode)&&path&&dir);
  const all=await schedules();
  for(const m of mode==='plan'?order:[mode]){
    const p=all[m],s=observer(p);
    new Function('return '+s);
    console.log('Approach',m,J({original:p.original.commands,commands:p.commands,program:sha(s),
      rows:p.rows.length,end:p.timeline.at(-1).k,marks:p.payload.marks,omit:repeated(p).length}));
  }
  if(dir){
    const p=all[mode],old=await prior(path),build=await candidate();
    network(old.v,build);
    eq(old.v.log.map(r=>r.controls),p.rows.slice(0,721));
    await capture(p,dir,build);
    const r=saved(dir,p);console.log('Recorder recording',mode,r.visit,r.observations);
  }
}
