// R569. Two original R565 controller sequences, now observed on the
// proposed bronze material. See FLOWS. Keep the R567 originals unchanged.
// Run from the staged checkout. NEW must sit beside our previous controls.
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
export const trial={game:'3bc25876a95935b7efcc60a95adbd024a98e56c5',tree:'123669635eb2041f5142fa90d09e8f6aa3289888'};
export function itinerary(mode){
  const p=prior(mode),{payload:q}=p;
  eq(p.turn,mode);
  const marks=mode==='center'?[878,880,1004,1010,1011,1016,1017]:[1010,1011];
  // 1004 checks Camera 1 at the recorder; 878 is earlier than the cue run.
  q.photos=Object.fromEntries(marks.map(i=>[i,({878:'approach',880:'beam-on'})[i]??q.photos[i]]));
  assert(Object.values(q.photos).every(Boolean));
  q.compare=Object.values(q.photos).filter(v=>v!=='restored');
  if(mode==='fixed')q.compare.push('lunge','impact');
  q.allow=[...new Set([0,1,2,...marks.flatMap(i=>[i-1,i])])].sort((a,b)=>a-b);
  q.tail=q.tail.map(([n,name])=>[n,['lunge','impact','black','report','dawn-words'].includes(name)?name:'']);
  return p;
}
// Do not touch the simulation. Redraw only, with the same two switches
// the unmodified R566 observer used at input 880. Restore even on failure.
async function beam(){
  for(const dim of [true,false]){
    const q={index:s.index,label:dim?'dark-lobby':'relit-lobby',clock:s.clock,step:s.step,frames:[]};
    shots.push(q);
    for(const mask of dim?[false,true,false]:[false]){
      let parts=0;
      try{
        if(mask)parts=X.leaveOut(0,true);
        if(dim)check(X.lightOut(true),'light');
        begin(false);
        const [u,v]=await Promise.all([X.picture('image/png'),X.probe()]);
        check(u.state.torch.on===!dim&&u.state.game.torch&&u.state.game.steps===r.game.steps,'beam switch');
        check(JSON.stringify(state)===JSON.stringify(G.night()),'beam moved night');
        const z=shotFrame(u,v,r,mask,false);
        z.omit={words:false,hands:false,dim,parts,n:0,prior:null};
        q.frames.push(z);
      }finally{
        if(dim)check(!X.lightOut(false),'beam restore');
        if(mask)check(X.leaveOut(0,false)===parts&&s.parts===parts&&parts>0,'actor restore');
      }
    }
  }
}
export function observer(p){
  const code=original(p);
  if(p.turn==='fixed')return code;
  const point="check(JSON.stringify(state)===JSON.stringify(G.night()),'night moved during '+label);";
  eq(code.split(point).length,2);
  const insert='if(r.i===880)await ('+beam.toString()+')();\n    ';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|after|carry)\(/.test(insert));
  return code.replace(point,()=>insert+point);
}
export async function candidate(){
  const build=await compile(trial.game,trial.tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  return {...build,iwer};
}
// Allows the lead's checker outside an isolated checkout. Only the
// working directory supplies game files. Evidence stays beside the tool.
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPane[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPane slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Pane',mode,JSON.stringify(summary),commands,sha(code));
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
    eq([script,info.commit,info.seed],[summary.js,trial.game.slice(0,7),seed]);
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
    eq(data.final.result.win,mode==='center');
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,mode){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[trial.game,trial.tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(mode==='plan'){
    eq(dir,undefined);
    const b=await candidate();b.site.clean();console.log('Build',JSON.stringify(b.summary));
    for(const mode of ['center','fixed']){
      const p=itinerary(mode),code=observer(p);
      new Function('return '+code); // check the page program syntax; no browser here
      eq(hash(p.payload.rows),p.commands);
      eq(p.rows,prior(mode).rows);
      console.log(mode,p.commands,sha(code),Object.values(p.payload.photos).length,'marked inputs');
    }
  }else{
    assert(dir);await capture(mode,dir,await candidate());
  }
}
