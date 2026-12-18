// Lead QA 16. One muted IWER visit to a compiled, separate checkout.
// node tools/lib/xr-booth-live.mjs out/work/accept301 --plan
// node tools/lib/xr-booth-live.mjs out/work/accept301 NEW-TAG
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,realpathSync,readFileSync,writeFileSync} from 'node:fs';
import {join,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {frameWriter,packed,sha} from './xr-edge-storage.mjs';
import {game,script,n,setup,route,schedule,names,near} from './xr-booth-route.mjs';

const [checkout,tag,...extra]=process.argv.slice(2);
assert(checkout && tag && !extra.length && (tag==='--plan'||/^[a-z][a-z0-9-]*$/.test(tag)));
const root=realpathSync(checkout),out=resolve('out/work/booth-'+tag);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const load=name=>import(pathToFileURL(join(root,name)).href);
const read=name=>readFileSync(join(root,name));
const path=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
function clean(){
  assert.equal(git('rev-parse','HEAD'),game);
  assert.equal(git('rev-parse','HEAD^{tree}'),'3aa3576d63b7b85a195005d554a0fd75bded0d73');
  assert.equal(git('status','--porcelain','--','src','data','config','public','tools','package*.json','index.html','vite.config.js'),'');
  for(const file of ['data/map.json','data/nav.json','data/sight.u8','data/free.u8','config/rules.json',
    'src/xr/body.js','src/xr/index.js','src/xr/input.js','src/xr/numbers.js','src/creatures/standins.js',
    'src/game/body.js','src/game/game.js','src/game/session.js','tools/xrfixdo.mjs','tools/xrtest.mjs','tools/xrhides.mjs']){
    assert(read(file).equals(readFileSync(file)),file);
  }
  assert.equal(sha(read('dist/'+path)),script);
  assert.equal(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert.equal(JSON.parse(read('node_modules/three/package.json')).version,'0.187.0');
}
clean();
const plan=route(),{serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
assert.equal(ROOT,root);
console.log('Booth plan',game,path,plan.runSteps,'run steps',plan.runMetres,'metres, at grip',plan.end,'before contact');

// Runs in the page. X.after advances in whole batches of X.hold's size.
// Consume the remainder separately so the last step is never rounded up.
async function begin(a) {
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  if(X.state().game.steps!==0)throw Error('Missed office start');
  H.position.set(0,a.head,0); H.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    const c=H.controllers[side]; c.position.set(...a[side]); c.quaternion.set(0,0,0,1);
  }
  X.hold(true,1);
  if(!await X.enter())throw Error('No XR visit');
  window.__drive=async count=>{
    if(!Number.isInteger(count)||count<0)throw Error('step count');
    const from=X.state().game.steps;
    let s;
    do {
      const k=Math.min(count,a.hz);
      X.hold(true,k||1);s=await X.after(k);count-=k;
    }while(count);
    if(s.game.steps<from||s.phase!=='night'||!s.presenting||s.views!==2)throw Error('lost the night');
    return s;
  };
  const s=await window.__drive(0);
  return {game:s.game,source:s.source,head:s.head,start:G.night().player,eyes:s.views,open:G.night().hides.open};
}

async function approach(steps){
  const X=window.__gameXR,H=window.__headset,G=window.__game;
  const positions=[],shots=[];
  for(const k of steps){
    const {left,right}=H.controllers;
    left.updateAxes('thumbstick',k.dx,k.dz);
    left.setButtonValueImmediate('thumbstick',Number(k.click));
    right.updateAxes('thumbstick',k.turn,0);
    const s=await window.__drive(k.count);
    const r={x:s.game.x,z:s.game.z,look:s.body.look,step:s.game.steps,asked:s.asked,pace:s.game.pace,
      turn:s.wish.turn,phase:s.game.phase,room:G.night().player.room,move:s.intent.move,shown:s.head};
    positions.push(r);
    if(s.game.steps!==k.step||Math.hypot(k.x-r.x,k.z-r.z)>.0001||r.pace!==k.pace)
      throw Error('missed path '+JSON.stringify({k,r}));
    if(k.shot){
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      if(p.state.counts.pictures!==f.state.counts.pictures)throw Error('wrong approach picture');
      shots.push({name:k.shot,url:f.url,gl:p.eyes,step:f.state.game.steps,head:f.state.head,torch:f.state.torch});
    }
  }
  const last=X.hold(true,1);
  return {positions,shots,edge:last.way.cur,focus:last.game.focus};
}

// Use the owner's moving-hand helper, never an injected use or hide.
async function grip({a,enter}){
  const X=window.__gameXR,G=window.__game,drive=window.__drive,phase=enter?'hidden':'free';
  X.hold(true,1);
  const before=X.state(),{st,...action}=await window.__fx.hide();
  if(!action.did||action.code!==a.code)throw Error('failed pull '+JSON.stringify(action));
  const trace=[];
  let s=st;
  for(let j=0;j<12 && s.game.phase!==phase;j++){
    s=await drive(a.per);
    trace.push({step:s.game.steps,phase:s.game.phase,cut:s.veil.cut,rule:G.night().player.hidden,torch:s.game.torch});
  }
  if(s.game.phase!==phase)throw Error('unfinished '+phase);
  s=await drive(a.hz/2);
  const at=G.night().t;
  let wanted=null;
  if(enter){
    // Same rule-time convention as xrhides: next quarter-second edge,
    // then the next four-second boundary (at least 12 s).
    for(let k=0;k<=a.per&&G.night().t===at;k++)await drive(1);
    const edge=G.night().t;
    wanted=Math.max(12,Math.ceil((edge+.25)/4)*4);
    s=await drive(Math.round((wanted-edge)*a.hz));
    if(G.night().t!==wanted||wanted>24)throw Error('wrong window '+JSON.stringify([wanted,G.night().t]));
  }
  return {action,before:before.game.steps,after:st.game.steps,trace,pulses:s.way.pulses,last:s.way.last,
    game:s.game,head:s.head,body:s.body,veil:s.veil,at,wanted,rule:G.night().t,player:G.night().player,shell:s.hide};
}

async function toggle(a){
  const C=window.__headset.controllers.right,G=window.__game,X=window.__gameXR;
  const point=s=>({step:s.game.steps,trigger:s.wish.flashlight,game:s.game.torch,drawn:s.torch.on,
    rule:G.night().player.flashlight,hidden:G.night().player.hidden});
  const result=[point(X.state())];
  for(const pressed of [1,0]){
    C.setButtonValueImmediate('trigger',pressed);
    result.push(point(await window.__drive(pressed?1:a.per)));
  }
  return result;
}

// Capture a complete factorial on each trigger-on sample. Omitting
// geometry keeps attached lights. Omitting the *drawn* beam is a
// different control from switching off the flashlight with the trigger.
async function record({a,row}){
  const {kind,i,d,lit}=row,X=window.__gameXR,G=window.__game,H=window.__headset;
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const x=a.x,z=a.z-d;
  const local=kind!=='idle', floor=kind!=='xr';
  const result={...row,series:[]};
  const compact=s=>{
    const r=G.night();
    const place=c=>[c.position.x,c.position.y,c.position.z];
    return {step:s.game.steps,page:s.step,asked:s.asked,alpha:G.clock().alpha,t:r.t,rule:r.step,
      phase:s.phase,source:s.source,views:s.views,tier:s.tier,presenting:s.presenting,head:s.head,
      game:s.game,rig:s.rig,wish:s.wish,player:r.player,seed:r.seed,over:r.over,shell:s.hide,
      hands:[place(H.controllers.left),place(H.controllers.right)],slot:s.body.hideEye,veil:s.veil,
      drawn:G.screen().creatures[i],beam:{pos:s.torch.pos,aim:s.torch.aim},input:s.intent.beam,
      lit:r.lit,fx:r.effects,broken:r.faults.map(f=>f.code),awake:r.creatures.map(c=>c.awake)};
  };
  let parts=null;
  const one=async(masked,suppressed)=>{
    if(masked){
      const k=X.leaveOut(i,true);parts??=k;check(k>0&&k===parts,'geometry count');
    }
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    const picture=p.state.counts.pictures,step=p.state.game.steps;
    check(f.state.counts.pictures===picture&&f.state.game.steps===step,'different probe instant');
    const snapshot=compact(f.state);
    result.state??=snapshot;
    check(JSON.stringify(snapshot)===JSON.stringify(result.state),'state drift '+kind+' '+d);
    check(f.state.torch.on===(lit&&!suppressed)&&f.state.game.torch===lit,'light control');
    if(masked)check(X.leaveOut(i,false)===parts,'restore parts');
    return {masked,suppressed,url:f.url,gl:p.eyes,step,picture,beam:f.state.torch.on};
  };
  try{
    if(floor)check(G.stand(i,x,z,x,a.z),'fixture');
    // The XR override still supplies the horizontal position and yaw in
    // both static cases. With G.stand also present the root is at y=0.
    if(local)check(X.stand(0,x,z,kind==='face'?180:0),'XR fixture');
    else await window.__drive(2);
    for(const suppressed of lit?[false,true]:[false]){
      check(X.lightOut(suppressed)===suppressed,'beam override');
      const frames=[];
      for(const masked of [false,true,false])frames.push(await one(masked,suppressed));
      result.series.push(frames);
    }
    result.parts=parts;
    if(lit){
      check(!X.lightOut(false),'beam not restored');
      result.back=await one(false,false);
      check(result.back.url===result.series[0][0].url,'restoring beam changed pixels');
      delete result.back.url;
    }
  }finally{
    X.lightOut(false);X.leaveOut(i,false);
    if(local)X.stand();
    if(floor)check(G.stand(i),'release fixture');
  }
  return result;
}

async function capture(){
  assert(!existsSync(out));mkdirSync(out);
  const write=(name,b)=>writeFileSync(join(out,name),b,{flag:'wx'});
  const store=(name,data)=>write(name+'.json',JSON.stringify(data)+'\n');
  const save=frameWriter(out,n,packed);
  const report={game,script,setup,n,plan,storage:packed,network:[],cases:[]};
  const files=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n').map(f=>f.slice(7)));
  const init=read('node_modules/iwer/build/iwer.min.js').toString()+
    '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}';
  const site=await serve({dist:true});
  let browser,js;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const p=await browser.newPage(opts);
      await p.addInitScript({content:init});
      p.on('response',r=>{if(r.url()===site.url+path)js=r;if(r.status()>=400)report.network.push([r.url(),r.status()]);});
      p.on('requestfailed',r=>report.network.push([r.url(),r.failure()?.errorText]));
      await p.route('**/*',route=>{
        const r=route.request(),u=new URL(r.url()),key=decodeURIComponent(u.pathname).slice(1);
        if(r.method()!=='GET'||u.origin!==new URL(site.url).origin)return route.abort();
        if(!key||key.startsWith('assets/'))return route.continue();
        if(!files.has(key))return route.abort();
        const disk=realpathSync(join(root,'public',key));
        if(!disk.startsWith(join(root,'public')+sep))return route.abort();
        return route.fulfill({path:disk});
      });
      return p;
    }};
    const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:setup.seed},{width:2*n,height:n});
    report.errors=errors; report.served=sha(await js.body());
    assert.equal(report.served,script);assert(game.startsWith(info.commit));
    assert.equal(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    report.title=await page.evaluate(()=>window.__game.clock().steps);
    report.office=await page.evaluate(begin,setup);
    console.log('Office',report.title,report.office.game.steps,report.office.head);
    assert.equal(report.office.game.steps,0);
    assert(report.office.open.includes(setup.code));
    await installHand(page,setup.head);
    report.route=await page.evaluate(approach,plan.steps);
    for(const shot of report.route.shots){
      const prefix='data:image/png;base64,';
      assert(shot.url.startsWith(prefix));
      const bytes=Buffer.from(shot.url.slice(prefix.length),'base64');
      delete shot.url;shot.png=sha(bytes);
      write(shot.png+'.png',bytes);
    }
    store('route',report.route);
    console.log('At booth',report.route.positions.at(-1),report.route.edge);
    assert.equal(report.route.edge?.code,setup.code);
    report.entry=await page.evaluate(grip,{a:setup,enter:true});
    console.log('Entered',report.entry.action,report.entry.rule,report.entry.head);
    store('entry',report.entry);
    const held=report.entry.rule;
    for(const lit of [false,true]){
      if(lit){
        report.on=await page.evaluate(toggle,setup);
        console.log('On',report.on);
      }
      for(const row of schedule(lit)){
        const r=await page.evaluate(record,{a:setup,row});
        for(const frames of r.series){
          await save(frames,frames[0].beam?'turn':'front');
          assert.equal(frames[0].rgb,frames[2].rgb);
        }
        if(r.back)Object.assign(r.back,{png:r.series[0][0].png,rgb:r.series[0][0].rgb});
        report.cases.push(r);
        store('row-'+report.cases.length,r);
        console.log('Held',report.cases.length,row.kind,names[row.i],row.d,lit,r.state.step,r.state.t,r.state.drawn,r.parts);
        if(!lit)assert(r.state.t>=held&&r.state.t<=held+.25);
        near(r.state.head.y,setup.eye);
      }
    }
    report.off=await page.evaluate(toggle,setup);
    report.exit=await page.evaluate(grip,{a:setup,enter:false});
    console.log('Out',report.exit.action,report.exit.player);
    await page.close();
    assert.deepEqual(errors,[]);assert.deepEqual(report.network,[]);
  }finally{await browser?.close();await site.close();}
  clean();
  store('study',report);
  console.log('study SHA-256',sha(readFileSync(join(out,'study.json'))));
}
if(tag!=='--plan')await capture();
