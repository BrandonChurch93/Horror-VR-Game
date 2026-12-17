// R405. Two-eye observation of a first handle settling and the hand actually taking the next grip.
// Run on an isolated, already built checkout: node tools/lib/repair-hand-live.mjs ROOT TAG [J7,J8] [--surfaces]
// Synthetic night/positions like xrfix; no rule work, part poses or possession written by this tool.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import {gzipSync} from 'node:zlib';
import {watchRepairSurfaces} from './repair-grip-surfaces.mjs';

const [rootArg,tag,only='J7,J8',mode,...extra]=process.argv.slice(2);
assert(!extra.length&&(!mode||mode==='--surfaces'));
const surfaces=mode==='--surfaces';
assert(rootArg && /^[a-z0-9-]+$/i.test(tag) && ['J7','J8','J7,J8'].includes(only));
const root=path.resolve(rootArg), dest=path.resolve('out/work','repair-hand-'+tag);
const file=p=>path.join(root,p), data=p=>fs.readFileSync(file(p)), json=p=>JSON.parse(data(p));
const hash=v=>createHash('sha256').update(v).digest('hex');
const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
const load=p=>import(pathToFileURL(file(p)).href);
const {ROOT,serve,launch,openGame}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_HZ:hz,RULES_DT:dt}=await load('src/core/time.js');
const {XR}=await load('src/xr/numbers.js');
const map=json('data/map.json'), rooms=json('data/rooms.json'), nav=json('data/nav.json');
const scripts=fs.readdirSync(file('dist/assets')).filter(s=>/^index-.*\.js$/.test(s));
assert.equal(scripts.length,1);assert.equal(ROOT,root);
const asset='assets/'+scripts[0], bundle=hash(data('dist/'+asset));
const rev=git('rev-parse','HEAD'), head=1.7, per=3, seed=1;
const starts={J7:[58.55,23.25],J8:[58.25,39.05]}; // Same floor positions as VR 214; head aimed at the two grips.
const out={rev,tree:git('rev-parse','HEAD^{tree}'),asset,bundle,head,per,seed,hz,dt,
  iwer:json('node_modules/iwer/package.json').version,version:hash(data('tools/xrfixdo.mjs')),
  jobs:{},errors:[],network:[],checks:[],pass:false};
function guard(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert(!git('status','--porcelain','--','src','config','public','data','tools/xrfixdo.mjs','index.html','vite.config.js'));
  assert.equal(hash(data('dist/'+asset)),bundle);
}
const save=()=>fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(out,null,2)+'\n');
const near=(a,b)=>Number.isFinite(a)&&Math.abs(a-b)<1e-6;
const dist=(x,y)=>Math.hypot(...x.map((a,i)=>a-y[i]));
guard();fs.mkdirSync(dest);save();
let browser,loaded;
const site=await serve({dist:true});
try {
  browser=await launch();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);
    if(surfaces)await p.addInitScript(watchRepairSurfaces);
    p.on('response',r=>{if(r.url()===site.url+asset)loaded=r;if(r.status()>=400)out.network.push([r.url(),r.status()]);});
    p.on('requestfailed',r=>out.network.push([r.url(),r.failure()?.errorText]));
    await p.addInitScript({content:data('node_modules/iwer/build/iwer.min.js').toString()+
      '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
    return p;
  }};
  const size=surfaces?{width:640,height:320}:{width:1440,height:720};
  const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed,xrlight:'right'},size);
  out.errors=errors;out.commit=info.commit;
  assert(loaded?.ok() && hash(await loaded.body())===bundle,'wrong production JS');
  assert(info.commit.length>=7 && rev.startsWith(info.commit));
  await installHand(page,head);
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR?.state().presenting,null,{timeout:180000});
  out.start=await page.evaluate(async ({times,only,head,hz,per})=>{
    const H=window.__headset,X=window.__gameXR,R=X.rules,fx=window.__fx;
    H.position.set(0,head,0);H.quaternion.set(0,0,0,1);
    H.controllers.left.position.set(-.42,head-.48,-.24);
    X.hold(true,15);
    R.wakes=R.wakes.map(()=>100000);R.jobs.times=times;R.jobs.jitter=0;R.night=36000;
    const title=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+15);
    if(title.phase!=='title')throw Error('Expected title');
    const trigger=v=>H.controllers.right.setButtonValueImmediate('trigger',v);
    trigger(1);await X.after(1);trigger(0);let st=await X.after(1);
    if(st.phase!=='night'||!st.game.torch||st.settings.light!=='right')throw Error('Night did not start with right light');
    X.hold(true,hz);
    for(let i=0;i<40&&!only.every(c=>fx.fault(c)?.fixedAt<0);i++)st=await X.after(1);
    X.hold(true,per);
    if(!only.every(c=>fx.fault(c)?.fixedAt<0))throw Error('Fault missing');
    return {phase:st.phase,step:st.step,t:window.__game.night().t,trigger:'right',hand:'left',views:st.views};
  },{times:nav.jobs.map((_,i)=>2+i),only:only.split(','),head,hz,per});
  console.log('IWER',out.iwer,'verified',out.rev,bundle,'night',out.start);save();
  for(const code of only.split(',')){
    const spec=map.jobs.find(j=>j.code===code), move=rooms[spec.room].own_things.find(o=>o.code===code).move;
    const w=move.map(p=>p.share??1), first=spec.secs*w[0]/(w[0]+w[1]);
    assert.equal(move.length,2);
    const job=out.jobs[code]={first,secs:spec.secs,move,trace:[],frames:[]};
    const shot=await page.evaluate(async ({code,xy,first,secs,dt,hz,per,head,surfaces})=>{
      const X=window.__gameXR,G=window.__game,F=window.__fx;
      const [x,z]=xy,deg=v=>v*180/Math.PI,rows=[],frames={};
      const ref=G.things().faults.find(p=>p.code===code);
      const yaw=deg(Math.atan2(x-ref.x,z-ref.z));
      let st=await F.stand(x,z,yaw,0);
      if(!st||!F.piece(code,st).real)throw Error(code+' cannot stand at the repair');
      const [h,k]=F.piece(code,st).parts;
      if(h.kind!=='handle'||k.kind!=='knob')throw Error('Need real room handle and knob');
      const centre=h.way.at(-1).map((v,i)=>(v+k.at[i])*.5);
      const pitch=deg(Math.atan2(centre[1]-head,Math.hypot(x-centre[0],z-centre[2])));
      const pose=[x,z,yaw,pitch];
      st=await F.stand(...pose);F.light(...F.piece(code,st).parts[0].handle);
      await X.after(24);
      const fault=()=>F.fault(code);
      // One frame per observation. For a multi-frame controller calibration only its result
      // is sampled (an extra picture with zero steps); do not pair it with an earlier image.
      const sample=async (tag,action,photo=false)=>{
        const prev=X.state(),[q,shot]=await Promise.all([action(),photo?X.picture('image/jpeg',.98):null]);
        const t=q.st??q,s=shot?.state??t,now=X.state(),f=fault(),p=F.piece(code,s);
        if(s.counts.pictures!==t.counts.pictures||now.counts.pictures!==t.counts.pictures||
           s.game.steps!==t.game.steps||s.step!==now.step||s.hold!==per||
           s.phase!=='night'||s.views!==2||!s.presenting)throw Error(code+' unsynchronised '+tag);
        const g=G.things().grips.filter(r=>r.code===code);
        const row={tag,step:s.step,steps:s.game.steps,delta:s.step-prev.step,serial:s.counts.pictures,
          tier:s.tier,eyes:s.pace.eyes,rig:s.rig,t:G.night().t,worked:f.worked,fixedAt:f.fixedAt,
          focus:s.game.focus,prompt:s.game.prompt,lines:s.words.promptLines,veil:s.veil,torch:s.game.torch,
          use:!!s.intent?.use,squeeze:s.wish.grab,gloveShown:s.hands.leftShown,grip:s.fix.hand?.grip,
          held:p.parts.map(a=>!!a.held),xr:[p.parts[0].handle,p.parts[1].at],room:g.map(a=>a.at),
          bodies:g.map(a=>a.body),v:g.map(a=>a.value),progress:g.map(a=>a.progress),turn:p.turn,
          wrist:p.parts[1].turned,wanted:p.parts[1].wanted};
        rows.push(row);return {row,url:shot?.url};
      };
      const scans={};
      const take=(key,q)=>{
        if(!q.url)throw Error('Missing '+key);
        q.row.image=key;frames[key]=q.url;
        if(surfaces&&['open','rest','retake','knob-mid','knob-end','done'].includes(key))
          scans[key]=window.__repairSurfaces(q.row.bodies[1],q.row.serial);
      };
      const one=()=>X.after(1),still=()=>X.after(0);
      const begin=await sample('begin',one,true);take('begin',begin);
      if(begin.row.focus?.kind!=='job'||!begin.row.prompt.includes(fault().fix??'')||begin.row.worked!==0)
        throw Error(code+' start '+begin.row.prompt);
      await F.touch(code);take('take',await sample('take',still,true));
      const stroke=async (tag,to,mid)=>{
        let seen=false;
        for(let n=0;n<(secs+2)*hz/per&&fault().worked<to;n++){
          const w=fault().worked;
          const q=await sample(tag,()=>F.work({code,most:per,upTo:to}),
            w>=to-dt||(!seen&&w>=mid-dt));
          if(!seen&&q.row.worked>=mid){seen=true;take(tag+'-mid',q);}
          if(q.row.worked===to){take(tag+'-end',q);return;}
        }
        throw Error(code+' did not reach '+to+' s; work '+fault().worked);
      };
      await stroke('handle',first,first/2);
      take('open',await sample('open',()=>F.release(code,'handle'),true));
      for(let i=1;i<=2*hz/per;i++){
        const name=({1:'next',2:'moving',4:'last-quarter',[2*hz/per]:'rest'})[i];
        const q=await sample('wait',one,!!name);if(name)take(name,q);
      }
      F.aim(...F.piece(code).parts[1].at);
      await F.touch(code);take('retake',await sample('retake',still,true));
      await stroke('knob',secs,(secs+first)/2);
      take('done',await sample('done',()=>F.release(code,'knob'),true));
      return {pose,rows,frames,scans};
    },{code,xy:starts[code],first,secs:spec.secs,dt,hz,per,head,surfaces});
    job.pose=shot.pose;job.trace=shot.rows;
    if(surfaces){
      const raw=gzipSync(JSON.stringify(shot.scans)),name=code+'-meshes.json.gz';
      fs.writeFileSync(path.join(dest,name),raw,{flag:'wx'});
      job.scans={name,hash:hash(raw),bytes:raw.length,keys:Object.keys(shot.scans)};
      console.log('Surface samples',code,job.scans);
    }
    for(const [key,url] of Object.entries(shot.frames)){
      assert(url.startsWith('data:image/jpeg;base64,'));
      const jpg=Buffer.from(url.split(',')[1],'base64'),name=code+'-'+key+'.jpg';
      fs.writeFileSync(path.join(dest,name),jpg,{flag:'wx'});
      job.frames.push({key,name,hash:hash(jpg),bytes:jpg.length});
    }
    const img=k=>job.trace.find(r=>r.image===k);
    const end=img('handle-end'),open=img('open'),rest=img('rest'),next=img('retake'),done=img('done');
    const wait=job.trace.filter(r=>['open','wait'].includes(r.tag));
    const settle=wait.find(r=>near(r.v[0],move[0].to));
    const judge=(ok,what)=>{out.checks.push({code,ok:!!ok,what});if(!ok)console.error('FAIL',code,what);};
    judge(img('begin').prompt.includes(spec.fix)&&job.trace.every(r=>r.torch&&r.eyes.length===2&&
      r.bodies.every((b,i)=>b===move[i].body+'@'+code)&&r.room.length===2&&
      r.xr.every((p,i)=>dist(p,r.room[i])<1e-6)),'two drawn eyes and matching room/XR points');
    judge(img('take').held[0]&&end.held[0]&&end.squeeze&&end.worked===first&&open.step-end.step===per&&
      open.steps-end.steps===per&&wait.length===1+2*hz/per&&rest.step-open.step===2*hz&&rest.t-open.t===2,
      'first grip, count, release on next reading and two seconds open');
    judge(wait.every((r,i)=>r.step===open.step+i*per&&r.worked===first&&r.fixedAt<0&&!r.use&&!r.squeeze&&
      r.held.every(v=>!v)&&dist(r.grip,open.grip)<1e-6&&near(r.v[1],move[1].from)),'no hand movement, ownership, work or early turn');
    judge(settle&&settle.step-end.step<=dt*hz+per-1&&wait.every((r,i)=>!i||r.progress[0]>=wait[i-1].progress[0]),
      'only the earned final quarter of the first part settles');
    judge(next.held[1]&&next.squeeze&&next.worked===first&&dist(next.grip,next.room[1])<=XR.fix.grip&&
      near(next.v[1],move[1].from)&&done.worked===spec.secs&&done.fixedAt-next.t===spec.secs-first&&
      !done.held.some(Boolean)&&done.v.every((v,i)=>near(v,move[i].to)),'fresh second grip and full remaining time');
    job.reading={coastMm:1000*dist(open.room[0],rest.room[0]),afterOpenSteps:settle?.step-open.step,
      handToHandleMm:[open,rest].map(r=>1000*dist(r.grip,r.room[0])),
      handToKnobMm:1000*dist(next.grip,next.room[1]),remainingSeconds:done.fixedAt-next.t,
      coastingTurn:rest.v[1]-open.v[1],endpoint:done.v};
    console.log(code,'stereo',job.frames.length,'pose',job.pose,'readings',job.trace.length,job.reading);save();
  }
  guard();assert.deepEqual(errors,[]);assert.deepEqual(out.network,[]);
  out.pass=out.checks.every(c=>c.ok);console.log(out.pass?'PASS':'FAIL',out.checks.length,'checks');
  if(!out.pass)process.exitCode=2;
} catch(e){out.failure=String(e.stack??e);throw e;}
finally {save();await browser?.close();await site.close();}
