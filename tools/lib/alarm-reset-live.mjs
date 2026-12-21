// R517. Run each visit in its own single renderer slot. Reuse the R516
// in-page recorder verbatim: identical hand, head and stick programs for
// the two comparisons. The extra mirror control exchanges actual hands,
// not movement sticks, and compensates the mirrored glove at the panel.
// node tools/lib/alarm-reset-live.mjs plan
// node tools/lib/alarm-reset-live.mjs record hold|retake|mirror NEW_DIR
// node tools/lib/alarm-reset-live.mjs evidence hold|retake|mirror DIR
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {compile} from './stride-live.mjs';
import {target} from './alarm-reset-target.mjs';
import {XR} from '../../src/xr/numbers.js';
import {route,query as original,eye,offset} from './alarm-route.mjs';
import {scriptFor} from './alarm-live.mjs';
import {program as unchanged,readVisit,stereo} from './alarm-evidence.mjs';
import {inventory} from './alarm-samples.mjs';

const eq=assert.deepEqual;
export const modes=['hold','retake','mirror'];
export const settings=mode=>mode==='mirror'?{...original,xrlight:'left'}:original;
export function visitPlan(mode){
  assert(modes.includes(mode));
  if(mode!=='mirror')return route(mode);
  const plan=route('retake'),home=plan.rows[0].left.pos;
  const rows=plan.rows.map(({n,head,left,right})=>{
    // Axis clicks stay on the physical sticks. Swap trigger, grip and
    // face keys; the title pull is still on the flashlight controller.
    eq(left.rot,[0,0,0,1]);eq(right.rot,left.rot);
    const move=(from,to,pos)=>{
      const buttons=from.buttons.slice();buttons[3]=to.buttons[3];
      return {pos,rot:from.rot,axes:to.axes,buttons};
    };
    const reflect=([x,y,z])=>[-x,y,z];
    // R516 used open fingers with no controller turn. Preserve tip
    // position, not wrist position, across mirror planes. The separate
    // grip and world-tip checks read the result back from the browser.
    const atRest=left.pos.every((x,i)=>x===home[i]);
    const pos=atRest?reflect(left.pos):left.pos.map((x,i)=>i?x:
      Math.fround(x+2*(offset[0]+XR.fix.tipGlove[0])));
    return {n,head,left:move(right,left,reflect(right.pos)),right:move(left,right,pos)};
  });
  return {...plan,mode,rows,commands:hash(rows)};
}

export function program(p){
  const ids=[hash(p.rows),sha(scriptFor(p))];eq(p.commands,ids[0]);
  if(p.mode!=='mirror')eq(ids,unchanged(p));
  else {
    eq([p.rows.length,p.photos.length],[108,33]);
    eq(ids,['cb517675f23eeb3651939222b223696c7458b94664eba541f57d6a31d01bf6df',
      '1cb8657aea52815ad70262a3e1de4cb632f633d9b1eee93f8eecbc689e9a92e8']);
  }
  return ids;
}
export function transport(v,p,build){
  const query=settings(p.mode);
  const {summary,files,site}=build;eq(summary,target);
  eq([v.summary,v.script,v.query,v.eye,v.mode],[target,target.js,query,eye,p.mode]);
  eq([v.commands,v.program],program(p));
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  eq([v.version,v.device,v.iwer],['159.0.8154.6','Meta Quest 3',driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  const seen=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const url=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[url,'GET',200,null,f.type,f.b.length,f.hash]);
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  const quest=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen.keys()].sort(),[...files.keys()].filter(quest).sort());
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq([seen.get(site.asset).hash,seen.get('index.html').hash],[target.js,target.html]);
  assert(v.requests.length<=seen.size+1);
  return {distinct:seen.size,total:v.requests.length,files:hash([...seen].sort())};
}

export async function evidence(mode,dir){
  const plan=visitPlan(mode),rec=readVisit(dir,plan);
  const build=await compile(target.game,target.tree);
  try{
    const network=transport(rec.v,plan,build);
    const eyes=await stereo(rec,plan);eq(eyes,inventory(rec.v,plan,rec.files));
    return {mode,program:program(plan),network,files:rec.files,eyes};
  }finally{build.site.clean();}
}

async function capture(mode,out){
  const plan=visitPlan(mode),query=settings(mode),code=scriptFor(plan);
  program(plan);
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use one '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const {site,files,summary}=await compile(target.game,target.tree);
  eq(summary,target);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R517',mode,JSON.stringify(summary),plan.commands,sha(code));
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
      page.on('console',m=>{if(m.text().startsWith('Alarm XR'))console.log(m.text());});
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
    eq([script,info.commit],[summary.js,target.game.slice(0,7)]);assert(card.includes('SwiftShader'));
    eq(version,'159.0.8154.6');
    const data=await Promise.race([page.evaluate(code),new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(Error('XR page crashed')));
    })]);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands:plan.commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'ticks',
      data.shots.length,'stereo draws',failed,blocked,errors);
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(data.shots.map(s=>s.label),plan.photos);
    eq(data.log.length,plan.rows.length);
    eq(data.final.seed,query.seed);
    console.log('Result',JSON.stringify(data.final.faults),JSON.stringify(data.final.doors));
  }finally{await browser?.close();await server.close();}
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [action,mode,out,...extra]=process.argv.slice(2);eq(extra,[]);
  if(action==='plan'){
    eq([mode,out],[undefined,undefined]);
    for(const m of modes){
      const p=visitPlan(m),code=scriptFor(p);new Function('return '+code);
      console.log('Ready',m,...program(p),p.rows.length,p.photos.length);
    }
  }else{
    assert(modes.includes(mode)&&out);
    if(action==='record')await capture(mode,out);
    else{eq(action,'evidence');console.log('EVIDENCE',JSON.stringify(await evidence(mode,out)));}
  }
}
