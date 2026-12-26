// R739. Opaque surface checks on six controller paths to J6.
// Not WebGL colour: no lighting, glass, text, camera image, or fade.
// The tablet is an AlwaysDepth overlay, never a wall behind the guard.
// node tools/lib/backtrack-depth.mjs [walk quiet sprint shallow glance linger]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha} from './listener-walk.mjs';
import {parts as lamp} from './tambour-scene.mjs';
import {distances} from './parallax-depth.mjs';
import {route,keys} from './backtrack-route.mjs';
import {play} from './backtrack-play.mjs';
import {stage,visit} from './backtrack-room.mjs';
import {test} from './backtrack-check.mjs';

const V=()=>new T.Vector3(),M=()=>new T.Matrix4(),eq=assert.deepStrictEqual;
const ear=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
const parts=[...new Set([...lamp,...ear])],hands=['hand: left','hand: right','torch'];
const switches=[...keys,'ring J6','red','dim','green'];
const tablet=['frame','feed','strip','tiles'],num=640,round=x=>+x.toFixed(6);
const names=['background',...parts,...hands,...switches,...tablet,
  ...['corridor','armour'].flatMap(r=>['floor','metal','plaster','wood'].map(n=>r+'_'+n)),'other'];
export const id=Object.fromEntries(names.map((name,i)=>[name,i]));
const tag=k=>k===null?0:id[k]??id.other;
const probes=new Set([...parts,...hands,...switches,...tablet]);
function creature(r,isEar){
  const cast=[];r.root.traverse(m=>{if(m.isMesh)cast.push(m);});
  const tags=isEar?ear:lamp;
  eq(cast.length,tags.length);assert(cast[tags.indexOf('head')]===r.head);
  if(isEar){
    for(const [i,joint] of [r.body,r.neck,r.jaw,...r.ears,...r.legs].entries())assert(cast[i].parent===joint);
  }else assert(cast[7].parent===r.stalk&&cast[7].material.isMeshBasicMaterial);
  return new Map(cast.map((m,i)=>[m,tags[i]]));
}
// As in riser-depth, keep each distinct instance and mirror sign.
// Re-skin the gloves. Invalidate rigid batches on any transform change.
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

function snapshot({scene,rig,cameras,game,state,mode,api},batch){
  const world=[],actor=[],overlay=[],cast=creature(rig,mode==='quiet');
  const alert=game.things.tellLight().tells.find(t=>t.code==='J6');
  const signal=({'#ff2a1a':'red','#400000':'dim','#30d060':'green'})[alert.colour];
  assert(signal&&alert.set===alert.colour);
  const caps=new Map(keys.map(k=>[api.propBody(k+'@J6'),k]));
  const plate=game.tablet.group;
  assert(!state.hide.on);
  function take(o,w,i){
    if(!w.determinant())return;
    const card=o.parent===plate;
    const channel=cast.has(o)?actor:card?overlay:world;
    let name=cast.get(o)??caps.get(o.parent)??(o.name==='copies: torch metal'?'torch':o.name);
    if(card){
      eq(o.material.depthFunc,T.AlwaysDepth);
      const j=plate.children.indexOf(o);
      name=o.name==='camera tiles'?'tiles':tablet[j];
      assert(name&&o.renderOrder===(j===0?1000:1001),o.name+' layer '+j);
    }else if(o.name==='night things: boxes'){
      // Do not pick an arbitrary red square or count a buried key.
      const p=V().setFromMatrixPosition(w);
      if(p.distanceTo(V().set(.22,1.25,23.3))<1e-5){
        eq(V().setFromMatrixScale(w).toArray().map(round),[.12,.05,.012]);
        const c=new T.Color();o.getColorAt(i,c);eq('#'+c.getHexString(),alert.colour);
        name=signal;
      }
    }
    channel.push(batch(o,w,name||'other',i));
  }
  const wm=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||!o.material.depthWrite||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    assert(m.depthTest&&!m.transparent&&m.opacity===1&&!Array.isArray(m)&&m.side===T.FrontSide&&
      m.alphaTest===0&&!m.polygonOffset&&!m.displacementMap,'unsupported '+o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);take(o,wm.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(actor.map(a=>a.name),mode==='quiet'?ear:lamp);
  eq(overlay.map(a=>a.name),plate.visible?tablet:[]);
  const have=world.map(a=>a.name);
  for(const k of [...hands,...keys,'armour_metal','corridor_floor',signal])eq(have.filter(v=>v===k).length,1,k);
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[i*num,0,num,num],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
  const q=state.fix.pieces.J6,now=q.parts[q.turn],mid=eyes[0].clone().lerp(eyes[1],.5);
  const close=!!now&&Math.hypot(mid.x-now.face[0],mid.z-now.face[2])<=XR.fix.seen;
  eq(have.includes('ring J6'),state.fix.shown&&close,'ring at '+[mid.x,mid.z]);
  return {actor,world,overlay,lenses,signal};
}
// Check the first winning sample of each feature by intersecting a
// world-space ray against all triangles in that layer, without frustum culling.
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
  const flat=l=>l.flatMap(f=>f.faces),faces=l=>flat(l.filter(f=>clip.intersectsBox(f.box)));
  const scene=faces(q.world),person=faces(q.actor),card=flat(q.overlay);
  const room=distances(eye,scene,null,n),actor=distances(eye,person,null,n);
  const pad=card.length?distances(eye,card,null,n):null;
  const mask=Buffer.alloc(n*n),depth=room.depth,counts=new Uint32Array(names.length),samples=new Map();
  const blocked={},bounds={};
  let visible=0,projected=0;
  const wt=room.names.map(tag),at=actor.names.map(tag),pt=pad?.names.map(tag);
  for(let i=0;i<mask.length;i++){
    let j=wt[room.owner[i]];
    if(actor.depth[i]>depth[i]){j=at[actor.owner[i]];depth[i]=actor.depth[i];}
    if(pad?.owner[i]){j=pt[pad.owner[i]];depth[i]=pad.depth[i];}
    const k=names[j];assert(k);
    if(actor.depth[i]){
      projected++;
      if(parts.includes(k))visible++;else blocked[k]=(blocked[k]??0)+1;
    }
    if(probes.has(k)){
      if(!counts[j])samples.set(j,i);
      if(switches.includes(k)){
        const x=i%n,y=Math.floor(i/n),b=bounds[k]??=[n,n,-1,-1];
        b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
      }
    }
    counts[j]++;mask[i]=j;
  }
  const rays=[],all=flat([...q.world,...q.actor]);
  for(const [j,i] of samples)rays.push(ray(eye,tablet.includes(names[j])?card:all,i,depth[i],names[j],n));
  const check=distances(eye,all,null,n),types=check.names.map(tag);
  for(let i=0;i<mask.length;i++)if(!pad?.owner[i]){
    if(depth[i]!==check.depth[i]||types[check.owner[i]]!==mask[i])assert.fail('unculled owner '+[e,i]);
  }
  eq(visible+Object.values(blocked).reduce((s,v)=>s+v,0),projected);
  eq(counts.reduce((s,x)=>s+x,0),n*n);
  const count=Object.fromEntries(names.map((k,j)=>[k,counts[j]]).filter(([,x])=>x));
  return {mask,depth,out:{projected,visible,blocked,count,bounds,rays,mask:sha(mask)}};
}
export const marks={
  walk:['west-cart-17','west-cart-18','west-cart-19',0,6,18,42,84],
  // On the sneak the Listener makes contact from behind. Separate
  // outside the view (no projection) from hidden by something in it.
  quiet:['west-chairs-14','west-chairs-15','west-chairs-16',...Array.from({length:19},(_,i)=>i),42,84],
  sprint:['north-door','face-south','cross-door','horse','cannon','face-panel','at-keys',
    ...keys.map(k=>'hold-'+k+'-2'),'lift-reset_key_enter','hand-clear','read-1'],
  shallow:['hold-reset_key_enter-2','lift-reset_key_enter','hand-clear','read-1'],
  glance:['read-1','early','late','turn-9','aisle-1','aisle-5','aisle-7','aisle-8','end'],
  linger:['read-1','early','late','turn-9','aisle-1','aisle-5','aisle-7','aisle-8',0,6,12,15,18,42,84]
};
export async function inspect(f,mode,select=marks[mode],save=()=>{}){
  assert(Object.hasOwn(marks,mode)&&select.length>0&&new Set(select).size===select.length);
  const v=await play(f.lib,route(mode)),proof=test(v),batch=batches(),rows=[];
  const vr=await visit(f,v,ctx=>{
    const {k,label,age,state:s,game,rig,torch}=ctx,t=age??label.replace(/^back-/,'');
    if(!select.includes(t))return;
    const q=snapshot(ctx,batch),data=q.lenses.map((_,i)=>readEye(q,i,num));
    const n=game.session.night,b=game.body.state,j=n.jobs.find(a=>a.code==='J6'),c=s.fix.pieces.J6;
    const row={t,k,night:n.t,age,phase:b.phase,at:[b.x,b.z],look:b.yaw,fade:round(s.veil.dark),torch:torch.on,
      attacker:rig.root.position.toArray(),work:j.prog,fixed:j.fixedAt,strobe:!!n.F.strobe,signal:q.signal,
      pressed:c.pressed,turn:c.turn,tablet:b.tablet,words:game.tablet.words()?.lines??null,
      views:hash(q.lenses),eyes:data.map(d=>d.out)};
    rows.push(row);save(mode,row,data);
  });
  eq(rows.map(r=>r.t),select);eq([vr.body,vr.events,vr.seal],[proof.body,proof.rules,proof.session]);
  return {mode,vr:hash(vr),gameplay:hash(proof),rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const mode of args.length?args:Object.keys(marks)){
    const r=await inspect(f,mode,marks[mode],(m,r)=>{
      const x=r.eyes.map(({count:a,visible,projected,rays})=>[visible,projected,a.head??0,a.bulb??0,a.ear0??0,a.ear1??0,
        a['hand: left']??0,a['ring J6']??0,a[r.signal]??0,a.feed??0,rays.length]);
      console.log('Eyes',m,r.t,r.k,r.night,r.signal,r.work,r.fade,JSON.stringify(x));
    });
    console.log('Depth',mode,hash(r),JSON.stringify(r));
  }
}
