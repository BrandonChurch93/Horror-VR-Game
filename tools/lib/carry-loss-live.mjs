// R573. Production game, original headset comparison renderer. Only
// simulate a missing XRFrame reading or unplug the physical controller.
// node PATH/carry-loss-live.mjs plan|original|trial GAME [NEW_DIRECTORY]
import {execFileSync as exec} from 'node:child_process';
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
import {compile} from './stride-live.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';

import {query,eye,plan} from './carry-loss-input.mjs';
const eq=assert.deepEqual,seed=query.seed;
export const original='da59d968669581718a0afdad4e5338fae0230054';
export const base='428e9d5219bed58f44537b5c35bec8f5f545357a';
const git=(...args)=>exec('git',args,{encoding:'utf8'}).trimEnd();
export async function candidate(rev){
  assert(/^[0-9a-f]{40}$/.test(rev));
  const tree=git('rev-parse',rev+'^{tree}');
  if(rev===original)eq(tree,'c2ef7c439b681eff3acb262ec8ed6d01796fc295');
  else{
    eq(git('rev-parse',rev+'^'),base);
    eq(git('diff','--name-only',base,rev),'src/xr/hands.js');
    eq(git('rev-parse',rev+':src/xr/hands.js'),'8266c70451a875009d9f937efe3f2fd6bab7209a');
  }
  return packageFor(rev,tree);
}
export async function packageFor(rev,tree){
  const build=await compile(rev,tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  if(rev===original)eq(build.summary.js,'2bbd92a13906e337683c2eeaca80b007e814d33d3e7cce7fd703d9d8759d04b3');
  return {...build,iwer};
}

// Browser observer. Keep the XR controller, body, renderer and rule
// samples distinct. Taking a picture must not step the simulation.
async function visit({rows,labels,photos}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),log=[],beats=[],shots=[];
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  let stop=null,first=null,session=null,loss=null,trace;
  const xyz=p=>[p.x,p.y,p.z],quat=q=>[...xyz(q),q.w];
  const proto=window.XRFrame.prototype,original=proto.getPose;
  proto.getPose=function(space,...args){
    const which=space===L.inputSource.gripSpace?'grip':space===L.inputSource.targetRaySpace?'ray':null;
    if(which&&trace){
      trace[which]++;
      if(loss==='both'||which===loss){trace[which+'Lost']++;return null;}
    }
    const p=original.call(this,space,...args);
    if(which&&trace&&p)trace[which+'At']=xyz(p.transform.position);
    return p;
  };
  function apply(a){
    loss=a.loss?.kind??null;
    trace={ray:0,grip:0,gripLost:0,rayLost:0,gripAt:null,rayAt:null};
    if(L.connected!==(loss!=='pad'))L.connected=loss!=='pad';
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));
    for(const [c,p] of [[L,a.left],[R,a.right]]){
      c.position.set(...p.pos);c.quaternion.set(...p.rot);
      c.updateAxes('thumbstick',...p.axes.slice(2));
      for(const [name,j] of [['trigger',0],['squeeze',1],['thumbstick',3]])c.setButtonValueImmediate(name,p.buttons[j]);
    }
  }
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:quat(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  function controls(n){return {n,head:[...xyz(H.position),...quat(H.quaternion)],left:pad(L),right:pad(R)};}
  function body(s){
    if(!s)return null;
    const b=s.body.state,m=s.body.makers[2];
    return {steps:b.steps,holding:b.holding,hand:b.hand,held:b.held,position:xyz(m),height:m.tall,broken:m.broken,air:m.air};
  }
  G.onSounds((sounds,events,s)=>{
    check(!session||session===s,'session changed');session=s;
    beats.push(structuredClone({body:body(s),sounds,events,rule:s.night.step,t:s.night.t,input:s.inputs.at(-1)}));
  });
  async function photo(row){
    const [pic,probe]=await Promise.all([X.picture('image/png'),X.probe()]);
    for(const q of [probe.state,pic.state])
      check(q.step===row.clock&&q.game.steps===row.game.steps&&q.game.holding===row.game.holding&&
        q.counts.pictures===probe.state.counts.pictures&&q.views===2,'advanced at '+row.label);
    const t=G.things();
    check(JSON.stringify([t.hand,t.makers[2],body(session)])===JSON.stringify([row.carrier,row.item,row.body]),'item drift at '+row.label);
    shots.push({label:row.label,index:row.i,clock:row.clock,step:row.game.steps,
      frames:[{frame:pic.state.counts.pictures,mask:false,rig:pic.state.rig,gl:probe.eyes,url:pic.url}]});
  }
  try{
    check(before.phase==='title'&&!before.night,'not a fresh title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'VR entry');
    for(const [i,a] of rows.entries()){
      apply(a);X.hold(true,a.n||1);
      const t=await X.after(a.n),h=t.hands,b=t.game,night=G.night(),label=labels[i]??null;
      const things=night.player?G.things():null;
      const row=structuredClone({i,label,loss,connected:L.connected,trace,controls:controls(a.n),
        clock:t.step,phase:t.phase,source:t.source,views:t.views,present:t.presenting,seen:t.seen.now,
        light:t.settings.light,tier:t.tier,game:b,rig:t.rig,head:t.head,room:night.player?.room,
        intent:t.intent,asked:t.asked,wish:t.wish,thrown:t.thrown,swing:t.swing,
        body:body(session),item:things?.makers[2],carrier:things?.hand,
        grip:h.inRig.left,left:h.left,shown:h.leftShown,top:h.heldAt,canTake:h.canTake,near:h.near,
        buzz:h.buzz,gloves:h.drawn,torch:t.torch,prompt:t.words.promptLines});
      log.push(row);
      check(t.presenting&&t.views===2&&t.tier==='quest'&&t.settings.light==='right','headset at '+i);
      if(i===2)first=night;
      if(i>=3)check(row.item?.code==='N3'&&t.phase==='night'&&b.phase==='free','interruption at '+i);
      if(label)console.log('Carry XR',label,b.steps,row.room,b.holding,row.shown,row.loss,
        row.carrier?.at.map(x=>x.toFixed(4)).join(' '),t.swing.speed.toFixed(4),t.thrown?.speed);
      if(photos.includes(label))await photo(row);
    }
  }catch(e){
    stop={reason:String(e),index:log.length,step:X.state().game.steps};
    console.log('Carry XR STOP',JSON.stringify(stop));
  }finally{proto.getPose=original;}
  return {before,first,log,beats,shots,stop,final:G.night()};
}
const carryTape='0696b7309215e02fa54ecd612e7bd7b98501da32853bbdd58788811c79eb2681';
export function observer(p,tape=carryTape){
  eq(hash(p.rows),tape);
  const code='('+visit.toString()+')('+JSON.stringify(p)+')';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry)\(/.test(code));
  new Function('return '+code);
  return code;
}
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
export async function capture(mode,out,build,p=plan(),tape=carryTape){
  const {commands}=p,code=observer(p,tape);
  eq(commands,hash(p.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrCarry[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrCarry slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Carry',mode,JSON.stringify(summary),commands,sha(code));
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
      page.on('console',m=>{if(m.text().startsWith('Carry XR'))console.log(m.text());});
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
    console.log('Observed',sha(plain),data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
    eq([data.stop,data.final.phase],[null,'night']);
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,rev,p=plan(),tape=carryTape){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [rev===original?'original':'trial',query,driver,eye,sha(observer(p,tape)),p.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[rev,git('rev-parse',rev+'^{tree}'),v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan:p,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,rev,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  assert(['plan','original','trial'].includes(op));
  const p=plan(),code=observer(p),b=await candidate(rev);
  if(op==='plan'){
    eq(dir,undefined);b.site.clean();
    console.log(JSON.stringify({build:b.summary,packets:p.rows.length,commands:p.commands,observer:sha(code),save:p.photos}));
  }else{
    eq(op,rev===original?'original':'trial');assert(dir);await capture(op,dir,b);
  }
}
