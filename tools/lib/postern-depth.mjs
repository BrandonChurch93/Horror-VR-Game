// R740. From the title, take the actual two 640-square cameras, skin,
// door, room and sentry aperture. These are depth tests, not lit images.
// node tools/lib/postern-depth.mjs [early late around gaze short check]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {parts as lamp} from './tambour-scene.mjs';
import {distances} from './parallax-depth.mjs';
import {route} from './postern-route.mjs';
import {play} from './postern-play.mjs';
import {stage,visit} from './postern-room.mjs';
import {test,screen} from './postern-check.mjs';
import {fixture} from './postern-fixture.mjs';
const {batches,creature,ray}=await fixture('depth');
const eq=assert.deepStrictEqual,V=()=>new T.Vector3(),M=()=>new T.Matrix4();
const round=x=>+x.toFixed(6),num=640,inside='way edge inside';
const statue=['body','head','arms 0','hands 0','arms 1','hands 1','legs 0','legs 1'];
const parts=[...new Set([...lamp,...statue])],objects=[...parts,'hand: left','hand: right','torch','way panel','way edge',inside];
const panes=['main','low','side'],card=['frame','feed','strip','warning','tiles'];
const names=['background',...objects,...card,'mask',
  ...['corridor','armour'].flatMap(r=>['floor','metal','plaster','wood'].map(n=>r+'_'+n)),'other'];
export const id=Object.fromEntries(names.map((k,i)=>[k,i]));
const tag=k=>k===null?0:id[k]??id.other;
const probes=new Set([...objects,...card]);
eq(new Set(names).size,names.length);

// H11 has a second opening that folds over the right corner. Read
// all three panels from the installed shell. Do not assume the clear
// indices for H10. Exclude soft edges: this is the constant-dim area.
function aperture({scene,state:{hide:q}}){
  const m=scene.getObjectByName('xr hide');
  eq(m.visible,q.on);if(!q.on)return null;
  eq([q.i,q.aimed,q.byBand,q.side,q.dim],[10,false,true,null,.25]);assert(q.corner);
  const {geometry:g,material:a}=m,{index:ix,attributes:{position:p,color:c}}=g;
  eq([a.side,a.transparent,a.depthWrite,a.depthTest,a.vertexColors,m.renderOrder,c.itemSize],
     [T.DoubleSide,true,false,false,true,997,4]);
  const origin=V().fromArray(q.at),right=V().set(1,0,0).applyQuaternion(m.quaternion);
  const far=origin.distanceTo(V().fromArray(q.place)),C=q.corner;
  const close=(x,y)=>Math.abs(x-y)<1e-6;
  assert(close(far,.5)&&close(C.x[1],q.room)&&close(C.fwd[1],far));
  const labels={},out=[];
  for(let i=0;i<ix.count;i+=3){
    const indices=[0,1,2].map(j=>ix.getX(i+j));
    if(!indices.every(j=>close(c.getW(j),q.dim)))continue;
    const local=indices.map(j=>V().fromBufferAttribute(p,j));
    const name=local.every(v=>close(v.x,q.room))?'side':local.every(v=>v.y<=C.y[1]+1e-6)?'low':'main';
    const offsets=local.map(v=>[v.x,v.y,-v.z]);
    for(const [x,y,f] of offsets){
      const bounds=name==='main'?[[-q.left,q.right],[-q.under,q.over],[far]]:name==='low'?[C.x,C.y,[far]]:[[q.room],C.y,C.fwd];
      for(const [j,value] of [x,y,f].entries())assert(bounds[j].some(b=>close(b,value)),name+' '+[j,value]);
    }
    const tri=local.map(v=>v.applyMatrix4(m.matrixWorld));
    for(const [j,[x,y,f]] of offsets.entries()){
      const expected=origin.clone().addScaledVector(right,x).addScaledVector(V().set(0,1,0),y);
      expected.addScaledVector(V().fromArray(q.place).sub(origin),1-f/far);
      assert(expected.distanceTo(tri[j])<1e-6);
    }
    (labels[name]??=[]).push(...indices);
    out.push({tri,name},{tri:[...tri].reverse(),name});
  }
  eq(Object.keys(labels).sort(),[...panes].sort());
  for(const v of Object.values(labels))eq([v.length,new Set(v).size],[6,4]);
  eq(new Set([...labels.low,...labels.side]).size,6);
  return out;
}
// The Statue is a single skinned draw. Recover each face name from
// all three skin indices. Never use the rest pose or a bounding hull.
function sculpt(o,world,batch){
  const {index:ix,attributes:{skinIndex:bone,skinWeight:w}}=o.geometry;
  eq([o.isSkinnedMesh,o.name,ix.count],[true,'the Statue, one mesh',436*3]);
  const item=batch(o,world,'statue',-1),found=new Set();
  for(const [i,face] of item.faces.entries()){
    const indices=[0,1,2].map(k=>ix.getX(3*i+k)),j=bone.getX(indices[0]);
    for(const k of indices)eq([bone.getX(k),w.getX(k)],[j,1]);
    face.name=o.skeleton.bones[j].name;found.add(face.name);
  }
  eq([...found].sort(),[...statue].sort());
  return item;
}
function snapshot(ctx,batch){
  const {rig,scene,cameras,game,state:s,mode}=ctx,pane=aperture(ctx),stone=mode==='short';
  const one=stone?rig.root.getObjectByName('the Statue, one mesh'):null,cast=stone?new Map():creature(rig,false);
  const world=[],actor=[],overlay=[],grip=[],plate=game.tablet.group;
  function take(o,w,i){
    if(!w.determinant())return;
    if(o===one){actor.push(sculpt(o,w,batch));return;}
    let name=cast.get(o)??(o.name==='copies: torch metal'?'torch':o.name||'other');
    const tablet=o.parent===plate;
    if(tablet){
      const j=plate.children.indexOf(o);
      name=card[j];assert(name);
      eq([o.name==='camera tiles',o.material.depthFunc,o.renderOrder],
        [j===4,T.AlwaysDepth,j===0?1000:j===3?1002:1001]);
    }
    const layer=cast.has(o)?actor:name===inside?grip:tablet?overlay:world;
    layer.push(batch(o,w,name,i));
  }
  const wm=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    if(o.name===inside)assert(pane&&o.renderOrder===998&&m.transparent&&m.opacity===1&&!m.depthWrite&&!m.depthTest);
    else if(!m.depthWrite)return;
    else assert(m.depthTest&&!m.transparent&&m.opacity===1,o.name);
    assert(!Array.isArray(m)&&m.side===T.FrontSide&&!m.alphaTest&&!m.polygonOffset&&!m.displacementMap,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);take(o,wm.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(actor.map(b=>b.name),stone?['statue']:lamp);
  if(plate.visible){
    eq(plate.children.length,5);
    const dead=plate.children[3].visible;
    eq(plate.children[1].visible,!dead);
    if(game.body.state.tablet)eq(dead,!!game.tablet.words().noPicture);
    eq(overlay.map(b=>b.name),card.filter(k=>k!==(dead?'feed':'warning')));
  }else eq(overlay.length,0);
  eq(grip.map(b=>b.name),s.way.inner?[inside]:[]);
  const have=world.map(b=>b.name);
  for(const k of ['hand: left','hand: right','torch','armour_wood','armour_metal','corridor_floor'])
    eq(have.filter(name=>name===k).length,1,k);
  eq([have.includes('way edge'),have.includes('way panel')],[!!s.way.bar,!!s.way.panel]);
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[num*i,0,num,num],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
  return {lenses,world,actor,pane,grip,overlay};
}
function readEye(q,e){
  const eye=q.lenses[e],clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(eye.proj).multiply(M().fromArray(eye.view).invert()));
  const flat=l=>l.flatMap(f=>f.faces),faces=l=>flat(l.filter(f=>clip.intersectsBox(f.box)));
  const all=flat([...q.world,...q.actor]),buttons=flat(q.overlay),bar=flat(q.grip);
  const world=distances(eye,faces(q.world)),actor=distances(eye,faces(q.actor));
  const inner=bar.length&&distances(eye,bar),band=q.pane&&distances(eye,q.pane);
  const pad=buttons.length&&distances(eye,buttons);
  const check=distances(eye,all),full=check.names.map(tag);
  const mask=Buffer.alloc(num*num),counts=new Uint32Array(names.length),depth=world.depth;
  const seen={},blocked={},samples=new Map(),over={},unmasked={},aperture={},tablet={};
  const wt=world.names.map(tag),at=actor.names.map(tag),pt=pad&&pad.names.map(tag);
  const tick=(set,k)=>{set[k]=(set[k]??0)+1;};
  let projected=0,visible=0;
  for(let i=0;i<mask.length;i++){
    let j=wt[world.owner[i]];
    if(actor.depth[i]>depth[i]){j=at[actor.owner[i]];depth[i]=actor.depth[i];tick(unmasked,names[j]);}
    // Test the full unculled buffer before applying the clear panes.
    if(depth[i]!==check.depth[i]||full[check.owner[i]]!==j)assert.fail('unculled '+[e,i]);
    // At H11 the tablet is in the opaque pass. Even AlwaysDepth
    // surfaces precede the transparent shell and the exit grip.
    // Keep the pre-mask footprint as well as the surviving area.
    if(pad&&pad.owner[i]){
      j=pt[pad.owner[i]];depth[i]=pad.depth[i];tick(tablet,names[j]);
    }
    if(band){
      const panel=band.names[band.owner[i]];
      if(panel)tick(aperture,panel);else{j=id.mask;depth[i]=0;}
    }
    if(inner&&inner.owner[i]){tick(over,names[j]);j=id[inside];depth[i]=inner.depth[i];}
    const k=names[j];assert(k);
    if(actor.depth[i]){
      projected++;
      if(parts.includes(k)){visible++;tick(seen,k);}else tick(blocked,k);
    }
    if(!counts[j]&&probes.has(k))samples.set(j,i);
    counts[j]++;mask[i]=j;
  }
  const rays=[];
  for(const [j,i] of samples){
    const name=names[j],layer=name===inside?bar:card.includes(name)?buttons:all;
    rays.push(ray(eye,layer,i,depth[i],name,num));
  }
  eq(counts.reduce((s,x)=>s+x,0),num*num);
  eq(projected,visible+Object.values(blocked).reduce((a,b)=>a+b,0));
  const count=Object.fromEntries(names.map((k,j)=>[k,counts[j]]).filter(([,x])=>x));
  return {mask,depth,out:{projected,visible,unmasked,aperture,seen,blocked,over,tablet,count,rays,mask:sha(mask)}};
}
export const marks={
  early:['east','cannon','suits-1','suits-2','suits','west','full','slit'],
  late:['east','cannon','suits-1',0,6,12,18,42,84],
  around:['east-4','east-7','east','cannon','north','west-5','west','door','grip','swing','hold','full','slit','light-5','search-2','search-6','live','outage','four','clear','end'],
  gaze:['east-4','east-7','east','cannon','suits'],
  short:['slit','outage','clear',0,6,12,18,42,84],
  check:['slit','light-1','light-5','dark','search-1','search-2',0,6,12,18,42,84]
};
export async function inspect(f,mode,select=marks[mode],save=()=>{}){
  return (await inspectInput(f,route(mode),select,save)).depth;
}
// Also accept a fresh controller tape for a same-night hand-position test.
// Return the measured session instead of changing the room or tablet pose.
export async function inspectInput(f,input,select,save=()=>{}){
  const mode=input.path;
  assert(Object.hasOwn(marks,mode)&&select.length&&new Set(select).size===select.length);
  eq(hash(input.rows),input.commands);
  const v=await play(f.lib,input),proof=test(v),batch=batches(),rows=[];
  const vr=await visit(f,v,ctx=>{
    const {k,label,age,state:s,game,rig,torch}=ctx,t=age??label.replace(/^box-/,'');
    if(!select.includes(t))return;
    // Before the late Statue wake this run still has the lamp on patrol.
    const n=game.session.night,b=game.body.state;
    const statue=mode==='short'&&n.t>=510;
    const target=game.creatures.rigs[statue?0:1];
    if(age!==null)assert(target===rig);
    const q=snapshot({...ctx,mode:statue?'short':'lamp',rig:target},batch);
    const data=q.lenses.map((_,i)=>readEye(q,i)),c=s.way.cur;
    const row={t,k,night:n.t,age,phase:b.phase,at:[b.x,b.z],look:b.yaw,fade:round(s.veil.dark),torch:torch.on,
      target:statue?'statue':'lamp',attacker:target.root.position.toArray(),grip:c?[c.code,c.mode,round(c.d),c.held,c.spent]:null,
      shown:!!q.overlay.length,tablet:b.tablet,hide:s.hide.on,views:hash(q.lenses),eyes:data.map(d=>d.out)};
    rows.push(row);save(mode,row,data);
  });
  eq(rows.map(r=>r.t),select);eq([vr.body,vr.events,vr.seal],[proof.body,proof.rules,proof.session]);screen(vr);
  return {proof,vr,depth:{mode,vr:hash(vr),gameplay:hash(proof),rows}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const name of args.length?args:Object.keys(marks)){
    const r=await inspect(f,name,marks[name],(m,r)=>{
      const summary=r.eyes.map(({count:a,projected,visible,aperture:q})=>[projected,visible,a.head??0,a.bulb??0,
        a['hand: left']??0,a['way edge']??a[inside]??0,a.feed??0,q.main??0]);
      console.log('Eyes',m,r.t,r.k,r.night,r.fade,JSON.stringify(summary));
    });
    console.log('Depth',name,hash(r),JSON.stringify(r));
  }
}
