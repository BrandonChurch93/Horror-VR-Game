// R608. Only the actual stereo display is a player picture. Read the
// unchanged clock, omit the Listener, restore all its meshes, and
// keep the resulting comparison separate if the redraw is different.
// node tools/lib/trolley-return-eyes.mjs PRESS [SHORT [RUN [WALK [SNEAK]]]]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {schedules,saved,order} from './trolley-return-live.mjs';
import {packets,board,matched} from './trolley-return-proof.mjs';
import {FrontSide,Mesh,MeshBasicMaterial,Raycaster,Vector2} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {camera} from './amphora-sight.mjs';
import sharp from 'sharp';

const eq=assert.deepStrictEqual,deg=180/Math.PI;
const state=(f,r,id)=>eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
  [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],id+' frozen state');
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
  let readings=0,parts=0,i=0;
  while(i<shots.length){
    const s=shots[i++],r=v.log[s.index],id=s.label;
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq([s.part,s.clock,s.step,s.display.frame],[undefined,r.clock,r.game.steps,r.count]);
    eq(s.frames.map(q=>q.mask),compare?[false,true,false]:[false]);
    for(const f of s.frames)state(f,r,id);
    if(compare){
      parts||=s.parts;
      eq([s.parts,r.actors[2].id,r.figures[2].name,s.head.length],[parts,'listener','listener',2],id);
      assert(r.earRays?.length===2&&r.earRays.every(q=>Number.isInteger(q)&&q>=0&&q<=64*64));
      assert(parts>0);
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
    // Unlike R607, neither catch is in a hiding spot. No height change
    // holds the cut at full black: the return to title takes one step
    // off the veil immediately. The board is drawn over that veil.
    if(r.phase==='title'){
      const fade=1-(1/hz)/XR.dark.cut;
      eq(fade,17/18);
      eq([id,black,r.veil.cut,r.veil.dark,r.controls.n],
        id==='end-180'?[id,false,fade,fade,1]:['end-240',false,0,0,hz]);
      if(id==='end-180')for(const e of [0,1]){
        const left=197-10*e;
        let inside=0,ink=0,outside=0,brightest=0;
        for(let y=0;y<n;y++)for(let x=0;x<n;x++){
          const j=3*((2*y+e)*n+x),level=Math.max(live[j],live[j+1],live[j+2]);
          if(x>=left&&x<left+256&&y>=256&&y<400){
            inside+=+(level>0);ink+=+(level>=150);
          }else{outside+=+(level>0);brightest=Math.max(brightest,level);}
        }
        eq([inside,brightest],[256*144,Math.round(255*(1-fade))],id+' title bounds');
        assert(ink>0&&outside>0);
      }
    }
    const diff=compare?score(a,b,restored,n,s.head,r.earRays):null;
    const eyes=diff?.map(compact)??null,whole=eyes?.every(q=>q.passes)??false,heads=eyes?.every(q=>q.headStrong>0)??false;
    // Check alignment sensitivity on every pre-contact display where
    // the figure changes even one pixel. There are 16 possible origins.
    const origins=diff&&r.phase==='night'&&eyes.some(q=>q.changed)?sensitivity(a,b,n,diff.map(e=>e.grid)):null;
    const root=r.figures?.[2],g=r.game,actor=r.actors?.[2],angle=root?.at?
      Math.atan2(r.head.x-root.at[0],r.head.z-root.at[2])-r.head.yaw/deg:null;
    views.push({label:id,shown,index:s.index,step:s.step,clock:s.clock,t:r.t,phase:r.phase,age:r.catch?.steps,
      body:g.phase,room:r.player?.room,hidden:r.player?.hidden,torch:r.torch.on,cut:r.veil.cut,dark:r.veil.dark,black,
      words:r.prompt,glove:r.fit.leftShown,work:r.alerts[1].worked,earRays:r.earRays,press:r.desk?.panel.use,
      signal:r.desk?.signal.colour,lamp:r.desk?.boot.lit,feed:r.desk?.feed.drawn,
      out:r.camerasOut,tablet:g.tablet,physical:r.tabletState,page:r.page?.words,whole:r.boardState.eyes?.map(e=>e.worst<=1),mode:actor?.mode,drawn:root?.shown,at:root?.at,
      yaw:r.head.yaw,bearing:angle===null?null:Math.atan2(Math.sin(angle),Math.cos(angle))*deg,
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

// If the head is in the field of view but removing the Listener has
// *no* effect, check the actual line of sight. Never treat an empty
// grid as proof of an invisible enemy. Only the solid, fixed parts of
// these rooms count here: no glass, sky, alarms, movable pieces or UI.
// This is an independent geometric test, not a replacement render.
async function solids(v){
  const meshes=[],files=[],material=new MeshBasicMaterial({side:FrontSide});
  const driver=read('node_modules/iwer/build/iwer.min.js');
  eq(sha(driver),v.iwer);
  for(const token of ['ipd:.063,fovy:Math.PI/2','device.stereoEnabled?.5:1)',
    'projectionMatrices[Vt.Left],this[be].device.fovy','projectionMatrices[Vt.Right],this[be].projectionMatrices[Vt.Left]']){
    assert(driver.includes(token),token);
  }
  for(const room of ['plant','corridor','antiq','hall','lobby','office']){
    const key='rooms/'+room+'.glb',bytes=read('public/'+key),id=sha(bytes);
    const raw=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
    eq([raw.images,raw.textures,raw.buffers.map(b=>b.uri)],[undefined,undefined,[undefined]]);
    eq(v.requests.filter(q=>q.key===key).map(q=>q.hash),[id],key);
    const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
    scene.updateMatrixWorld(true);
    const names=[];
    scene.traverse(src=>{
      if(!src.isMesh||!src.name.startsWith(room+'_')||
         !['floor','metal','plaster','wood'].includes(src.name.slice(room.length+1)))return;
      const geo=src.geometry.clone().applyMatrix4(src.matrixWorld);
      geo.computeBoundingBox();
      const mesh=new Mesh(geo,material);
      mesh.name=src.name;meshes.push(mesh);names.push(mesh.name);
    });
    assert(names.includes(room+'_plaster'));files.push([key,id,names.sort()]);
  }
  return {meshes,files};
}
function blocked(meshes,r,e,runs,n){
  const c=camera(r,e),p=c.position,ray=new Raycaster(),uv=new Vector2();
  const [x,,z]=r.figures[2].at,range=Math.hypot(x-p.x,z-p.z);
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
    if(q.phase!=='night'||!q.matches||!q.eyes.some(e=>e.projected)||q.eyes.some(e=>e.changed))continue;
    const s=v.shots.find(s=>s.label===q.label),r=v.log[s.index];
    eq([q.drawn,q.cut,q.dark,r.head.pitch,r.head.roll,r.figures[2].name,s.display.identical,v.eye],
      [true,0,0,0,0,'listener',true,640]);
    eq(s.display.gl.map(g=>[g.x,g.y,g.width,g.height]),[[0,0,640,640],[640,0,640,640]]);
    const eyes=s.head.map((runs,e)=>blocked(meshes,r,e,runs,v.eye));
    eq(eyes.map(e=>e.projected),q.eyes.map(e=>e.projected));
    if(v.mode==='press'||v.mode==='short'){
      const mesh=({21249:'hall_plaster',21626:'antiq_plaster'})[s.step]??'office_metal';
      for(const a of eyes){
        eq(a.first,{[mesh]:a.projected});
        assert(a.span[1]+1<a.range&&a.nearer===a.projected);
      }
      if(s.step===24121){
        const bare=meshes.filter(m=>m.name!==mesh);
        for(const [e,runs] of s.head.entries()){
          const test=blocked(bare,r,e,runs,v.eye);
          assert(!test.first[mesh]&&test.rays!==eyes[e].rays);
        }
      }
    }
    rows.push({step:s.step,t:q.t,eyes});
  }
  if(v.mode==='press')eq(rows.map(q=>q.step),[21249,21626,24039,...controls]);
  if(v.mode==='short')eq(rows.map(q=>q.step),[24039,...controls]);
  return {files,rows};
}

// Test the actual two images, not the engine's text metadata or titles.
// The two visits use the same schedule including release of X. At the
// first lift the tablet may not yet be level or readable.
async function pixels(item,step){
  const {v,dir,views}=item,q=views.find(q=>q.step===step&&q.phase==='night');
  assert(q);
  const frame=v.shots.find(t=>t.label===q.shown).frames[0];
  const bytes=read(join(dir,q.shown+'.webp'));
  eq(sha(bytes),frame.image.webp);
  const rgb=await sharp(bytes,{failOn:'warning'}).removeAlpha().raw().toBuffer();
  eq(sha(rgb),q.liveRGB);eq(rgb.length,6*v.eye*v.eye);
  return {image:rgb,live:q.liveRGB,display:v.log[q.index]};
}

// Measure the colour and area in the display, not the simulated state.
// at() uses the full stereo row stride. Never include the other eye.
const at=(n,e,x,y)=>3*((2*y+e)*n+x);
const amber=(r,g,b)=>r>150&&r<236&&g>85&&g<187&&b>25&&b<140&&r>1.17*g;
function region(a,e,n,[x0,y0,x1,y1]){
  assert(x0>=0&&y0>=0&&x1<n&&y1<n&&x0<=x1&&y0<=y1);
  const rows=[],bins=Object.fromEntries(['red','green','amber','white','bright'].map(k=>[k,{n:0,b:[n,n,0,0]}]));
  function mark({b},x,y){
    b[0]=Math.min(x,b[0]);b[1]=Math.min(y,b[1]);b[2]=Math.max(x,b[2]);b[3]=Math.max(y,b[3]);
  }
  for(let y=y0;y<=y1;y++){
    rows.push(a.subarray(at(n,e,x0,y),at(n,e,x1,y)+3));
    for(let x=x0;x<=x1;x++){
      const j=at(n,e,x,y),r=a[j],g=a[j+1],b=a[j+2];
      for(const [name,test] of [
        ['red',r>155&&g<110&&b<88],['green',g>150&&r<115],
        ['amber',amber(r,g,b)],
        ['white',r>=246&&g>=246&&b>=110],['bright',r+g+b>=145]]){
        if(test){const q=bins[name];q.n++;mark(q,x,y);}
      }
    }
  }
  const counts={},bounds={};
  for(const [name,q] of Object.entries(bins)){counts[name]=q.n;bounds[name]=q.n?q.b:null;}
  return {...counts,bounds,rgb:sha(Buffer.concat(rows))};
}
const pane=e=>{const x=e?228:296;return [x-90,300,x+90,430];};
const panel=[240,456,410,619];
const controls=[24121,24161,24176,24386,24626,24641,24801,24921,24922,24982,25042,25043,25103];

// Whole panels do not guarantee readable instructions. At the fixed
// pose the second amber line and the first line of white type share
// this strip. Require the same white stroke with the tablet down and
// up; do not count a bright part of Camera 1 as prompt lettering.
// Proximity is not a count of hidden letters or of lost ink.
function lettering(down,up,n,e){
  const stroke=(buf,i)=>buf[i]>=150&&buf[i+1]>=150&&buf[i+2]>=120&&
    Math.abs(buf[i]-buf[i+1])<=22&&Math.abs(buf[i+1]-buf[i+2])<=33;
  const warn=new Set(),ys=new Set(),both=[];
  let white=0;
  for(let y=382;y<420;y++)for(let x=78;x<487;x++){
    const i=at(n,e,x,y);
    if(amber(up[i],up[i+1],up[i+2])){warn.add(y*n+x);ys.add(y);}
    if(stroke(down,i)){white++;if(stroke(up,i))both.push([x,y]);}
  }
  const close=both.filter(([x,y])=>{
    if(!ys.has(y))return false;
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
      if(warn.has((y+dy)*n+x+dx))return true;
    }
    return false;
  });
  return {white,retained:both.length,warning:warn.size,near:close.length,
    rows:[...new Set(close.map(p=>p[1]))]};
}
// Same head pose and same bright part of the pulse, once with the hand
// withdrawn and once with it resting against Restart. Count only pixels
// where the bright face becomes a dark silhouette, not the whole glove.
function covered(rest,touch,n,e){
  const left=324-36*e;
  let down=0,up=0;
  for(let y=519;y<=548;y++)for(let x=left;x<left+31;x++){
    const i=at(n,e,x,y),level=a=>a[i]+a[i+1]+a[i+2];
    const a=level(rest),b=level(touch);
    down+=+(a>=145&&b<50);up+=+(a<50&&b>=145);
  }
  return {down,up};
}
// Local to the fixed office pose. Reject a bright red room pulse as a
// green band, a random white highlight as the lens, and the dim tablet
// on the way up or down as either a camera image or an outage warning.
function checkEye(rows,works,e){
  const get=k=>rows.find(t=>t.step===k).eyes[e];
  for(const k of [24121,24161,24176,24386,24626,24641,24801,24921,24982,25042,25103]){
    const {rack:r,lens:l}=get(k),fixed=works&&k>=24641;
    const name='eye '+e+' at '+k;
    eq([r.red>0,r.green>0],[!fixed,fixed],name+' signal');
    eq([l.white>0,r.white],[fixed,l.white],name+' separate lamp');
    if(fixed){
      eq(l.bounds.white,r.bounds.white,name+' lamp position');
      const [x,y]=e?[325,528]:[360,528],b=l.bounds.white;
      assert(b[0]<=x&&b[2]>=x&&b[1]<=y&&b[3]>=y,name+' lens centre');
    }
  }
  for(const k of [24161,24641]){
    const {down,up}=get(k).shadow;
    assert(down>0&&up===0,'finger on Restart '+e+' at '+k);
  }
  const a=get(24982).feed,b=get(25042).feed;
  // Neither reading includes the row of camera buttons or the caption.
  // The window, floor and green exit mark are inside the live picture.
  for(const f of [a,b]){
    eq([f.bright>181*131/2,f.green>0,f.amber>0],[works,works,!works],'tablet interior '+e);
    assert(f.bright>0,'blank tablet '+e);
  }
  eq(a.rgb,b.rgb,'settled tablet '+e);
  // Only the actual button face: the bottom text line of the raised
  // tablet overlaps the upper edge of the wider rack crop.
  if(works)for(const k of [24921,24982,25042,25103])
    eq(get(k).face,get(24801).face,'release '+e);
}
export async function detail(item){
  const {v}=item,n=v.eye;
  eq(n,640);assert(['press','short'].includes(v.mode));
  const rows=[],images=new Map();
  board(v);
  for(const step of controls){
    const {image,live,display:r}=await pixels(item,step);
    images.set(step,image);
    const eyes=[0,1].map(e=>({rack:region(image,e,n,panel),feed:region(image,e,n,pane(e)),
      face:region(image,e,n,[240,510,410,548]).rgb,
      lens:region(image,e,n,e?[318,520,331,536]:[354,520,367,536])}));
    rows.push({step,live,work:r.alerts[1].worked,t:r.t,signal:r.desk.signal.colour,lit:r.desk.boot.lit,
      up:r.game.tablet,glove:r.fit.leftShown,eyes});
  }
  const works=v.mode==='press';
  for(const e of [0,1]){
    const down=images.get(24921),base=lettering(down,down,n,e);
    eq([base.warning,base.near,base.retained],[0,0,base.white]);
    for(const k of [24982,25042]){
      const ink=lettering(down,images.get(k),n,e);
      eq([ink.white>0,ink.retained>0,ink.warning>0],[!works,!works,!works]);
      rows.find(q=>q.step===k).eyes[e].ink=ink;
    }
    eq(...[24982,25042].map(k=>rows.find(q=>q.step===k).eyes[e].ink));
    for(const [rest,k] of [[24121,24161],[24801,24641]]){
      const row=rows.find(x=>x.step===k);
      row.eyes[e].shadow=covered(images.get(rest),images.get(k),n,e);
    }
    checkEye(rows,works,e);
    const reject=(k,field,delta,reason)=>{
      const copy=structuredClone(rows);
      Object.assign(copy.find(q=>q.step===k).eyes[e][field],delta);
      assert.throws(()=>checkEye(copy,works,e),reason);
    };
    reject(24161,'shadow',{down:0},/finger on Restart/);
    reject(24641,'lens',{white:works?0:1},/separate lamp/);
    reject(24982,'feed',works?{bright:0}:{amber:0},/tablet interior/);
  }
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);assert(dirs.length>0&&dirs.length<=order.length);
  sharp.cache(false);sharp.concurrency(1);
  const plans=await schedules(),out=[],items={};
  for(const [i,dir] of dirs.entries()){
    const mode=order[i],item=saved(dir,plans[mode]);
    const r=await check(item,dir);out.push(r);
    items[mode]={...item,dir,views:r.views};
    for(const q of r.views)console.log('Player pair',mode,JSON.stringify(q));
    console.log('Eye counts',JSON.stringify(r.summary));
    const walls=await sightlines(item.v,r.views);out.push(walls);
    items[mode].walls=walls;
    eq(walls.files,items.press.walls.files);
    for(const q of walls.rows)console.log('Room sightline',mode,JSON.stringify(q));
    if(i<2){
      const d=await detail(items[mode]);out.push(d);
      items[mode].panel=d;
      if(i===1){
        matched(items.press.v,item.v);
        eq(walls.rows,items.press.walls.rows.filter(q=>q.step>=24039));
        const initial=items.press.panel;
        eq(initial[0],d[0],'same view before the reach');
        for(const k of [24982,25042])for(const e of [0,1]){
          const feed=rows=>rows.find(r=>r.step===k).eyes[e].feed;
          assert.notEqual(feed(initial).rgb,feed(d).rgb,'same picture despite outage');
        }
      }
      for(const row of d)console.log('Recorder colours',mode,JSON.stringify(row));
    }
  }
  console.log('Stereo proof',hash(out));
}
