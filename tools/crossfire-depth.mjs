// R809 · T9. Paired, uncropped geometry checks, not headset footage.
// Measure both pursuers on the same display. Do not choose a pursuer
// from the result, place it at a node, move the lens or turn off a mesh.
// node --max-old-space-size=3900 tools/crossfire-depth.mjs shoulder 16923 17031 17085 c0 c18
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {take,fixtures,mark} from './crossfire-run.mjs';
import {verify} from './crossfire-check.mjs';
import {hash,sha} from './lib/listener-walk.mjs';
import {fixture} from './lib/postern-fixture.mjs';
import {distances} from './lib/parallax-depth.mjs';
import {parts as lamp} from './lib/tambour-scene.mjs';
const {batches,creature,ray}=await fixture('depth');
const eq=assert.deepStrictEqual,V=(...v)=>new T.Vector3(...v),M=()=>new T.Matrix4();
const close=(x,y)=>Math.abs(x-y)<1e-6,round=x=>+x.toFixed(6);
export const size=640;
const ear=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
const roles=['lamp','listener'],parts=[lamp,ear].map((a,i)=>a.map(p=>roles[i]+':'+p));
const hands=['hand: left','hand: right','torch'],inside='way edge inside';
const features=[...parts.flat(),...hands,'way panel','way edge',inside];
// Append only. Keep the R809 owner numbers and its separate test
// fixture intact. R810 supplies the mounted J1 and the tablet.
const plate=['frame','feed','strip','tiles'];
const lamps={'#ff2a1a':'red','#400000':'dim','#30d060':'green'};
// R811. Only the late-night reader assigns these new names. In
// particular a green signal on one box must not stand for another.
const buttons=['J6:1','J6:5','J6:9','J6:enter','J11:restart','J11:lens'];
const indicators=['J6','J11'].flatMap(k=>['idle','red','dim','green','ring'].map(s=>k+':'+s));
const extra=['lever',...Object.values(lamps),...plate,...buttons,...indicators,'door:chain','door:lock'];
export const names=['background',...features,'shell',
  ...['corridor','hall','armour','workshop'].flatMap(r=>['floor','metal','plaster','wood'].map(n=>r+'_'+n)),
  'other',...extra];
export const id=Object.fromEntries(names.map((k,i)=>[k,i]));
const tag=name=>name===null?0:id[name]??id.other;
const actor=names.map(k=>parts.findIndex(a=>a.includes(k))),probes=new Set([...features,...extra]);
eq(Object.keys(id),names);assert(names.length<256);

// Read the two triangles with all four vertices at the opening's
// constant dim. Soft edge ramps are NOT counted as clear space. Check
// the front of the actual H9 shell against the reported centre and yaw.
function opening({scene,state:{hide:h}}){
  const m=scene.getObjectByName('xr hide');
  eq(m.visible,h.on);if(!h.on)return null;
  eq([h.i,h.aimed,h.byBand,h.dim,h.side,h.corner,h.place],
    [8,true,true,.25,null,null,[32.3,1,10.55]]);
  const {geometry:g,material:a}=m,{position:p,color:c}=g.attributes;
  eq([a.side,a.transparent,a.depthTest,a.depthWrite,a.vertexColors,m.renderOrder,c.itemSize],
    [T.DoubleSide,true,false,false,true,997,4]);
  const at=V(...h.at),mid=V(...h.place),far=at.distanceTo(mid),angle=T.MathUtils.degToRad(h.look);
  const right=V(Math.cos(angle),0,-Math.sin(angle)),ahead=V(-Math.sin(angle),0,-Math.cos(angle));
  assert(close(far,.5)&&close(h.look,96.77215996611358));
  assert(mid.addScaledVector(ahead,far).distanceTo(at)<1e-6);
  const pane=[],used=new Set();
  for(let j=0;j<g.index.count;j+=3){
    const ix=[0,1,2].map(k=>g.index.getX(j+k));
    if(!ix.every(i=>close(c.getW(i),h.dim)))continue;
    const tri=ix.map(i=>{
      used.add(i);
      const v=V().fromBufferAttribute(p,i),{x,y,z}=v;
      assert(close(x,-h.left)||close(x,h.right));
      assert(close(y,-h.under)||close(y,h.over));assert(close(z,-far));
      const actual=v.applyMatrix4(m.matrixWorld);
      assert(actual.distanceTo(at.clone().addScaledVector(right,x).add(V(0,y,0)))<1e-6);
      return actual;
    });
    pane.push({tri,name:'opening'},{tri:tri.slice().reverse(),name:'opening'});
  }
  eq([pane.length,used.size],[4,4]);return pane;
}
function snapshot(ctx,batch){
  const {scene,cameras,game,state,pool}=ctx,pane=opening(ctx),rigs=game.creatures.rigs.slice(1);
  const tablet=game.tablet.group,overlay=[];
  eq(rigs.map(r=>r.root.visible),[true,true]);
  if(!pool)eq(tablet.visible,false);
  const light=pool&&game.things.tellLight().tells.find(q=>q.code==='J1');
  if(pool)assert(lamps[light.set]&&light.colour===light.set);
  const cast=new Map(),layers=[[],[]],world=[],bar=[];
  for(const [i,r] of rigs.entries()){
    for(const [m,k] of creature(r,i===1)){
      assert(!cast.has(m));cast.set(m,[i,roles[i]+':'+k]);
    }
  }
  function add(o,w,j){
    if(!w.determinant())return;
    const a=cast.get(o),card=o.parent===tablet;
    let name=a?a[1]:o.name==='copies: torch metal'?'torch':o.name||'other';
    if(card){
      const i=tablet.children.indexOf(o);
      eq([o.material.depthFunc,o.renderOrder],[T.AlwaysDepth,i?1001:1000]);
      name=o.name==='camera tiles'?'tiles':plate[i];assert(name);
    }else if(pool&&o.parent===pool.lever){
      eq(o.name,'breaker_lever__lever__metal');name='lever';
    }else if(pool&&o.name==='night things: boxes'&&j===65){
      // Identify the actual tell by its instance, world transform
      // AND instance colour. Never infer a fix from a green pixel.
      assert(V().setFromMatrixPosition(w).distanceTo(V(59.774,1.4,2.32))<1e-5);
      eq(V().setFromMatrixScale(w).toArray().map(round),[.12,.05,.012]);
      const c=new T.Color();o.getColorAt(j,c);eq('#'+c.getHexString(),light.set);name=lamps[light.set];
    }else if(ctx.details&&!a)name=ctx.details.owner(o,w,j)??name;
    const group=a?layers[a[0]]:card?overlay:name===inside?bar:world;
    group.push(batch(o,w,name,j));
  }
  const wm=M();
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    if(o.name===inside)assert(pane&&o.renderOrder===998&&m.transparent&&m.opacity===1&&!m.depthWrite&&!m.depthTest);
    else if(!m.depthWrite)return;
    else assert(m.depthTest&&!m.transparent&&m.opacity===1,o.name);
    assert(!Array.isArray(m)&&m.side===T.FrontSide&&!m.alphaTest&&!m.polygonOffset&&!m.displacementMap,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);add(o,wm.premultiply(o.matrixWorld),i);}
    else add(o,o.matrixWorld,-1);
  });
  eq(layers.map(g=>g.map(o=>o.name)),parts);
  eq(bar.map(o=>o.name),state.way.inner?[inside]:[]);
  eq(overlay.map(o=>o.name),tablet.visible?plate:[]);
  const have=world.map(o=>o.name);
  if(ctx.details)ctx.details.check(have,buttons);
  if(pool)for(const k of ['lever',lamps[light.set],'plant_metal'])eq(have.filter(v=>v===k).length,1,k);
  for(const k of [...hands,'corridor_floor','corridor_metal','corridor_wood','corridor_plaster'])
    eq(have.filter(v=>v===k).length,1,k);
  eq([have.includes('way edge'),have.includes('way panel')],[!!state.way.bar,!!state.way.panel]);
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[i*size,0,size,size],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  assert(close(eyes[0].distanceTo(eyes[1]),.063));
  return {lenses,world,layers,pane,bar,overlay};
}

const inc=(o,k)=>o[k]=(o[k]??0)+1;
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const flat=l=>l.flatMap(a=>a.faces);
// A zero in the depth map is not by itself evidence of clipping.
// Prove exclusion with the maximum homogeneous margin of every vertex,
// including the backs, without dividing by w. Check head AND whole rig.
function planes(faces,matrix){
  const max=Array(6).fill(-Infinity),p=new T.Vector4();
  for(const {tri} of faces)for(const v of tri){
    const {x,y,z,w}=p.set(v.x,v.y,v.z,1).applyMatrix4(matrix);
    max[0]=Math.max(max[0],w+x);max[1]=Math.max(max[1],w-x);
    max[2]=Math.max(max[2],w+y);max[3]=Math.max(max[3],w-y);
    max[4]=Math.max(max[4],w+z);max[5]=Math.max(max[5],w-z);
  }
  assert(max.every(Number.isFinite));
  const out=['left','right','bottom','top','near','far'].filter((_,j)=>max[j]<-1e-6);
  return {out,max:max.map(round)};
}
// For long runs of consecutive displays that do not need a full
// raster, prove only what the clip planes exclude. A missing common
// plane is NOT evidence that even one sample is visible. Cross-check
// both of these margins against eyeDepth on every detailed frame.
export function margins(){
  const batch=batches();
  return ({game,cameras},who)=>{
    const i=roles.indexOf(who);assert(i>=0);
    const r=game.creatures.rigs[i+1],meshes=creature(r,i===1);
    assert(r.root.visible);
    const list=Array.from(meshes,([m,k])=>{
      assert(m.visible&&m.material.visible&&m.matrixWorld.determinant());
      return batch(m,m.matrixWorld,k,-1);
    });
    const rig=flat(list),head=list.find(m=>m.name==='head').faces;
    return cameras.map(c=>{
      const m=M().fromArray(c.projectionMatrix.toArray().map(Math.fround)).multiply(c.matrixWorld.clone().invert());
      return {rigPlane:planes(rig,m),headPlane:planes(head,m)};
    });
  };
}
// First compare a frustum-culled, three-layer composition against a
// fresh single raster of ALL faces. Separate the two projected heads
// from the whole-actor footprints (ears, jaw and bulb aren't heads).
// Only then account for the shell and the overlaid exit grip.
function eyeDepth(q,lens){
  const matrix=M().fromArray(lens.proj).multiply(M().fromArray(lens.view).invert());
  const clip=new T.Frustum().setFromProjectionMatrix(matrix);
  const faces=l=>flat(l.filter(o=>clip.intersectsBox(o.box)));
  const pass=l=>{
    const p=distances(lens,l);p.ids=p.names.map(tag);return p;
  };
  const all=flat([...q.world,...q.layers.flat()]),full=pass(all);
  const room=pass(faces(q.world)),people=q.layers.map(l=>pass(faces(l)));
  const heads=q.layers.map((l,i)=>flat(l.filter(o=>o.name===roles[i]+':head')));
  assert(heads.every(p=>p.length));
  const solo=heads.map(pass),grip=flat(q.bar),card=flat(q.overlay);
  const pad=card.length?pass(card):null;
  const bar=grip.length?pass(grip):null,pane=q.pane&&pass(q.pane);
  const mask=Buffer.alloc(size*size),depth=room.depth,counts=new Uint32Array(names.length);
  const bounds={},samples=new Map(),cover={},rays=[];
  const stats=roles.map((_,j)=>({projected:0,opaque:0,shown:0,head:[0,0,0],blocks:{},headBlocks:{},
    rigPlane:planes(flat(q.layers[j]),matrix),headPlane:planes(heads[j],matrix)}));
  let clear=0;
  for(let i=0;i<mask.length;i++){
    let j=room.ids[room.owner[i]];
    for(let a=0;a<people.length;a++){
      const p=people[a];
      if(p.depth[i]>depth[i]){depth[i]=p.depth[i];j=p.ids[p.owner[i]];}
    }
    if(depth[i]!==full.depth[i]||j!==full.ids[full.owner[i]])assert.fail('unfiltered mismatch at '+i);
    const opaque=j;
    // Opaque AlwaysDepth tablet parts come after ordinary surfaces,
    // before the transparent shell and the foreground exit grip.
    if(pad?.owner[i]){j=pad.ids[pad.owner[i]];depth[i]=pad.depth[i];}
    if(pane){
      if(pane.owner[i])clear++;
      else{j=id.shell;depth[i]=0;}
    }
    if(bar?.owner[i]){inc(cover,names[j]);j=id[inside];depth[i]=bar.depth[i];}
    const obstacle=j===id.other?full.names[full.owner[i]]:names[j];
    for(let a=0;a<2;a++){
      const v=stats[a],own=actor[j]===a,front=actor[opaque]===a;
      if(people[a].owner[i]){
        v.projected++;if(front)v.opaque++;
        if(own)v.shown++;else inc(v.blocks,obstacle);
      }else if(front||own)assert.fail('actor coverage '+i);
      const head=id[roles[a]+':head'];
      if(solo[a].owner[i]){
        v.head[0]++;
        if(opaque===head)v.head[1]++;
        if(j===head)v.head[2]++;else inc(v.headBlocks,obstacle);
      }else if(j===head||opaque===head)assert.fail('head coverage '+i);
    }
    const k=names[j];
    if(probes.has(k)){
      if(!counts[j])samples.set(k,i);
      const b=bounds[k]??=[size,size,-1,-1],x=i%size,y=Math.floor(i/size);
      b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
    }
    counts[j]++;mask[i]=j;
  }
  for(const [k,i] of samples)rays.push(ray(lens,k===inside?grip:plate.includes(k)?card:all,i,depth[i],k,size));
  if(pane){
    const i=pane.owner.findIndex(x=>x!==0);assert(i>=0&&clear>0&&clear<size*size);
    rays.push(ray(lens,q.pane,i,pane.depth[i],'opening',size));
  }
  for(const [a,v] of stats.entries()){
    const head=roles[a]+':head',h=v.head;
    eq([v.shown+sum(v.blocks),v.shown,h[2]+sum(v.headBlocks),h[2]],
      [v.projected,parts[a].reduce((s,k)=>s+counts[id[k]],0),h[0],counts[id[head]]]);
    assert(h[0]>=h[1]&&h[1]>=h[2]&&v.projected>=v.opaque&&v.opaque>=v.shown);
    if(v.rigPlane.out.length)eq(v.projected,0);
    if(v.headPlane.out.length)eq(h[0],0);
    if(h[0]){
      const i=solo[a].owner.findIndex(x=>x!==0);
      rays.push(ray(lens,heads[a],i,solo[a].depth[i],head,size));
    }
  }
  const count=Object.fromEntries(names.map((k,j)=>[k,counts[j]]).filter(([,n])=>n));
  eq(sum(count),mask.length);
  const out={lamp:stats[0],listener:stats[1],clear,cover,count,bounds,rays,mask:sha(mask),
    depth:sha(Buffer.from(depth.buffer)),raw:sha(Buffer.from(full.depth.buffer))};
  return {mask,depth,out};
}

export function measure(){
  const batch=batches();
  return ctx=>{
    const {game,state:s,p,phase,k,b,row,age}=ctx,q=snapshot(ctx,batch),n=game.session.night,g=s.way.cur;
    const data=q.lenses.map(lens=>eyeDepth(q,lens));
    const notes={key:p.key,mark:mark(ctx),phase,step:k,age,body:b.phase,guard:[b.x,b.z],pace:b.pace,
      time:n.t,heading:[b.yaw,b.pitch],head:row.head,eyes:hash(q.lenses),control:hash([row.left,row.right]),
      mode:n.C.slice(1).map(c=>c.mode),feet:game.creatures.rigs.slice(1).map(r=>r.root.position.toArray()),
      pose:q.layers.map(l=>hash(flat(l).map(f=>f.tri))),torch:b.torch,dark:round(s.veil.dark),shell:!!q.pane,
      grip:g?[g.code,g.mode,g.held,g.spent]:null,marks:data.map(d=>d.out)};
    return {data,notes};
  };
}
export function short(d){
  const eyes=key=>d.marks.map(m=>[m[key].shown,...m[key].head,m.bounds[key+':head']??null]);
  return [d.key,d.mark,d.time,d.dark,d.mode,eyes('lamp'),eyes('listener')];
}
export async function visit(f,key,marks,accept){
  const wanted=new Set(marks),frames=[],read=measure();
  eq(wanted.size,marks.length);
  const run=await verify(f,take(key),ctx=>{
    if(!wanted.delete(mark(ctx)))return;
    const r=read(ctx),d=r.notes;
    frames.push(d);accept?.(r);
    console.log('Pair',JSON.stringify(short(d)));
  });
  eq([...wanted],[]);eq(frames.length,marks.length);
  console.log('Depth',key,run.stamp,hash(frames),frames.reduce((s,d)=>s+d.marks.reduce((z,m)=>z+m.rays.length,0),0));
  return {stamp:run.stamp,frames};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...marks]=process.argv.slice(2);assert(key&&marks.length);
  const f=await fixtures();
  await visit(f,key,marks,({notes:d})=>{
    const reason=v=>[v.projected,v.rigPlane.out,v.headPlane.out,v.headBlocks];
    const brief=d.marks.map(m=>[reason(m.lamp),reason(m.listener),m.count['lamp:bulb']??0,
      m.clear,m.count['way edge']??0,m.count['way edge inside']??0]);
    console.log('Cover',d.mark,JSON.stringify(brief));
  });
}
