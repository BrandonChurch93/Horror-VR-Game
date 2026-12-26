// R733. Trace the H6 catch from both recorded lenses. No changes to
// the eye, scene or light. These are centre samples, NOT browser pixels.
// AMBER=out/work/amber561 node tools/lib/filament-depth.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {replay,recorded} from './filament-replay.mjs';

const eq=assert.deepStrictEqual,N=640,vec=()=>new T.Vector3(),mat=()=>new T.Matrix4();
const count=(hist,k,n=1)=>hist[k]=(hist[k]??0)+n;
const round=x=>+x.toFixed(6);
const extent=()=>[Infinity,-Infinity];
const add=(span,x)=>{span[0]=Math.min(span[0],x);span[1]=Math.max(span[1],x);};
const range=span=>span[1]>=span[0]?span.map(round):null;
const partNames=['body','lower neck','upper neck','head','jaw','maw','stalk','bulb','arm 0','arm 1','leg 0','leg 1'];
const layers=['glass','figure','other','plate','cabinet'];
const different=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];
const boxOf=tri=>new T.Box3().setFromPoints(tri);

// Identify the two surfaces *in the exported room*. The door skin and
// closed carcass behind it are not the controller grip or the XR mask.
function steel({index,tri}){
  if(index!==214&&index!==215&&index!==164&&index!==165)return null;
  const door=index>=214,z=door?.9:.88,{min,max}=boxOf(tri);
  eq([...min,...max].map(v=>+v.toFixed(4)),door?
    [48.81,.1,z,49.59,1.86,z]:[46.8,0,z,49.6,1.9,z]);
  assert(new T.Triangle(...tri).getNormal(vec()).z>.99999);
  return door?'plate':'cabinet';
}

function faces(mesh,name,world,layer){
  const g=mesh.geometry,ix=g.index,verts=g.attributes.position.count,order=world.determinant()<0?[0,2,1]:[0,1,2];
  eq([g.drawRange.start,g.drawRange.count],[0,Infinity]);
  const points=Array.from({length:verts},(_,i)=>mesh.getVertexPosition(i,vec()).applyMatrix4(world));
  const size=ix?.count??verts;eq(size%3,0);
  const parts=[];
  for(let j=0;j<size;j+=3){
    const tri=order.map(k=>points[ix?ix.getX(j+k):j+k]),index=j/3;
    const tag=name==='staff_metal'?steel({tri,index}):null;
    parts.push({tri,index,name:tag??name,layer:tag??layer});
  }
  return parts;
}
export function collect({rig,scene,bulb}){
  const meshes=[],loaded=[],all=[];
  rig.root.traverseVisible(o=>{if(o.isMesh)meshes.push(o);});
  eq(meshes.length,partNames.length);
  for(const [i,m] of [[3,rig.head],[4,rig.jaw.children[0]],[5,rig.maw.children[0]],
    [6,rig.stalk.children[0]],[7,bulb]])assert(meshes[i]===m);
  eq([meshes[6].parent===rig.stalk,bulb.parent===rig.stalk,meshes[6].geometry.type],
    [true,true,'BoxGeometry']);
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||!o.material.depthWrite||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    eq([m.side,m.depthTest,m.transparent,m.opacity,m.alphaTest,m.polygonOffset],
      [T.FrontSide,true,false,1,0,false]);
    const part=meshes.indexOf(o),layer=o===bulb?'glass':part>=0?'figure':'other';
    const name=part>=0?partNames[part]:o.name;
    assert(name&&!m.displacementMap);
    if(o.isSkinnedMesh)o.skeleton.update();
    if(o.isInstancedMesh){
      for(let i=0;i<o.count;i++){
        const world=mat();o.getMatrixAt(i,world);world.premultiply(o.matrixWorld);
        if(world.determinant()!==0)all.push(...faces(o,name+'#'+i,world,layer));
      }
    }else all.push(...faces(o,name,o.matrixWorld,layer));
    loaded.push(name);
  });
  eq(loaded.filter(n=>partNames.includes(n)),partNames);
  for(const name of ['staff_floor','staff_glow','staff_metal','staff_wood','staff_plaster',
    'hand: left','hand: right','copies: torch metal','night things: boxes','night things: noise makers'])
    assert(loaded.includes(name),name);
  const glass=all.filter(f=>f.layer==='glass'),figure=all.filter(f=>f.layer==='figure');
  const room=all.filter(f=>f.layer!=='glass'&&f.layer!=='figure');
  eq([glass.length,figure.length,room.filter(f=>f.layer==='plate'||f.layer==='cabinet').length],[216,472,4]);
  return {all,glass,figure,room,loaded};
}

// The second test works in world space. Reject only boxes entirely
// outside the box from the two eyes to the ENTIRE bulb. The small tree
// accelerates independent THREE.Ray intersections, not projected masks.
function tree(items){
  if(!items.length)return null;
  const box=new T.Box3();for(const f of items)box.union(f.box);
  if(items.length<=7)return {box,items};
  const {x,y,z}=box.getSize(vec()),axis=x>y&&x>z?'x':y>z?'y':'z';
  items.sort((a,b)=>a.mid[axis]-b.mid[axis]);
  const h=items.length>>1;
  return {box,left:tree(items.slice(0,h)),right:tree(items.slice(h))};
}
function hierarchy(eyes,{all,glass}){
  const bounds=boxOf(glass.flatMap(f=>f.tri));
  for(const e of eyes)bounds.expandByPoint(vec().setFromMatrixPosition(mat().fromArray(e.view)));
  bounds.expandByScalar(1e-6);
  const hits=[];
  for(const f of all){
    const box=boxOf(f.tri);
    if(box.intersectsBox(bounds))hits.push({box,mid:box.getCenter(vec()),f});
  }
  return tree(hits);
}
function caster(eye,root){
  const camera=mat().fromArray(eye.view),at=vec().setFromMatrixPosition(camera);
  const near=eye.proj[14]/(eye.proj[10]-1),hit=vec(),ray=new T.Ray(at,vec());
  const z={},winners={};
  let length;
  function visit(node){
    if(!node||!ray.intersectsBox(node.box))return;
    if(!node.items){visit(node.left);visit(node.right);return;}
    for(const {f} of node.items){
      if(!ray.intersectTriangle(...f.tri,true,hit))continue;
      const d=at.distanceTo(hit)/length;
      if(d>=near&&d<z[f.layer]){z[f.layer]=d;winners[f.layer]=f;}
    }
  }
  return (x,y,d,scene,figure)=>{
    for(const k of layers){z[k]=Infinity;winners[k]=null;}
    ray.direction.set((2*x+1)/N-1,1-(2*y+1)/N,-1).applyMatrix4(camera).sub(at);
    length=ray.direction.length();ray.direction.normalize();visit(root);
    assert(Math.abs(z.glass-1/d)<1e-7);
    const wall=Math.min(z.plate,z.cabinet,z.other);
    const check=(a,b)=>assert(a>=z.glass&&b<=d||Math.abs(a-1/b)<1e-7);
    check(wall,scene);check(z.figure,figure);
    const seen=layers.filter(k=>k==='glass'||z[k]<z.glass).sort((a,b)=>z[a]-z[b]);
    const front=winners[seen[0]];
    const plane=z.plate<z.glass?ray.at(z.plate*length,vec()):null;
    return {seen,front,plane,z,gap:(z.glass-z[seen[0]])*length*1000};
  };
}

const owner=(d,i)=>d.names[d.owner[i]];
const held=new Set([0,1,6,8,9,22,42,44,45,47,48,49,50,51,52,82,84]);
// Do not equate an opaque point sample to the original colour resolve.
// Count both disagreements and check how far they lie from a boundary
// in the *other* representation. Never grow or repair either mask.
function differences(raw,pixelMask,e,stats){
  const {live,pursuer}=raw.b,isFigure=i=>pixelMask[i]>0&&pixelMask[i]<=partNames.length;
  const changed=(x,y)=>different(live,pursuer,3*((y*2+e)*N+x));
  const report={colourOnly:0,centreOnly:0,awayFromEdge:0,sample:[]};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const drawn=changed(x,y),projected=isFigure(y*N+x);
    if(drawn===projected)continue;
    report[drawn?'colourOnly':'centreOnly']++;
    let adjacent=false;
    for(let v=Math.max(0,y-1);v<=Math.min(N-1,y+1);v++)
      for(let u=Math.max(0,x-1);u<=Math.min(N-1,x+1);u++)
        if(drawn?isFigure(v*N+u):changed(u,v))adjacent=true;
    if(!adjacent){
      report.awayFromEdge++;
      if(report.sample.length<3)report.sample.push([x,y,+drawn]);
    }
  }
  eq([report.colourOnly,report.centreOnly],[stats.onlyRGB,stats.onlyDepth]);
  return report;
}
function eyeTest(ctx,parts,e,root,keep){
  const {age,eyes,raw}=ctx,eye=eyes[e],b=raw?.b;
  eq(eye.vp,[e*N,0,N,N]);
  const lamp=distances(eye,parts.glass),body=distances(eye,parts.figure);
  const scene=distances(eye,parts.room),cast=caster(eye,root);
  const first={},blocking={},paths={},tris={},visible={},through={};
  const glassX=extent(),glassY=extent(),gap=extent(),px=extent(),py=extent();
  const box=boxOf(parts.glass.flatMap(f=>f.tri));
  const mask=keep?new Uint8Array(N*N):null;
  const cells=[],image=b?{changed:0,both:0,onlyRGB:0,onlyDepth:0,bulb:0}:null;
  let front=0,actor=0;
  // All pixels, including changed colours *outside* the geometric mask.
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=N*y+x,d=lamp.depth[i],r=scene.depth[i],p=body.depth[i],win=Math.max(p,d)>r;
    const part=d>p?'bulb':owner(body,i);
    if(win){actor++;count(visible,part);}
    if(mask)mask[i]=win?partNames.indexOf(part)+1:({plate:13,cabinet:14}[owner(scene,i)]??0);
    if(b){
      const k=3*((y*2+e)*N+x),colour=different(b.live,b.pursuer,k);
      image.bulb+=+different(b.live,b.bulb,k);
      image.changed+=+colour;image.both+=+(win&&colour);
      image.onlyDepth+=+(win&&!colour);image.onlyRGB+=+(!win&&colour);
    }
    if(!d)continue;
    const f=d>Math.max(r,p)?'bulb':r>p?owner(scene,i):owner(body,i);
    const q=cast(x,y,d,r,p);
    assert(q.front.name===f,'ray vs projected owner '+[age,e,x,y,q.front.name,f]);
    if(q.plane){add(px,q.plane.x);add(py,q.plane.y);}
    add(glassX,x);add(glassY,y);add(gap,q.gap);
    count(first,f);count(tris,f+':'+q.front.index);count(paths,q.seen.join('/'));
    for(const layer of q.seen)if(layer!=='glass')count(blocking,layer);
    // Omit one or both locker layers *only in the depth test*. Even
    // behind both layers, the stand-in may still cover its own lamp.
    const without=(...omit)=>q.seen.find(k=>!omit.includes(k));
    const row=[without(),without('plate'),without('plate','cabinet'),without('figure')];
    for(const [j,k] of row.entries())if(k==='glass')count(through,['live','noPlate','noSteel','noBody'][j]);
    if(f==='bulb')front++;
    cells.push([x,y,...row.map(k=>layers.indexOf(k))]);
  }
  if(image){
    eq([image.changed-image.onlyRGB,actor-image.onlyDepth,image.bulb],[image.both,image.both,0]);
    eq(sha(b.live),raw.s.frames[0].rgb);
  }
  const sum=h=>Object.values(h).reduce((a,b)=>a+b,0);
  eq([sum(first),sum(paths),sum(visible),through.live??0],[cells.length,cells.length,actor,front]);
  const model={actor,visible,bulb:cells.length,front,first,through,blocking,paths,
    range:[range(glassX),range(glassY)],gapMm:range(gap),doorXY:[range(px),range(py)],
    bulbZ:[box.min.z,box.max.z].map(round),faces:hash(tris),mask:hash(cells),image};
  return {model,mask,cells:keep?cells:null,tris,edge:b?differences(raw,mask,e,image):null};
}

function spans(rows,pick){
  const a=[];
  for(const {age} of rows.filter(pick)){
    if(a.length&&a.at(-1)[1]+1===age)a.at(-1)[1]=age;
    else a.push([age,age]);
  }
  return a;
}
export const fingerprint='11e340c43147dc4597e5aafa128a36b94b98f1872f36c9e37a3f28af7e6561f2';
function verify(proof){
  const {rows,summary}=proof;
  eq(rows.map(r=>r.age),Array.from({length:85},(_,i)=>i));
  eq(rows.filter(r=>r.recorded).map(r=>r.age),[0,1,6,22,82]);
  eq(summary.map(s=>s.head),[[[8,84]],[[9,84]]]);
  eq(summary.map(s=>s.clear),[[[42,42],[47,52]],[[44,45]]]);
  eq(rows.filter(r=>r.eyes.every(q=>q.front)).length,0);
  eq(summary.map(s=>s.totals.glass),[503720,503135]);
  const vals=(age,fn)=>rows[age].eyes.map(fn);
  for(const age of [0,1,6,22,82]){
    eq(vals(age,q=>q.image.bulb),[0,0]);
    if(age!==82)eq(vals(age,q=>q.bulb),[0,0]);
    if(age<22)eq(vals(age,q=>[q.actor,q.image.changed]),[[0,0],[0,0]]);
  }
  eq(vals(22,q=>q.image.changed),[242811,239070]);
  eq(vals(82,q=>q.image.changed),[259703,262766]);
  eq(vals(82,q=>q.first),[{stalk:9236,head:8037},{stalk:2122,head:14157,plate:818}]);
  eq(vals(82,q=>q.paths),[{'figure/plate/cabinet/glass':17273},
    {'figure/plate/cabinet/glass':16279,'plate/cabinet/glass':818}]);
  for(const [e,q] of rows[82].eyes.entries()){
    eq([q.bulb,q.front,q.through.noPlate??0,q.through.noSteel??0,q.through.noBody??0],
      [e?17097:17273,0,0,e?818:0,0]);
    eq([q.blocking.plate,q.blocking.cabinet],[q.bulb,q.bulb]);
    assert(q.bulbZ[1]<.88&&q.doorXY[0][0]>48.81&&q.doorXY[0][1]<49.59);
    assert(q.doorXY[1][0]>.1&&q.doorXY[1][1]<1.86);
  }
  eq(hash(proof),fingerprint);
}
export async function trace(dir){
  const rows=[],maps=new Map(),writers=new Set();
  const {report,rgb,archive,renderer}=await replay(dir,ctx=>{
    const {age,black,eyes,raw}=ctx;
    if(black){eq(age,85);return;}
    eq(age,rows.length);
    const parts=collect(ctx),keep=held.has(age),root=hierarchy(eyes,parts);
    writers.add(hash(parts.loaded));
    const both=eyes.map((_,e)=>eyeTest(ctx,parts,e,root,keep));
    const row={age,recorded:!!raw,eyes:both.map(a=>a.model)};
    rows.push(row);
    if(keep)maps.set(age,{row,both,eyes,raw});
  });
  eq(hash(report),'14643d3692cfcd9eb2cf99af5f9093ff44fe1000d3cafa7d298c2542812cdb69');
  eq([rows.length,rows.filter(r=>r.recorded).map(r=>r.age)],[85,recorded.slice(0,-1)]);
  for(const q of rgb){
    if(q.black){eq(q.eyes.map(a=>a.mean),[0,0]);continue;}
    const row=rows[q.age];eq(row.eyes.map(e=>e.image.changed),q.eyes.map(a=>a.pixels));
  }
  const summary=[0,1].map(e=>{
    const when=fn=>spans(rows,r=>fn(r.eyes[e])),totals={},first={};
    for(const row of rows){
      const x=row.eyes[e];count(totals,'glass',x.bulb);
      for(const [k,v] of Object.entries(x.first))count(first,k,v);
      for(const [k,v] of Object.entries(x.through))count(totals,k,v);
    }
    return {actor:when(x=>x.actor),head:when(x=>x.visible.head),glass:when(x=>x.bulb),
      clear:when(x=>x.front),noPlate:when(x=>x.through.noPlate),noSteel:when(x=>x.through.noSteel),
      totals,first};
  });
  const proof={replay:hash(report),writers:[...writers],summary,rows};
  verify(proof);
  const edges=rows.filter(r=>r.recorded).map(({age})=>[age,...maps.get(age).both.map(t=>t.edge)]);
  return {proof,maps,edges,rgb,report,archive,renderer};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof,edges}=await trace(process.argv[2]);
  console.log('Intervals',JSON.stringify(proof.summary));
  for(const r of proof.rows)if(r.recorded||r.age===84)console.log('Trace',JSON.stringify(r));
  console.log('Edges',JSON.stringify(edges));
  console.log('Glimpses',JSON.stringify(proof.rows.filter(r=>r.eyes.some(q=>q.front))
    .map(r=>[r.age,...r.eyes.map(q=>[q.bulb,q.front,...q.range])])));
  console.log('Filament',hash(proof));
}
