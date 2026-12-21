// R495: one new visit at the original cadence against the closed R494 H2
// run. The separate sidestep needs two new visits on its *own* cadence.
// node tools/lib/van-entry-live.mjs GAME CONTROL NEW_DIR [OWNER_SOURCE]
// node tools/lib/van-entry-live.mjs --side 35|12 GAME CONTROL NEW_DIR
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {vanProposal,inspectBuild} from './comfort-release.mjs';
import {sha,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {visit,space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {load} from './van-right-read.mjs';
import {edgeRecord} from './van-right-edges.mjs';
import {compile,rootGame,candidate} from './van-entry-build.mjs';
import {side} from './van-side-route.mjs';

const eq=assert.deepEqual;
export const mode='entry-12';
export const pins=Object.freeze({
  base:vanProposal.game,source:rootGame,override:candidate,degrees:12,
  asset:'assets/index-Ck6r_eLD.js',
  html:'80415b5d120dfeefe3fbcc251e023b1d5f75e48e3caab0d1dd0d04150eda482e',
  js:'63975dfb153295bdefcfdd2613675c18876f4e0cce83a53282c3239d6897c902',
  files:130,manifest:'09d62d25fd84b8a40e3e562bb614ed363b1659943c20c181e8784bb323085cc4'
});
export const control='aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c';
export const steps=[3399,3405,3411,3417,3421,3422,3423,3426,3429,3432,3435,
  3438,3441,3444,3447,3450,3453,3456,3459,3460,3462];
export async function basis(dir){
  const item=load(dir,'right-new'),{v,route}=item;
  eq(item.record,control);
  eq(item.observations,'bde0a90d6cbed2b288728076491ca5f24fd0b5b16e3840d931e9cdc560294577');
  eq(v.commands,'411ef0032ea0048be110b6ffe84b552c13ba881d94abfb791acc65c7c39e2b80');
  eq(hash(v.beats),'ad37ca953840606b86a4ba54363d24fe18e3f3f56a7c68f1b966212f8f583454');
  eq([v.log.length,v.beats.length,v.shots.length,v.interruption],[344,306,82,null]);
  eq(v.log.map(r=>r.controls),route.payload.rows);
  eq(v.shots.map(s=>s.step),route.payload.marks);
  packets(v,route);
  const trace=await edgeRecord(item);
  eq(trace.signature,'0c21c3389b46ac006043bb7ab7c325a8dbf91c1f14591beafa8ca245ee444fa5');
  eq(trace.rows.map(r=>r.step),steps);
  return item;
}
async function run(angle,game,dir,out,owner){
  assert([null,35,12].includes(angle));
  const slot=angle?'sweep'+angle:'van12',kind=angle?'side-'+angle:mode;
  for(const d of [game,dir,out])eq(dirname(resolve(d)),resolve('out/work'));
  for(const d of [game,dir,dirname(out)])eq(realpathSync(d),resolve(d));
  const task=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+slot+' ').exec(task)?.[1];
  assert(pid&&!process.env.GAME_GPU,'requires exclusive '+slot+' software slot');
  process.kill(+pid,0);space(16*1024*1024);
  const ref=await basis(dir),{v}=ref,route=angle?side():ref.route,{tape,commands}=route;
  const original=angle===35;
  if(angle){
    eq(tape,'5487201ed9b432ba5a7bc9c93d5d1594112b1548e16b5420db25323cd10d7cad');
    eq(commands,'5b2c1988cd4ae0917ae1254175e1b65e57f107623b7d050ac25499f12bb750ad');
    eq(route.payload.rows.slice(0,219),ref.route.payload.rows.slice(0,219));
  }
  const {site,files,summary}=original?inspectBuild(game):await compile(game,owner);
  eq(summary,original?v.summary:pins);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('Matched control',control,'input',commands,'candidate',summary.manifest);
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
    eq([version,card,script,info.commit],[v.version,v.card,original?v.script:pins.js,pins.base.slice(0,7)]);
    const data=await page.evaluate(visit,route.payload);
    await browser.close();browser=null;
    const rec={summary,control,script,version,card,iwer:driver,query,eye,mode:kind,tape,commands,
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
    if(!angle)eq(data.interruption,null);
    packets(rec,route);
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args[0]==='--side'){
    eq(args.length,5);assert(['12','35'].includes(args[1]));
    await run(+args[1],...args.slice(2));
  }else{assert([3,4].includes(args.length));await run(null,...args);}
}
