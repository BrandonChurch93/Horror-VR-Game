// R624. Two moving opponents in the Service corridor. These are
// independent title starts with recorded controllers, never placements.
// node tools/lib/between-live.mjs plan
// node tools/lib/between-live.mjs record west out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,writeFileSync,mkdirSync,linkSync} from 'node:fs';
import {resolve,dirname,join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {samples,neighbours,trolleyAt} from './between-two.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {planFor} from './passage-live.mjs';
import {build,game,manifest} from './trolley-right-live.mjs';
import {observer} from './trolley-pass-live.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz,rules} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
const eq=assert.deepStrictEqual,j=JSON.stringify;
export const visits=['west','late','dark','shoulder','early','edge','shelter','open',
  'four','five','four-open','five-open'];
export const enemy=['statue','lamp','listener'];
export function inputs(mode){
  assert(visits.includes(mode));
  if(mode==='open'){
    const p=trolleyAt(0,false);
    return {...markPackets(p,samples('early').marks),original:p.commands,grip:false,contact:null};
  }
  if(/^(four|five)/.test(mode))return neighbours(mode.startsWith('four')?4:5,!mode.endsWith('-open'));
  return samples(mode);
}

export function schedule(mode){
  const p=inputs(mode);
  return compose(mode,p,p.contact===null?null:mode==='late'||p.opts.hide?'listener':'lamp');
}
// A continuation supplies its own recorded input plan and expected
// interruption. Keep the twelve R624 schedules and their pins unchanged.
export function compose(mode,p,who){
  const L=p.labels;
  const plan=planFor(mode,p,p.marks,L.dark,L.waits),{timeline,rows,commands,payload}=plan;
  const idle=waitIndices(plan),liveAt=timeline.filter(t=>p.marks.includes(t.k)).map(q=>q.i);
  eq([p.seed,p.cover,p.hand,p.query.xrlight,hz,L.dark,L.waits],[425,'H9','left','right',60,2,15000]);
  eq(idle,Array.from({length:249},(_,i)=>i+5));
  eq(liveAt.map(i=>timeline[i].k),p.marks);
  if(p.contact!==null)eq(p.marks.slice(-2),[p.contact-1,p.contact]);
  if(mode==='early'||mode==='open'){
    eq(L.inside,16926);
    assert(!timeline.some(q=>q.k===16921));
  }
  const c=rules.stage.catch,turn=Math.round(hz*c.turn),black=Math.round(hz*(c.turn+c.face));
  const title=black+Math.round(hz*c.black);
  eq([turn,black,title],[12,84,180]);
  eq(who===null,p.contact===null);
  // Read each step of the initial turn even when the threat starts behind.
  // The player does not turn here: it is the game's own catch presentation.
  const after=who?[...Array.from({length:turn},(_,i)=>i+1),18,24,36,72,
    black,black+1,120,title-1,title,title+hz]:[];
  Object.assign(payload,{liveAt,after,inspect:[],layers:{}});
  // Suppress only unsampled default-framebuffer draws. NOT the game,
  // the headset's frame callbacks, offscreen passes, controls or rules.
  const omit=timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  assert(idle.every(i=>omit.includes(i)));
  let code=observer(plan);
  function swap(a,b){
    eq(code.split(a).length,2,a.slice(0,70));
    code=code.replace(a,()=>b);
  }
  swap('idle=new Set('+j(idle)+')','idle=new Set('+j(omit)+')');
  swap("check(state.creatures[1].id==='lamp','wrong actor');",
    "check(state.creatures[1].id==='lamp'&&state.creatures[2].id==='listener','wrong actors');");
  swap('s.head=X.headIn(1,eye,eye)?.map(ranges)??null;',
    's.head=[1,2].map(k=>X.headIn(k,eye,eye)?.map(ranges)??null);s.parts=[];');
  swap('let omitted=false;',`let omitted=0;
    function restore(){
      if(!omitted)return;
      const k=omitted;omitted=0;
      check(X.leaveOut(k,false)===s.parts[k-1],'restore count');
    }`);
  swap('for(const mask of compare?[false,true,false]:[false]){',
    'for(const mask of compare?[0,1,2,0]:[0]){');
  swap(`if(omitted!==mask){
          const parts=X.leaveOut(1,mask);omitted=mask;
          s.parts??=parts;check(parts>0&&parts===s.parts,'mesh count changed');
        }`,`restore();
        if(mask){
          omitted=mask;
          const count=X.leaveOut(mask,true);check(count>0,'no rig parts');
          s.parts.push(count);
        }`);
  swap('}finally{if(omitted)X.leaveOut(1,false);}',`}finally{restore();}
    check(s.frames[0].url===s.frames.at(-1).url,'failed restoration '+label);`);
  // Send only one copy of repeated PNG data. This occurs AFTER comparing
  // the original picture, both mask draws and the restored normal picture.
  swap('return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night()};',
    `for(const s of shots)for(const f of s.frames.slice(1))if(f.url===s.frames[0].url)f.url=null;
    return {device:H.name,before,first,log,beats,shots,interruption,stop,final:G.night()};`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  new Function('return '+code);
  eq(commands,hash(rows));
  return {...plan,source:p,who,after,omit,code};
}

// R615 transport with either pursuer allowed, checked against the
// corresponding independent tape. Each recording owns its full receipt.
export async function record(out,p,b){
  return recordPinned(out,p,b,{game,manifest});
}
export async function recordPinned(out,p,b,{game,manifest}){
  const {mode,code,commands,query,seed,payload:{eye}}=p,{files,site,summary,iwer}=b;
  eq([summary.game,summary.manifest,sha(iwer),eye],[game,manifest,driver,640]);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(16*1024*1024);mkdirSync(out);
  const stored=new Map();
  const save=(name,buf)=>{
    eq(basename(name),name);
    const dest=join(out,name),key=sha(buf),prev=stored.get(key);
    if(prev){assert(read(prev).equals(buf));linkSync(prev,dest);return;}
    space(buf.length);writeFileSync(dest,buf,{flag:'wx'});stored.set(key,dest);
  };
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  console.log('Package',j(summary),'program',sha(code),'controls',commands);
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
      // R627 uses Three's scene events to read the real font canvas and
      // lens matrices. Older programs keep their original page and receipt.
      if(p.observeScene)await page.addInitScript({content:p.observeScene});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]),version=browser.version();
    await browser.close();browser=null;
    const v={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),errors,failed,blocked,requests:srv.requests,...data};
    if(p.observeScene)v.sceneReader=sha(p.observeScene);
    const plain=packed(strip(v));
    console.log('Recorded',mode,v.log.length,'packets',v.beats.length,'callbacks',sha(plain),v.stop,errors,failed,blocked);
    // network() also verifies every requested path and byte hash. Only
    // the N16, N17, and N15 assets change the established package counts.
    const glove=files.has('props/gauntlet.glb'),shield=files.has('props/shield.glb');
    const rack=files.has('props/rack.glb');
    if(rack)assert(shield);
    if(shield)assert(glove);
    const extra=Number(glove)+Number(shield)+Number(rack);
    eq(network(v,b),{requests:123+extra,distinct:122+extra});
    eq([v.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(v.interruption?.result?.caughtBy??null,p.who);
    for(const s of v.shots){
      for(const f of s.frames.slice(1))if(f.url===null)f.url=s.frames[0].url;
      await store(s,save,eye);
    }
    assert(plain.equals(packed(strip(v))));
    const bytes=packed(v);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',mode,sha(bytes),v.shots.length,'stereo samples');
  }finally{await browser?.close();await srv.close();}
}
export function load(dir,mode){
  return readPinned(dir,schedule(mode),{game,manifest});
}
export function readPinned(dir,p,{game,manifest}){
  const {mode}=p;
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),v=JSON.parse(gunzipSync(bytes)),plain=packed(strip(v));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,p.query,driver,640,sha(p.code),p.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.manifest,v.script],[game,manifest,v.summary.js]);
  eq(v.sceneReader,p.observeScene?sha(p.observeScene):undefined);
  assert(bytes.equals(packed(v)));
  return {v,p,dir,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    assert(!mode&&!dir);
    for(const key of visits){
      const p=schedule(key);
      console.log(key,p.rows.length,p.commands,sha(p.code),p.omit.length,p.payload.marks.join(','),p.who,p.after.length);
    }
  }else{
    eq(op,'record');assert(dir);
    await record(dir,schedule(mode),await build());load(dir,mode);
  }
}
