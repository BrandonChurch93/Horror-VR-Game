// R518. From the title to the Staff handset on a natural phone fault.
// node tools/lib/phone-live.mjs plan
// node tools/lib/phone-live.mjs [--new] record release|pose|absent NEW_DIR
// node tools/lib/phone-live.mjs [--new] evidence release|pose|absent DIR
// No game hooks for placement, repair state, wake order or time.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {compile} from './stride-live.mjs';
import {target as original} from './alarm-reset-target.mjs';
import {route as visitPlan,modes,query,eye} from './phone-route.mjs';
import {readVisit,stereo} from './alarm-evidence.mjs';
import {inventory} from './alarm-samples.mjs';

const eq=assert.deepEqual;
async function play({rows,photos,labels}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],log=[],shots=[];
  const xyz=q=>[q.x,q.y,q.z],rot=q=>[...xyz(q),q.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  const check=(v,n)=>{if(!v)throw Error(n);};
  // A missing pose does not remove the gamepad. A disconnected source
  // must not be replaced with a pad whose button merely reads zero.
  const frame=window.XRFrame.prototype,getPose=frame.getPose;
  let loss=null,masked;
  frame.getPose=function(space,...rest){
    if(loss==='pose'){
      if(space===L.inputSource.gripSpace){masked[0]++;return null;}
      if(space===L.inputSource.targetRaySpace){masked[1]++;return null;}
    }
    return getPose.call(this,space,...rest);
  };
  function apply(a){
    loss=a.loss??null;masked=[0,0];
    if(L.connected!==(loss!=='absent'))L.connected=loss!=='absent';
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));
    for(const [c,r] of [[L,a.left],[R,a.right]]){
      c.position.set(...r.pos);c.quaternion.set(...r.rot);c.updateAxes('thumbstick',...r.axes.slice(2));
      for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4]])
        c.setButtonValueImmediate(key,r.buttons[i]);
    }
  }
  // A rules beat is after the decision, before the next body step.
  G.onSounds((sounds,events,s)=>{
    const n=s.night,b=s.body.state;
    beats.push(structuredClone({t:n.t,rule:n.step,step:b.steps,prev:b.phase,x:b.x,z:b.z,
      input:s.inputs.at(-1),sounds,events,room:s.state().player.room,node:n.P.node,
      fixing:n.P.fixing,fire:n.F.fire,jobs:n.jobs,
      actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees])}));
  });
  let first=null,t,stop=null;
  try{
    check(before.phase==='title'&&before.night===0,'not title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'no XR');
    const session=H.activeSession;
    check(session,'no session');
    for(const [i,a] of rows.entries()){
      const {n}=a,label=labels[i],save=photos.includes(label);
      apply(a);X.hold(true,n||1);
      // Queue both independent screen reads before the input display.
      // Do not ask for a redraw in place of the moving frame.
      const [time,p,f]=await Promise.all([X.after(n),save?X.probe():null,save?X.picture('image/png'):null]);
      t=time;
      const shown=G.screen(),state=G.night(),things=state.player?G.things():null;
      check(H.activeSession===session,'session changed');
      const sources=Array.from(session.inputSources),left=sources.find(q=>q.handedness==='left');
      const pads={loss,masked,connected:L.connected,sources:sources.map(q=>q.handedness).sort(),
        physical:L.inputSource.gamepad.buttons[1].value,reported:left?.gamepad.buttons[1].value??null};
      const r=structuredClone({i,n,label,pads,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R),
        clock:t.step,count:t.counts.pictures,phase:t.phase,nightSteps:t.counts.nightSteps,game:t.game,
        present:t.presenting,views:t.views,light:t.settings.light,source:t.source,seen:t.seen.now,tier:t.tier,
        asked:t.asked,intent:t.intent,wish:t.wish,rig:t.rig,look:t.head,torch:t.torch,pulses:t.way.pulses,
        hand:t.fix.hand,raw:t.hands.inRig.left,gloves:t.hands.drawn,glove:t.hands.gloves,
        panel:t.fix.pieces.J2,grips:things?.grips.filter(q=>q.code==='J2'),
        leaves:things?.leaves,glass:things?.glass,tell:things?.tellLight,
        prompt:t.words.prompt,lines:t.words.promptLines,inside:t.words.prompt?X.promptIn():null,
        tablet:shown.tablet,tabletWords:shown.tabletWords,tabletEyes:t.tablet.eyes,
        tabletOnHand:t.hands.tabletOnHand,said:shown.said,veil:t.veil,state});
      log.push(r);
      if(i===2)first=state;
      if(save){
        const dims=v=>[v.counts.pictures,v.step,v.game.steps,v.phase,v.views,v.words.prompt];
        shots.push({index:i,label,clock:r.clock,step:t.game.steps,frames:[
          {url:f.url,gl:p.eyes,probe:dims(p.state),frame:dims(f.state),unlike:p.unlike}]});
        console.log('Phone XR',label,t.game.steps,state.t,state.player?.room,state.faults?.[0]?.code,
          state.faults?.[0]?.worked,r.panel?.held,r.panel?.angle,r.prompt);
      }
      check(t.presenting&&t.views===2&&t.seen.now==='visible'&&t.wish.hands===(loss?1:2),'lost headset '+i);
      check(t.phase===(i<2?'title':'night'),'interrupted at '+i);
    }
  }catch(e){
    stop={error:String(e),step:t?.game.steps,phase:t?.phase,count:log.length};
    console.log('Phone XR STOP',JSON.stringify(stop));
  }finally{frame.getPose=getPose;}
  return {device:H.name,before,first,log,beats,shots,stop,final:G.night()};
}
export function scriptFor({rows,photos,labels}){
  return '('+play.toString()+')('+JSON.stringify({rows,photos,labels})+')';
}

export function program(p){
  const ids=[hash(p.rows),sha(scriptFor(p))];eq(ids[0],p.commands);
  eq([p.rows.length,p.photos.length],[105,24]);
  return ids;
}
export function transport(v,p,build,target=original){
  const {summary,files,site}=build;eq(summary,target);
  eq([v.summary,v.script,v.query,v.eye,v.mode],[target,target.js,query,eye,p.mode]);
  eq([v.commands,v.program],program(p));
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  eq([v.version,v.device,v.iwer],['159.0.8154.6','Meta Quest 3',driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  const seen=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const url=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[url,'GET',200,null,f.type,f.b.length,f.hash]);
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  const quest=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen.keys()].sort(),[...files.keys()].filter(quest).sort());
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq([seen.get(site.asset).hash,seen.get('index.html').hash],[target.js,target.html]);
  assert(v.requests.length<=seen.size+1);
  return {distinct:seen.size,total:v.requests.length,files:hash([...seen].sort())};
}

export async function evidence(mode,dir,target=original){
  const plan=visitPlan(mode),rec=readVisit(dir,plan);
  const build=await compile(target.game,target.tree);
  try{
    const network=transport(rec.v,plan,build,target);
    const eyes=await stereo(rec,plan);eq(eyes,inventory(rec.v,plan,rec.files));
    return {mode,program:program(plan),network,files:rec.files,eyes};
  }finally{build.site.clean();}
}

async function capture(mode,out,target){
  const plan=visitPlan(mode),code=scriptFor(plan);
  program(plan);
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use one '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const {site,files,summary}=await compile(target.game,target.tree);
  eq(summary,target);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log(target===original?'R518':'R519',mode,JSON.stringify(summary),plan.commands,sha(code));
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Phone XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,target.game.slice(0,7)]);assert(card.includes('SwiftShader'));
    eq(version,'159.0.8154.6');
    const data=await Promise.race([page.evaluate(code),new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(Error('XR page crashed')));
    })]);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands:plan.commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'ticks',
      data.shots.length,'stereo draws',failed,blocked,errors);
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(data.shots.map(s=>s.label),plan.photos);
    eq(data.log.length,plan.rows.length);
    eq(data.final.seed,query.seed);
    console.log('Result',JSON.stringify(data.final.faults),JSON.stringify(data.final.doors));
  }finally{await browser?.close();await server.close();}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),next=args[0]==='--new';if(next)args.shift();
  const target=next?(await import('./phone-target.mjs')).target:original;
  const [action,mode,out,...extra]=args;eq(extra,[]);
  if(action==='plan'){
    eq([mode,out],[undefined,undefined]);
    for(const m of modes){
      const p=visitPlan(m),code=scriptFor(p);new Function('return '+code);
      console.log('Ready',m,...program(p),p.rows.length,p.photos.length);
    }
  }else{
    assert(modes.includes(mode)&&out);
    if(action==='record')await capture(mode,out,target);
    else{eq(action,'evidence');console.log('EVIDENCE',JSON.stringify(await evidence(mode,out,target)));}
  }
}
