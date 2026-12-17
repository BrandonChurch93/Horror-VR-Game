// Lead-only R413 check. Pass an isolated compiled checkout, an unused tag, the
// operating hand and a comma-separated list of cases. One fresh page per case.
// Use real XR entry/end events, game input, physics and both eye buffers. The
// only positioning is the game's flat test stand. No edits to gameplay state.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const [folder,tag,hand,list,mode='photos']=process.argv.slice(2);
assert(folder&&/^[A-Za-z0-9-]+$/.test(tag)&&['left','right'].includes(hand)&&['photos','trace'].includes(mode));
const cases=list.split(','),kinds=['entry','carry','fast','over','door','before','loss'];
assert(cases.length&&new Set(cases).size===cases.length&&cases.every(k=>kinds.includes(k)));
const root=path.resolve(folder),out=path.resolve('out/work','xr-session-'+tag);
const load=f=>import(pathToFileURL(path.join(root,f)).href);
const read=f=>fs.readFileSync(path.join(root,f));
const json=f=>JSON.parse(read(f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const sha=b=>createHash('sha256').update(b).digest('hex');
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
// Pin the script that actually reaches the page. These are the clean baseline
// and the five-file merge, NOT the earlier pair of modules used by xrenter.
const pins={
  c56d7c678ff9d9502fa82287af6e8929de6f5d53:'968e12afaff017e64cf615f594231eec2eaa1ceb24b23e5107965a367d83368d',
  '9048fc189d1a9f5b77da6712cba778f410a26488':'072fd3653ec8356efd59833fbf634408fd0d24c330439c0b468af0278d509b22'
};
const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];
assert(script&&pins[tree]);
const trial=tree.startsWith('9048fc18');
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert(!git('status','--porcelain','--','src','data','public','config','index.html','vite.config.js',
    'tools/lib/harness.mjs','tools/xrfixdo.mjs','package.json','package-lock.json'));
  assert.equal(sha(read('dist/'+script)),pins[tree]);
}
clean();
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
assert.equal(root,ROOT);
const nav=json('data/nav.json'),i=nav.noise.findIndex(x=>x.code==='N3'),m=nav.noise[i];
const hide=nav.hides.find(x=>x.code==='H16'),pull=json('data/rooms.json').hall.own_things.find(x=>x.code==='H16').grip;
const head=json('config/measure.json').probe.eye,light=hand==='left'?'right':'left';
const view=mode==='photos'?{width:1280,height:640}:{width:640,height:320};
const dir=fs.realpathSync(path.join(root,'public'));
const paths=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(f=>f.slice(7)));
const init=read('node_modules/iwer/build/iwer.min.js').toString()+
  '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
const report={rev,tree,script,trial,view,hand,light,head,i,mode,cases,iwer:json('node_modules/iwer/package.json').version,rows:[]};
fs.mkdirSync(out);
const save=()=>fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
const site=await serve({dist:true}),browser=await launch();
const dist=(a,b)=>!a||!b?Infinity:Math.hypot(...a.map((x,j)=>x-b[j]));
const bad=[];
async function test(name){
  const edge=name==='door'||name==='before',seed=edge?8:1;
  const target=edge?pull:[m.x,1.12,m.y-.26],stand=edge?[hide.ex,hide.ey]:[m.x,m.y-.8];
  const row={name,seed,target,stand,errors:[],network:[],files:0,history:[],photos:{},checks:[]};
  report.rows.push(row);save();
  let response;
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:init});
    p.on('response',r=>{if(r.url()===site.url+script)response=r;if(r.status()>=400)row.network.push([r.url(),r.status()]);});
    p.on('requestfailed',r=>row.network.push([r.url(),r.failure()?.errorText]));
    // Vite's copy of public may have been skipped to save space. Supply the
    // original tracked assets at the same URL, never an HTML fallback.
    await p.route('**/*',async route=>{
      const r=route.request(),u=new URL(r.url()),key=decodeURIComponent(u.pathname).slice(1);
      if(r.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
      if(!key||key.startsWith('assets/'))return route.continue();
      const f=path.resolve(dir,key);
      if(!paths.has(key)||!fs.realpathSync(f).startsWith(dir+path.sep))return route.abort();
      row.files++;return route.fulfill({path:f});
    });
    return p;
  }};
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed,xrlight:light},view);
  row.errors=errors;
  const go=(fn,a)=>page.evaluate(fn,a);
  const expect=(ok,what)=>{
    row.checks.push({what,ok:!!ok});if(!ok)bad.push(name+': '+what);
    console.log(ok?'PASS':'FAIL',name,what);save();
  };
  let step,asked;
  function record(label,s,delta){
    const h=s.hands,l=s.way,f=s.fix.hand?.grip;
    const q={label,step:s.step,body:s.game.steps,reads:s.asked,pictures:s.counts.pictures,
      down:s.wish.grab,source:s.source,eyes:s.views,cut:s.veil.cut,phase:s.game.phase,
      held:s.game.holding,at:h.heldAt,glove:h.left,shown:h.leftShown,grip:f,near:h.canTake,
      code:l.cur?.code,edge:l.cur?.held,pulses:l.pulses,bar:l.bar,last:l.last,
      reach:l.near,focus:s.game.focus,prompt:s.game.prompt,asked:delta?s.intent:null,
      seen:s.wish.hands,rig:s.rig,torch:s.game.torch};
    row.history.push(q);save();
    console.log(name,label,s.game.steps,s.asked,s.wish.grab?'closed':'open',
      q.held,q.at?'drawn':'-',q.asked?.grab?'grab':'-',q.asked?.throw?'release':'-',q.pulses,
      f?.map(x=>+x.toFixed(3)),q.code??'-',q.prompt);
    assert(s.presenting&&s.phase==='night'&&s.source==='VR sticks and hands'&&s.views===2&&s.settings.light===light);
    assert.equal(q.body,step+delta,label+': step');assert.equal(q.reads,asked+delta,label+': source reads');
    step=q.body;asked=q.reads;return q;
  }
  async function tick(label,n,closed,where,connected){
    const s=await go(async({n,closed,hand,where,connected})=>{
      const X=window.__gameXR,C=window.__headset.controllers[hand];
      if(where)window.__entryGrip(...where);
      if(connected!==undefined)C.connected=connected;
      if(closed!==undefined)C.setButtonValueImmediate('squeeze',Number(closed));
      X.hold(true,Math.max(n,1));return X.after(n);
    },{n,closed,hand,where,connected});
    const q=record(label,s,n);
    if(closed!==undefined&&connected!==false)assert.equal(q.down,closed,label+': physical level');
    return q;
  }
  async function snap(label){
    if(mode==='trace')return;
    const p=await go(()=>window.__gameXR.picture('image/png'));
    const b=Buffer.from(p.url.split(',')[1],'base64');
    const w=b.readUInt32BE(16),h=b.readUInt32BE(20);
    fs.writeFileSync(path.join(out,name+'-'+label+'.png'),b,{flag:'wx'});
    row.photos[label]={width:w,height:h,hash:sha(b),body:p.state.game.steps};save();
    assert(w===2*h&&w>0&&b.length>4000&&p.state.veil.cut<.001,'unobscured stereo frame');
    return record(label+' photo',p.state,0);
  }
  async function enter(label,closed,pos=target){
    // Aim before requesting the session. No open controller sample sneaks
    // into the first frame of a closed-entry test, not even at step zero.
    const ready=await go(async({stand,target,hand,head,closed,pos})=>{
      const X=window.__gameXR,H=window.__headset,C=H.controllers[hand];
      if(X.state().presenting)return false;
      const [x,z]=stand, yaw=Math.atan2(x-target[0],z-target[2]),p=-36*Math.PI/360;
      const c=Math.cos(yaw),s=Math.sin(yaw);
      H.position.set(0,head,0);H.quaternion.set(Math.sin(p),0,0,Math.cos(p));
      const off=IWER.metaQuest3.controllerConfig.layout[hand].gripOffsetMatrix;
      // Grip space differs from target-ray space. Invert its translation
      // before the first picture; doing a calibration step would arm a pad.
      C.quaternion.set(0,0,0,1);
      window.__entryGrip=(u,v,w)=>{
        const dx=u-x,dz=w-z;
        C.position.set(c*dx-s*dz-off[12],v-off[13],s*dx+c*dz-off[14]);
      };
      window.__entryGrip(...pos);
      C.setButtonValueImmediate('squeeze',Number(closed));
      X.hold(true,1);
      if(!await X.enter())return false;
      const st=await X.after(0);window.__fx.light(...target);return st;
    },{stand,target,hand,head,closed,pos});
    assert(ready,'session unavailable');
    const q=record(label,ready,0);assert.equal(q.down,closed);
    // fix.hand is the previous body sample until an actual step is taken.
    assert(dist(q.glove,pos)<.001&&q.shown,'drawn entry pose '+q.glove+' at '+pos);
    return q;
  }
  async function leave(label){
    assert(await go(()=>window.__gameXR.leave()));
    await page.waitForFunction(()=>!window.__gameXR.state().presenting&&window.__gameXR.state().source==='keyboard and mouse');
    const s=await go(()=>window.__gameXR.state());
    row.history.push({label,source:s.source,presenting:s.presenting,body:s.game.steps,reads:s.asked,held:s.game.holding});
    save();assert.equal(s.game.steps,step);assert.equal(s.asked,asked);
  }
  function carries(q){return q.held===i&&q.shown&&dist(q.grip,target)<.001&&q.at&&Math.hypot(q.at[0]-target[0],q.at[2]-target[2])<.001;}
  function empty(q){return q.held===-1&&!q.at&&!q.asked?.grab&&!q.asked?.throw;}
  try{
    row.served=sha(await response.body());assert.equal(row.served,pins[tree]);
    await installHand(page,head,hand==='right');
    await go(()=>window.__game.holdAt(0));await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const flat=await go(({stand,target})=>{
      const G=window.__game,X=window.__gameXR;
      if(!G.put(...stand,target[0],target[2]))return null;
      const s=X.state();return [s.game.steps,s.asked,s.game.holding,s.source,G.night().seed];
    },{stand,target});
    assert.deepEqual(flat,[0,0,-1,'keyboard and mouse',seed]);[step,asked]=flat;
    if(edge){
      const air=[stand[0]-.15,1.22,stand[1]-.3];
      await enter('first session',false,air);
      const focus=await tick('face pull',21,false,air);
      assert(focus.code==='H16'&&!focus.reach&&!focus.pulses);
      const away=await tick('close away',1,name==='door',air);
      assert(!away.pulses&&!away.reach&&empty(away));
      await leave('back to desktop');
      await enter('second session',false);
      await tick('new close before step',0,true);
      const first=await tick('first step',1,true);
      expect(first.reach&&first.pulses===1&&first.last?.code==='H16'&&first.asked?.use&&empty(first),
        'opening then closing before the first step takes the diorama pull once');
      const wait=await tick('stay closed',20,true);
      expect(wait.pulses===1&&empty(wait),'no missed or repeated request');
      // A successful pull is in the intentional blackout here. Photograph a miss, not that transition.
      if (!wait.pulses) await snap('closed');
      if(!wait.pulses){
        await tick('new opening',1,false);
        const retry=await tick('fresh step',1,true);
        expect(retry.pulses===1&&retry.last?.code==='H16'&&empty(retry),'a later squeeze recovers the missed entry');
        await snap('retry');
      }
      const inside=await tick('inside',60,false,air);
      const end=await tick('rest',40,false);
      expect(inside.pulses===1&&end.pulses===1&&end.phase==='hidden'&&
        await go(()=>window.__game.night().player.hidden==='H16'),'one actual hide in H16');
      await snap('inside');
    }else if(name==='entry'||name==='loss'){
      await enter('first session',name==='entry');
      if(name==='loss'){
        const o=await tick('normally open',1,false);assert(empty(o));
        const miss=await tick('gone',1,undefined,null,false);assert.equal(miss.seen,1);
        const ret=await tick('back',0,true,null,true);assert.equal(ret.seen,2);
      }
      const old=await tick('old squeeze',1,true);
      assert(dist(old.grip,target)<.001&&dist(old.glove,target)<.001,'first-step grip');
      const steady=await tick('stay closed',21,true);
      expect(empty(old)&&empty(steady)&&!steady.pulses,'nothing taken on an old squeeze');
      await snap('closed');
      const open=await tick('open once',1,false);
      expect(empty(open),'opening an empty hand releases nothing');
      const fresh=await tick('fresh close',1,true);
      expect(fresh.asked.grab&&carries(fresh),'one open sample rearms a fresh pickup of N3');
      const still=await tick('still holding',4,true);
      expect(carries(still)&&!still.asked.grab&&!still.asked.throw,'the object remains in hand');
      await snap('fresh');
    }else{
      const quick=name!=='carry';
      await enter('first session',quick);
      if(!quick)await tick('settled',21,false);
      else await tick('old picture',0,true);
      await tick('open picture',0,false);
      await tick('new close',0,true);
      const take=await tick('pickup',1,true);
      expect(take.asked.grab&&carries(take),'a new closing edge picks up N3 on the first step');
      if(name!=='fast'){
        await leave('suspend while holding');
        const back=await enter('return still closed',true);
        expect(back.held===i,'the same possession at re-entry before any new body step');
      }
      const second=await tick('next step',1,true);
      expect(carries(second)&&!second.asked.grab&&!second.asked.throw,'remains in hand on the next step while closed');
      const held=await tick('still closed',21,true);
      expect(carries(held)&&!held.asked.throw,'remains in hand after the entry fade');
      await snap('held');
      const open=await tick('deliberate release',1,false);
      expect(open.held<0&&!open.at&&open.asked.throw?.speed===0,'only the deliberate opening drops it at rest');
      const clear=await tick('after release',5,false);
      expect(empty(clear),'no duplicate grab or throw');
      await snap('released');
    }
    assert(row.files>0&&!row.network.length&&!errors.length,JSON.stringify([row.files,row.network,errors]));
    row.complete=true;save();
  }finally{await page.close();}
}
let result=0;
try{
  for(const name of cases)await test(name);
  clean();report.complete=true;report.failed=bad;save();
  console.log('Checked',cases.join(','),hand,tree,'failures',JSON.stringify(bad));if(bad.length)result=2;
}catch(e){console.error(e);report.error=String(e);save();result=1;}
finally{await browser.close();await site.close();}
process.exit(result);
