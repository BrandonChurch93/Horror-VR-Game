// R587. Only controller poses and input edges. No checkpoint, forced
// light, creature placement or edit to game code. Record both eyes on
// the installed game. Temporarily subtract light or geometry only at
// a held diagnostic sample, then restore before any step can advance.
// node tools/lib/hand-beam-live.mjs plan|away|follow out/work/NEW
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
import {candidate} from './sentry-exit-live.mjs';
import {observer as original} from './return-xr-live.mjs';
import {itinerary,eye,seed,visits,prove} from './hand-beam-route.mjs';
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const target={game:'faadefd76f702defd7490e94d78a4597e0e08298',tree:'1cc49ae25b6097446038d932c7a670598897c3b9'};
export async function build(){
  const b=await candidate(target);
  eq([b.summary.js,b.summary.manifest],
    ['44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a','cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730']);
  return b;
}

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

// The ordinary triplet is normal / Statue omitted / normal. At selected
// steps take the same triplet without the lamp, then verify the normal
// frame a final time. No input or time passes while the lamp is omitted.
export function observer(plan){
  let code=original(plan);
  const change=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  const probes=plan.name==='away'?[32730]:[32760];
  change('log.push(r);',`if(r.phase==='night'&&b.steps>=32641&&b.steps<=33105)r.meter=window.__beamMeter();
    log.push(r);`);
  change("s.head=X.headIn(0,eye,eye)?.map(ranges)??null;",
    "s.head=X.headIn(0,eye,eye)?.map(ranges)??null;s.clearance=X.partsNear(0,12);");
  change("const compare=t.phase==='night'||(t.phase==='caught'&&!state.caught?.black);",
    "const compare=!label.startsWith('relit-')&&(t.phase==='night'||(t.phase==='caught'&&!state.caught?.black));");
  change('await photograph(r,label);',`if(!['end-120','end-180'].includes(label))await photograph(r,label);
      if(active&&!ended&&${JSON.stringify(probes)}.includes(b.steps)){
        check(r.torch.on&&r.game.torch,'not lit before exposure comparison');
        try{
          check(X.lightOut(true),'lamp subtraction');
          await photograph(r,'dim-'+b.steps);
        }finally{check(!X.lightOut(false),'remove subtraction');}
        await photograph(r,'relit-'+b.steps);
      }`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|wake)\(/.test(code));
  return code;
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
  if(mode==='follow'){
    const source=load(prefix,'away');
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
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrHand[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrHand slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Running flashlight',mode,JSON.stringify(summary),commands,sha(code));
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
      else if(name.startsWith('relit-')&&reader(out,name.replace('relit-','step-')).equals(b))reuse.push(name);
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
    if(f.startsWith('relit-'))return part(f.replace('relit-','step-'));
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
