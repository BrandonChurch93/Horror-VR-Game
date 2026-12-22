// R572. Check the approved-colour shirt on the original routes. A local
// candidate never supplies the assessor, reference input, actor mask or
// thresholds. Run in a separate Node process in that candidate's checkout.
// node PATH/tree-xr-shirt.mjs plan|center|fixed [NEW_DIR]
// node PATH/tree-xr-shirt.mjs compare APPROACH AIMED STILL NEW_AIMED NEW_STILL
// node PATH/tree-xr-shirt.mjs diagnose APPROACH AIMED STILL NEW_AIMED NEW_STILL
// diagnose is a postmortem only: it requires the actual failed control.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync,readdirSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {space} from './van-xr-live.mjs';
import {store,unpack,score} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {execFileSync} from 'node:child_process';
import {trial,itinerary,observer,candidate,load} from './tree-xr-pane-live.mjs';
import {compare,safeguards,continuity,verdict} from './tree-xr-pane-check.mjs';
import {inputs} from './tree-xr-bay-poses.mjs';
import {measure,retained,groups,pair} from './tree-xr-bay-check.mjs';
import {sensitivity,contrast} from './xr-booth-meter.mjs';
import {itinerary as prior} from './tree-xr-dawn-live.mjs';

const eq=assert.deepEqual;
const original={game:'3bc25876a95935b7efcc60a95adbd024a98e56c5',tree:'123669635eb2041f5142fa90d09e8f6aa3289888'};
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const base='577fff6c04f95663571fa31ce4daa97de1956692',actor='src/creatures/standins.js';
function fixture(game){
  for(const [f,h] of [
    ['live','ff6fe6a2ffd49018bdc75a99a3e2b7030c6dce09c75ccf5744cd0034930e6527'],
    ['check','542b47f36b8dcefe6ecdd976f40404a670a66f546308e326b10344251e50c1bc']
  ])eq(sha(read(new URL('./tree-xr-pane-'+f+'.mjs',import.meta.url))),h);
  assert(/^[0-9a-f]{40}$/.test(game));eq(git('rev-parse',game+'^'),base);
  eq(git('diff','--name-only',base,game),actor);
  eq(git('rev-parse',base+':'+actor),'af33592de602de7f246f029a2b20c96244138c7b');
  eq(git('rev-parse',game+':'+actor),'cd32a1eae20c85c73d7ce2f41d2acada68459390');
  return {game,tree:git('rev-parse',game+'^{tree}')};
}
// Reuse the entire R569 reader and verifier, including the original
// two-eye veto and empty-background checks. Its only variable input is
// the isolated checkout (commit and tree). Never overlap two fixtures.
export function readShirt(dir,mode,rev){
  eq(trial,original);Object.assign(trial,fixture(rev));
  try{return load(dir,mode);}finally{Object.assign(trial,original);}
}

const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrBriefShirt[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrBriefShirt slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Shirt',mode,JSON.stringify(summary),commands,sha(code));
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

// This trial fails the original R569 report control. Keep that check and
// both images intact. Diagnose only the pinned rejection; neither a new
// discrepancy nor a clean report is admissible in this path.
const reportFailure={
  before:'6c2b587b264cde2b6a74f4e017b987c595323f5cf5a498780935a2dca2e240dc',
  after:'726a74c6b5c91427277a6b70ae62c8b89d84f7dfda1715c0ca62bf0c372ef76c',
  eyes:[{pixels:13,largest:4,bounds:[370,286,383,313]},{pixels:14,largest:4,bounds:[369,286,381,314]}]
};
const find=(v,id)=>{const list=v.shots.filter(q=>q.label===id);eq(list.length,1,id);return list[0];};
function difference(a,b,e,model){
  eq(a.length,6*eye*eye);eq(b.length,a.length);
  let pixels=0,largest=0,background=0,blocked=0,x0=eye,x1=-1,y0=eye,y1=-1;
  const skin={};
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const i=3*((2*y+e)*eye+x),j=y*eye+x;
    const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
    if(!d)continue;
    pixels++;largest=Math.max(largest,d);
    x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
    if(!model)continue;
    if(!model.g.state[j])background++;
    else if(model.g.state[j]===2)blocked++;
    else{
      const key=model.draw.names[model.draw.front[j]].split(' ')[0];
      skin[key]=(skin[key]??0)+1;
    }
  }
  if(!model)return {pixels,largest,bounds:pixels?[x0,y0,x1,y1]:null};
  return {pixels,largest,background,blocked,skin};
}
async function inspectRejected(dirs,show){
  eq(dirs.length,5);eq(eye,640);
  const base=inputs(...dirs.slice(0,3)),visits={},samples={},failures=[];
  const build=await candidate();
  try{
    for(const [i,key] of ['center','fixed'].entries()){
      const dir=dirs[3+i],item=load(dir,key),{v}=item,old=base[key];
      const net=network(v,build),details=continuity(item,old),control={};
      const files=new Set(['visit.json.gz','observations.json.gz']),images=new Map();
      const take=f=>{
        assert(!files.has(f));files.add(f);
        const path=join(dir,f);eq(realpathSync(path),resolve(path));return read(path);
      };
      for(const s of v.shots){
        const rgb=await unpack(s,take,eye);
        assert(!images.has(s.label));images.set(s.label,rgb);
        eq(rgb[0].every(p=>p===0),s.label==='black');
        if(!['restored','black','report','dawn-words'].includes(s.label))continue;
        const prior=await unpack(find(old.v,s.label),f=>read(join(old.dir,f)),eye);
        eq([prior.length,rgb.length],[1,1]);
        const before=sha(prior[0]),after=sha(rgb[0]);control[s.label]={before,after};
        if(!rgb[0].equals(prior[0])){
          const eyes=[0,1].map(e=>difference(rgb[0],prior[0],e));
          failures.push({key,label:s.label,before,after,eyes});
        }
      }
      eq(Object.keys(control).sort(),i?['black','report']:['dawn-words','report','restored']);
      eq([...files].sort(),readdirSync(dir).sort());
      if(!i){
        const a=images.get('beam-on'),d=images.get('dark-lobby');
        assert(a[0].equals(images.get('relit-lobby')[0]));
        assert(!a[0].equals(d[0])&&!a[1].equals(d[1]));
      }
      visits[key]={visit:item.visit,observations:item.observations,net,...details,control};
      samples[key]={v,images};
    }
  }finally{build.site.clean();}
  eq(failures,[{key:'fixed',label:'report',...reportFailure}],'not the retained report failure');
  console.log('Rejected control',JSON.stringify(failures[0]));
  const rows=[];
  const originalSet=await measure(dirs.slice(0,3),async original=>{
    const {tag,a:before,b:without,view:prior,eyeModels,row}=original;
    const [which,label]=tag.split(' '),{v,images}=samples[which==='fixed'?'fixed':'center'];
    const s=find(v,label),h=label==='dark-lobby'?find(v,'beam-on'):s,t=v.log[s.index];
    eq([t.head,t.figures,t.game,t.catch,t.player],[row.head,row.figures,row.game,row.catch,row.player],tag+' pose');
    eq(h.head,find(base[which].v,h.label).head,tag+' head');
    const [a,b,c]=images.get(label);
    const empty=eyeModels.map((model,e)=>difference(b,without,e,model));
    const results=score(a,b,c,eye,h.head),grid=results.map(q=>q.grid);
    const origins=sensitivity(a,b,eye,grid),material=contrast(a,before,eye);
    const view=results.map(({strong,headStrong,changed,inside},e)=>{
      const model=eyeModels[e];
      return {grid:grid[e],origins:origins[e],strong,headStrong,changed,inside,
        ...groups(model.draw,model.g,e,a,b,grid[e]),
        delta:{...difference(a,before,e,model),contrast:material[e]}};
    });
    const result={tag,index:s.index,step:s.step,age:t.catch?.steps??null,light:s.frames[0].torch.on,head:h.head.map(hash),
      original:{ok:pair(prior),grid:prior.map(q=>q.grid),masks:prior.map(q=>q.masks),rgb:sha(before),empty:sha(without)},
      rgb:[a,b,c].map(sha),backdrop:b.equals(without),empty,view};
    rows.push(result);show({result});
  });
  retained(originalSet);const digest=hash(originalSet);
  eq(digest,'6afbbfc068426f0e433cc0d1177b38e9102b64e382915291e2c9a996fc29bbfe');
  const checked=verdict(rows);
  return {digest,build:build.summary,visits,rows,
    verdict:{...checked,controlsMatched:false,eligible:false,failures}};
}
async function results(dirs,assess){
  const out=await assess(dirs,({result:r})=>{
    if(!r.backdrop)console.log('Unmatched backdrop',r.tag,r.original.empty,r.rgb[1],JSON.stringify(r.empty));
    console.log('Shirt cells',r.tag,JSON.stringify(r.view.map(({grid:g,origins:o,delta:d,cellKinds:c})=>
      [g.changed,g.meanDifference,g.clears,o.originsClearing,d.pixels,d.largest,d.background,d.blocked,d.skin,d.contrast.changed,c])));
  });
  console.log('Nights',JSON.stringify(out.visits));
  console.log('Cells',JSON.stringify(out.rows.map(r=>[r.tag,r.backdrop,r.original.grid.map(g=>g.changed),
    r.view.map(q=>q.grid.changed),r.empty.map(q=>[q.pixels,q.largest])])));
  console.log('Verdict',JSON.stringify(out.verdict),'Rejected',JSON.stringify(safeguards(out.rows)));
  console.log('Complete comparison',hash(out));
}
async function run(mode,dirs){
  if(mode==='compare')return results(dirs,compare);
  if(mode==='diagnose')return results(dirs,inspectRejected);
  if(mode==='plan'){
    eq(dirs,[]);
    const b=await candidate();b.site.clean();console.log('Build',JSON.stringify(b.summary));
    for(const key of ['center','fixed']){
      const p=itinerary(key),code=observer(p);
      new Function('return '+code);
      eq(hash(p.payload.rows),p.commands);eq(p.rows,prior(key).rows);
      console.log(key,p.commands,sha(code),Object.values(p.payload.photos).length,'marked inputs');
    }
    return;
  }
  assert(['center','fixed'].includes(mode));eq(dirs.length,1);
  await capture(mode,dirs[0],await candidate());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const root=fixture(git('rev-parse','HEAD'));
  eq(sha(read(actor)),'d5462edb1e5db1107b4727a5b073fbe58b1a35a3b257a9d6a25bc08df3dea87f');
  eq(trial,original);Object.assign(trial,root);
  try{await run(process.argv[2],process.argv.slice(3));}
  finally{Object.assign(trial,original);}
}
