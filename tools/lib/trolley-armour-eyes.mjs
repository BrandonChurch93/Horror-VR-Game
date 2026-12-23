// R609–611. Distinguish first line of sight, a visible body, the head
// and a readable pre-contact view. Compare actual player RGB with a
// repeated draw first; never pass off an omission or remake as a photo.
// node tools/lib/trolley-armour-eyes.mjs WALK [RUN [SNEAK]]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {schedules,saved,order} from './trolley-armour-live.mjs';
import {packets,matched} from './trolley-armour-proof.mjs';
import {FrontSide,Mesh,MeshBasicMaterial,Raycaster,Vector2} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {camera} from './amphora-sight.mjs';
import sharp from 'sharp';

const eq=assert.deepStrictEqual,deg=180/Math.PI;
const state=(f,r,id)=>eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
  [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' frozen state');
function bearing(head,root){
  const a=Math.atan2(head.x-root.at[0],head.z-root.at[2])-head.yaw/deg;
  return Math.atan2(Math.sin(a),Math.cos(a))*deg;
}
function compact(q){
  const {changed,strong,projected,inside,headStrong,box,grid:g,change}=q;
  eq(g.clears,g.changed>=12&&g.meanDifference>=16);
  assert(strong<=changed&&headStrong<=inside&&inside<=projected&&inside<=changed);
  return {changed,strong,projected,inside,headStrong,box,bounds:change.bounds,blocks:g.changed,
    delta:g.meanDifference,passes:g.clears};
}
export async function pictures(v,p,dir){
  const n=v.eye,{shots}=v,plan=packets(v,p),views=[];
  const files=new Set(['observations.json.gz','visit.json.gz']);
  const get=name=>{
    assert(!files.has(name));files.add(name);
    const path=join(dir,name);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile());return read(path);
  };
  let readings=0,i=0;
  const parts={},targets=['statue','lamp','listener'];
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],id=s.label;
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count]);
    eq(s.frames.map(q=>q.mask),compare?[false,true,false]:[false]);
    for(const f of s.frames)state(f,r,id);
    if(compare){
      const target=p.mode==='run'?2:p.mode==='walk'&&s.step>32555?1:0;
      const name=targets[target];
      parts[name]??=s.parts;
      eq([s.parts,r.target,r.actors[target].id,r.figures[target].name,s.head.length],
        [parts[name],target,name,name,2],id+' subject');
      assert(r.targetRays?.length===2&&r.targetRays.every(q=>Number.isInteger(q)&&q>=0&&q<=64*64));
      assert(Number.isSafeInteger(parts[name])&&parts[name]>0);
    }else eq([s.parts,s.head],[undefined,undefined]);
    const [a,b,restored]=await unpack(s,get,n);
    readings+=s.frames.length;
    let live=a,shown=id;
    if(!s.display.identical){
      const q=shots[i++];eq([q.part,q.step,q.clock,q.frames[0].mask],['live',s.step,s.clock,false]);
      state(q.frames[0],r,q.label);[live]=await unpack(q,get,n);shown=q.label;readings++;
      assert(q.frames[0].image.raw!==s.frames[0].image.raw);
    }
    eq([0,1].map(j=>gl(live,n,j)),s.display.gl,id+' packet GL');
    const matches=live.equals(a),black=live.every(x=>x===0);
    if(r.caught?.black||(r.phase!=='title'&&r.veil.cut===1))assert(black,id+' black cut');
    if(r.phase==='title'){
      const age=r.clock-v.interruption.step-v.log[2].clock,last=age===(p.mode==='walk'?450:240);
      const fade=last?0:1-(1/hz)/XR.dark.cut;
      eq([id,black,r.veil.cut,r.veil.dark,r.controls.n],['end-'+age,false,fade,fade,last?hz:1]);
    }
    if(matches)eq(s.display.identical,true,id+' repeated picture');
    const diff=compare?score(a,b,restored,n,s.head,r.targetRays):null;
    const [index,name]=[r.target,targets[r.target]];
    const eyes=diff?.map(compact)??null,whole=eyes?.every(q=>q.passes)??false,heads=eyes?.every(q=>q.headStrong>0)??false;
    // Check alignment sensitivity on every pre-contact display where
    // the figure changes even one pixel. There are 16 possible origins.
    const origins=diff&&r.phase==='night'&&eyes.some(q=>q.changed)?sensitivity(a,b,n,diff.map(e=>e.grid)):null;
    const root=r.figures?.[index],g=r.game,actor=r.actors?.[index];
    views.push({label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,age:r.phase==='night'?null:r.clock-v.log[2].clock-v.interruption.step,
      body:g.phase,room:r.player?.room,hidden:r.player?.hidden,torch:r.torch.on,cut:r.veil.cut,dark:r.veil.dark,black,
      words:r.prompt,glove:r.fit.leftShown,work:r.alerts[2]?.worked,rays:r.targetRays,press:r.keys?.panel?.pressed,
      signal:r.keys?.signal?.colour,strobe:r.keys?.strobe,light:r.keys?.light?.intensity,focus:name,
      whole:r.inside?.map(q=>q.whole),mode:actor?.mode,drawn:root?.shown,at:root?.at,
      yaw:r.head.yaw,bearing:root?.at?bearing(r.head,root):null,
      liveRGB:sha(live),matches,eyes,origins,both:matches&&whole,heads:matches&&heads});
  }
  eq(views.length,plan.photos);eq([...files].sort(),readdirSync(dir).sort());
  const nights=views.filter(q=>q.phase==='night'&&q.matches);
  const tail=views.filter(q=>q.phase==='caught'&&q.matches);
  const change=q=>q.eyes?.some(e=>e.changed),mark=q=>q.eyes?.some(e=>e.projected);
  const summary={mode:p.mode,count:views.length,parts,readings,files:files.size,
    matched:views.filter(q=>q.matches).length,liveOnly:views.filter(q=>!q.matches).map(q=>q.label),
    black:views.filter(q=>q.black).map(q=>q.label),
    nightAny:nights.filter(change).map(q=>q.step),nightProjected:nights.filter(mark).map(q=>q.step),
    robust:nights.filter(q=>q.origins?.every(e=>e.originsClearing===16)).map(q=>q.step),
    nightBoth:nights.filter(q=>q.both).map(q=>q.step),nightHeads:nights.filter(q=>q.heads).map(q=>q.step),
    lungeAny:tail.filter(change).map(q=>q.age),lungeBoth:tail.filter(q=>q.both).map(q=>q.age),
    lungeHeads:tail.filter(q=>q.heads).map(q=>q.age),records:hash(views)};
  return {views,summary};
}
export async function check(item,dir){
  const {v,plan:p,visit}=item,report=await pictures(v,p,dir);
  const shots=[...v.shots],s=shots[0];
  shots[0]={...s,display:{...s.display,gl:s.display.gl.map(q=>({...q,lit:-1}))}};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/packet GL/);
  shots[0]={...s,frames:s.frames.map((q,j)=>j===1?{...q,image:{...q.image,rgb:'bad'}}:q)};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/original RGB/);
  shots[0]={...s,frames:s.frames.map((q,j)=>j===2?{...q,head:null}:q)};
  await assert.rejects(()=>pictures({...v,shots},p,dir),/frozen state/);
  shots[0]={...s,parts:0};
  await assert.rejects(()=>pictures({...v,shots},p,dir));
  return {visit,...report};
}

// Do not infer the chase from a few selected stills. The observer also
// reports the drawn root and a coarse, unobstructed head projection on
// each input display. These are *not* contrast or visibility measurements.
// Stop before the first catch draw, even if that draw shares an input.
export function pursuit(v,views){
  const {mode,interruption:hit}=v,who=hit.result.caughtBy;
  const stages=v.beats.flatMap(b=>b.step>30660?b.events.filter(e=>e.type==='hunt').map(e=>[b.witness.t,e.who]):[]);
  eq(stages,who?[[mode==='run'?512.5:535,who]]:[]);
  const records=[];
  for(const r of v.log.slice(0,hit.i)){
    if(r.game.steps<=30660)continue;
    const chasing=r.actors.filter(a=>a.mode==='hunt'||a.mode==='chase');
    eq(chasing.map(a=>a.id),who&&r.t>=stages[0][0]?[who]:[],'pursuit state '+r.i);
    if(!chasing.length)continue;
    const root=r.figures[r.target],h=r.head;
    eq([r.phase,r.draws.omit,r.views,r.veil.cut,r.veil.dark,root.name,root.shown],
       ['night',false,2,0,0,who,true],'pursuit display '+r.i);
    const rays=r.targetRays,a=bearing(h,root);
    assert(rays.length===2&&rays.every(n=>Number.isInteger(n)&&n>=0&&n<=4096),'coarse projection');
    const distance=Math.hypot(h.x-root.at[0],h.z-root.at[2]);
    assert(distance>0&&Number.isFinite(a));
    const q=views.find(s=>s.index===r.i);
    if(q)eq([q.phase,q.step,q.focus,q.bearing,q.rays],['night',r.game.steps,who,a,rays],'chase photo '+r.i);
    records.push({step:r.game.steps,t:r.t,room:r.player.room,angle:+a.toFixed(2),metres:+distance.toFixed(2),
      behind:Math.abs(a)>90,rays,photo:q?.matches??false});
  }
  if(who){
    assert(records.length>0);
    eq(records.at(-1).step,v.log[hit.i-1].game.steps);
    eq(records.filter(r=>r.photo).map(r=>r.step),views.filter(q=>q.matches&&q.phase==='night'&&q.t>=stages[0][0]).map(q=>q.step));
  }else eq(records,[]);
  const count=f=>records.filter(f).length;
  return {mode,who,displays:records.length,behind:count(q=>q.behind),inGrid:count(q=>q.rays.some(Boolean)),
    photos:count(q=>q.photo),records};
}

// Check fixed, opaque material only. The hiding shell, hands, moving
// panels, glass and props are excluded. When this geometry does not
// explain the picture the obstruction is unknown, not a visibility pass.
async function solids(v){
  const meshes=[],files=[],material=new MeshBasicMaterial({side:FrontSide});
  const driver=read('node_modules/iwer/build/iwer.min.js');
  eq(sha(driver),v.iwer);
  for(const token of ['ipd:.063,fovy:Math.PI/2','device.stereoEnabled?.5:1)',
    'projectionMatrices[Vt.Left],this[be].device.fovy','projectionMatrices[Vt.Right],this[be].projectionMatrices[Vt.Left]']){
    assert(driver.includes(token),token);
  }
  for(const room of ['office','sculpture','armour','hall','lobby']){
    const key='rooms/'+room+'.glb',bytes=read('public/'+key),id=sha(bytes);
    const raw=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
    eq([raw.images,raw.textures,raw.buffers.map(b=>b.uri)],[undefined,undefined,[undefined]]);
    eq(v.requests.filter(q=>q.key===key).map(q=>q.hash),[id],key);
    const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
    scene.updateMatrixWorld(true);
    const names=[];
    scene.traverse(src=>{
      if(!src.isMesh||!src.name.startsWith(room+'_')||
         !['floor','metal','plaster','wood','wall','plinth','oak','steel','trim','ceiling','boards','iron','reveal'].includes(src.name.slice(room.length+1)))return;
      const geo=src.geometry.clone().applyMatrix4(src.matrixWorld);
      geo.computeBoundingBox();
      const mesh=new Mesh(geo,material);
      mesh.name=src.name;meshes.push(mesh);names.push(mesh.name);
    });
    assert(names.includes(room+(room==='sculpture'?'_wall':'_plaster')));files.push([key,id,names.sort()]);
  }
  return {meshes,files};
}
function blocked(meshes,r,e,runs,n){
  const c=camera(r,e),p=c.position,ray=new Raycaster(),uv=new Vector2();
  const [x,,z]=r.figures[r.target].at,range=Math.hypot(x-p.x,z-p.z);
  const first={},distances=[],lines=[];
  let last=-1;
  for(const [a,len] of runs){
    assert(Number.isInteger(a)&&Number.isInteger(len)&&a>last&&len>0&&a+len<=n*n);
    for(let i=a;i<a+len;i++){
      last=i;
      ray.setFromCamera(uv.set((i%n+.5)*2/n-1,1-(Math.floor(i/n)+.5)*2/n),c);
      ray.near=c.near;ray.far=c.far;
      const hit=ray.intersectObjects(meshes,false)[0];
      const d=hit?Math.hypot(hit.point.x-p.x,hit.point.z-p.z):Infinity;
      lines.push([i,hit?.object.name??null,hit?.faceIndex??null,hit?+d.toFixed(5):null]);
      // Horizontal range to the recorded, rounded root, not skin depth.
      // Require a full metre of clearance before classifying a blocker.
      if(d+1>=range)continue;
      const k=hit.object.name;first[k]=(first[k]??0)+1;distances.push(d);
    }
  }
  const span=distances.length?[Math.min(...distances),Math.max(...distances)].map(x=>+x.toFixed(5)):null;
  return {projected:lines.length,nearer:distances.length,range:+range.toFixed(5),first,span,rays:hash(lines)};
}
export async function sightlines(v,views){
  const {meshes,files}=await solids(v),rows=[];
  for(const q of views){
    if(q.phase!=='night'||!q.matches||q.cut||q.dark||!q.drawn||!q.eyes.some(e=>e.projected)||q.eyes.some(e=>e.changed))continue;
    const s=v.shots.find(s=>s.label===q.label),r=v.log[s.index];
    eq([r.figures[r.target].name,s.display.identical,v.eye],[q.focus,true,640]);
    eq(s.display.gl.map(g=>[g.x,g.y,g.width,g.height]),[[0,0,640,640],[640,0,640,640]]);
    const eyes=s.head.map((runs,e)=>blocked(meshes,r,e,runs,v.eye));
    eq(eyes.map(e=>e.projected),q.eyes.map(e=>e.projected));
    const explained=eyes.every(e=>e.projected>0&&e.nearer===e.projected);
    rows.push({step:s.step,t:q.t,focus:q.focus,eyes,explained});
  }
  return {files,rows};
}

export async function pixels(item,step){
  const {v,dir,views}=item,q=views.find(q=>q.step===step&&q.phase==='night');
  assert(q);
  const frame=v.shots.find(t=>t.label===q.shown).frames[0];
  const bytes=read(join(dir,q.shown+'.webp'));
  eq(sha(bytes),frame.image.webp);
  const rgb=await sharp(bytes,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(sha(rgb),q.liveRGB);eq(rgb.length,6*v.eye*v.eye);
  return {image:rgb,live:q.liveRGB,display:v.log[q.index]};
}

// Two dim samples one second apart are the control for the room pulse.
// Measure the image actually displayed through each eye, rather than
// copying the light's power or comparing pictures at different poses.
export function energy(a,b,n,e){
  const vals=[0,0,0],bounds=[n,n,-1,-1],totals=[0,0];
  let peak=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=3*((2*y+e)*n+x);
    const total=im=>im[j]+im[j+1]+im[j+2];
    const u=total(a),v=total(b),d=v-u;
    totals[0]+=u;totals[1]+=v;
    vals[0]+=+(d!==0);vals[1]+=+(d>36);vals[2]+=+(d< -36);
    peak=Math.max(peak,Math.abs(d));
    if(Math.abs(d)>36){
      bounds[0]=Math.min(x,bounds[0]);bounds[1]=Math.min(y,bounds[1]);
      bounds[2]=Math.max(x,bounds[2]);bounds[3]=Math.max(y,bounds[3]);
    }
  }
  return {changed:vals[0],brighter:vals[1],darker:vals[2],peak,totals,bounds:peak>36?bounds:null};
}
export function colour(img,n,e){
  let red=0,green=0;const rb=[n,n,-1,-1],gb=[n,n,-1,-1];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=3*((2*y+e)*n+x),r=img[j],g=img[j+1],b=img[j+2];
    const a=r>155&&g<110&&b<88?rb:g>150&&r<115&&b<150?gb:null;
    if(!a)continue;
    if(a===rb)red++;else green++;
    a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],y);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],y);
  }
  return {red,green,rb:red?rb:null,gb:green?gb:null};
}
export async function pulse(item){
  const {v}=item,n=v.eye;
  const data=[],light=[],rows=[];
  for(const k of [31959,32019,32079,32120,32131,32176,32206,32251,32281,32326,32356,32386,32401,32435]){
    const {image,display:r,live}=await pixels(item,k);
    if(data.length<3)data.push({image,r});
    rows.push({step:k,t:r.t,live,cd:r.keys.light.intensity,signal:r.keys.signal.set,job:r.alerts[2].worked,
      key:r.keys.panel.pressed,eyes:[0,1].map(e=>colour(image,n,e))});
  }
  const [a,b,c]=data;
  for(const {r} of [b,c])for(const k of ['head','rig','torch','raw','hand','veil','prompt','board'])
    eq(r[k],a.r[k],k+' on the last stop');
  eq(rows.slice(0,3).map(q=>[q.cd,q.key,q.signal]),[[0,-1,rows[0].signal],[0,-1,rows[0].signal],[90,-1,rows[0].signal]]);
  for(const e of [0,1]){
    const rest=energy(a.image,b.image,n,e),flash=energy(b.image,c.image,n,e);
    light.push({e,rest,flash});
    assert(flash.brighter>rest.brighter&&flash.totals[1]>flash.totals[0],'no visible strobe in eye '+e);
  }
  return {light,rows};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);assert(dirs.length&&dirs.length<=order.length);
  sharp.cache(false);sharp.concurrency(1);
  const plans=await schedules(),out=[];
  let walk;
  for(const [i,dir] of dirs.entries()){
    const mode=order[i],item=saved(dir,plans[mode]);
    const r=await check(item,dir);out.push(r);
    if(i)matched(walk,item.v);else walk=item.v;
    for(const q of r.views)console.log('Player pair',mode,JSON.stringify(q));
    console.log('Eye counts',JSON.stringify(r.summary));
    const chase=pursuit(item.v,r.views);out.push(chase);
    console.log('Pursuit',JSON.stringify(chase));
    const walls=await sightlines(item.v,r.views);out.push(walls);
    for(const q of walls.rows)console.log('Room sightline',mode,JSON.stringify(q));
    if(!i){
      const result=await pulse({...item,dir,views:r.views});
      console.log('Armour pulse',JSON.stringify(result));out.push(result);
    }
  }
  console.log('Stereo proof',hash(out));
}
