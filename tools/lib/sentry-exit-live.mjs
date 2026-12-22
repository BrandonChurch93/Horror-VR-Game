// R584. The two H11 departures, in an unmodified compiled game. Use
// the R581 tapes (no restore, teleport or injection of game state).
// Before: stop at the first clear view of the hall; after: continue
// through the real catch or the walk to J11, without touching contacts.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync,existsSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {gl} from './xr-edge-pair.mjs';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {compile} from './stride-live.mjs';
import {observer as visit,load as original} from './return-xr-live.mjs';
import {itinerary as originalPlan,eye,seed,visits} from './return-xr-route.mjs';

const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const base={game:'b810b1dfedf69a58e569bda02010f95368753e95',tree:'f25b27124fe08b0b337d6a2a73395a494eeafec6'};
export const pins={
  rush:'5946f5dcac21de7079118d6e9c428868670c43091a847e3e035ce91ac6eac208',
  wait:'73d632591f16d10e98aca2f06abc12f1bf62da6b784538dbb6a4b001ebff4d78'
};
export function baseline(dir,mode){
  const old=original(dir,mode);eq(old.visit,pins[mode]);return old;
}
export const checks=['grip-out','hold-short','push-away','open-out','let-go-out'];
export const layers=['text','text+hands','text+handle','text+handle+hands','handle','restored'];
export function itinerary(mode,stage){
  assert(visits.includes(mode)&&['before','after'].includes(stage));
  const p=originalPlan(mode),{labels:L}=p;
  const keys=checks.map(k=>L[k]),delay=mode==='wait'?2160:0;
  eq(keys.map(k=>k-delay),[32546,32568,32569,32571,32572]);
  const end=p.timeline.find(r=>r.k===L['outside-box']).i+1;
  const rows=stage==='before'?p.rows.slice(0,end):p.rows;
  const marks=[...new Set([...p.payload.marks,...keys])].filter(k=>stage==='after'||k<=L['outside-box']).sort((a,b)=>a-b);
  eq(p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  eq(p.rows.slice(0,rows.length),rows);
  for(const [j,k] of keys.entries()){
    const i=p.timeline.find(t=>t.k===k).i;eq(rows[i].left.buttons[1],Number(j!==4));
  }
  return {...p,keys,stage,all:p.commands,commands:hash(rows),payload:{...p.payload,marks,rows}};
}

// Find the two actual meshes via Three's normal scene observation event.
// No code, world pose, camera, material, lighting or input is substituted.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),renderers=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);if(s.isWebGLRenderer)renderers.add(s);});
  window.__sentryEyes=()=>{
    const active=[...renderers].filter(r=>r.xr.isPresenting);
    if(active.length!==1)throw Error('expected one headset renderer');
    return active[0].xr.getCamera().cameras.map(c=>({
      view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),viewport:c.viewport.toArray()}));
  };
  window.__sentryMeshes=()=>{
    const matches=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('way edge inside'));
    if(matches.length!==1)throw Error('expected one night with an inside handle');
    const scene=matches[0];
    return ['xr words prompt','way edge inside'].map(name=>{
      const o=scene.getObjectByName(name);
      if(!o?.isMesh||!o.visible||!o.parent.visible||o.layers.mask!==1)throw Error('not drawn: '+name);
      return o;
    });
  };
}

// Inserted after each standard triplet with the step clock still held.
// Turn the drawing off, take an independent framebuffer reading, restore.
// The last frame must reproduce the original in both eyes.
async function controls(names){
  const [board,handle]=window.__sentryMeshes();
  const group={label:'check-'+label,index:s.index,step:s.step,clock:s.clock,frames:[],eyes:window.__sentryEyes(),
    planes:[board,handle].map(m=>({name:m.name,world:m.matrixWorld.toArray(),order:m.renderOrder})),
    texture:board.material.map.image.toDataURL("image/png")};
  shots.push(group);
  for(const omit of names){
    const [bp,hp]=[board.layers.mask,handle.layers.mask];
    let handParts=0;
    try{
      if(omit.includes('text'))board.layers.set(31);
      if(omit.includes('handle'))handle.layers.set(31);
      if(omit.includes('hands'))handParts=X.handsOut(true);

      counter.begin(false);
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      const a=f.state;
      group.frames.push({omit,handParts,layers:[board.layers.mask,handle.layers.mask],
        draws:counter.read(),gl:p.eyes,url:f.url,frame:a.counts.pictures,head:a.head,rig:a.rig,
        torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines,
        hands:a.hands.left,grip:a.way.inner,panel:a.way.panel,feed:G.screen().feed});
      for(const v of [a,p.state])check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
        v.game.steps===r.game.steps&&v.game.phase===r.game.phase&&v.phase===r.phase&&
        v.views===2&&v.words.prompt===r.prompt&&v.way.pulses===r.pulses,'control drift '+label);
    }finally{
      board.layers.mask=bp;handle.layers.mask=hp;

      if(handParts)check(X.handsOut(false)===handParts,'restore gloves');
    }
  }
}
export function observer(p){
  const standard=visit(p),point="check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);";
  eq(standard.split(point).length,2);
  const more='if('+JSON.stringify(p.keys)+'.includes(r.game.steps))await ('+controls.toString()+')('+JSON.stringify(layers)+');\n    ';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|after|carry|apply)\(/.test(more));
  return standard.replace(point,()=>more+point);
}
export async function candidate(target=base){
  const b=await compile(target.game,target.tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([b.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  if(target.game===base.game)eq(b.summary.js,'7844a08741756d0a5168ffd80a34f8c80d293b1e000462a1aafc5f7c29e7426e');
  return {...b,iwer};
}

// Preserve first draws and only store reversible RGB deltas for the
// layer controls, relative to the same pose in that same recording.
async function recordShots(shots,prior,save){
  const reuse=[],prefix='data:image/png;base64,';
  let base,last;
  for(const s of shots){
    if(!s.label.startsWith('check-')){
      last=s;
      const keep=(name,b)=>{
        const path=join(prior,name);
        if(existsSync(path)&&read(path).equals(b))reuse.push(name);
        else save(name,b);
      };
      base=await sharp(Buffer.from(s.frames[0].url.slice(prefix.length),'base64')).removeAlpha().raw().toBuffer();
      await store(s,keep,eye);eq(sha(base),s.frames[0].image.rgb);continue;
    }
    eq(s.label,'check-'+last.label);eq(s.index,last.index);
    for(const [j,f] of s.frames.entries()){
      assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');
      const {data,info}=await sharp(png,{failOn:'warning',limitInputPixels:2*eye*eye})
        .removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[eye*2,eye,3]);
      eq(f.gl,[0,1].map(e=>gl(data,eye,e)));
      const image={raw:sha(png),rgb:sha(data)};
      if(!data.equals(base)){
        const delta=Buffer.alloc(data.length);
        for(let k=0;k<delta.length;k++)delta[k]=data[k]^base[k];
        const b=gzipSync(delta,{level:6});
        assert(gunzipSync(b).equals(delta));image.delta=sha(b);save(s.label+'-'+j+'.gz',b);
      }
      f.image=image;delete f.url;
    }
  }
  return reuse.sort();
}
async function capture(mode,stage,out,prior,build){
  const old=baseline(prior,mode);
  const plan=itinerary(mode,stage),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrDoor[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrDoor slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  eq(old.plan.rows,plan.rows);console.log('H11',stage,mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      await page.addInitScript(locate);
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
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
    eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      stage,program:sha(code),prior:old.visit,locator:sha(locate.toString()),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    rec.reuse=await recordShots(data.shots,prior,save);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build),'matched originals',rec.reuse.length);
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,mode,stage,target=base){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode,stage),{reuse,...data}=v;
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script,v.prior,v.locator],
    [target.game,target.tree,v.summary.js,pins[mode],sha(locate.toString())]);
  eq(v.stage,stage);eq(reuse,[...new Set(reuse)].sort());
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(data))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,stage,prior,dir,game=base.game,tree=base.tree,...extra]=process.argv.slice(2);
  eq(extra,[]);eq(stage==='before',game===base.game);
  const b=await candidate({game,tree});
  if(mode==='plan'){
    console.log(JSON.stringify({build:b.summary}));
    for(const type of visits){
      const p=itinerary(type,stage),code=observer(p);
      const sample=baseline(prior+'-'+type,type);
      eq(sample.plan.commands,p.all);eq(p.payload.rows,sample.plan.rows.slice(0,p.payload.rows.length));
      assert(typeof new Function('return '+code)==='function');
      eq(p.commands,hash(p.payload.rows));console.log(type,p.commands,sha(code),p.keys,p.payload.marks.length);
    }
    b.site.clean();
  }else{
    assert(prior&&dir);await capture(mode,stage,dir,prior,b);
  }
}
