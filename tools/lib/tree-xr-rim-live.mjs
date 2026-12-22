// R570. Same production game, masked XR grip readouts only. Bring
// back the tracked grip with its squeeze still held, then take it anew.
// node PATH/tree-xr-rim-live.mjs plan|original|trial REV [NEW]
import {execFileSync as exec} from 'node:child_process';
import {route} from './tree-xr-rim.mjs';
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';
import {compile} from './stride-live.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observer as withGaps} from './tree-xr-gap-live.mjs';

const eq=assert.deepEqual;
export const original='508d5ce01f6937d57ec4cc018c102684fd459fd2';
export const base='8c4bb555f1cdf622a5d186bf8fe718124b566bfa';
const git=(...args)=>exec('git',args,{encoding:'utf8'}).trimEnd();

export function itinerary(){
  const p=route('left','resume'),{marks,rows}=p;
  const pictures=['ready-hand','missing-at-take','back-closed','take-rim','half-turn-wheel','missing-midway',
    'tracked-closed','grip-again','end-turn','after-wheel'];
  const photos=Object.fromEntries(pictures.map(id=>[marks[id],id]));
  eq(Object.values(photos),pictures);
  const allow=[...new Set([0,1,2,...pictures.flatMap(k=>[marks[k]-1,marks[k]])])].sort((a,b)=>a-b);
  const losses=rows.flatMap((a,i)=>a.loss?[i]:[]);
  eq(losses,[marks['missing-at-take'],marks['missing-midway']]);
  for(const i of losses){
    const {loss,...q}=rows[i];eq(q,rows[i+1]);
    eq([loss,q.n,q.left.buttons[1]], [{side:'left',kind:'grip'},15,1]);
    const open=structuredClone(q);open.n=1;open.left.buttons[1]=0;
    eq(open,rows[i+2]);
  }
  return {...p,payload:{rows,photos,allow,compare:[],age:0,tail:[],eye,seed}};
}

// The stop is AFTER the first job, not the end of the night. Use the
// same XRFrame.getPose interception as on the recorder. No sim edits.
export function observer(p){
  let code=withGaps(p);
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once("check(interruption?.phase==='dawn'&&interruption.i===rows.length-1,'different ending');",
    "check(!interruption&&log.length===rows.length,'route interrupted');");
  once("check(t.phase==='title','no title after dawn');",
    "check(t.phase==='night'&&t.game.tablet,'no readout after wheel');");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(code));
  new Function('return '+code);
  return code;
}
export async function candidate(rev){
  assert(/^[0-9a-f]{40}$/.test(rev));
  const tree=git('rev-parse',rev+'^{tree}');
  if(rev===original)eq(tree,'8639b9a9b8f15292461db859f72612a54bfea920');
  else{
    eq(git('rev-parse',rev+'^'),base);
    eq(git('diff','--name-only',base,rev),'src/xr/fix.js');
    eq(git('rev-parse',rev+':src/xr/fix.js'),'644cd9e468ac7f7e9f9d0211805e0900c816edef');
  }
  const build=await compile(rev,tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  if(rev===original)eq(build.summary.js,'6275ea11c91b126e6e9f8169c159f26fe00b301d7af436f5fe1591d4120cf4d4');
  return {...build,iwer};
}
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrWheel[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrWheel slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Valve',mode,JSON.stringify(summary),commands,sha(code));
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
      page.on('console',m=>{if(m.text().startsWith('Dawn XR'))console.log(m.text());});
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
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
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
    eq([data.interruption,data.stop,data.final.phase],[null,null,'night']);
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,rev){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary();
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    ['resume',plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[rev,git('rev-parse',rev+'^{tree}'),v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,rev,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['plan','original','trial'].includes(op));
  const p=itinerary(),code=observer(p),b=await candidate(rev);
  if(op==='plan'){
    eq(dir,undefined);b.site.clean();
    console.log(JSON.stringify({build:b.summary,packets:p.rows.length,commands:p.commands,observer:sha(code),save:p.payload.photos}));
  }else{
    eq(op,rev===original?'original':'trial');assert(dir);await capture('resume',dir,b);
  }
}
