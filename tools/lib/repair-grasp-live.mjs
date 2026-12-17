// R430, compiled page, no job progress, possession, part or hand mesh edits.
// node tools/lib/repair-grasp-live.mjs BUILT_ROOT TAG left|right [J8,J7] [width]
// The clock, breaks and stands are synthetic. The hand positions are scripted,
// not claims that a player could comfortably make these gestures.
import q from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {observeGrasp} from './repair-grasp-observe.mjs';

const [where,tag,hand,which='J8,J7',size='1280',...extra]=process.argv.slice(2);
q(where&&/^[a-z0-9-]+$/i.test(tag)&&['left','right'].includes(hand)&&!extra.length);
q(['J7','J8','J8,J7','J7,J8'].includes(which));
const width=Number(size),height=width/2,only=which.split(',');
q(Number.isInteger(height)&&width>=640&&width<=1600);
const root=path.resolve(where),dest=path.resolve('out/work/grasp-'+tag);
const file=p=>path.join(root,p),read=f=>fs.readFileSync(file(f)),json=f=>JSON.parse(read(f));
const load=f=>import(pathToFileURL(file(f)).href);
const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
const hash=b=>createHash('sha256').update(b).digest('hex');
const inputs=fs.readFileSync(fileURLToPath(new URL('./repair-grasp-inputs.json',import.meta.url)));
const {fields,takes}=JSON.parse(inputs),poses=takes.map(t=>Object.fromEntries(fields.map((k,i)=>[k,t[i]])));
const {ROOT,serve,launch,openGame}=await load('tools/lib/harness.mjs');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_HZ:hz,RULES_DT:dt}=await load('src/core/time.js');
const nav=json('data/nav.json'),map=json('data/map.json'),rooms=json('data/rooms.json');
const head=json('config/measure.json').probe.eye,light=hand==='left'?'right':'left';
const entry=fs.readdirSync(file('dist/assets')).filter(s=>/^index-.*\.js$/.test(s));
q.equal(ROOT,root);q.equal(entry.length,1);
const asset='assets/'+entry[0],bundle=hash(read('dist/'+asset));
const out={rev:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}'),asset,bundle,inputs:hash(inputs),
  iwer:json('node_modules/iwer/package.json').version,hand,light,only,width,height,hz,dt,head,
  seed:1,errors:[],network:[],jobs:{},complete:false};
function guard(){
  q.equal(git('rev-parse','HEAD'),out.rev);
  q(!git('status','--porcelain','--','src','public','data','config','tools/xrfixdo.mjs','index.html','vite.config.js'));
  q.equal(hash(read('dist/'+asset)),bundle);
}
const save=()=>fs.writeFileSync(path.join(dest,'report.json'),JSON.stringify(out,null,1)+'\n');
const put=(name,b)=>{
  fs.writeFileSync(path.join(dest,name),b,{flag:'wx'});
  return {name,hash:hash(b),bytes:b.length};
};
guard();fs.mkdirSync(dest);save();
// The acceptance build may have been compiled with copyPublicDir:false.
// Do not let Vite serve the HTML fallback as a GLB in that case. Stage a
// read-only view of those exact inputs beside the report, not in the checkout.
async function localSite(){
  const files=folder=>fs.readdirSync(file(folder),{recursive:true,withFileTypes:true})
    .filter(d=>d.isFile()).map(d=>path.relative(file(folder),path.join(d.parentPath??d.path,d.name))).sort();
  const assets=files('public');
  q(assets.includes(json('data/hands.json').left.file)&&assets.includes(json('data/props.json').case_key.file));
  if(assets.every(a=>fs.existsSync(file('dist/'+a)))){
    for(const a of assets)q(read('public/'+a).equals(read('dist/'+a)),a);
    return serve({dist:true});
  }
  const dir=path.join(dest,'site'),links=[];
  for(const [sub,list] of [['dist',files('dist')],['public',assets]])for(const f of list){
    const src=file(sub+'/'+f),to=path.join(dir,f);
    q(to.startsWith(dir+path.sep)&&!fs.existsSync(to)&&fs.realpathSync(src)===src,f);
    fs.mkdirSync(path.dirname(to),{recursive:true});fs.linkSync(src,to);
    const buf=fs.readFileSync(to);q(read(sub+'/'+f).equals(buf));links.push([sub,f,buf.length,hash(buf)]);
  }
  out.mount=put('files.json',Buffer.from(JSON.stringify(links)+'\n'));
  console.log('Read-only local site:',links.length,'files including',assets.length,'public.');
  const {preview}=await import('vite');
  const s=await preview({root,configFile:false,build:{outDir:dir},base:'./',logLevel:'error',
    preview:{host:'127.0.0.1',port:4179,strictPort:true}});
  return {url:s.resolvedUrls.local[0],close:()=>s.httpServer.close()};
}
const site=await localSite();let browser,loaded;
try{
  browser=await launch();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);
    p.on('response',r=>{if(r.url()===site.url+asset)loaded=r;if(r.status()>=400)out.network.push([r.url(),r.status()]);});
    p.on('requestfailed',r=>out.network.push([r.url(),r.failure()?.errorText]));
    p.on('console',m=>{if(m.text().startsWith('R430 ')||m.type()==='error')console.log(m.text());});
    p.on('pageerror',e=>console.error('Page error:',String(e)));
    await p.addInitScript(observeGrasp);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+
      '\n;{const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});d.installRuntime({forceInstall:true});window.__headset=d;}'});
    return p;
  }};
  const {page,info,errors}=await openGame(ctx,site.url,{mode:'live',tier:'quest',seed:out.seed,xrlight:light},{width,height});
  out.errors=errors;q(loaded?.ok()&&hash(await loaded.body())===bundle);q(info.commit.length>=7&&out.rev.startsWith(info.commit));
  console.log('R430 script checked, ready for XR',info.commit);
  await installHand(page,head,hand==='right');
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR?.state().presenting,null,{timeout:180000});
  out.start=await page.evaluate(async ({head,hz,times,hand,light,only})=>{
    const X=window.__gameXR,H=window.__headset,F=window.__fx,R=X.rules;
    X.hold(true,15);H.position.set(0,head,0);H.quaternion.set(0,0,0,1);
    for(const h of [hand,light]){
      H.controllers[h].position.set((h==='left'?-1:1)*(h===hand?.48:.24),head-.45,-.24);
      H.controllers[h].quaternion.set(0,0,0,1);
    }
    R.wakes=R.wakes.map(()=>100000);R.jobs.times=times;R.jobs.jitter=0;R.night=36000;
    const title=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+15);
    if(title.phase!=='title')throw Error('No title');
    const trigger=v=>H.controllers[light].setButtonValueImmediate('trigger',v);
    trigger(1);await X.after(1);trigger(0);let s=await X.after(1);
    if(s.phase!=='night'||s.settings.light!==light||!s.game.torch)throw Error('Wrong hand or start');
    X.hold(true,hz);
    for(let i=0;i<40&&!only.every(k=>F.fault(k)?.fixedAt<0);i++)s=await X.after(1);
    if(!only.every(k=>F.fault(k)?.fixedAt<0))throw Error('Missing job');
    return {step:s.step,views:s.views,phase:s.phase,light:s.settings.light};
  },{head,hz,hand,light,only,times:nav.jobs.map((_,i)=>2+i)});
  console.log('R430 compiled',out.rev,bundle,hand,out.start);save();
  for(const code of only){
    const spec=map.jobs.find(j=>j.code===code),room=spec.room;
    const move=rooms[room].own_things.find(o=>o.code===code).move,w=move.map(p=>p.share??1);
    const first=spec.secs*w[0]/(w[0]+w[1]),trials=poses.filter(p=>p.job===code&&p.hand===hand);
    q.deepEqual(trials.map(t=>t.place),code==='J8'?['A','B','Bt','C']:['A','B','Bt']);
    const body=move[1].body+'@'+code,leaf=move[0].body+'@'+code;
    const prep=await page.evaluate(async ({code,trials,body,first,head,hz,hand})=>{
      const X=window.__gameXR,F=window.__fx,H=window.__headset,C=H.controllers[hand];
      H.quaternion.set(0,0,0,1);C.quaternion.set(0,0,0,1);
      C.position.set(hand==='left'?-.48:.48,head-.48,-.24);X.hold(true,3);await X.after(1);
      const {rig:[x,,z],yaw,gripPoint:t}=trials[0],pitch=Math.atan2(t[1]-head,Math.hypot(t[0]-x,t[2]-z));
      const s=await F.stand(x,z,yaw,pitch*180/Math.PI);
      if(!s||!F.piece(code,s).real)throw Error('Cannot stand for '+body);
      F.light(...F.piece(code,s).parts[0].handle);await X.after(15);
      if(F.fault(code).worked!==0)throw Error('Not an unworked handle '+body);
      await F.touch(code);const took=F.piece(code).parts[0].held;
      await F.work({code,most:hz*(first+3),upTo:first});
      const earned=F.fault(code).worked,at=X.state().step;
      console.log('R430 '+code+' handle took '+took+' earned '+earned+' at '+at);
      if(!took||earned!==first)throw Error('First handle '+body+' '+JSON.stringify({took,earned,first}));
      X.hold(true,1);await F.release(code,'handle');F.aim(...t);
      // Turn the head toward the grip without rotating the floor under the recorded ray.
      const a=(Math.atan2(x-t[0],z-t[2])-yaw*Math.PI/180);
      const y=Math.atan2(Math.sin(a),Math.cos(a))/4,p=pitch/2;
      H.quaternion.set(Math.cos(y)*Math.sin(p),Math.sin(y)*Math.cos(p),-Math.sin(y)*Math.sin(p),Math.cos(y)*Math.cos(p));
      X.hold(true,hz);await X.after(2*hz);X.hold(true,1);
      const end=X.state(),piece=F.piece(code,end);
      if(F.fault(code).worked!==first||piece.turn!==1||piece.parts.some(m=>m.held))
        throw Error('No clean second grip '+body);
      return {took,earned,at,settled:end.step,steps:end.game.steps,rig:end.rig,pitch,yaw,headTurn:y*2,
        part:piece.parts[1].at,worked:F.fault(code).worked,values:window.__game.things().grips.filter(g=>g.code===code).map(g=>g.value)};
    },{code,trials,body,first,head,hz,hand});
    const job=out.jobs[code]={prep,room,body,leaf,move,first,secs:spec.secs,frames:[],motion:[]};
    console.log('R430 ready',code,prep);save();
    const store=({row,scan,url})=>{
      const label=code+'-'+row.place+'-'+row.key;
      q(url.startsWith('data:image/jpeg;base64,'));
      const jpg=put(label+'.jpg',Buffer.from(url.split(',')[1],'base64'));
      const mesh=put(label+'.json.gz',gzipSync(JSON.stringify(scan)));
      job.frames.push({row,jpg,mesh});save();
      console.log(label,'picture',row.serial,'held',row.held,'work',row.worked,'angle',row.value,'curls',row.curls);
    };
    // Keep successive one-step reads in a single evaluation. Between reads
    // held frames can render again but cannot earn work or move the player.
    await page.evaluate(({code,body,leaf,room,hand})=>{
      const X=window.__gameXR,F=window.__fx,H=window.__headset,C=H.controllers[hand];
      const set=(r,closed,trigger)=>{
        C.position.set(...r.position);C.quaternion.set(...r.orientation);
        C.setButtonValueImmediate('squeeze',Number(closed));C.setButtonValueImmediate('trigger',Number(trigger));
      };
      const snap=async (place,key,photo=true,per=1,around=false)=>{
        const a=X.hold(true,per);
        const [s,p]=await Promise.all([X.after(1),photo?X.picture('image/jpeg',.98):null]);
        const serial=s.counts.pictures,f=F.fault(code),piece=F.piece(code,s),k=piece.parts[1];
        if(!s.presenting||s.views!==2||s.phase!=='night'||s.step-a.step!==per||s.game.steps-a.game.steps!==per||
          (photo&&(p.state.counts.pictures!==serial||p.state.step!==s.step))||X.state().counts.pictures!==serial)
          throw Error('Frame mismatch '+code+' '+key+' '+serial);
        const g=window.__game.things().grips.filter(v=>v.code===code);
        const row={place,key,step:s.step,steps:s.game.steps,serial,per,turn:piece.turn,held:k.held,takes:k.takes,lets:k.lets,
          use:!!s.intent?.use,grab:s.wish.grab,torch:s.game.torch,worked:f.worked,fixedAt:f.fixedAt,far:k.far,rig:s.rig,
          value:g[1].value,handle:g[0].value,gripPoint:g[1].at,at:k.at,hand:s.fix.hand?.grip,mirrors:s.settings.mirrored,
          wanted:k.wanted,turned:k.turned,curls:s.hands.curls.left,veil:s.veil,focus:s.game.focus,prompt:s.game.prompt,
          ray:{position:[C.position.x,C.position.y,C.position.z],orientation:[C.quaternion.x,C.quaternion.y,C.quaternion.z,C.quaternion.w]}};
        return photo?{row,url:p.url,scan:window.__graspRead({body,leaf,room,serial,around})}:{row};
      };
      window.__graspTest={set,snap};
    },{code,body,leaf,room,hand});
    for(const [i,t] of trials.entries()){
      const final=i===trials.length-1;
      const shots=await page.evaluate(async ({t,final,first})=>{
        const {set,snap}=window.__graspTest;
        set(t,false,false);const pre=await snap(t.place,'before',true,1,first);
        set(t,true,t.trigger);const take=await snap(t.place,'take');
        if(final)return [pre,take];
        set(t,false,false);return [pre,take,await snap(t.place,'release')];
      },{t,final,first:i===0});
      shots.forEach(store);
      const take=shots[1];
      if(!final)continue;
      q(take.row.held,'Final grip did not engage');
      const play=await page.evaluate(async ({t,body,code,first,secs,part,hz,dt})=>{
        const {set,snap}=window.__graspTest,F=window.__fx,trace=[],shots=[];
        const pose={...t,part},next=()=>window.__graspFollow(body,pose);
        const whole=Math.abs(F.piece(code).parts[1].sweep),start=F.piece(code).parts[1].value;
        if(!Number.isFinite(start)||!(whole>0))throw Error('Missing turn '+code);
        let middle=false;
        for(let n=0;n<hz*(secs-first+2)&&F.fault(code).fixedAt<0;n++){
          const angle=F.piece(code).parts[1].value;
          const half=!middle&&Math.abs(angle-start)>=whole/2;
          const finalQuarter=F.fault(code).worked>=secs-dt;
          set(next(),true,t.trigger);
          const r=await snap(t.place,half?'middle':'turn',half||finalQuarter,1,false);
          trace.push(r.row);
          if(half){middle=true;shots.push(r);}
          if(r.row.fixedAt>=0){r.row.key='end';if(!r.scan)throw Error('No last picture');if(!half)shots.push(r);break;}
          if(!r.row.held)break;
        }
        const ray=trace.at(-1)?.ray??t;
        set(ray,false,false);shots.push(await snap(t.place,'open',true,1,true));
        shots.push(await snap(t.place,'rest',true,hz/2));
        return {trace,shots};
      },{t,body,code,first,secs:spec.secs,part:take.scan.parent,hz,dt});
      job.motion=play.trace;play.shots.forEach(store);
      q(play.trace.at(-1)?.fixedAt>=0,'Continuous following did not finish '+code);
    }
    console.log('R430 complete',code,job.frames.length,'pictures,',job.motion.length,'following steps');
  }
  guard();q.deepEqual(errors,[]);q.deepEqual(out.network,[]);out.complete=true;
  console.log('R430 capture complete; evaluate contact and limits separately.');
}catch(e){out.failure=String(e.stack??e);throw e;}
finally{save();await browser?.close();await site.close();}
