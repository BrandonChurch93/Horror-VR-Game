// R612. Play the same ordinary J6 walk in a separate, two-parent build.
// The original R610 reader and the R599 compiler keep their original pins.
// The observer and input schedule are unchanged; only the network and
// loaded-script checks target the new checkout. No packets are injected.
import assert from 'node:assert/strict';
import {mkdirSync,linkSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit,byName,media} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {eye} from './court-crate.mjs';
import {execFileSync} from 'node:child_process';
import {candidate as reference} from './passage-live.mjs';
import {schedules,observer,repeated,saved as older} from './trolley-armour-live.mjs';
const eq=assert.deepStrictEqual;
export const records='491c551e7da5aeab42385768ef308916763db2f1';
export const owner='25cf626c431b3803394bcb46a1f66823b2e9649b';
export const tree='86ae0cfd0549d55d838b253a58215d46930c0009';
export const oldVisit='f0ed288feabfd0e20f51fd584d8f7aec940fc17a11a185248a1d3fadc3c7759d';
export const inputs='5319dd22e2eeb87db133785295a10d3835054f14177902ce842b7b85e9a11e51';
export const program='0c15ec9d139e52c2182e64129ce9be6ac1fb66d4cae972d3031550d7e4435371';
const filesChanged=['src/game/input.js','tools/handpart.mjs'];
const source=['config','src','public','data','index.html','package.json','package-lock.json','vite.config.js',...filesChanged];
const shaInput='112f23e360d24167af3dabc795ced6c51ba29690f9dd9a13ce60fd155a7abd40';
const shaHand='e18da7f4a5ec4ca1d31dc4b234db1aba8754f3957ba15dc7e67e002ee2372ea8';
export async function compile(root,game){
  assert(/^[0-9a-f]{40}$/.test(game));
  root=resolve(root);eq(realpathSync(root),root);
  const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8',maxBuffer:8e6}).trim();
  const bytes=p=>{const q=join(root,p);eq(realpathSync(q),q);return read(q);};
  function clean(){
    eq(git('log','-1','--format=%H %T %P',game),[game,tree,records,owner].join(' '));
    eq(git('diff','--name-only',records,game).split('\n'),filesChanged);
    eq(git('log','-1','--format=%T %P',owner),'a2d49dfe3fc82ef54e062ec044c6cd3d73270589 98a799d055256243b99058245fb0321697c1fe4f');
    eq(git('diff','--name-only',owner,game,'--',...source),'');
    eq(git('diff','--name-only',game,'--',...source),'');
    eq(git('diff','--cached','--name-only',game,'--',...source),'');
    eq(git('ls-files','--others','--exclude-standard','--',...source),'');
    eq(filesChanged.map(f=>sha(bytes(f))),[shaInput,shaHand]);
  }
  clean();
  const {build}=await import('vite');
  const out=await build({root,configFile:join(root,'vite.config.js'),logLevel:'warn',
    define:{__COMMIT__:JSON.stringify(game.slice(0,7))},build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of out.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const name of git('ls-tree','-r','--name-only',game,'--','public').split('\n'))add(name.slice(7),bytes(name));
  const html=files.get('index.html'),asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset),js=entry.b.toString();eq(files.size,132);
  eq(js.split(game.slice(0,7)).length,2);
  for(const k of [1,2,3,4])eq(js.split('Hold the ringed key: '+k+' of 4').length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  const iwer=bytesAtDependency('iwer.min.js');
  function bytesAtDependency(name){
    const pkg=join(root,'node_modules/iwer');
    eq(JSON.parse(read(join(pkg,'package.json'))).version,'2.9.2');
    const data=read(join(pkg,'build',name));eq(sha(data),driver);return data;
  }
  clean();return {summary,files,site:{asset,clean},iwer};
}
export async function walk(dir){
  const {walk:plan}=await schedules();
  eq([plan.commands,sha(observer(plan)),plan.rows.length,plan.seed,plan.query.xrlight,repeated(plan).length],
    [inputs,program,1330,20,'right',1170]);
  const a=older(dir,plan);eq(a.visit,oldVisit);
  eq(a.v.log.slice(0,plan.rows.length).map(r=>r.controls),plan.rows);
  eq(sha(watch.toString()),'113ea4daa313a11d9a0fa468ff49b3fd160c557af6278a460ec8bd2e4e823ca9');
  return a;
}
// Match every byte except the changed browser bundle and the script name
// that the HTML must request. Do not accept a new map or a new worker.
function compareFiles(a,b){
  const rest=x=>[...x.files].filter(([p])=>p!==x.site.asset&&p!=='index.html').sort(byName);
  const [one,two]=[rest(a),rest(b)];eq(one.length,130);
  eq(one.map(([p])=>p),two.map(([p])=>p));
  for(const [p,f] of one){const g=b.files.get(p);eq(f.type,g.type);assert(f.b.equals(g.b),p);}
  const page=x=>x.files.get('index.html').b.toString().replace(x.site.asset,'ENTRY');
  eq(page(a),page(b));assert.notEqual(a.summary.js,b.summary.js);
  return hash(one.map(([p,f])=>[p,f.hash]));
}
function watch(){
  const scenes=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene)scenes.add(o);});
  let found;
  window.__armourLight=()=>{
    if(!found){
      const a=[];
      for(const s of scenes)if(s.getObjectByName('night creatures'))s.traverse(o=>{
        if(o.isPointLight&&o.distance===24&&o.color.getHexString()==='e8f0ff')a.push(o);
      });
      if(a.length!==1)return {matches:a.length};
      found=a[0];
    }
    return {at:found.position.toArray(),intensity:found.intensity,visible:found.visible};
  };
}
export async function capture(plan,out,build){
  const {mode}=plan;
  eq(plan.mode,mode);
  const {query,commands,seed}=plan,code=observer(plan);
  assert(!build.summary.copy);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space((16+(mode==='walk'?14:8))*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Patrol',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  // Repeated views within this single new session can share storage,
  // never data from another recording. Require byte equality first.
  const stored=new Map();
  const save=(p,b)=>{
    const name=join(out,p),key=sha(b);
    if(p.endsWith('.webp')&&stored.has(key)){
      const original=stored.get(key);assert(read(original).equals(b));linkSync(original,name);return;
    }
    space(b.length);writeFileSync(name,b,{flag:'wx'});stored.set(key,name);
  };
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript(watch);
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
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function saved(dir,plan,expected){
  const {mode}=plan;
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  assert(v.card.includes('SwiftShader'));eq(v.version,'159.0.8154.6');
  eq(v.summary,expected);
  eq([v.summary.tree,v.script],[tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,root,game,old,out,pin,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(mode==='pin'?!out&&!pin:mode==='walk'&&out&&pin);
  const {v:prior,plan}=await walk(old);
  const b=await compile(root,game);
  if(mode==='pin'){
    const baseline=await reference();
    eq(network(prior,baseline),{requests:123,distinct:122});
    console.log('Unchanged 130 files',compareFiles(baseline,b));
    console.log('Pinned package',JSON.stringify(b.summary));
  }else{
    eq(b.summary,JSON.parse(read(pin)));
    await capture(plan,out,b);
    const rec=saved(out,plan,b.summary);
    eq(network(rec.v,b),{requests:123,distinct:122});
    console.log('Ring walk',rec.visit,rec.observations);
  }
}
