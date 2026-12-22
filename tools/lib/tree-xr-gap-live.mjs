// R568. An advertised grip pose can vanish while the targeting ray,
// buttons and stick stay live. No injected actions or night-state edits.
// node tools/lib/tree-xr-gap-live.mjs plan|original|trial REV [out/work/NEW]
// REV must be either cue.game or the scoped, direct child of its records.
import {execFileSync as exec} from 'node:child_process';
import {tape} from './tree-xr-gap.mjs';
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
import {itinerary as prior,observer as original} from './tree-xr-dawn-live.mjs';

const eq=assert.deepEqual;
const cue={game:'15b5f9892f469546638dbfee107a8e7b3bfb232f',tree:'da61216661e5c9895714658099bddb367c7096f1'};
const base='904a6509be1e5e98f13bd3224f0dc3a12f0b0ee2';
const git=(...args)=>exec('git',args,{encoding:'utf8'}).trimEnd();
export function itinerary(mode='repair'){
  eq(mode,'repair');
  const p=prior('center'),q=tape(mode),{rows,commands}=q;
  eq([commands,rows.length],['173acb1cedd56e2d5e02aa7e7bd7f9fcff18ab514b531085b163536ca7de3eb4',1110]);
  eq(q.timeline,p.timeline);
  const diff=rows.map((a,i)=>hash(a)===hash(p.rows[i])?null:i).filter(i=>i!==null);
  eq(diff,[963,980,996]);
  for(const i of [963,980]){
    eq(rows[i].loss,{side:'left',kind:'grip'});
    eq(rows[i].left,rows[i-1].left);
    eq(rows[i].right,rows[i-1].right);
    eq(rows[i].n,15);
  }
  eq(rows[996],rows[995]);
  const photos={962:'above',963:'hover',964:'contact',979:'half',980:'missing',981:'back',
    994:'early',995:'remaining',996:'finish',997:'lift',1004:'feed',1016:'turn',1109:'end'};
  const allow=new Set([0,1,2]);for(const k of Object.keys(photos)){allow.add(+k-1);allow.add(+k);}
  const tail=p.payload.tail.map(([i,name])=>[i,name==='report'?name:'']);
  const payload={...p.payload,rows,photos,allow:[...allow].sort((a,b)=>a-b),compare:[],tail};
  return {...q,turn:'center',payload};
}
// Use the same XR frame as the application. Leave every other space
// alone, including the head, both rays, the right grip and both pads.
function interrupt(){
  const proto=window.XRFrame.prototype,originalPose=proto.getPose;
  let missing=false,ask;
  function start(a){
    missing=!!a.loss;ask={gap:missing,grip:0,ray:0,masked:0};
  }
  proto.getPose=function(space,...args){
    if(ask&&space===L.inputSource.gripSpace){
      ask.grip++;
      if(missing){ask.masked++;return null;}
    }
    const value=originalPose.call(this,space,...args);
    if(ask&&space===L.inputSource.targetRaySpace&&value)ask.ray++;
    return value;
  };
  return {start,report:()=>({...ask}),restore:()=>{proto.getPose=originalPose;}};
}
export function observer(p){
  let code=original(p);
  function put(text,replacement){
    eq(code.split(text).length,2,text);code=code.replace(text,()=>replacement);
  }
  const at='function apply(a){';
  put(at,'const gap=('+interrupt.toString()+')();\n  '+at+'gap.start(a);');
  put('log.push(r);',"r.tracking=gap.report();log.push(r);");
  put('}finally{for(const key in native)', '}finally{gap.restore();for(const key in native)');
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(code));
  new Function('return '+code);
  return code;
}
export async function candidate(rev){
  assert(/^[0-9a-f]{40}$/.test(rev));
  const tree=git('rev-parse',rev+'^{tree}');
  if(rev===cue.game)eq(tree,cue.tree);
  else{
    eq(git('rev-parse',rev+'^'),base);
    const files=git('diff','--name-only',base,rev).split('\n');
    assert(files.length&&files.every(f=>/^src\/xr\/(input|fix)\.js$/.test(f)));
  }
  const build=await compile(rev,tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  if(rev===cue.game)eq(build.summary.js,'63a662efd72de057fa8c24ef6bf6cc8034f5f0f4051b2539621a6076fdaf98e6');
  return {...build,iwer};
}
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrBay[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrBay slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Missed grip',mode,JSON.stringify(summary),commands,sha(code));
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
    eq(data.final.result.win,true);
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,rev){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary();
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    ['repair',plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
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
    eq(op,rev===cue.game?'original':'trial');assert(dir);await capture('repair',dir,b);
  }
}
