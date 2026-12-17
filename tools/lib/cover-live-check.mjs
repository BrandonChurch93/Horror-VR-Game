// R396 / R397, production WebXR. Run the SAME reach against the old and proposed built games.
// node tools/lib/cover-live-check.mjs <new-tag> <left|right> [--before] [--root=<built checkout>]
// The test door sets the starting place and the pace, not the answer. It never edits game state,
// swaps visuals or changes the night's choices. H1 is shut but still present; it must still resist.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import sharp from 'sharp';

const {positionals,values}=parseArgs({allowPositionals:true,options:{before:{type:'boolean'},root:{type:'string'}}});
const [tag,hand]=positionals;
assert(positionals.length===2 && /^[a-z0-9-]+$/i.test(tag) && ['left','right'].includes(hand));
const root=path.resolve(values.root??'.'),dest=path.resolve('out/work','cover-live-'+tag);
const file=f=>path.join(root,f),read=f=>fs.readFileSync(file(f)),json=f=>JSON.parse(read(f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const load=f=>import(pathToFileURL(file(f)).href);
const hash=buf=>createHash('sha256').update(buf).digest('hex');
const before=!!values.before,light=hand==='left'?'right':'left',side=hand==='left'?-1:1;
const nav=json('data/nav.json'),map=json('data/map.json'),head=json('config/measure.json').probe.eye;
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
assert.equal(ROOT,root);
const entry=fs.readdirSync(file('dist/assets')).filter(n=>/^index-.*\.js$/.test(n));
assert.equal(entry.length,1);
const asset='assets/'+entry[0],bundle=hash(read('dist/'+asset));
const report={revision:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}'),asset,bundle,
  seed:1,hand,light,before,iwer:json('node_modules/iwer/package.json').version,
  cases:[],frames:[],checks:[],errors:[],network:[],stacks:[],pass:false};
function clean(){
  assert.equal(git('rev-parse','HEAD'),report.revision);
  assert(!git('status','--porcelain','--','src','data','config','public','index.html','vite.config.js'));
  assert.equal(hash(read('dist/'+asset)),bundle);
}
const dist=(a,b)=>a&&b?Math.hypot(...a.map((v,i)=>v-b[i])):Infinity;
const targets={H19:[hand==='left'?47.42:47.78,1.05,38.75],H21:[32.9,1.05,35.85],H1:[10.9,1.05,1.8]};
const save=()=>fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(report,null,2)+'\n');
function check(ok,detail){
  report.checks.push({ok:!!ok,detail});
  if(!ok)console.error('FAIL',detail);
}
clean();fs.mkdirSync(dest);save();
const site=await serve({dist:true});
let browser,loaded;
try {
  browser=await launch();
  const init=read('node_modules/iwer/build/iwer.min.js').toString();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);
    p.on('pageerror',e=>report.stacks.push(e.stack??String(e)));
    p.on('requestfailed',r=>report.network.push([r.url(),r.failure()?.errorText]));
    p.on('response',r=>{
      if(r.url()===site.url+asset)loaded=r;
      if(r.status()>=400)report.network.push([r.url(),r.status()]);
    });
    await p.addInitScript({content:init+'\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
    return p;
  }};
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:report.seed,xrlight:light},{width:1280,height:640});
  report.errors=errors;
  assert(loaded?.ok() && hash(await loaded.body())===bundle,'did not load the intended production script');
  await installHand(page,head,hand==='right');
  const run=(fn,a)=>page.evaluate(fn,a);
  const after=n=>run(k=>window.__gameXR.after(k),n);
  const press=(key,v,who=hand)=>run(([h,k,v])=>{
    window.__headset.controllers[h].setButtonValueImmediate(k,v);
    return window.__gameXR.after(1);
  },[who,key,v]);
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:180000});
  const start=await run(([y,hand])=>{
    // Same public, read-only observer as the hide-input test. The listener runs once per
    // rule tick; its closure reads the body's current step even between those ticks.
    window.__game.onSounds((_list,_events,night)=>{
      window.__coverNotice=()=>{
        const b=night.body.state;
        return {step:b.steps,said:b.steps<b.saidUntil?b.said:'',until:b.saidUntil};
      };
    });
    const h=window.__headset,X=window.__gameXR;X.hold(true,15);
    h.position.set(0,y,0);h.quaternion.set(0,0,0,1);
    for(const [side,sign] of [['left',-1],['right',1]]){
      const c=h.controllers[side];c.position.set(sign*(side===hand ? .62 : .24),y-.42,-.24);c.quaternion.set(0,0,0,1);
    }
    return X.numbers.words.startAfter;
  },[head,hand]);
  let s=await after(Math.ceil(60*start)+15);
  assert(s.phase==='title' && s.counts.titleSteps>=60*start);
  await press('trigger',1,light);s=await press('trigger',0,light);
  assert(s.presenting && s.phase==='night' && s.views===2 && s.settings.light===light && s.game.torch);
  report.shut=await run(()=>window.__game.night().hides.shut);
  assert(Object.keys(targets).every(code=>report.shut.includes(code)));
  console.log('IWER',report.iwer,hand,'working,',light,'flashlight. Shut:',report.shut.join(','));
  for(const [code,target] of Object.entries(targets)){
    const i=nav.hides.findIndex(h=>h.code===code),h=nav.hides[i],raw=map.hides.find(h=>h.code===code);
    const warning=h.name+': '+raw.blocked,exists=before||code==='H1';
    const dx=h.x-h.ex,dz=h.y-h.ey,d=Math.hypot(dx,dz);
    const pose=[h.ex-.4*dx/d,h.ey-.4*dz/d,Math.atan2(-dx,-dz)*180/Math.PI,-27];
    const centre=[h.ex+.51*dx,1.05,h.ey+.51*dz];
    const row={code,i,pose,target,centre,warning,states:{}};
    report.cases.push(row);
    const expect=(ok,label)=>check(ok,code+': '+label);
    // Keep the controller sequence in the page. The headset reads inputs on every
    // picture, even when the test gives the body no step. Waiting for a trip back to
    // Node with a trigger down would queue another input on those intervening pictures.
    // Save each result at the step itself: some of the public fields are live arrays.
    const trace=await run(async ({hand,side,head,pose,centre,target})=>{
      const X=window.__gameXR,C=window.__headset.controllers[hand],fx=window.__fx;
      const rows={},body=()=>{
        const g=window.__game,t=g.screen(),p=g.night().player;
        return {...window.__coverNotice(),
          displayed:t.said,prompt:t.prompt,hidden:p.hidden,entering:p.gettingIn,holding:p.holding};
      };
      const take=async (key,steps=1,picture=false)=>{
        let s=await X.after(steps),url;
        if(picture){
          const snap=await X.picture('image/png');
          if(snap.state.game.steps!==s.game.steps)throw Error('body advanced during capture');
          s=snap.state;url=snap.url;
        }
        rows[key]={s:JSON.parse(JSON.stringify(s)),b:body(),url};
      };
      // Let the prior refusal expire. Leave the hand out of reach for the first sample.
      X.hold(true,60);C.position.set(side*.62,head-.42,-.24);
      await X.after(180);X.hold(true,1);
      if(!await fx.stand(...pose))throw Error('entry position rejected');
      fx.light(...centre);
      await take('start',2,true);
      await fx.hand('grip',...target);await take('touch');
      C.setButtonValueImmediate('squeeze',1);await take('squeeze',1,true);
      await take('held');
      C.setButtonValueImmediate('squeeze',0);await take('release');
      await fx.hand('grip',...centre);
      C.setButtonValueImmediate('trigger',1);await take('trigger');
      C.setButtonValueImmediate('trigger',0);await take('triggerUp');
      X.hold(true,15);await take('end',30);
      return rows;
    },{hand,side,head,pose,centre,target});
    async function sample(stage){
      const {s,b:observation,url}=trace[stage];
      if(stage==='start'||stage==='squeeze'){
        const b=Buffer.from(url.split(',')[1],'base64'),{width,height}=await sharp(b).metadata();
        const name=code+'-'+stage+'.png';
        assert(width===1280&&height===640);
        fs.writeFileSync(path.join(dest,name),b,{flag:'wx'});
        report.frames.push({name,step:s.game.steps,width,height,sha:hash(b)});
      }
      const w=s.way,b=observation,c=w.cur;
      const a=row.states[stage]={step:s.game.steps,picture:s.counts.pictures,body:b,game:s.game,views:s.views,pose:s.rig,way:w,lines:s.words.promptLines,
        hand:s.fix.hand?.grip,drawn:s.hands.left,visible:s.hands.leftShown,gloves:s.hands.gloves,near:s.hands.near,buzz:s.hands.buzz,
        canTake:s.hands.canTake,squeeze:s.wish.grab,trigger:s.wish.use,use:!!s.intent?.use,thrown:s.thrown,
        got:s.hands.heldAt,flash:s.torch,light:s.settings.light,calls:s.drawn.calls};
      expect(s.presenting&&s.phase==='night'&&s.views===2&&s.settings.light===light&&s.game.torch&&b.step===a.step,
        stage+' stereo and same step');
      expect(s.game.phase==='free'&&s.game.hidden<0&&!s.hide.on&&b.hidden===null&&!b.entering&&
        b.holding===null&&s.game.holding<0&&!a.canTake&&!a.thrown&&!a.got,stage+' no hiding, pickup or throw');
      expect(s.game.focus?.kind==='hide'&&s.game.focus.i===i&&s.game.prompt===warning&&b.prompt===warning&&
        !b.displayed&&a.lines.length===1&&a.lines[0]===warning,stage+' one exact refusal');
      if(!before)expect(w.absent.includes(code)===!exists,stage+' cover flag');
      expect(exists ? c?.code===code&&!c.open&&w.drawn?.code===code&&dist(w.bar,target)<.001 :
        !c&&w.drawn?.code!==code&&!w.near&&!a.near,stage+' correct grip and marker');
      if(stage!=='start'){
        const p=stage.startsWith('trigger')?centre:target;
        expect(dist(a.hand,p)<.001&&dist(a.drawn,p)<.001&&a.visible,stage+' grip and displayed hand at test point');
        expect(a.buzz.asked===row.states.start.buzz.asked+Number(exists)&&!!a.near===exists,stage+' proximity and vibration request');
        if(!exists)expect(w.pulses===row.states.start.way.pulses&&!c&&!w.near,stage+' no ghost hold or pulse');
      }
      console.log(code,stage,a.step,'marker',w.drawn?.code,'holding',!!c?.held,'buzz',a.buzz.asked,'pulses',w.pulses,'use',a.use,a.lines);
      save();return a;
    }
    const startAt=await sample('start');
    expect(!startAt.near&&!startAt.way.near&&!startAt.body.said&&!startAt.squeeze&&!startAt.trigger,'outside reach first');
    const touch=await sample('touch');
    expect(touch.way.near===exists&&!touch.way.cur?.held&&!touch.use,'approach before squeeze');
    const grip=await sample('squeeze');
    const kept=await sample('held');
    const released=await sample('release');
    const pulses=startAt.way.pulses+Number(exists);
    expect(grip.step===touch.step+1&&kept.step===grip.step+1&&released.step===kept.step+1,'one body step per input');
    expect(grip.squeeze&&kept.squeeze&&!released.squeeze&&grip.use===exists&&!kept.use&&!released.use,'single use only for a physical edge');
    expect([grip,kept].every(a=>!!a.way.cur?.held===exists&&a.way.pulses===pulses)&&
      !released.way.cur?.held&&released.way.pulses===pulses,'hold and release, one pulse at most');
    expect(grip.body.said===(exists?warning+'.':''),'timed refusal only for actual grip');
    const direct=await sample('trigger');
    const up=await sample('triggerUp');
    expect(up.step===direct.step+1&&up.picture===direct.picture+1,'one picture of trigger pressure');
    expect(direct.trigger&&!up.trigger&&direct.use===!exists&&!up.use&&direct.way.pulses===pulses&&up.way.pulses===pulses,
      'centre trigger uses the bare spot, not an edge');
    expect(direct.body.said===warning+'.'&&up.body.said===warning+'.'&&
      (exists?direct.body.until===released.body.until:direct.body.until>released.body.until),
      'timed refusal in the body, no duplicate in either eye');
    s=trace.end.s;
    const result=trace.end.b;
    row.end=result;
    const event=exists?grip:direct;
    expect(event.body.until===event.step+150&&up.body.until===event.body.until&&result.until===event.body.until&&
      !s.intent?.use&&result.step===up.step+30&&result.said===warning+'.','timer not renewed or use stuck after release');
    expect(s.game.phase==='free'&&s.game.holding<0&&result.hidden===null&&!result.entering&&result.holding===null&&
      s.way.pulses===pulses,'still outside after two rule ticks');
    save();
  }
  await page.close();
  clean();check(!report.network.length&&!errors.length&&!report.stacks.length,'no console, page or request errors');
  const failed=report.checks.filter(c=>!c.ok);
  console.log(report.checks.length,'checks;',failed.length,'failures;',report.frames.length,'stereo pictures');
  assert(!failed.length);
  report.pass=true;
} catch(e){
  report.failure=String(e.stack??e);throw e;
} finally {
  await browser?.close();await site.close();save();
}
process.exit(0);
