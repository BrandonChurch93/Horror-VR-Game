// R615 · Left flashlight, physical right grip. Local, from the title on
// each visit. Do not edit the sealed R603 observer or the R614 rehearsal.
// node tools/lib/trolley-right-live.mjs plan
// node tools/lib/trolley-right-live.mjs record early-retry out/work/NEW
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,dirname,join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {plans} from './trolley-right.mjs';
import {itinerary,observer} from './trolley-pass-live.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {compile} from './service-build.mjs';
const eq=assert.deepStrictEqual,j=JSON.stringify;
export const game='9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1';
export const manifest='b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536';
export const visits=['early-retry','late-retry','early-clean','late-clean','early-held','late-held'];
export async function build(){
  const b=await compile(process.cwd(),game);
  eq(b.summary.manifest,manifest);
  return b;
}
export function schedule(mode){
  assert(visits.includes(mode));const [timing,gesture]=mode.split('-');
  const late=timing==='late',held=gesture==='held',retry=gesture==='retry';
  const {a,list}=plans()[+late],p=list.find(q=>q.mode===gesture);
  const original=itinerary(late?'caught':'pass');
  eq([a.rows,a.timeline,a.query],[original.rows,original.timeline,original.query]);
  eq(p.timeline,a.timeline);
  const {take:t,stand,inside,end}=p.labels;
  eq([p.seed,p.cover,p.hand,p.query.xrlight,p.opts.leave,hz,inside,end],
    [20,'H9','right','left',late?3420:3300,60,t+86,6015]);
  const rows=p.rows.slice(0,held?p.timeline.find(q=>q.k===t+2).i+1:p.rows.length);
  const timeline=p.timeline.slice(0,rows.length);
  const hands=retry?[t-11,t-6,t-1,t,t+2]:held?[t-1,t,t+2]:[t-1,t];
  const marks=held?hands:retry?
    [stand,t-32,...hands,t+9,...(late?[4966,4981,4995,4998,5015,5025,5026]:
    [4875,4878,4895,5116,5131,5146,5178,5238,5298,end])]:
    [...hands,inside,...(late?[5015,5026]:[5131,5178,end])];
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(q=>q.i);
  eq(liveAt.map(i=>timeline[i].k),marks);
  assert(!timeline.some(q=>q.k===t+84)); // no extra display on hidden rule
  const after=late&&!held?(retry?original.after:[12,36,85,120,179,180,240]):[];
  const payload={...original.payload,rows,marks,after,liveAt,inspect:[],hands};
  const idle=waitIndices(original);
  // No changes to controller packets or offscreen work. Only skip
  // unphotographed canvas draws, as in the previous locker tests. On
  // the two main visits the only skipped packets are static office waits.
  const omit=retry?idle:timeline.filter(({i,k})=>i>=5&&!liveAt.includes(i)&&
    (k<t-11||k>t+2)).map(q=>q.i);
  eq(omit.filter(i=>liveAt.includes(i)),[]);
  let code=observer(original);
  const swap=(a,b)=>{eq(code.split(a).length,2,a.slice(0,80));code=code.replace(a,()=>b);};
  swap(j(original.payload),j(payload));
  swap('idle=new Set('+j(idle)+')','idle=new Set('+j(omit)+')');
  swap('r.light==="right"','r.light==="left"');
  swap('liveAt,inspect,layers','liveAt,inspect,layers,hands');
  // At contact, measure the hands separately from the Lamplighter.
  // The final unmasked exposure must restore the entire stereo buffer.
  swap('let omitted=false;','let omitted=false,bare=false;');
  swap('for(const mask of compare?[false,true,false]:[false]){',
    "for(const mask of hands.includes(s.step)?[false,true,'hands',false]:compare?[false,true,false]:[false]){");
  swap('if(omitted!==mask){','if(omitted!==(mask===true)){');
  swap('const parts=X.leaveOut(1,mask);omitted=mask;','const parts=X.leaveOut(1,mask===true);omitted=mask===true;');
  swap("check(!r.draws.omit&&r.draws.canvas>0,'photo during idle');",
    "if(bare!==(mask==='hands')){bare=!bare;const n=X.handsOut(bare);s.handParts??=n;check(n>0&&n===s.handParts,'glove parts');}"+
    "check(!r.draws.omit&&r.draws.canvas>0,'photo during idle');");
  swap('}finally{if(omitted)X.leaveOut(1,false);}',
    "}finally{if(omitted)X.leaveOut(1,false);if(bare)X.handsOut(false);}"+
    "check(s.frames[0].url===s.frames.at(-1).url,'failed restoration '+label);");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|feedAgain)\(/.test(code));
  new Function('return '+code);
  const commands=hash(rows);
  if(!held)eq(commands,p.commands);else eq(timeline.at(-1).k,t+2);
  return {...p,source:p,mode,late,held,retry,rows,timeline,payload,after,omit,commands,code};
}

// Keep the original transport isolated: its success condition is a
// night without an interruption, which would reject both late entries.
export async function record(out,p,b){
  const {mode,code,commands,query,seed,payload:{eye}}=p,{files,site,summary,iwer}=b;
  eq([summary.game,summary.manifest,sha(iwer),eye],[game,manifest,driver,640]);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(16*1024*1024);mkdirSync(out);
  const save=(name,buf)=>{
    eq(basename(name),name);space(buf.length);writeFileSync(join(out,name),buf,{flag:'wx'});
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
    const plain=packed(strip(v));save('observations.json.gz',plain);
    console.log('Recorded',mode,v.log.length,'packets',v.beats.length,'callbacks',sha(plain),v.stop,errors,failed,blocked);
    eq(network(v,b),{requests:123,distinct:122});
    eq([v.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(v.interruption?.result?.caughtBy??null,p.late&&!p.held?'lamp':null);
    for(const s of v.shots)await store(s,save,eye);
    const bytes=packed(v);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',mode,sha(bytes),v.shots.length,'stereo samples');
  }finally{await browser?.close();await srv.close();}
}
export function load(dir,mode){
  const p=schedule(mode);
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,p.query,driver,640,sha(p.code),p.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.manifest,v.script],[game,manifest,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,p,dir,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    assert(!mode&&!dir);
    for(const key of visits){
      const p=schedule(key);
      console.log(key,p.rows.length,p.commands,sha(p.code),p.omit.length,p.payload.marks.join(','),p.after.join(','));
    }
  }else{
    eq(op,'record');assert(dir);
    await record(dir,schedule(mode),await build());load(dir,mode);
  }
}
