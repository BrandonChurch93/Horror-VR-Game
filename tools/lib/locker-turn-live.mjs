// R592. Exercise the XR owner's exact one-file revision on two known inputs.
// No shortcuts to a late-night save. Keep the original R591 scene probe, R582
// win observer, both controller tapes, and an independent copy of every sample.
// node tools/lib/locker-turn-live.mjs plan|take|locker ABS_PREFIX GAME TREE
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './sentry-exit-live.mjs';
import {itinerary as near,observer as pursuit} from './locker-pair-live.mjs';
import {itinerary as quiet} from './vigil-xr-route.mjs';
import {observer as hiding} from './vigil-xr-live.mjs';
import {eye,seed,prove} from './locker-dash-route.mjs';

const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const visits=['take','locker'];
export const owner='src/xr/index.js',base='a7b2caaef6d2d357ac29d433841de8391162b521';
export const before='e539e338b0928f7b2881875bc233aeac474e1768',after='2108c3ccec0ea4f31e3d36e2ad2a89ffecb5cd7e';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trimEnd();

export async function build(game,tree){
  assert([game,tree].every(s=>/^[a-f0-9]{40}$/.test(s)));
  eq(git('log','-1','--format=%T %P',game),tree+' '+base);
  eq(git('diff','--name-only',base,game),owner);
  eq(git('rev-parse',base+':'+owner,game+':'+owner),before+'\n'+after);
  eq(git('hash-object',owner),after);
  return candidate({game,tree});
}

export function itinerary(mode){
  assert(visits.includes(mode));
  if(mode==='locker')return quiet(mode);
  const p=near('take'),L=p.labels;
  const marks=[...p.payload.marks,...['halfway','inside-45','inside-60','inside-72','last-cover',
    'look-out-1','look-out-2'].map(k=>L[k])].sort((a,b)=>a-b);
  eq(new Set(marks).size,marks.length);
  const plan={...p,payload:{...p.payload,marks}};
  prove(plan);eq(plan.commands,hash(plan.payload.rows));return plan;
}
const observer=(mode,p)=>mode==='locker'?hiding(p):pursuit(p);

// Read actual world matrices and skin vertices from the Three scene.
// A corner inside the cone is only geometric evidence, not a claim
// about shadows, surface brightness or the player's field of view.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);});
  window.__beamMeter=()=>{
    try{
      const set=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.children.some(x=>x.isSpotLight));
      if(set.length!==1)throw Error('expected one night scene: '+set.length);
      const scene=set[0],root=scene.getObjectByName('night creatures').getObjectByName('statue');
      const mesh=root.getObjectByName('the Statue, one mesh'),lamp=scene.children.find(x=>x.isSpotLight);
      const bones=mesh.skeleton.bones.map(j=>[j.name,j.matrixWorld.toArray()]);
      const pos=lamp.position,axis=lamp.target.position.clone().sub(pos).normalize(),point=pos.clone();
      const attr=mesh.geometry.attributes,counts=bones.map(()=>[0,0]),near=lamp.shadow.camera.near;
      for(let i=0;i<attr.position.count;i++){
        const slot=attr.skinIndex.getX(i),p=mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld).sub(pos);
        const r=p.length();counts[slot][0]++;
        if(r>=near&&r<=lamp.distance&&axis.dot(p)>r*Math.cos(lamp.angle))counts[slot][1]++;
      }
      return {on:lamp.visible,pos:pos.toArray(),aim:lamp.target.position.toArray(),angle:lamp.angle,
        reach:lamp.distance,near,counts,bones,root:root.matrixWorld.toArray(),mesh:mesh.matrixWorld.toArray(),
        shown:root.visible&&mesh.visible};
    }catch(e){return {error:String(e)};}
  };
}

function reader(d,file){
  assert(/^[a-z0-9-]+\.webp$/.test(file));
  const p=join(d,file);eq(realpathSync(p),resolve(p));return read(p);
}
async function capture(mode,prefix,build){
  const out=prefix+'-'+mode,plan=itinerary(mode),{query,commands}=plan,code=observer(mode,plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrLocker[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrLocker slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Delayed turn',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      if(mode==='take')await page.addInitScript(locate);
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
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),meter:mode==='take'?sha(locate.toString()):null,errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}


export function load(prefix,mode){
  const dir=resolve(prefix+'-'+mode),plan=itinerary(mode);
  eq(dirname(dir),work);
  const get=f=>{const path=join(dir,f);eq(realpathSync(path),path);return read(path);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(mode,plan)),plan.commands,[],[],[],null]);
  eq([v.script,v.meter],[v.summary.js,mode==='take'?sha(locate.toString()):null]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {dir,v,plan,part:f=>reader(dir,f),visit:sha(bytes),observations:sha(plain)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,prefix,game,tree,...extra]=process.argv.slice(2);
  eq(extra,[]);eq(dirname(resolve(prefix)),work);assert(['plan',...visits].includes(mode));
  const b=await build(game,tree);
  if(mode==='plan'){
    const plans=visits.map(name=>{
      const p=itinerary(name),code=observer(name,p);
      eq(p.commands,hash(p.payload.rows));assert(typeof new Function('return '+code)==='function');
      return {name,inputs:p.commands,packets:p.rows.length,program:sha(code),marks:p.payload.marks};
    });
    console.log(JSON.stringify({build:b.summary,plans,meter:sha(locate.toString())}));
    b.site.clean();
  }else await capture(mode,prefix,b);
}
