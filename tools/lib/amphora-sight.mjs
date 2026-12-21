// R509. Use original stereo frames only. Compare walk to sneak at paired
// HEAD poses; the (changing) render time is not paired. A model footprint
// is not an object ID, a visible surface, or proof of human recognition.
// node tools/lib/amphora-sight.mjs R507_EARLY WALK [SNEAK]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {hash,sha,hz,map} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {count} from './sarcophagus-route.mjs';
import {rim} from './sarcophagus-sight.mjs';
import {prior} from './sarcophagus-check.mjs';
import {inspect} from './amphora-check.mjs';
import {crossing,ears} from './amphora-pair.mjs';

const eq=assert.deepEqual,n=320,rad=T.MathUtils.degToRad;
const avg=(s,k)=>k===0?null:s/k;
export function camera(r,eye){
  const h=r.head;
  assert([0,1].includes(eye)&&Math.abs(h.eyesApart-.063)<1e-6);
  const c=new T.PerspectiveCamera(90,1,.05,140);
  c.position.copy(h);c.rotation.set(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ');
  c.translateX((eye-.5)*h.eyesApart);c.updateMatrixWorld(true);
  return c;
}

// Collect all triangles in world space. Use the instance's original
// Y rotation for both shapes. The game moves the broken copy from the
// stand to the floor; its catalog position would give the wrong mask.
export async function potteryModels(list){
  const bag=JSON.parse(read('data/props.json')),models=[];
  for(const [i,key] of ['shatter','shatter_broken'].entries()){
    const code=i?'N22/broken':'N22',m=map.noise[21];
    const prop=bag[key],anchor=prop.place.find(o=>o.code===code),bytes=read('public/'+prop.file);
    eq([anchor.x,anchor.y,anchor.z,anchor.rot],[m.x,m.on,m.y,314]);
    eq([bytes.length,sha(bytes)],[prop.bytes,prop.sha256]);
    for(const {v} of list)eq(v.requests.filter(r=>r.key===prop.file).map(r=>r.hash),[prop.sha256]);
    const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
    eq([meta.images,meta.textures,meta.buffers.map(q=>q.uri)],[undefined,undefined,[undefined]]);
    const src=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
    const y=i?m.shards:m.on;
    const world=new T.Matrix4().makeRotationY(rad(anchor.rot)).setPosition(m.x,y,m.y);
    world.elements=world.elements.map(Math.fround);
    const pts=[],faces=[];src.scene.updateMatrixWorld(true);
    src.scene.traverse(part=>{
      if(!part.isMesh)return;
      const g=part.geometry.clone().applyMatrix4(part.matrixWorld),a=g.attributes.position;
      const first=pts.length;
      for(let j=0;j<a.count;j++)pts.push(new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(world));
      eq(g.index.count%3,0);
      for(let j=0;j<g.index.count;j+=3)faces.push([0,1,2].map(k=>first+g.index.getX(j+k)));
    });
    assert(pts.length>0&&faces.length>0);
    models.push({pts,faces,info:{code,sha:prop.sha256,faces:faces.length,y,rot:anchor.rot}});
  }
  return models;
}

// Mark the union at pixel centres, independent of occlusion. Clip
// triangles in camera space before dividing. Both windings included.
function mask({pts,faces},c){
  const view=pts.map(p=>p.clone().applyMatrix4(c.matrixWorldInverse)),pixels=new Uint8Array(n*n);
  const screen=p=>{
    const q=p.clone().applyMatrix4(c.projectionMatrix);
    return [(q.x+1)*n/2,(1-q.y)*n/2];
  };
  const edge=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
  const clip=tri=>{
    const out=[];
    for(const [j,a] of tri.entries()){
      const b=tri[(j+1)%3],inA=a.z<=-c.near,inB=b.z<=-c.near;
      if(inA)out.push(a);
      if(inA!==inB)out.push(a.clone().lerp(b,(-c.near-a.z)/(b.z-a.z)));
    }
    return out;
  };
  for(const face of faces){
    const points=clip(face.map(i=>view[i])).map(screen);
    for(let l=2;l<points.length;l++){
      const a=points[0],b=points[l-1],d=points[l],sign=Math.sign(edge(a,b,...d));
      if(!sign)continue;
      const min=k=>Math.max(0,Math.floor(Math.min(a[k],b[k],d[k])));
      const max=k=>Math.min(n-1,Math.ceil(Math.max(a[k],b[k],d[k])));
      const x0=min(0),x1=max(0),y0=min(1),y1=max(1);
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        if(pixels[y*n+x])continue;
        if(sign*edge(a,b,x+.5,y+.5)>=0&&sign*edge(b,d,x+.5,y+.5)>=0&&
          sign*edge(d,a,x+.5,y+.5)>=0)pixels[y*n+x]=1;
      }
    }
  }
  return pixels;
}

function difference(a,b,masks,eye){
  const bins=Array.from({length:4},()=>({n:0,changed:0,strong:0,abs:0}));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const off=3*(n*(2*y+eye)+x),j=y*n+x;
    const k=masks[0][j]+2*masks[1][j],bin=bins[k];
    const r=a[off]-b[off],g=a[off+1]-b[off+1],bl=a[off+2]-b[off+2];
    bin.n++;
    bin.changed+=Number(r!==0||g!==0||bl!==0);
    bin.strong+=Number(Math.abs(r+g+bl)>9);
    bin.abs+=Math.abs(r)+Math.abs(g)+Math.abs(bl);
  }
  eq(bins.reduce((s,x)=>s+x.n,0),n*n);
  const select=id=>{
    const set=bins.filter((_,i)=>id===0?!i:(i&id)!==0);
    const total=k=>set.reduce((s,q)=>s+q[k],0);
    return {area:total('n'),changed:total('changed'),strong:total('strong'),mae:avg(total('abs'),3*total('n'))};
  };
  return {whole:select(1),shards:select(2),overlap:bins[3].n,elsewhere:select(0)};
}
export async function compared(a,b){
  const path=crossing(a,b),props=await potteryModels([a,b]),rows=[];
  async function get(q,k,form){
    const shot=q.v.shots.find(s=>s.step===k),row=q.v.log[shot.index];
    eq([row.pottery[0].drawn,row.game.steps,row.game.phase,row.torch.on],[form,k,'free',false]);
    const [normal,without,again]=await unpack(shot,f=>read(join(q.dir,f)),n);
    assert(normal.equals(again));
    return {row,normal,without};
  }
  for(const [walk,soft] of path.eyePairs){
    const broken=walk>=a.p.inside;
    const x=await get(a,walk,broken?'broken':'standing'),y=await get(b,soft,'standing');
    // A second comparison with the Listener removed distinguishes it
    // from the change at the jar. Never compare mismatched eyes.
    const eyes=[0,1].map(i=>{
      const masks=props.map((prop,j)=>mask(prop,camera(j?x.row:y.row,i)));
      const raw=difference(x.normal,y.normal,masks,i),control=difference(x.without,y.without,masks,i);
      return {raw,unchangedByOmission:hash(control)===hash(raw),control};
    });
    rows.push({walk,soft,broken,times:[x.row.t,y.row.t],same:x.normal.equals(y.normal),eyes});
  }
  eq(rows.length,path.eyePairs.length);
  return {path,models:props.map(m=>m.info),rows};
}

// Actual Listener contribution and prompt bounds in the game. Count
// head-region changes separately from a fragment of the body. The
// nearest picture is the saved sample nearest in RULE TIME, not an
// interpolated view of the zero-distance navigation event.
export async function meter(q){
  const {dir,v,p,photos,view}=q,rows=[],notes=[],groups={};
  const hear=ears(v,p);eq(v.eye,n);
  for(const r of v.log.slice(count-1))if(r.prompt){
    eq(r.inside.length,2);
    for(const t of r.inside)if(t.whole){
      assert(t.ahead&&Math.min(...t.across,...t.down)>=0&&Math.max(...t.across,...t.down)<=1);
    }
    notes.push({k:r.game.steps,whole:r.inside.map(t=>t.whole),prompt:r.prompt,activity:r.game.phase});
  }
  for(const [i,s] of v.shots.entries()){
    const r=v.log[s.index],shot=photos[i],d=v.displays[s.index],a=view.rows[i];
    const [normal,absent,repeat]=await unpack(s,f=>read(join(dir,f)),n);
    assert(normal.equals(repeat));
    eq([d.samePNG,s.step,sha(normal),a.time,a.label,a.beam],[true,r.game.steps,shot.rgb,r.clock-v.log[2].clock,s.label,false]);
    const scope=normal.equals(absent)?null:sensitivity(normal,absent,n,shot.eyes.map(e=>e.grid));
    const eyes=shot.eyes.map((e,j)=>({
      projected:e.projected,raw:e.changed,head:e.inside,bright:e.headStrong,
      cells:e.grid.changed,delta:e.grid.meanDifference,clears:e.grid.clears,align:scope?.[j].originsClearing??0,
      edge:rim(normal,absent,s.head[j],e,j).changed
    }));
    const signal=eyes.every(e=>e.raw>0),head=eyes.every(e=>e.head>0);
    const clears=head&&eyes.every(e=>e.clears),stable=clears&&eyes.every(e=>e.align===16);
    eq([a.signal,a.head,a.clears,!!scope],[signal,head,clears,eyes.some(e=>!!e.raw)]);
    if(a.black)assert(!scope);
    const phase=r.game.phase,actor=r.actors[2];
    // night().creatures reports the rule pose rounded to centimetres.
    // Use amphora-window for the interpolated root at render time.
    const roundedRuleToHeadXZ=Math.hypot(actor.x-r.head.x,actor.z-r.head.z);
    assert(Number.isFinite(roundedRuleToHeadXZ));
    const x={k:s.step,t:r.t,phase,who:actor.mode,roundedRuleToHeadXZ,stamp:a.time/hz,black:a.black,mean:a.mean,eyes,
      signal,head,clears,stable,clipped:eyes.map(e=>e.edge.some(Boolean)),prompt:r.prompt};
    rows.push(x);
    const group=groups[phase]??={total:0,signal:0,head:0,clears:0,stable:0,rim:0,black:0};
    group.total++;for(const k of ['signal','head','clears','stable','black'])group[k]+=Number(x[k]);
    group.rim+=Number(x.clipped.some(Boolean));
  }
  const nearest=fn=>rows.filter(r=>r.phase==='hidden'&&!r.black).reduce((o,r)=>!o||fn(r)<fn(o)?r:o,null);
  const sample=r=>r&&[r.k,r.t,r.roundedRuleToHeadXZ,r.eyes.map(e=>[e.raw,e.head,e.cells,e.delta,e.align]),r.clears];
  const near=hear.close?nearest(r=>Math.abs(r.t-hear.close.t)):null;
  const clipped=notes.filter(x=>!x.whole.every(Boolean));
  return {rows,summary:{mode:p.mode,groups,readings:hash(rows),near:sample(near),closest:sample(nearest(r=>r.roundedRuleToHeadXZ)),
    passes:rows.filter(x=>x.clears).map(x=>x.k),rims:rows.filter(x=>x.clipped.some(Boolean)).map(x=>x.k),
    prompts:notes.length,offscreen:clipped.map(r=>r.k),words:hash(notes),hearing:hash(hear)}};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,...dirs]=process.argv.slice(2),ref=prior(before),all=[];
  assert(dirs.length===1||dirs.length===2);
  for(const dir of dirs){
    const q=await inspect(dir,ref),x=await meter(q);all.push(q);
    for(const r of x.rows)console.log('Eyes',q.p.mode,JSON.stringify(r));
    console.log('Summary',JSON.stringify(x.summary));
  }
  if(all.length===2){
    const pair=await compared(...all);
    for(const x of pair.rows)console.log('Pose',JSON.stringify(x));
    console.log('Footprint',JSON.stringify({...pair,rows:hash(pair.rows)}));
  }
}
