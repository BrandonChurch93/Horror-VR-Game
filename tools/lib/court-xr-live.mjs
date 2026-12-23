// R576. Real Touch Plus inputs in the compiled game, from the title.
// No scene setup. One recording per browser under an exclusive xrCourt slot.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz,per} from './listener-walk.mjs';
import {scriptFor,packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {joined,compileGame} from './carry-shared-live.mjs';
import {route,eye,seed,modes} from './court-xr-route.mjs';

const eq=assert.deepStrictEqual;
const tree='f9e332d4102893298fee460a1eabf8be7ea01058';
export const visits=[...modes,'early'];
export async function candidate(){
  const b=await compileGame(joined);
  eq([b.summary.tree,b.summary.js,b.summary.manifest],[tree,
    'd9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce',
    '0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2']);
  return b;
}
export function itinerary(mode){
  assert(visits.includes(mode));
  const early=mode==='early',p=early?route('dash',{lead:5}):route(mode);
  const {timeline,labels:L,rows,payload}=p;
  eq([hz,per,L.sound,L.sound-L.ready],[60,15,early?7696:7771,15]);
  eq(timeline.filter(({k})=>payload.marks.includes(k)).map(x=>x.k),payload.marks);
  eq(p.commands,hash(rows));
  return {...p,mode,late:mode==='clatter'||mode==='dash'};
}

// Same canvas-only shortcut as the return from the hollow tree. Keep
// the control (clatter) fully drawn. On the other visits only blank
// the unsaved idle packets BEFORE the look down. Neither the player
// inputs nor the movement and rules clocks are batched differently.
export function waitIndices(p){
  if(p.mode==='clatter')return [];
  const {timeline,labels,rows,payload}=p;
  const list=timeline.filter(t=>t.k>labels.stop&&t.k<labels.patrol);
  assert(list.length);
  for(const {i,k,label} of list){
    eq(label,'');assert(!payload.marks.includes(k));
    const q=rows[i];eq(q.n,hz);eq(q,rows[list[0].i]);
    for(const hand of ['left','right'])assert(![...q[hand].axes,...q[hand].buttons].some(Boolean));
  }
  return list.map(o=>o.i);
}

export function canvasCounter(){
  const gl=document.getElementById('view').getContext('webgl2');
  let bound=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING),draws;
  const begin=omit=>{draws={omit,canvas:0,other:0,skipped:0};};
  begin(false);
  const bind=gl.bindFramebuffer;
  gl.bindFramebuffer=function(target,frame){
    if(target!==gl.READ_FRAMEBUFFER)bound=frame;
    return bind.call(this,target,frame);
  };
  for(const key of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
    const native=gl[key];
    gl[key]=function(...args){
      if(bound==null&&draws.omit){draws.skipped++;return;}
      if(bound==null)draws.canvas++;else draws.other++;
      return native.apply(this,args);
    };
  }
  return {begin,read:()=>({...draws,error:gl.getError()})};
}

// Keep the tree recorder's actual packet readback, both projections,
// leave-out, restore and return to title. Change the seed assertion
// (the game takes the seed from the URL), observe N18 rather than N3.
export function observer(plan){
  let s=scriptFor(plan);
  const once=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  once('first.seed===666','first.seed==='+seed);
  once('o=s.body.makers[2]','o=s.body.makers[17]');
  once('jar:[o.x,o.y,o.z],broken:o.broken,',`bucket:{code:o.code,at:[o.x,o.z],trigger:o.knock,node:o.node,
        until:n.nmDone[o.i],broken:o.broken},open:[n.hideOpen[12],n.hideOpen[13]],
      direct:c.eP,guardNode:n.P.node,`);
  once('jar:a.player?G.things().makers[2]:null,','bucket:a.player?G.things().makers[17]:null,');
  const idle=waitIndices(plan);
  if(idle.length){
    once('const L=H.controllers.left', 'const counter=('+canvasCounter.toString()+')(),idle=new Set('+JSON.stringify(idle)+');\n  const L=H.controllers.left');
    once('X.hold(true,n||1);','counter.begin(idle.has(i));X.hold(true,n||1);');
    once('controls:sample(n),','controls:sample(n),draws:counter.read(),');
    once("const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);",
      "check(!r.draws.omit&&r.draws.canvas>0,'photo during idle');counter.begin(false);\n"+
      "        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);");
    once('mask,url:f.url,','mask,draws:counter.read(),url:f.url,');
  }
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
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrCourt[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrCourt slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Court',mode,JSON.stringify(summary),commands,sha(code));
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
