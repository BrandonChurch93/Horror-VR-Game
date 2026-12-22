// R591: match the full slow visits. The LEFT hand requests 199 or
// 201 mm on one arc. No input comes from this read-only observer.
// Never change the right wrist, fade, rig, cover, sight or catch rule.
// node tools/lib/locker-pair-live.mjs plan|wait|take out/work/NEW
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {fileURLToPath} from 'node:url';
import {existsSync} from 'node:fs';
import {build,target} from './hand-beam-live.mjs';
import {observer as original} from './turn-run-live.mjs';
import {repeat as priorIdle} from './return-xr-live.mjs';
import {itinerary as route,eye,seed,prove,start} from './locker-dash-route.mjs';
export {build,target};
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
// Read actual world matrices and skin vertices from the Three scene.
// A corner inside the cone is only geometric evidence, not a claim
// about shadows, surface brightness or the player's field of view.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);});
  window.__beamMeter=()=>{
    try{
      const set=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.children.some(x=>x.isSpotLight));
      if(set.length!==1)throw Error('expected one night scene: '+set.length);
      const scene=set[0],root=scene.getObjectByName('night creatures').getObjectByName('statue');
      const mesh=root.getObjectByName('the Statue, one mesh'),lamp=scene.children.find(x=>x.isSpotLight);
      const bones=mesh.skeleton.bones.map(j=>[j.name,j.matrixWorld.toArray()]);
      const pos=lamp.position,axis=lamp.target.position.clone().sub(pos).normalize(),point=pos.clone();
      const attr=mesh.geometry.attributes,counts=bones.map(()=>[0,0]),near=lamp.shadow.camera.near;
      for(let i=0;i<attr.position.count;i++){
        const slot=attr.skinIndex.getX(i),p=mesh.getVertexPosition(i,point).applyMatrix4(mesh.matrixWorld).sub(pos);
        const r=p.length();counts[slot][0]++;
        if(r>=near&&r<=lamp.distance&&axis.dot(p)>r*Math.cos(lamp.angle))counts[slot][1]++;
      }
      return {on:lamp.visible,pos:pos.toArray(),aim:lamp.target.position.toArray(),angle:lamp.angle,
        reach:lamp.distance,near,counts,bones,root:root.matrixWorld.toArray(),mesh:mesh.matrixWorld.toArray(),
        shown:root.visible&&mesh.visible};
    }catch(e){return {error:String(e)};}
  };
}

export const visits=['wait','take'];
export function itinerary(name){
  assert(visits.includes(name));
  const p=route(name),L=p.labels;
  eq(p.commands,name==='wait'?'c7823994345a14955d1340fd37399831d3b5e63ffdfc0eec1d85ef0400e8aa10':
    '9fa00b7de95ebcf99801db5d9457a8f4fcd8d74ccd479cb1005f6d23b34bd475');
  // Only the choice of photographs changes. Last step before the
  // transition, turn, first lost light check and last free view are
  // distinct from the first post-contact picture two steps into a lunge.
  const marks=[start,L.quarter,L.glance,L['turn-in'],L.brake,L.offer,L.grasp,L['arc-100'],
    L['arc-199'],L.commit,L.threshold,L.cross,L.cross+16,L.cross+28,L.slat,L['last-look']];
  const plan={...p,payload:{...p.payload,marks}};
  prove(plan);return plan;
}

// Retain all game and body steps, including offscreen draws. Only
// unsampled main-canvas draw calls on the approaches and long wait
// are suppressed. Render every input around the grip and transition.
export function idle(p){
  const {labels:L,payload:{marks}}=p;
  const set=p.timeline.slice(3).filter(t=>!marks.includes(t.k)&&
    (t.k<L.brake||t.k>L['look-out-16']&&t.k<L['last-look']));
  for(const t of set.filter(t=>t.k>L.brake))eq(p.rows[t.i],{...p.rows.at(-1),n:60});
  return set.map(t=>t.i);
}

export function observer(p){
  let s=original(p);
  const change=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  change('idle=new Set('+JSON.stringify(priorIdle(p))+')','idle=new Set('+JSON.stringify(idle(p))+')');
  // Keep the Statue as the sole comparison mesh across the entire
  // visit. The recorded render-light transform is not the rule ray.
  change('shots.push(s);const compare=','s.subject=0;shots.push(s);const compare=');
  change('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
      watch:{t:n.t,seen:n.C.map(a=>[a.sees,a.lit,a.dP,a.eP,a.knowsHide]),
        office:n.hideOpen[21],room:n.P.node,hidden:n.P.hidden,entering:n.P.entering,mode:n.P.mode},`);
  change('boardState:t.tablet,',`boardState:t.tablet,
      clockText:a.clock,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,screen:t.words.screen,
      links:(i===null||i>=rows.length-2)?G.boxes()[0][0].slice(-160):null,`);
  // The first recorded result may include a partial packet of catch
  // or dawn animation. Never relabel that picture as an earlier one.
  change('handsAndFloor=false','handsAndFloor=false,afterDawn');
  change('r.clock-interruption.clock+interruption.catch.steps','r.clock-log[2].clock-interruption.step');
  change("check(interruption.phase==='caught'&&t.catch,'not a recorded catch');",
    "check(interruption.phase==='caught'&&t.catch||interruption.phase==='dawn'&&!t.catch,'unexpected ending');");
  change('let at=t.catch.steps;',`let at=interruption.clock-log[2].clock-interruption.step;
      check(at>=0&&at<rows[interruption.i].n&&(!t.catch||at===t.catch.steps),'presentation offset');`);
  change('for(const k of after){',"for(const k of (interruption.phase==='dawn'?afterDawn:after)){");
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|wake|lightOut)\(/.test(s));
  return s;
}

const shotFile=(s,i)=>s.label+(i?'-xor'+i:'')+'.webp';
function reader(d,file){
  assert(/^[a-z0-9-]+\.webp$/.test(file));
  const p=join(d,file);eq(realpathSync(p),resolve(p));return read(p);
}
// Compare each independently drawn file before aliasing exact matches.
// The second visit may reference the first. No pixels enter the game.
function library(prefix,mode){
  const lib=new Map();
  if(mode==='take'){
    const source=load(prefix,'wait');
    for(const s of source.v.shots)for(const [i,f] of s.frames.entries())if(f.image.webp){
      const file=shotFile(s,i);
      lib.set(file,{digest:f.image.webp,bytes:()=>source.part(file)});
    }
  }
  return lib;
}

async function capture(mode,prefix,build){
  const out=prefix+'-'+mode,lib=library(prefix,mode),plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrLocker[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrLocker slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Matched locker pull',mode,JSON.stringify(summary),commands,sha(code));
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
      program:sha(code),meter:sha(locate.toString()),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    const reuse=[];
    for(const s of data.shots)await store(s,(name,b)=>{
      const other=lib.get(name);
      if(other&&other.digest===sha(b)&&other.bytes().equals(b))reuse.push(name);
      else save(name,b);
    },eye);
    rec.reuse=reuse.sort();console.log('Exact saved frames reused',reuse.length);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}


export function load(prefix,mode){
  assert(visits.includes(mode));
  const dir=prefix+'-'+mode,plan=itinerary(mode),lib=library(prefix,mode);
  eq(dirname(resolve(dir)),work);
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const {reuse,...data}=v;
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script,v.meter],[target.game,target.tree,v.summary.js,sha(locate.toString())]);
  eq(reuse,[...new Set(reuse)].sort());
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(data))));
  const part=f=>{
    if(!reuse.includes(f))return reader(dir,f);
    assert(!existsSync(join(dir,f)));
    const other=lib.get(f);assert(other,'missing base '+f);const b=other.bytes();eq(sha(b),other.digest);return b;
  };
  return {dir,v,plan,part,visit:sha(bytes),observations:sha(plain)};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,prefix,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix);
  eq(dirname(resolve(prefix)),work);assert(['plan',...visits].includes(mode));
  const b=await build();
  if(mode==='plan'){
    console.log(JSON.stringify(b.summary),sha(locate.toString()));
    for(const name of visits){
      const p=itinerary(name),code=observer(p);
      assert(typeof new Function('return '+code)==='function');
      console.log(name,p.commands,sha(code),JSON.stringify(prove(p)),p.payload.marks);
    }
    b.site.clean();
  }else await capture(mode,prefix,b);
}
