// R607. H7, seed 20, four uninterrupted sessions. Only real button
// presses after the previous 501 packets. One time step can be part of
// a much longer display interval: do not add a picture by splitting it.
// node tools/lib/trolley-outage-live.mjs plan | MODE GAP NEW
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
import {waitIndices} from './court-xr-live.mjs';
import {observer as previous} from './trolley-pass-live.mjs';
import {plan as previousGap} from './trolley-gap.mjs';
import {saved as gapRecording} from './trolley-stride-live.mjs';
import {cover,visit} from './trolley-cover.mjs';
import {tape,from} from './trolley-next.mjs';
import {delayed,withoutX} from './trolley-next-check.mjs';

const eq=assert.deepStrictEqual,J=JSON.stringify;
export const modes=['now','nowOff','later','laterOff'];
const ids=[
 'eb04f48914ea4f96db05ffd8294775f2090e0d36ca6dc7cdde1a8c9675c06f1f',
 'eff774592958fba2831ee84418836bbb38dc25bb3659a93fc7b7493b473fd529',
 'c2da41ed8e1325dc8c261ff7ab2c3c66784d817fe2f920de499c2dd07a859e5d',
 'c82e1f21a76f3bdd61c547c28b28ceb2732829b051c081e1ad91280eb251cc64'
];
// Each number names a display that already exists on that tape, not a
// requested pose or an instruction to stop the game at the event.
const eyes={
  now:[11669,11729,11789,11849,11909,12149,15749,15809,15869,15929,15960,15961,16021],
  nowOff:[15929,15960,15961,16021,16080,16081,16141,16201,16921,17101,18961,19021,19955,19980,19985,20030,20170],
  later:[15929,15989,16049,16229,16829,16889,16949,17189,17249,17789,18809,18989,19049,19109,
    19770,19771,19831,19890,19891,19920,19950,19955,19975,19980,19985,20025,20030,20050,20170],
  laterOff:[15989,19770,19771,19831,19890,19891,19920,19955,19980,20030,20170]
};
export async function schedules(){
  const base=cover(await visit()),plans={};
  eq([base.commands,hash(base.rows),base.rows.length,base.labels.stayedGap],[tape,tape,501,from]);
  const a=delayed(base,'now'),b=delayed(base);
  for(const [i,p] of [a,withoutX(a),b,withoutX(b)].entries()){
    const mode=modes[i],marks=[from,...eyes[mode]],L=p.labels;
    eq([p.commands,p.seed,p.rows.length,p.timeline.at(-1).k],[ids[i],20,i<2?720:721,20170]);
    eq(p.rows.slice(0,501),base.rows);eq(p.timeline.slice(0,501),base.timeline);
    const q=planFor(mode,p,marks,L.dark,L.waits);
    const liveAt=q.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
    eq(liveAt.length,marks.length);
    q.after=[48,54,60,72,84,85,120,179,180,240];
    Object.assign(q.payload,{after:q.after,liveAt,inspect:[],layers:{}});
    eq(q.query.sound,0);eq(q.query.xrlight,'right');
    plans[mode]=q;
  }
  return plans;
}

// No canvas writes for the recorded prefix or unsaved, full-second
// neutral waits only. All XR calls, camera work, player updates, cues,
// patrol and guard clocks still run. Every press and grip is drawn.
export function repeated(p){
  eq(hash(p.rows.slice(0,501)),tape);
  const neutral={...p.rows[500],n:hz},stop=p.labels.heldGap;
  for(const hand of ['left','right'])assert(![...neutral[hand].buttons,...neutral[hand].axes].some(Boolean));
  const omit=p.timeline.filter(({i,k,label})=>i>=3&&(i<500||
    (i>500&&k<stop&&!label&&p.rows[i].n===hz&&!p.payload.marks.includes(k))));
  for(const {i,k} of omit){
    assert(!p.payload.marks.includes(k));
    if(i>500)eq(p.rows[i],neutral,'nonneutral wait '+k);
  }
  return omit.map(r=>r.i);
}
export function observer(p){
  let s=previous(p);
  const swap=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  swap('idle=new Set('+J(waitIndices(p))+')','idle=new Set('+J(repeated(p))+')');
  swap('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
    recorder:{job:n.jobs.find(j=>j.code==='J11'),out:n.F.nocam},
    breaker:{job:n.jobs.find(j=>j.code==='J1'),fixing:n.P.fixing,exiting:n.P.exiting,dark:n.F.dark},`);
  swap('boardState:t.tablet,',`boardState:t.tablet,
    camerasOut:a.effects?.camerasOut,
    breaker:{panel:t.fix?.pieces?.J1,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J1'):[],
      dark:a.effects?.dark,clock:a.clock},`);
  swap('tabletState:screen.tablet,',`tabletState:screen.tablet,
    page:screen.tablet?{words:screen.tabletWords,tiles:screen.tabletTiles,face:screen.tabletFace,
      feed:screen.feed,onGlove:t.hands.tabletOnHand}:null,`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|hideEye|handsOut|lightOut)\(/.test(s));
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
  space((16+(mode==='later'?9:mode==='now'?10:6))*1024*1024);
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
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,gap,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(mode==='plan'?!gap&&!dir:modes.includes(mode)&&gap&&dir);
  const plans=await schedules();
  for(const key of modes){
    const p=plans[key],code=observer(p);
    assert(code.includes("c===L?'x-button':'a-button'")&&code.includes('words:screen.tabletWords'));
    new Function('return '+code);
    console.log('H7 plan',key,JSON.stringify({commands:p.commands,program:sha(code),packets:p.rows.length,
      end:p.timeline.at(-1).k,marks:p.payload.marks,omit:repeated(p).length}));
  }
  if(dir){
    const p=plans[mode],old=gapRecording(gap,await previousGap()),build=await candidate();
    network(old.v,build);
    eq(old.v.log.map(r=>r.controls),p.rows.slice(0,501));
    eq([old.v.final.result,old.v.log.at(-1).game.steps,old.v.log.at(-1).player.hidden],[null,from,'H7']);
    await capture(p,dir,build);
    const r=saved(dir,p);console.log('Outage recording',mode,r.visit,r.observations);
  }
}
