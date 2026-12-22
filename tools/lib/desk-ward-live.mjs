// R589. No checkpoint: only the two virtual gamepads and tracked poses.
// Use the R588 observer (including the unmodified eye pair), and at the
// button compare the effects of the amber ring and the Statue separately.
// node tools/lib/desk-ward-live.mjs plan|guard out/work/NEW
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
import {itinerary,eye,seed,visits,prove} from './desk-ward-route.mjs';
export {build,target};
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
// Read actual world matrices and skin vertices from the Three scene.
// A corner inside the cone is only geometric evidence, not a claim
// about shadows, surface brightness or the player's field of view.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),renderers=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);if(s.isWebGLRenderer)renderers.add(s);});
  window.__buttonView=()=>{
    const [a,...other]=[...renderers].filter(r=>r.xr.isPresenting);
    const [scene,...more]=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.children.some(x=>x.isSpotLight));
    if(!a||other.length||!scene||more.length)throw Error('No unique VR view');
    const ring=scene.getObjectByName('ring J11'),eyes=a.xr.getCamera().cameras.map(c=>({
      view:c.matrixWorldInverse.toArray(),projection:c.projectionMatrix.toArray(),viewport:c.viewport.toArray()}));
    return {ring,eyes};
  };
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

// Runs while the capture clock is held. The first frame is the exact
// restoration from the previous triplet. Do not count it as a new draw.
async function ringPair(){
  const {ring,eyes}=window.__buttonView();
  if(!ring?.isMesh||!ring.visible||!r.recorder?.panel?.parts[0]?.ring){
    s.absentRing=true;return;
  }
  const group={label:'ring-'+s.step,index:s.index,clock:s.clock,step:s.step,eyes,
    center:ring.matrixWorld.toArray(),frames:[structuredClone(s.frames[2])]};
  shots.push(group);
  const save=ring.layers.mask;
  check(save===1&&ring.parent.visible,'unexpected ring');
  for(const mask of [true,false]){
    try{
      if(mask)ring.layers.set(31);
      counter.begin(false);
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      const a=f.state;
      group.frames.push({mask,layer:ring.layers.mask,draws:counter.read(),feed:G.screen().feed,
        url:f.url,gl:p.eyes,frame:a.counts.pictures,head:a.head,rig:a.rig,torch:a.torch,
        veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines});
      for(const v of [a,p.state]){
        check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
          v.game.steps===r.game.steps&&v.game.phase===r.game.phase&&v.phase===r.phase&&
          v.views===2&&v.words.prompt===r.prompt&&v.way.pulses===r.pulses,'drift at '+label);
      }
    }finally{ring.layers.mask=save;}
  }
}
export function checks({labels:l}){
  return [l.hover,l.press,l['paid-16'],l['last-red']];
}
export function observer(plan){
  const src=original(plan),anchor="check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);";
  eq(src.split(anchor).length,2);
  const extra='if('+JSON.stringify(checks(plan))+'.includes(s.step))await ('+ringPair.toString()+')();\n    ';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|apply|after)\(/.test(extra));
  // An open monitor may refresh on any diagnostic redraw and retain
  // that feed for later draws. Record these two ordinary pictures only.
  const masks='for(const mask of compare?[false,true,false]:[false])';
  eq(src.split(masks).length,2);
  return src.replace(masks,'for(const mask of compare&&!r.game.tablet?[false,true,false]:[false])')
    .replace(anchor,()=>extra+anchor);
}

function reader(d,file){
  assert(/^[a-z0-9-]+\.webp$/.test(file));
  const p=join(d,file);eq(realpathSync(p),resolve(p));return read(p);
}
// Alias only byte-identical copies of the same pose's base image.
const originalFile=name=>name.replace(/^ring-([0-9]+)\.webp$/,'step-$1.webp');
async function capture(mode,prefix,build){
  const out=prefix+'-'+mode,plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrDesk[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrDesk slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Recorder defence',mode,JSON.stringify(summary),commands,sha(code));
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
      const other=originalFile(name);
      if(name!==other&&reader(out,other).equals(b))reuse.push(name);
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
  const dir=prefix+'-'+mode,plan=itinerary(mode);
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
    const base=originalFile(f);assert(base!==f);return reader(dir,base);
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
