// R571. Same renderer and visit observer as the direct loss test, but
// here the grip disappears ONLY on two samples carrying zero game steps.
// node PATH/tree-xr-split-live.mjs plan|original|trial REV [NEW_DIRECTORY]
import {execFileSync as exec} from 'node:child_process';
import {plan as itinerary} from './tree-xr-split.mjs';
import {observer} from './tree-xr-rim-live.mjs';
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

const eq=assert.deepEqual;
export const original='0d3350d7a002d8086687b072c8b1958b36276cd8';
export const base='577fff6c04f95663571fa31ce4daa97de1956692';
const git=(...args)=>exec('git',args,{encoding:'utf8'}).trimEnd();
export async function candidate(rev){
  assert(/^[0-9a-f]{40}$/.test(rev));
  const tree=git('rev-parse',rev+'^{tree}');
  if(rev===original)eq(tree,'5f647a04031484d97c57bba0dbcc97c9bdaa53fc');
  else{
    eq(git('rev-parse',rev+'^'),base);
    const paths=git('diff','--name-only',base,rev).split('\n');
    assert(paths.includes('src/xr/input.js')&&paths.every(p=>['src/xr/input.js','src/xr/fix.js'].includes(p)));
  }
  const build=await compile(rev,tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  if(rev===original)eq(build.summary.js,'da9d1c4c86c672ea1879f03a6a870dcee272774cd9aad4e4a24098794a384cdd');
  return {...build,iwer};
}
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrSplit[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrSplit slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Split',mode,JSON.stringify(summary),commands,sha(code));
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
    ['displaced',plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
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
    eq(op,rev===original?'original':'trial');assert(dir);await capture('displaced',dir,b);
  }
}
