// R441: compiled, unmodified Quest game with the ordinary N3 throw, a
// four-second wait and then the first stick click. No writes to the session.
// node tools/lib/dock-handoff-delay-live.mjs [--record NEW_DIR MANIFEST]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync,statfsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit,media,byName} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {schedule,query,eye} from './van-xr-route.mjs';
import {visit,space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {routes} from './dock-handoff.mjs';

const eq=assert.deepEqual;
export const game='c11d3240f339a23e2759c1e16c1817900ec92c1f';
export const tree='0318b11681d1b692328d17e86a189c5feebf1a74';
export const kind='delay-search';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:8e6}).trim();
const paths=['src','public','config','data','index.html','package.json','package-lock.json','vite.config.js'];
export function delay(){
  const {search:rows,sprint}=routes(),commands=hash(rows);
  eq(commands,'acd367bb265c94747fa99608d08bada5b4c6e7e8c1d55e6c35192ce6438dae3a');
  eq([...rows.slice(0,209),...rows.slice(213)],sprint);
  eq(rows.slice(209,213),Array(4).fill({...sprint[208],n:hz}));
  const marks=[3272,3315,3375,3435,3495,3555,3561,3567,3573,3579,3585];
  let k=-hz;
  const timeline=rows.map(({n})=>({k:k+=n,sample:marks.includes(k)}));
  eq(timeline.filter(r=>r.sample).map(r=>r.k),marks);
  eq(timeline.findIndex(r=>r.k===3555),212);
  const {after}=schedule('sprint').payload;
  return {commands,timeline,payload:{rows,marks,after,eye}};
}
function clean(){
  eq(git('rev-parse',game+'^{tree}'),tree);
  eq(git('diff','--name-only',game,'--',...paths),'');
  eq(git('ls-files','--others','--exclude-standard','--',...paths),'');
}
// Use the merge label on the subsequent records-only commit too. Vite
// builds in memory. Load only tracked public files; omit local Film maps.
export async function compile(){
  clean();
  const {build}=await import('vite');
  const result=await build({logLevel:'warn',define:{__COMMIT__:JSON.stringify(game.slice(0,7))},
    build:{write:false,copyPublicDir:false}});
  const files=new Map();
  function add(name,b){
    const type=media(name);assert(type&&!files.has(name),name);
    files.set(name,{b,type,hash:sha(b)});
  }
  for(const f of result.output)add(f.fileName,Buffer.from(f.type==='chunk'?f.code:f.source));
  for(const path of git('ls-tree','-r','--name-only',game,'--','public').split('\n')){
    eq(realpathSync(path),resolve(path));
    add(path.slice(7),read(path));
  }
  const html=files.get('index.html');
  const asset=html.b.toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
  const entry=files.get(asset);eq(files.size,130);
  eq(entry.b.toString().split(game.slice(0,7)).length,2);
  const manifest=hash([...files].sort(byName).map(([name,f])=>[name,f.b.length,f.hash,f.type]));
  const summary={game,tree,asset,js:entry.hash,html:html.hash,files:files.size,manifest};
  clean();
  return {summary,files,site:{asset,clean}};
}
async function record(out,expected){
  eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const task=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrDelay /.exec(task)?.[1];
  assert(pid,'Need one xrDelay slot');process.kill(+pid,0);
  const st=statfsSync('.');assert(st.bavail*st.bsize>2117696*1024);
  const route=delay(),{commands}=route;
  const {site,files,summary}=await compile();
  eq(summary.manifest,expected);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R441',JSON.stringify(summary),commands);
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
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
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
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    const data=await page.evaluate(visit,route.payload);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode:kind,commands,
      errors,failed,blocked,requests:server.requests,...data};
    // Preserve the first record even if transport or lossless packing fails.
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),data.interruption,data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),kind,data.log.length,'samples',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(data.interruption?.result.caughtBy,'listener');
    packets(rec,route);
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(!args.length){
    const {commands,payload}=delay();
    console.log(JSON.stringify({commands,rows:payload.rows.length,marks:payload.marks,after:payload.after}));
  }else{
    eq(args.length,3);eq(args[0],'--record');
    await record(args[1],args[2]);
  }
}
