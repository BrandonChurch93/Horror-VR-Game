// R590. Compiled game, two real input streams from the emulated pads,
// no checkpoint. Read the actual cameras and the triangles at D20 once.
// The R589 browser, GL readouts and comparison renderer stay unchanged.
// node tools/lib/locker-dash-live.mjs plan|dash out/work/NEW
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
import {repeat as deskIdle} from './return-xr-live.mjs';
import {build,target} from './hand-beam-live.mjs';
import {observer as original} from './turn-run-live.mjs';
import {itinerary,eye,seed,visits,prove,start} from './locker-dash-route.mjs';
export {build,target};
const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
// Read actual world matrices and skin vertices from the Three scene.
// A corner inside the cone is only geometric evidence, not a claim
// about shadows, surface brightness or the player's field of view.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set(),renderers=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);if(s.isWebGLRenderer)renderers.add(s);});
  // All visible office and court room surfaces overlapping the
  // eye/lamp-to-body volume. Save indexed world triangles, not a guessed
  // rectangular frame, cached level geometry, or a screen-space proxy.
  window.__doorScan=()=>{
    try{
      const [renderer,...extra]=[...renderers].filter(r=>r.xr.isPresenting);
      const [scene,...more]=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.children.some(x=>x.isSpotLight));
      if(!renderer||extra.length||!scene||more.length)throw Error('unexpected VR scene');
      const cameras=renderer.xr.getCamera().cameras;
      const eyes=cameras.map(c=>({world:c.matrixWorld.toArray(),view:c.matrixWorldInverse.toArray(),
        projection:c.projectionMatrix.toArray(),viewport:c.viewport.toArray(),layers:c.layers.mask}));
      const mesh=scene.getObjectByName('night creatures').getObjectByName('statue').getObjectByName('the Statue, one mesh');
      const point=mesh.position.clone(),positions=[],triangles=[],parts=[];
      const read=(m,i)=>m.getVertexPosition(i,point).applyMatrix4(m.matrixWorld).toArray();
      const g=mesh.geometry;
      for(let i=0;i<g.attributes.position.count;i++){
        positions.push(read(mesh,i));parts.push(g.attributes.skinIndex.getX(i));
      }
      for(let i=0;i<(g.index?.count??positions.length);i+=3){
        triangles.push([0,1,2].map(j=>g.index?g.index.getX(i+j):i+j));
      }
      const rooms=scene.getObjectByName('rooms'),surfaces=[],low=[18,0,35.9],high=[25.7,3.35,37.8];
      const skipped=[];
      for(const r of rooms.children){
        if(!['office','sculpture'].includes(r.name))continue;
        r.traverseVisible(m=>{
          if(!m.isMesh)return;
          if(m.isInstancedMesh||m.isSkinnedMesh||Array.isArray(m.material)){
            skipped.push([r.name,m.name]);return;
          }
          const a=m.geometry,idx=a.index,mat=m.material,n=idx?.count??a.attributes.position.count;
          const start=a.drawRange.start,end=Math.min(n,start+a.drawRange.count);
          const values=[],selected=[],remap=new Map(),verts=[];
          const pick=j=>{
            if(!remap.has(j)){remap.set(j,verts.length);verts.push(values[j]);}
            return remap.get(j);
          };
          for(let i=start;i+2<end;i+=3){
            const ids=idx?[idx.getX(i),idx.getX(i+1),idx.getX(i+2)]:[i,i+1,i+2];
            const v=ids.map(j=>values[j]??=read(m,j));
            if(low.some((x,d)=>v.every(q=>q[d]<x)||v.every(q=>q[d]>high[d])))continue;
            selected.push([i/3,...ids.map(pick)]);
          }
          if(selected.length)surfaces.push({room:r.name,name:m.name,part:m.userData.part,verts,selected,
            layers:m.layers.mask,side:mat.side,shadowSide:mat.shadowSide,visible:mat.visible,
            transparent:mat.transparent,opacity:mat.opacity,alphaTest:mat.alphaTest,cast:m.castShadow,
            depthWrite:mat.depthWrite,depthTest:mat.depthTest,colorWrite:mat.colorWrite});
        });
      }
      return {eyes,low,high,positions,triangles,parts,surfaces,skipped};
    }catch(e){return {error:String(e)};}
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

// The unsaved prefix is the unaltered R589 tape. As in R582, save
// work only on the main canvas. All callbacks, maps, state updates,
// hand reads and stereo observations still happen, in the same order.
export function idle(p){
  const old=p.timeline.slice(3,p.split-1);
  const wait=p.timeline.filter(t=>t.k>p.labels['look-out-16']&&t.k<p.labels['last-look']);
  for(const t of wait)eq(p.rows[t.i],{...p.rows.at(-1),n:60});
  return [...old,...wait].map(t=>{assert(!p.payload.marks.includes(t.k));return t.i;});
}
export function observer(p){
  let s=original(p);
  const change=(a,b)=>{eq(s.split(a).length,2,a);s=s.replace(a,()=>b);};
  change('idle=new Set('+JSON.stringify(deskIdle(p))+')','idle=new Set('+JSON.stringify(idle(p))+')');
  // R589's held pose tests the Statue. The following movement tests
  // the Listener, including the actual catch, not a head from across
  // the room. Never take both actors out of a frame at once.
  change('shots.push(s);const compare=',"const who=s.step<="+start+"?0:2;s.subject=who;shots.push(s);const compare=");
  change("state.creatures[0].id==='statue'","state.creatures[who].id===(who===0?'statue':'listener')");
  change('X.headIn(0,eye,eye)','X.headIn(who,eye,eye)');
  change('X.partsNear(0,12)','X.partsNear(who,12)');
  change('X.leaveOut(0,mask)','X.leaveOut(who,mask)');
  change('X.leaveOut(0,false)','X.leaveOut(who,false)');
  change('X.headIn(b.steps>20827?0:b.steps>17192?1:2,64,64)',
    'X.headIn(b.steps>'+start+'?2:b.steps>20827?0:b.steps>17192?1:2,64,64)');
  change('log.push(r);',"if(r.phase==='night'&&b.steps==="+start+")r.portal=window.__doorScan();log.push(r);");
  change('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,
      watch:{t:n.t,seen:n.C.map(a=>[a.sees,a.lit,a.dP,a.eP,a.knowsHide]),
        office:n.hideOpen[21],room:n.P.node,hidden:n.P.hidden,entering:n.P.entering,mode:n.P.mode},`);
  change('boardState:t.tablet,',`boardState:t.tablet,
      clockText:a.clock,closing:screen.words,summaryLine:screen.last,isTitle:screen.title,screen:t.words.screen,`);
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

function reader(d,file){
  assert(/^[a-z0-9-]+\.webp$/.test(file));
  const p=join(d,file);eq(realpathSync(p),resolve(p));return read(p);
}
async function capture(mode,prefix,build){
  const out=prefix+'-'+mode,plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read(join(work,'slot.lock/who.txt'),'utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrLocker[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrLocker slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Office locker sprint',mode,JSON.stringify(summary),commands,sha(code));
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
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function load(prefix,mode=visits[0]){
  assert(visits.includes(mode));
  const dir=prefix+'-'+mode,plan=itinerary(mode);
  eq(dirname(resolve(dir)),work);
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script,v.meter],[target.game,target.tree,v.summary.js,sha(locate.toString())]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {dir,v,plan,part:f=>reader(dir,f),visit:sha(bytes),observations:sha(plain)};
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
