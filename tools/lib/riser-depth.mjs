// R738. Count surfaces from the game's two submitted eye matrices.
// Not RGB: omit glass, text, lighting and fade. For cover, isolate the
// central rectangle of xr hide, then apply the actual order-998 grip.
// node tools/lib/riser-depth.mjs [hold twitch clean wait]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {route} from './riser-route.mjs';
import {play} from './riser-play.mjs';
import {stage,visit} from './riser-room.mjs';
import {test} from './riser-check.mjs';

const V=()=>new T.Vector3(),M=()=>new T.Matrix4(),eq=assert.deepStrictEqual;
const parts=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
const names=['background',...parts,'hand: left','hand: right','torch','way panel','way edge','way edge inside',
  'corridor_floor','corridor_metal','corridor_plaster','corridor_wood','mask','other'];
export const id=Object.fromEntries(names.map((name,i)=>[name,i]));
const tag=name=>name==null?0:id[name]??id.other;
const round=x=>+x.toFixed(6),num=640;
const charts=new Set([...parts,'hand: left','hand: right','torch','way panel','way edge','way edge inside']);
const inside='way edge inside';

function labels(r){
  const cast=[];r.root.traverse(m=>{if(m.isMesh)cast.push(m);});
  eq(cast.length,parts.length);assert(cast[1]===r.head&&r.neck.parent===r.body&&r.body.parent===r.root);
  for(const [i,joint] of [r.body,r.neck,r.jaw,...r.ears,...r.legs].entries()){
    assert(cast[i].parent===joint,parts[i]);eq(cast[i].geometry.type,i===1?'SphereGeometry':'BoxGeometry');
  }
  return new Map(cast.map((m,j)=>[m,parts[j]]));
}
// Never cache a skinned or morphed mesh. Static cache entries belong
// to precisely one instance and are invalidated by matrix changes.
function batches(){
  const cache=new WeakMap();
  return (mesh,world,name,instance)=>{
    let by=cache.get(mesh);if(!by){by=new Map();cache.set(mesh,by);}
    const g=mesh.geometry,ix=g.index,prev=by.get(instance);
    if(prev&&g===prev.g&&world.equals(prev.world)&&name===prev.name)return prev;
    eq([g.drawRange.start,g.drawRange.count],[0,Infinity]);
    if(mesh.isSkinnedMesh)mesh.skeleton.update();
    const p=Array.from({length:g.attributes.position.count},(_,i)=>mesh.getVertexPosition(i,V()).applyMatrix4(world));
    const faces=[],box=new T.Box3().setFromPoints(p),point=i=>p[ix?ix.getX(i):i],flip=world.determinant()<0;
    const end=ix?.count??p.length;assert(end>0&&end%3===0&&!box.isEmpty());
    for(let j=0;j<end;j+=3)faces.push({tri:[point(j),point(j+(flip?2:1)),point(j+(flip?1:2))],name});
    const out={g,name,world:world.clone(),box,faces};
    if(!mesh.isSkinnedMesh&&!mesh.morphTargetInfluences&&!parts.includes(name))by.set(instance,out);
    return out;
  };
}
function aperture({scene,state:s}){
  if(!s.hide.on)return null;
  const m=scene.getObjectByName('xr hide'),g=m.geometry,q=s.hide;
  assert(m.visible&&m.renderOrder===997&&!m.material.depthWrite&&!m.material.depthTest);
  assert(q.i===9&&q.aimed&&q.byBand&&!q.corner&&!q.side&&q.dim<1);
  const ix=Array.from(g.index.array.slice(72,78));eq(ix,[14,15,20,15,21,20]);
  const p=ix.map(j=>{
    assert(Math.abs(g.attributes.color.getW(j)-q.dim)<1e-6);
    return m.getVertexPosition(j,V()).applyMatrix4(m.matrixWorld);
  });
  // at is straight ahead at eye level, NOT the centre of this
  // asymmetric window. Verify all corners from the recorded offsets.
  // installXR's public hide.look is in degrees, unlike the rig's yaw.
  const yaw=T.MathUtils.degToRad(q.look);
  const right=V().set(Math.cos(yaw),0,-Math.sin(yaw));
  const forward=V().fromArray(q.at).sub(V().fromArray(q.place)).normalize();
  assert(right.distanceTo(forward.cross(V().set(0,1,0)))<1e-6);
  for(const [i,x,y] of [[0,-q.left,-q.under],[1,q.right,-q.under],[2,-q.left,q.over],[4,q.right,q.over]]){
    const point=V().fromArray(q.at).addScaledVector(right,x);point.y+=y;
    assert(point.distanceTo(p[i])<1e-6,'grille corner '+i);
  }
  const tris=[p.slice(0,3),p.slice(3)];
  return [...tris,...tris.map(t=>[...t].reverse())].map(tri=>({tri,name:'pane'}));
}
function snapshot(ctx,batch){
  const {rig,scene,cameras}=ctx,actor=[],world=[],grip=[],cast=labels(rig),pane=aperture(ctx);
  function take(o,w,i){
    if(w.determinant()===0)return;
    const name=cast.get(o)??(o.name==='copies: torch metal'?'torch':o.name||'unnamed '+o.geometry.type);
    const channel=cast.has(o)?actor:name===inside?grip:world;
    channel.push(batch(o,w,name,i));
  }
  const wm=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    if(o.name===inside){
      assert(pane&&o.renderOrder===998&&m.transparent&&m.opacity===1&&!m.depthTest&&!m.depthWrite);
    }else if(!m.depthWrite)return;
    else assert(m.depthTest&&!m.transparent&&m.opacity===1,o.name);
    assert(!Array.isArray(m)&&m.side===T.FrontSide&&m.alphaTest===0&&!m.polygonOffset&&!m.displacementMap,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);take(o,wm.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(actor.map(a=>a.name),parts);
  eq(world.filter(r=>r.name.startsWith('hand: ')||r.name==='torch').map(r=>r.name).sort(),
    ['hand: left','hand: right','torch']);
  assert(world.some(r=>r.name==='corridor_metal'));eq(grip.length,Number(!!ctx.state.way.inner));
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[i*num,0,num,num],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
  return {actor,world,grip,pane,lenses};
}
// Independent world ray with the near plane, including back-face
// rejection. The grip is a separate overlay, not physical occlusion.
function ray(eye,scene,i,z,owner,n){
  const X=i%n,Y=Math.floor(i/n),m=M().fromArray(eye.view);
  const p=V().setFromMatrixPosition(m),d=V().set((2*X+1)/n-1,1-(2*Y+1)/n,-1);
  const scale=d.length(),near=scale*eye.proj[14]/(eye.proj[10]-1);
  const r=new T.Ray(p,d.transformDirection(m)),hit=V();
  let best=Infinity,who;
  for(const {tri,name} of scene){
    if(!r.intersectTriangle(...tri,true,hit))continue;
    const dist=p.distanceTo(hit);
    if(dist>=near&&dist<best){best=dist;who=name;}
  }
  eq(who,owner,'owner at '+[X,Y]);
  assert(Math.abs(best-scale/z)<1e-6,'range at '+[X,Y]);
  return [X,Y,owner,round(best)];
}
function readEye(q,e,n){
  const eye=q.lenses[e],clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(eye.proj).multiply(M().fromArray(eye.view).invert()));
  const faces=l=>l.filter(f=>clip.intersectsBox(f.box)).flatMap(f=>f.faces);
  const scene=faces(q.world),person=faces(q.actor),bar=faces(q.grip);
  const rest=distances(eye,scene,null,n),actor=distances(eye,person,null,n);
  const head=distances(eye,person.filter(f=>f.name==='head'),null,n);
  const band=q.pane&&distances(eye,q.pane,null,n).owner;
  const inner=bar.length?distances(eye,bar,null,n):null;
  const mask=Buffer.alloc(n*n),depth=rest.depth,counts=new Uint32Array(names.length);
  // Keep the analytic question ("where would the head land alone?")
  // separate from what wins the depth test. Never modify the scene.
  const behindMetal=Buffer.alloc(n*n);
  const cover={},gripOver={},samples=new Map(),overHead={};
  let projected=0;
  let all=0,through=0,behind=0,opening=0;
  const at=actor.names.map(tag),wt=rest.names.map(tag);
  for(let i=0;i<mask.length;i++){
    let j=wt[rest.owner[i]];
    if(actor.depth[i]>depth[i]){
      j=at[actor.owner[i]];all++;depth[i]=actor.depth[i];
    }else if(actor.depth[i]){
      behind++;const k=rest.names[rest.owner[i]];cover[k]=(cover[k]??0)+1;
    }
    if(band&&!band[i]){j=id.mask;depth[i]=0;}
    else if(band)opening++;
    if(inner?.owner[i]){
      const k=names[j];gripOver[k]=(gripOver[k]??0)+1;
      j=id[inside];depth[i]=inner.depth[i];
    }
    if(j>=id.body&&j<=id.rear1)through++;
    if(head.owner[i]){
      projected++;
      if(j!==id.head){
        const k=j===id.other?rest.names[rest.owner[i]]:names[j];
        overHead[k]=(overHead[k]??0)+1;
        if(k==='corridor_metal'){
          assert(depth[i]>=head.depth[i]);behindMetal[i]=1;
        }
      }
    }
    if(!counts[j]&&charts.has(names[j]))samples.set(j,i);
    counts[j]++;mask[i]=j;
  }
  const rays=[];
  if(n===num){
    const full=[...q.world,...q.actor].flatMap(f=>f.faces),allGrip=q.grip.flatMap(f=>f.faces);
    for(const [j,i] of samples)rays.push(ray(eye,j===id[inside]?allGrip:full,i,depth[i],names[j],n));
    // A second, unculled pass in one depth buffer. Check the complete
    // opaque projection in the opening, not just the feature samples.
    const check=distances(eye,full,null,n),types=check.names.map(tag);
    for(let i=0;i<mask.length;i++)if(mask[i]!==id.mask&&mask[i]!==id[inside]){
      if(depth[i]!==check.depth[i]||types[check.owner[i]]!==mask[i])assert.fail('unculled sample '+[e,i]);
    }
  }
  eq(counts.reduce((s,x)=>s+x,0),n*n);assert(through<=all);
  const count=Object.fromEntries(names.map((key,j)=>[key,counts[j]]).filter(([,x])=>x));
  eq(projected,counts[id.head]+Object.values(overHead).reduce((s,k)=>s+k,0));
  const out={all,through,behind,cover,opening,gripOver,projected,overHead,count,rays,mask:sha(mask)};
  eq(behindMetal.reduce((n,q)=>n+q,0),overHead.corridor_metal??0);
  return {mask,depth,behindMetal,out};
}
export const marks={
  hold:['pass','beside','west','check-step','search-1','search-2','search-3','search-4','search-8','search-12',
    'search-16','handle','first','short-199','let-go','closed','again-0','again-199','again-201','left','centre','right',
    'forward','inside','probe-149','probe-home','push-149','push-151','outside','end'],
  twitch:['west','check-step',0,1,3,6,9,12,15,18,24,30,42,60,84],
  clean:['first','short-199','complete',...Array.from({length:25},(_,j)=>j),36,84],
  wait:['first','short-199','closed','again-201','forward','probe-149','push-151','outside','end']
};
export async function inspect(f,mode,select=marks[mode],save=()=>{}){
  const v=await play(f.lib,route(mode)),proof=test(v),batch=batches(),rows=[];
  const vr=await visit(f,v,ctx=>{
    const {k,label,age,state:s,game,rig,torch}=ctx;
    const t=age??label.replace(/^riser-/,'');if(!select.includes(t))return;
    const q=snapshot(ctx,batch),data=q.lenses.map((_,i)=>readEye(q,i,num));
    const c=s.way.cur,b=game.body.state;
    const row={t,k,night:game.session.night.t,age,phase:b.phase,at:[b.x,b.z],look:b.yaw,
      fade:round(s.veil.dark),torch:torch.on,pane:s.hide.on?s.hide.at:null,handle:s.way.drawn?.code??null,
      pull:c?[c.mode,round(c.d*1000),c.held,c.spent]:null,listener:rig.root.position.toArray(),
      views:hash(q.lenses),eyes:data.map(d=>d.out)};
    rows.push(row);save(mode,row,data);
  });
  eq(rows.map(r=>r.t),select);eq([vr.body,vr.events,vr.seal],[proof.body,proof.rules,proof.session]);
  return {mode,vr:hash(vr),gameplay:hash(proof),rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),names=process.argv.slice(2);
  for(const mode of names.length?names:Object.keys(marks)){
    const r=await inspect(f,mode,marks[mode],(m,r)=>{
      const x=r.eyes.map(({count:a,through,opening,behind,rays})=>[
        through,a.head??0,a.jaw??0,a.ear0??0,a.ear1??0,behind,a['hand: left']??0,a['way panel']??0,
        a['way edge']??0,opening,a[inside]??0,rays.length]);
      console.log('Eyes',m,r.t,r.k,r.night,r.fade,JSON.stringify(x));
    });
    console.log('Depth',mode,hash(r),JSON.stringify(r));
  }
}
