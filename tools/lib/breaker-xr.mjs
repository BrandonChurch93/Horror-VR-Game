// Lead 953, R451. One unmodified production game, from its own title.
// node tools/lib/breaker-xr.mjs GAME ACTION_HAND NEW_DIRECTORY
// Recheck without Chromium: node tools/lib/breaker-xr.mjs GAME ACTION_HAND DIRECTORY read
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,readdirSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {launch,openGame} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {breakerBuild} from './breaker-build.mjs';
import {sha,atBody} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {XR} from '../../src/xr/numbers.js';
import {BODY_HZ} from '../../src/core/time.js';

const [dir,use,out,mode,...extra]=process.argv.slice(2),eq=assert.deepEqual;
const short=mode==='read-short';
assert(['left','right'].includes(use)&&out&&!extra.length&&(!mode||mode==='read'||(short&&use==='left')));
assert.equal(dirname(resolve(out)),resolve('out/work'));
const light=use==='left'?'right':'left',eye=640;
const query={mode:'live',tier:'quest',seed:14,sound:0,xrlight:light};
const pkg=breakerBuild(dir),{site,summary,files}=pkg;
const rules=JSON.parse(site.read('config/rules.json'));
eq([BODY_HZ,XR.words.startAfter,XR.turn.mode,XR.turn.smooth,rules.dt,rules.player.walk,rules.hand.eye],
  [60,1,'smooth',90,.25,2,1.62]);
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const save=(f,b)=>writeFileSync(join(out,f),b,{flag:'wx'}),load=f=>read(join(out,f));

async function play({use,light,height,hz}){
  const G=window.__game,X=window.__gameXR,H=window.__headset,C=H.controllers;
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  const beats=[],feed=[],views=[],presses=[];
  const before=G.night();
  check(before.phase==='title'&&before.night===0,'wrong title');
  G.onSounds((sounds,events,s)=>{
    const b=s.body.state,n=s.night,r=s.R.office;
    beats.push({t:n.t,rule:n.step,steps:b.steps,x:b.x,z:b.z,sw:s.inputs.at(-1)?.sw??-1,
      dark:n.F.dark,latch:!!n.roomLit[r],lit:n.roomLitEff(r),until:n.litUntil[r],cool:n.coolUntil[r],
      jobs:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt]),events,sounds});
  });
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const k of ['left','right']){
    C[k].position.set(k==='left'?-.22:.22,height-.3,-.33);
    C[k].quaternion.set(0,0,0,1);
  }
  const trigger=(k,v)=>{presses.push([k,v,X.state().game.steps]);C[k].setButtonValueImmediate('trigger',v);};
  async function advance(count){
    check(Number.isInteger(count)&&count>=0,'bad step request '+count);
    let t;
    do{
      const n=Math.min(count,hz);X.hold(true,n||1);
      t=await X.after(n);count-=n;
      check(t.presenting&&t.source==='VR sticks and hands'&&t.views===2&&t.wish.hands===2,'lost headset');
      const axis=k=>[...C[k].inputSource.gamepad.axes].slice(2);
      feed.push({n,phase:t.phase,step:t.game.steps,frame:t.counts.pictures,x:t.game.x,z:t.game.z,
        pace:t.game.pace,torch:t.game.torch,left:axis('left'),right:axis('right'),pressed:t.wish.use});
    }while(count>0);
    return t;
  }
  const at=rule=>advance((rule-1)*15+1-X.state().game.steps);
  async function mark(label,t,photo=false){
    const n=G.night(),p=G.screen();
    const v={label,t:n.t,rule:n.step,phase:t.phase,game:t.game,head:t.head,rig:t.rig,near:t.hands.near,
      grip:t.hands.left,words:t.words,inside:X.promptIn(),light:t.settings.light,seen:t.seen.now,
      veil:t.veil,room:n.player.room,lit:n.lit,resting:n.resting,dark:n.effects.dark,said:p.said,prompt:p.prompt,
      events:n.told,sounds:n.sounds,frame:t.counts.pictures};
    if(photo){
      const [f,g]=await Promise.all([X.picture('image/png'),X.probe()]);
      check(f.state.counts.pictures===g.state.counts.pictures&&f.state.game.steps===t.game.steps&&
        f.state.phase===t.phase&&f.state.words.prompt===t.words.prompt&&g.state.words.prompt===t.words.prompt,'drift '+label);
      Object.assign(v,{url:f.url,gl:g.eyes,picture:f.state.counts.pictures});
    }
    views.push(v);
    console.log('Switch XR',label,n.t,t.game.steps,t.game.x,t.game.z,t.words.prompt,JSON.stringify(v.near),JSON.stringify(v.inside));
  }
  X.hold(true,1);check(await X.enter(),'cannot enter');
  await advance(0);const title=await advance(hz);
  check(title.phase==='title'&&title.settings.light===light,'input setting');
  trigger(light,1);await advance(0);trigger(light,0);
  const first=G.night();
  check(first.phase==='night'&&first.night===1&&first.step===0&&!first.brain&&first.player.room==='office'&&
    first.seed===14&&!first.faults.length,'wrong office start');
  const start=await advance(20);
  check(start.phase==='night'&&start.game.torch&&start.game.steps===20,'start '+JSON.stringify(start.game));
  trigger(light,1);await advance(1);trigger(light,0);await advance(1);
  // 104 steps turning at 90 degrees/s, then one second of walking.
  // No placement call, no forced job, no jump to a time inside the night.
  C.right.updateAxes('thumbstick',-1,0);await advance(104);C.right.updateAxes('thumbstick',0,0);
  C.left.updateAxes('thumbstick',0,-1);await advance(hz);C.left.updateAxes('thumbstick',0,0);
  const stop=await advance(2),g=stop.game;
  console.log('Switch XR walk',JSON.stringify(g));
  check(g.focus?.kind==='switch'&&g.focus.i===13&&!g.torch,'wrong switch');
  // Target a measured grip 10 cm short of the plate. The pad origin and
  // grip don't coincide. The action role is always hands.inRig.left.
  const pad=C[use].position,offset=stop.hands.inRig.left.map((x,i)=>x-[pad.x,pad.y,pad.z][i]);
  const r=stop.rig,a=r.yaw*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const far=Math.hypot(25.8-g.x,38.5-g.z);
  const dx=25.8+.1*(g.x-25.8)/far-r.x,dz=38.5+.1*(g.z-38.5)/far-r.z;
  pad.set(c*dx-s*dz-offset[0],1.25-r.y-offset[1],s*dx+c*dz-offset[2]);
  await mark('ready',await at(40));
  trigger(use,1);await mark('on',await at(41));trigger(use,0);
  await mark('before',await at(108),true);
  await mark('trip',await at(109),true);
  trigger(use,1);await mark('off',await at(110),true);trigger(use,0);
  // A picture of the held trigger can still supply use for one body step.
  // Require a clear release before the second pull, still before rule 111.
  const neutral=await advance(6);check(!neutral.wish.use,'trigger still down');
  trigger(use,1);await mark('click',await at(111));trigger(use,0);await advance(0);
  return {name:H.name,before,first,start:start.game,offset,feed,presses,beats,views};
}

async function capture(){
  mkdirSync(out);
  const server=await serve(files,'/'),blocked=[],failed=[],scripts=[];
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage({...opts,serviceWorkers:'block'});
      p.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      p.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      p.on('console',m=>{if(m.text().startsWith('Switch XR'))console.log(m.text());});
      await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await p.route('**/*',route=>{
        const req=route.request(),why=admit(req.url(),server.origin,'/',req.method());
        if(!why)return route.continue();
        blocked.push([req.url(),why]);return route.abort();
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);const script=sha(await scripts[0].body());
    eq([script,info.commit],[site.release.js,summary.game.slice(0,7)]);
    const data=await page.evaluate(play,{use,light,height:rules.hand.eye,hz:BODY_HZ});
    const version=browser.version();
    await browser.close();browser=null;
    for(const v of data.views.filter(v=>v.url)){
      const prefix='data:image/png;base64,';assert(v.url.startsWith(prefix));
      const png=Buffer.from(v.url.slice(prefix.length),'base64');delete v.url;
      const rgb=await sharp(png).removeAlpha().raw().toBuffer();
      const lossless=await sharp(png).removeAlpha().webp({lossless:true,effort:5}).toBuffer();
      v.image={rgb:sha(rgb),raw:sha(png),lossless:sha(lossless)};
      save(v.label+'.webp',lossless);
    }
    const record={summary,script,device:sha(iwer),version,card:info.gl.card,eye,query,use,light,
      errors,blocked,failed,requests:server.requests,...data};
    save('visit.json.gz',gzipSync(JSON.stringify(record)+'\n',{level:9}));
  }finally{await browser?.close();await server.close();}
}

if(!mode)await capture();
const bytes=load('visit.json.gz'),r=JSON.parse(gunzipSync(bytes));
eq([r.before,r.first.phase,r.first.night,r.first.step,r.first.seed,r.first.player.room,r.first.faults],
  [{phase:'title',night:0},'night',1,0,14,'office',[]]);
eq([r.summary,r.script,r.device,r.name,r.eye,r.query,r.use,r.light,r.errors,r.blocked,r.failed],
  [summary,site.release.js,sha(iwer),'Meta Quest 3',eye,query,use,light,[],[],[]]);
for(const req of r.requests)eq([req.method,req.status,req.hash,req.rejected],['GET',200,files.get(req.key).hash,null]);
eq(r.requests.filter(q=>q.key===site.asset).length,1);
eq(r.views.map(v=>v.label),['ready','on','before','trip','off','click']);
eq(r.views.map(v=>v.rule),[40,41,108,109,110,111]);
eq(r.views.filter(v=>v.image).map(v=>v.label),['before','trip','off']);
eq(readdirSync(out).sort(),['before.webp','off.webp','trip.webp','visit.json.gz']);
eq(r.presses,[[light,1,0],[light,0,0],[light,1,20],[light,0,21],
  [use,1,atBody(40)],[use,0,atBody(41)],[use,1,atBody(109)],[use,0,atBody(110)],[use,1,atBody(110)+(short?1:6)],[use,0,atBody(111)]]);
eq(r.feed.slice(-4).map(x=>[x.n,x.step,x.pressed]),[[15,1636,true],[short?1:6,short?1637:1642,false],[short?14:9,1651,true],[0,1651,false]]);
const nsteps=pred=>r.feed.filter(pred).reduce((n,x)=>n+x.n,0);
eq([nsteps(f=>f.phase==='night'),nsteps(f=>f.right[0]===-1),nsteps(f=>f.left[1]===-1)],[atBody(111),104,60]);
assert(r.feed.every(f=>f.left[0]===0&&f.right[1]===0&&[0,-1].includes(f.left[1])&&[0,-1].includes(f.right[0])));
eq(r.beats.length,111);
for(const [i,b] of r.beats.entries()){
  const t=i*rules.dt,cut=t>=27;
  eq([b.rule,b.t,b.steps,b.sw,b.dark,b.latch,b.lit,b.until,b.cool,b.jobs],
    [i+1,t,i*15,([40,109].includes(i)||(!short&&i===110))?13:-1,cut,t>=10&&t<27.25,t>=10&&t<27,t>=10?35:0,t>=27.25?72.25:0,cut?[['J1',27,-1]]:[]]);
}
const events=r.beats.flatMap(b=>b.events.map(e=>[b.t,e.type,e.room??e.job,e.why??e.by]));
eq(events.filter(([,k])=>['light','lightout','click'].includes(k)),
  [[10,'light','office',undefined],[27.25,'lightout','office','hand'],...short?[]:[[27.5,'click','office','breaker']]]);
const hand=use==='left'?'Left trigger':'Right trigger',key=hand+': ';
const wanted=[key+'light on',key+'light off',key+'light off','Power out · '+key+'switch off',
  key+'light switch (the breaker is out)',key+'light switch (the breaker is out)'];
const gaps=[];
for(const [i,v] of r.views.entries()){
  const b=r.beats[v.rule-1],g=v.game;
  eq([v.phase,v.t,v.light,v.seen,v.room,v.said,g.torch,g.focus,g.steps,v.dark,v.lit,v.resting,v.veil.dark],
    ['night',b.t,light,'visible','office','',false,{kind:'switch',i:13},atBody(v.rule),b.dark,b.lit?['office']:[],b.cool?['office']:[],0]);
  assert(Math.abs(Math.hypot(g.x-r.start.x,g.z-r.start.z)-2)<1e-6);
  eq([v.near.kind,v.near.i],['switch',13]);assert(Math.abs(v.near.far-.1)<.001);
  eq([v.words.promptLines,v.words.prompt,g.prompt,v.words.at.prompt.fits],[[v.prompt],v.prompt,v.prompt,true]);
  assert(v.inside.length===2&&v.inside.every(p=>p.whole&&p.ahead));
  if(v.prompt!==wanted[i])gaps.push([v.label,v.prompt,wanted[i]]);
  if(!v.image)continue;
  const bfile=load(v.label+'.webp'),im=sharp(bfile),m=await im.metadata();
  eq([sha(bfile),m.format,m.width,m.height],[v.image.lossless,'webp',eye*2,eye]);
  const rgb=await im.removeAlpha().raw().toBuffer();eq(sha(rgb),v.image.rgb);
  eq(v.gl,[0,1].map(k=>gl(rgb,eye,k)));
  assert(v.picture>v.frame&&v.gl[0].hash!==v.gl[1].hash);
  for(const [k,p] of v.inside.entries()){
    let ink=0;
    for(let y=Math.ceil(eye*p.down[0]);y<eye*p.down[1];y++)
      for(let x=Math.ceil(eye*p.across[0]);x<eye*p.across[1];x++){
        const j=3*((2*y+k)*eye+x);
        if(Math.min(rgb[j],rgb[j+1],rgb[j+2])>125)ink++;
      }
    assert(ink>30,'no bright prompt strokes in eye '+k);
    console.log(v.label,k,v.gl[k].hash,'bright pixels in board rectangle',ink);
  }
}
site.clean();
console.log('XR switch',use,r.version,r.card,r.requests.length,'requests',r.beats.length,'updates',sha(bytes));
console.log('Wrong XR words',JSON.stringify(gaps));
if(gaps.length)process.exitCode=2;
else if(short){
  console.log('One-step release: second press missing. Not an accepted visit.');
  process.exitCode=3;
}
