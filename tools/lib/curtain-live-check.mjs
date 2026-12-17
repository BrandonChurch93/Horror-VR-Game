// R425: inspect the two real curtain instances on the very render that supplies
// both eyes. No synthetic cloth, cover overrides, injected use or rule changes.
// node tools/lib/curtain-live-check.mjs <new-tag> left|right --root=<built joint checkout>
// --absent=<corresponding open tag> repeats the reach with the cover taken down.
// --walk instead visits the open spot from the stick, closes away from centre,
// measures travel to the first use and walks away facing out after the exit.
// --cadence=20 or 50 compares a normal grip with a close between body steps.
// --walk --sight=<straight walk tag> turns the head only toward mid-stroke.
// Stop this comparison at the first signal; the straight walk checks entry/exit.
// Contact reads actual skin, solid volumes and eye matrices, not just controller centres.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {watchContact,measureContact,gloveLayout} from './curtain-contact.mjs';

const {positionals,values}=parseArgs({allowPositionals:true,options:{
  absent:{type:'string'},root:{type:'string'},walk:{type:'boolean'},cadence:{type:'string'},sight:{type:'string'}
}});
const walk=!!values.walk;
const sight=values.sight;
assert(sight===undefined||(walk&&/^[a-z0-9-]+$/i.test(sight)));
const cadence=values.cadence===undefined?0:Number(values.cadence);
assert(values.cadence===undefined||([20,50].includes(cadence)&&!walk&&!values.absent));
assert(!(walk&&values.absent),'Walking needs the real curtain');
const [tag,hand]=positionals;
assert(positionals.length===2 && /^[a-z0-9-]+$/i.test(tag) && ['left','right'].includes(hand));
const root=path.resolve(values.root??'.'),dest=path.resolve('out/work','curtain-live-'+tag);
const file=f=>path.join(root,f),read=f=>fs.readFileSync(file(f)),json=f=>JSON.parse(read(f));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const load=f=>import(pathToFileURL(file(f)).href);
const hash=buf=>createHash('sha256').update(buf).digest('hex');
const model=json('data/hands.json').left,layout=gloveLayout(read('dist/'+model.file),model);
const absent=values.absent,light=hand==='left'?'right':'left',side=hand==='left'?-1:1;
const nav=json('data/nav.json'),map=json('data/map.json'),head=json('config/measure.json').probe.eye;
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_DT}=await load('src/core/time.js');
const stride=json('config/rules.json').player.walk*BODY_DT;
assert.equal(ROOT,root);
const entry=fs.readdirSync(file('dist/assets')).filter(n=>/^index-.*\.js$/.test(n));
assert.equal(entry.length,1);
const asset='assets/'+entry[0],bundle=hash(read('dist/'+asset));
const report={revision:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}'),asset,bundle,
  seed:absent?1:3,hand,light,absent,walk,cadence,iwer:json('node_modules/iwer/package.json').version,
  trace:[],frames:[],checks:[],errors:[],network:[],stacks:[],pass:false};
function clean(){
  assert.equal(git('rev-parse','HEAD'),report.revision);
  assert(!git('status','--porcelain','--','src','data','config','public','index.html','vite.config.js'));
  assert.equal(hash(read('dist/'+asset)),bundle);
}
const dist=(a,b)=>a&&b?Math.hypot(...a.map((v,i)=>v-b[i])):Infinity;
const code='H19',i=nav.hides.findIndex(q=>q.code===code),h=nav.hides[i];
const grip=json('data/rooms.json').paintings.own_things.find(q=>q.code===code)?.grip;
assert.deepEqual(grip,[47.24,1.05,38.81],'Joint tree required, not a stand-in grip');
const warning=h.name+': '+map.hides.find(q=>q.code===code).blocked;
if(absent){
  assert(/^[a-z0-9-]+$/i.test(absent));
  const open=JSON.parse(fs.readFileSync(path.join(path.dirname(dest),'curtain-live-'+absent,'report.json')));
  assert(!open.absent && open.hand===hand && open.bundle===bundle&&open.tree===report.tree && open.slots?.length===2);
  report.slots=open.slots;
}
let straight;
if(sight){
  const r=JSON.parse(fs.readFileSync(path.join(path.dirname(dest),'curtain-live-'+sight,'report.json')));
  assert(r.walk&&!r.sight&&!r.absent&&r.hand===hand&&r.tree===report.tree&&r.bundle===bundle&&r.onset);
  straight=Object.fromEntries(r.trace.map(t=>[t.key,t]));
  const t=straight.onset,pos=t.rig,goal=t.glove.map((v,j)=>v+t.way.cur.way[j]*t.way.cur.need/2);
  const target=Math.atan2(pos.x-goal[0],pos.z-goal[2]),delta=target-pos.yaw*Math.PI/180;
  report.sight={tag:sight,goal,local:Math.atan2(Math.sin(delta),Math.cos(delta)),target};
}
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
    await p.addInitScript(watchContact);
    p.on('pageerror',e=>report.stacks.push(e.stack??String(e)));
    p.on('requestfailed',r=>report.network.push([r.url(),r.failure()?.errorText]));
    p.on('response',r=>{
      if(r.url()===site.url+asset)loaded=r;
      if(r.status()>=400)report.network.push([r.url(),r.status()]);
    });
    await p.addInitScript({content:init+'\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
    return p;
  }};
  const {page,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:report.seed,xrlight:light},{width:1440,height:720});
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
      window.__hemNotice=()=>{
        const b=night.body.state;
        return {step:b.steps,events:night.inputs.filter(o=>o.hide>=0||o.leave).map(o=>[o.hide,o.leave])};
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
  assert.equal(report.shut.includes(code),!!absent);
  const dx=h.x-h.ex,dz=h.y-h.ey,d=Math.hypot(dx,dz);
  report.pose=[h.ex-.4*dx/d,h.ey-.4*dz/d,Math.atan2(-dx,-dz)*180/Math.PI,-27];
  console.log('IWER',report.iwer,'working hand',hand,'seed',report.seed,report.bundle);
  const results=await run(async ({hand,grip,pose,slots,absent,code,walk,cadence,sight})=>{
    const X=window.__gameXR,G=window.__game,C=window.__headset.controllers[hand],fx=window.__fx;
    const trace=[];
    const squeeze=v=>C.setButtonValueImmediate('squeeze',v);
    const forward=y=>window.__headset.controllers.left.updateAxes('thumbstick',0,y);
    const at=d=>[grip[0]-d,grip[1],grip[2]];
    // Resolve the two indices by unique centre, never by array order alone.
    // The absent case looks up exactly those two slots on the identical bundle.
    const matrices=cover=>{
      const all=G.boxes()[0][0];
      if(!slots) {
        if(cover.drawn.length!==2)throw Error('Expected a pair of curtains');
        slots=cover.drawn.map(point=>{
          const hits=[];
          for(let k=0;k<all.length;k+=16){
            if(Math.hypot(...point.map((x,j)=>x-all[k+12+j]))<.0001)hits.push(k/16);
          }
          if(hits.length!==1)throw Error('Nonunique instance centre: '+hits);
          return hits[0];
        }).sort((a,b)=>all[16*a+12]-all[16*b+12]);
        if(slots[0]===slots[1])throw Error('One curtain counted twice');
      }
      return slots.map(k=>all.slice(k*16,k*16+16));
    };
    // fx.hand calibrates by stepping once per readback, including each correction.
    // Account for these explicitly rather than mistaking them for part of take().
    let setup=null;
    const placeHand=async point=>{
      const before=X.state(),after=await fx.hand('grip',...point);
      setup={point,grip:after.fix.hand?.grip,start:before.game.steps,end:after.game.steps,
        first:before.counts.pictures,last:after.counts.pictures};
    };
    const take=async (key,n=1,photo=false)=>{
      if(n<0||n>60)throw Error('One frame per reading');
      const before=X.hold(true,n||1);
      // Both requests are placed before the very same animation callback. The
      // step, picture serial and independent session observation must agree.
      const [state,snap]=await Promise.all([X.after(n),photo?X.picture('image/png'):null]);
      X.hold(true,1);
      const s=snap?.state??state,b=window.__hemNotice(),cover=G.things().covers.find(c=>c.code===code);
      if(s.counts.pictures!==state.counts.pictures||s.game.steps!==state.game.steps||
         b.step!==s.game.steps||X.state().counts.pictures!==s.counts.pictures)throw Error('Unsynchronised '+key);
      const row={key,n,step:b.step,picture:s.counts.pictures,events:b.events,phase:s.phase,views:s.views,
        before:before.game.steps,prevPicture:before.counts.pictures,setup,veil:s.veil,
        presenting:s.presenting,light:s.settings.light,rig:s.rig,game:s.game,player:G.night().player,
        lines:s.words.promptLines,way:s.way,hide:s.hide.on,grip:s.fix.hand?.grip,drawn:s.hands.left,
        local:s.hands.inRig.left,visible:s.hands.leftShown,gloves:s.hands.gloves,
        near:s.hands.near,buzz:s.hands.buzz,canTake:s.hands.canTake,squeeze:s.wish.grab,trigger:s.wish.use,
        use:!!s.intent?.use,heldAt:s.hands.heldAt,thrown:s.thrown,cover,instances:matrices(cover),url:snap?.url};
      if(/^(touch|closed|half|short|offset|onset|again|full|beat\d+|pull\d+)$/.test(key)){
        row.skin=window.__curtainContact(slots[0],absent);
        if(X.state().counts.pictures!==s.counts.pictures||window.__hemNotice().step!==b.step)
          throw Error('Contact sample changed frame: '+key);
      }
      trace.push(structuredClone(row));setup=null;return row;
    };
    X.hold(true,1);
    if(!await fx.stand(...pose))throw Error('Invalid approach');
    fx.light(grip[0]-.080,grip[1]+.06,grip[2]);
    await take('approach',2,true);
    if(walk){
      // Only the first position was supplied. From here on the real controller
      // moves the player. The two grip samples straddle the squeeze with no motion.
      forward(-1);await take('stride',12);forward(0);await take('park',2,true);
      if(sight){
        const p=pose[3]*Math.PI/360,y=sight.local/2;
        // Pitch stays fixed. Rotate the headset, not the player or controller.
        window.__headset.quaternion.set(Math.cos(y)*Math.sin(p),Math.sin(y)*Math.cos(p),
          -Math.sin(y)*Math.sin(p),Math.cos(y)*Math.cos(p));
      }
      fx.light(grip[0]-.08,grip[1]+.06,grip[2]);
      await placeHand(at(.139));await take('offset',1,true);
      squeeze(1);let current=await take('onset',1,true);
      for(const mm of [199,200,201,338,339,340]){
        if(current.use)break;
        fx.put('grip',...at(mm/1000));
        current=await take('pull'+mm,1,true);
      }
      if(!current.use||sight)return {trace,slots};
    }else{
      await placeHand(grip);
      await take('touch',1,true);
      squeeze(1);await take('closed',1,true);
      fx.put('grip',...at(.100));await take('half',1,!absent);
      fx.put('grip',...at(.195));await take('short',1,true);
      squeeze(0);await take('letGo');
      await take('return',11,!absent);
      await take('rest',15,!absent);
    }
    if(cadence){
      // Already back at rest after the normal 195 mm pull. Use the very same
      // calibrated centre on a fresh hold. The first clenched picture gets no
      // body tick; move only after that picture, with the grip still closed.
      await placeHand(grip);await take('offset',1,true);
      squeeze(1);let current=await take('onset',0,true);
      for(const mm of [cadence,100,199,200,201,199+cadence,200+cadence,201+cadence]){
        if(current.use)break;
        fx.put('grip',...at(mm/1000));current=await take('beat'+mm,1,true);
      }
      return {trace,slots};
    }
    if(!absent&&!walk){
      // No movement during this grip transition. Keep the old jump visible
      // if it occurs, separately from the pull that actually enters the spot.
      await placeHand(at(.139));await take('offset',1,true);
      squeeze(1);await take('onset',1,true);
      squeeze(0);await take('settled',20);
      await placeHand(grip);squeeze(1);await take('again');
      fx.put('grip',...at(.205));await take('full',1,true);
      fx.put('grip',...at(.23));await take('over');
    }
    if(!absent){
      squeeze(0);await take('in',30,true);await take('turned',1);
      await take('inside',59);let spot=await take('look',15,true);
      if(spot.game.phase==='hidden'&&spot.way.drawn?.mode==='out'){
        const e=spot.way.drawn;
        window.__headset.quaternion.set(0,0,0,1);
        await placeHand(e.rest);await take('insideGrip',1,true);
        squeeze(1);await take('leaving');
        fx.put('grip',...e.rest.map((v,j)=>v+e.way[j]*(e.need+.01)));
        await take('out',1,true);
        squeeze(0);await take('exiting',20);
        await take('outside',60,true);
        if(walk){
          await take('wait',15);
          forward(-1);
          await take('away10',10,true);
          await take('away11',1,true);
          await take('away12',1);
          forward(0);await take('stop',2,true);
        }
      }
    }
    return {trace,slots};
  },{hand,grip,pose:report.pose,slots:report.slots,absent:!!absent,code,walk,cadence,sight:report.sight});
  report.slots=results.slots;
  await page.close();
  for(const row of results.trace){
    const {url,skin,...r}=row;
    if(skin){
      const raw=gzipSync(JSON.stringify(skin)),name=r.key+'-mesh.json.gz';
      fs.writeFileSync(path.join(dest,name),raw,{flag:'wx'});
      r.sample={name,sha:hash(raw)};
      try {
        const contact=measureContact(skin,!!absent);
        check(skin.indices.length===layout.indices.length&&skin.indices.every((v,i)=>v===layout.indices[i]),
          r.key+': working glove index order matches the asset');
        r.contact=contact;
      }
      catch(e){r.contactError=String(e.message);check(false,r.key+': '+r.contactError);}
    }
    if(url){
      const native=Buffer.from(url.split(',')[1],'base64');
      const {width,height}=await sharp(native).metadata();
      assert(width===1440&&height===720);
      if(r.key==='in')r.peakRGB=(await sharp(native).removeAlpha().stats()).channels.slice(0,3).map(c=>c.max);
      // Keep all evidence at native size; a compressed working copy saves disk.
      const out=await sharp(native).jpeg({quality:97,chromaSubsampling:'4:4:4'}).toBuffer();
      const name=r.key+'.jpg';
      fs.writeFileSync(path.join(dest,name),out,{flag:'wx'});
      report.frames.push({key:r.key,name,step:r.step,picture:r.picture,width,height,sha:hash(out),pngHash:hash(native)});
    }
    report.trace.push(r);
  }
  save();clean();
  const trace=report.trace,by=Object.fromEntries(trace.map(r=>[r.key,r]));
  const close=(a,b,eps=.00001)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<eps;
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  let last=null;
  for(const r of trace){
    const expect=(v,t)=>check(v,r.key+': '+t);
    const [a,e]=r.instances,w=r.way;
    expect(r.presenting&&r.phase==='night'&&r.views===2&&r.light===light,'same-step stereo');
    expect(!r.heldAt&&r.game.holding<0&&!r.canTake&&!r.thrown&&!r.trigger,'no pickup, throw or trigger');
    expect(r.gloves==='on'&&r.visible&&Array.isArray(r.local),'working glove drawn');
    if(r.sample){
      const m=r.contact;
      expect(m&&m.triangles===layout.triangles&&m.vertices===layout.vertices&&m.points===layout.points&&
        m.mirrored===(hand==='right')&&
        dist(m.origin,r.drawn)<.0001&&m.slot===report.slots[0],'same working skin in both eyes');
      if(!absent&&m){
        expect(dist(m.bar.centre,w.bar)<.0001&&dist(m.cloth.centre,a.slice(12,15))<.0001&&
          close(m.cloth.bounds[1][0],a[12]+a[0]/2),'same bar and fabric');
        for(const [i,e] of m.eyes.entries())expect(e.allIn,'full glove and handle in '+(i?'right':'left')+' eye');
        console.log('skin',r.key,'bar triangles',m.bar.hits,'gap mm',m.bar.lower*1000,m.bar.upper*1000,
          'cloth triangles',m.cloth.hits,'eye gaps px',m.eyes.map(e=>e.xGap));
      }
    }
    expect(r.step===r.before+r.n&&r.picture===r.prevPicture+1,'exact requested step and frame advance');
    const a0=r.setup;
    if(['touch','offset','again','insideGrip'].includes(r.key)){
      expect(a0&&a0.start===last.step&&a0.first===last.picture&&a0.end===r.before&&a0.last===r.prevPicture&&
        a0.end-a0.start>=1&&a0.end-a0.start<=4&&a0.end-a0.start===a0.last-a0.first&&
        dist(a0.point,a0.grip)<.0005&&dist(a0.grip,r.grip)<.0005,'account for every placement step and readback');
    }else if(last)expect(!a0&&r.before===last.step&&r.prevPicture===last.picture,'no steps outside this sample');
    const angle=r.rig.yaw*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
    if(r.local){
      const [x,y,z]=r.local;
      r.glove=[r.rig.x+c*x+s*z,r.rig.y+y,r.rig.z-s*x+c*z];
      expect(dist(r.glove,r.drawn)<.0001,'drawn glove agrees with its world transform');
      r.inputGap=dist(r.glove,r.grip);
      if(r.key==='in'){
        // XR reads the grip on the input rig. Only the first image entering the
        // spot turns the rig immediately afterwards (body.face, under a cut).
        // Check BOTH placements and the pixels, not just the fact of a turn.
        const yaw=last.rig.yaw*Math.PI/180;
        const prior=[r.game.shownX+Math.cos(yaw)*x+Math.sin(yaw)*z,r.rig.y+y,
          r.game.shownZ-Math.sin(yaw)*x+Math.cos(yaw)*z];
        expect(r.game.phase==='entering'&&close(Math.abs(last.rig.yaw-r.rig.yaw),180)&&
          dist(prior,r.grip)<.0001&&close(r.rig.x,r.game.x)&&close(r.rig.z,r.game.z),'pre-turn input and post-turn rig');
        expect(r.veil.cut===1&&r.veil.dark===1&&equal(r.peakRGB,[0,0,0])&&!r.use&&!w.cur&&!w.bar&&!w.inner&&
          !r.squeeze&&!r.lines.length,'turn fully black and non-interactive in both eyes');
      }else expect(r.inputGap<.0001,'actual rendered glove and hand point agree');
    }
    last=r;
    if(absent){
      expect(w.absent.includes(code)&&!w.cur&&!w.drawn&&!w.bar&&!w.inner&&!w.pulses&&w.pull.m===null,
        'no active or drawn marker');
      expect(r.game.phase==='free'&&!r.use&&!r.near&&!r.buzz.asked&&!r.events.length,'no action or feedback');
      expect(r.cover.drawn.length===0&&[a,e].every(m=>m[0]===0&&m[5]===0&&m[10]===0),'both cover instances hidden');
      expect(equal(r.lines,[warning])&&r.game.prompt===warning,'one unchanged warning');
    }else{
      const [start,other]=trace[0].instances,pull=w.pull.m;
      expect(Number.isFinite(pull)&&pull>=0&&pull<=.2,'finite clamped reader');
      expect(equal(other,e)&&a.every((v,k)=>k===0||k===12||v===start[k]),'east and stationary axes unchanged');
      expect(r.cover.drawn.length===2&&r.instances.every((m,k)=>
        dist(m.slice(12,15),r.cover.drawn[k])<.0001&&close(m[0],r.cover.wide[k],.0001)),'widths and centres in the two checked slots');
      const x=r.hem=a[12]+a[0]/2;
      r.support=a[12]-a[0]/2;
      expect(close(r.support,start[12]-start[0]/2)&&close(x,grip[0]-pull)&&close(start[0]-a[0],pull),'fixed support, moving west hem');
      if(w.bar){
        r.gap=x-w.bar[0];
        expect(w.drawn?.hem&&w.drawn.code===code&&w.panel===null&&close(r.gap,0)&&
          close(w.bar[1],grip[1])&&close(w.bar[2],grip[2]),'grip on hem, no extra panel');
      }
    }
    console.log(r.key,r.step,r.game.phase,'pull',w.pull.m,'grip',r.grip?.[0],'hem',r.hem,'use',r.use);
  }
  if(!walk)check(['closed','half','short'].every(k=>by[k].squeeze)&&!by.letGo.squeeze,'squeeze sequence');
  if(!absent&&!walk){
    for(const [k,target] of [['closed',0],['half',.1],['short',.195]]){
      const r=by[k];check(r.way.cur?.held&&close(r.way.pull.m,target,.0005)&&
        dist(r.glove,r.way.bar)<.0005&&!r.use,k+': real material follows grip and glove before entry');
    }
    check(by.short.game.phase==='free'&&!by.rest.events.length&&by.rest.game.phase==='free','195 mm did not enter');
    check(close(by.letGo.way.pull.m,by.short.way.pull.m-.5/60)&&close(by.return.way.pull.m,by.short.way.pull.m-.1)&&
      by.rest.way.pull.m===0&&equal(by.rest.instances,by.touch.instances),'return to identical geometry');
    if(!cadence)check(by.full.use&&by.full.way.pulses===1&&by.full.way.pull.m===.2&&
      !by.over.use&&by.over.way.pull.m===.2,'one entry and clamped overpull');
  }
  if(cadence){
    const a=by.offset,b=by.onset,first=by['beat'+cadence],beats=trace.filter(r=>r.key.startsWith('beat'));
    check(!a.squeeze&&b.squeeze&&b.step===a.step&&b.picture===a.picture+1&&
      dist(grip,a.glove)<.0005&&dist(a.glove,b.glove)<.0001&&!b.use&&!b.way.cur?.held,
      'squeeze with no intervening motion or body step');
    check(first.step===b.step+1&&first.way.cur?.held&&beats.every(r=>r.squeeze&&
      close(b.glove[0]-r.glove[0],Number(r.key.slice(4))/1000)&&
      close(b.glove[1],r.glove[1])&&close(b.glove[2],r.glove[2])),'actual travel after a zero-step squeeze');
    const rows=report.beat=beats.map(r=>({key:r.key,step:r.step,metres:b.glove[0]-r.glove[0],
      cloth:r.way.pull.m,use:r.use,pulses:r.way.pulses}));
    check(beats.filter(r=>r.use).length===1&&beats.at(-1).use&&beats.at(-1).way.pulses===1&&
      close(beats.at(-1).way.pull.m,.2),'single observed entry request');
    if(!close(rows[0].cloth,rows[0].metres)||!close(rows.at(-1).metres,.2,.0011))
      report.finding='Closure before a body step lost hand travel';
    console.log('After zero-step squeeze:',rows);
  }
  if(!absent&&!cadence){
    const movement=dist(by.onset.glove,by.offset.glove),jump=by.offset.hem-by.onset.hem;
    report.onset={movement,jump};
    check(movement<.0001&&by.onset.way.cur?.held,'stationary onset probe engaged');
    if(jump>.001)report.finding='Cloth moved on squeeze without matching hand movement';
  }
  if(!absent&&!cadence&&!sight){
    const initial=walk?by.park:by.touch;
    check(by.in?.game.phase==='entering'&&by.look?.game.phase==='hidden'&&by.look.hide&&
      by.look.way.inner&&by.look.player.hidden===code&&equal(by.look.instances,initial.instances),'inside with curtain at rest');
    check(by.out?.use&&by.out.way.pulses===2&&by.out.way.pull.m===0&&by.exiting?.game.phase==='exiting','push from inside');
    check(by.outside?.game.phase==='free'&&by.outside.player.hidden===null&&
      close(by.outside.game.x,h.ex)&&close(by.outside.game.z,h.ey)&&equal(by.outside.events,[[i,false],[-1,true]])&&
      equal(by.outside.instances,initial.instances),'single hide and exit back onto the approach');
  }
  if(walk){
    const aligned=(r,z)=>close(r.game.x,h.ex)&&close(r.game.z,z)&&r.game.phase==='free';
    check(aligned(by.stride,report.pose[1]+12*stride)&&close(by.stride.game.speed,stride/BODY_DT)&&
      by.stride.game.pace==='walk'&&aligned(by.park,h.ey)&&by.park.game.pace==='still','stick to entry then neutral');
    check(!by.offset.squeeze&&by.onset.squeeze&&dist(by.offset.glove,[grip[0]-.139,...grip.slice(1)])<.0005,
      'hand 139 mm outward before closing');
    const pulls=trace.filter(r=>r.key.startsWith('pull'));
    const get=r=>({key:r.key,step:r.step,metres:by.onset.glove[0]-r.glove[0],
      cloth:r.way.pull.m,use:r.use,pulses:r.way.pulses});
    const first=pulls.find(r=>r.use);
    report.travel=pulls.map(get);
    if(sight){
      const rows=[by.offset,by.onset,...pulls];
      check(rows.every(r=>{
        const old=straight[r.key],delta=r.game.yaw*Math.PI/180-report.sight.target;
        return old&&close(Math.atan2(Math.sin(delta),Math.cos(delta)),0)&&close(old.game.pitch,r.game.pitch)&&
          old.step===r.step&&old.picture===r.picture&&equal(old.rig,r.rig)&&dist(old.glove,r.glove)<1e-6&&
          equal(r.instances,old.instances)&&old.squeeze===r.squeeze&&old.use===r.use;
      }),'head turned toward the path, same pitch, rig, hand, cloth, timing and use as forward');
      check(rows.every(r=>r.contact&&straight[r.key]?.contact&&
         close(r.contact.bar.lower,straight[r.key].contact.bar.lower,1e-6)&&
         r.contact.cloth.hits===straight[r.key].contact.cloth.hits),'contact independent of viewing direction');
    }
    check(first&&first===pulls.at(-1)&&first.way.pulses===1&&first.way.pull.m>=.19999&&pulls.every(r=>
      r.squeeze&&close(r.glove[0],grip[0]-Number(r.key.slice(4))/1000)&&
      close(r.glove[1],grip[1])&&close(r.glove[2],grip[2])),'first entry at measured hand travel');
    if(first&&Math.abs(get(first).metres-first.way.cur.need)>.0011){
      report.finding=[report.finding,'Entry stroke differs from the required pull'].filter(Boolean).join('; ');
    }
    console.log('Moving hand after squeeze:',report.travel);
    if(by.stop){
      const away=report.away=[];
      for(const [key,n] of [['outside',0],['wait',0],['away10',10],['away11',11],['away12',12],['stop',12]]){
        const r=by[key],moving=key.startsWith('away'),yaw=r.game.yaw*Math.PI/180;
        const dot=-(grip[0]-r.game.x)*Math.sin(yaw)-(grip[2]-r.game.z)*Math.cos(yaw);
        const prompt=r.lines.some(s=>s.includes(h.name));
        away.push({key,step:r.step,metres:h.ey-r.game.z,dot,prompt,focused:r.game.focus?.i===i,
          active:r.way.cur?.code===code,drawn:r.way.drawn?.code===code});
        check(aligned(r,h.ey-n*stride)&&r.game.pace===(moving?'walk':'still')&&dot<0,
          key+': stick advance while facing away');
        check(!r.use&&!r.squeeze&&r.way.pulses===2&&equal(r.events,by.outside.events)&&
          equal(r.instances,by.park.instances)&&!r.way.cur?.held,key+': no new use, grab, event or curtain movement');
        check(prompt===r.game.prompt.includes(h.name),key+': board agrees with the body');
      }
      check(!away.at(-1).prompt&&!away.at(-1).focused&&!away.at(-1).active,'prompt and grip clear after walking away');
      console.log('Facing away:',away);
    }
  }
  if(!absent){
    const separated=trace.filter(r=>r.way.cur?.held&&r.contact?.bar.lower>0);
    if(separated.length){
      report.missedHandle=separated.map(r=>r.key);
      report.finding=[report.finding,'Held with a measured air gap to the bar'].filter(Boolean).join('; ');
    }
  }
  check(!report.network.length&&!errors.length&&!report.stacks.length,'no page, console or request errors');
  const failed=report.checks.filter(c=>!c.ok);
  console.log(report.checks.length,'checks;',failed.length,'failures;',report.frames.length,'stereo frames.',report.onset,report.finding);
  report.observed=!failed.length;
  report.pass=report.observed&&!report.finding;
  if(failed.length)process.exitCode=1;
  else if(report.finding)process.exitCode=2; // valid recording with a gameplay defect, not a pass
} catch(e){
  report.failure=String(e.stack??e);throw e;
} finally {
  await browser?.close();await site.close();save();
}
process.exit(process.exitCode??0);
