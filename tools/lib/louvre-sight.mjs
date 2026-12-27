// R780. The H22 shell, including its two triangular fades per cell.
// Read only. No WebGL, lighting, recognition score or changes to play.
// node tools/lib/louvre-sight.mjs still down near peek
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Vector3} from 'three';
import {hash,map} from './listener-walk.mjs';
import {stereo} from './matins-depth.mjs';
import {lab} from './matins-room.mjs';
import {replay,first,last,looks} from './louvre-run.mjs';
import {distances} from './parallax-depth.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rd=x=>+x.toFixed(6),list=items=>items.flatMap(q=>q.faces);
const add=(o,k)=>{o[k]=(o[k]??0)+1;},sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
const H=map.furn.find(x=>x.id==='office_lockers'),inside='way edge inside';
const anchors=[42466,42496,42511,42526,42556,42946,43096];
const span=()=>[Infinity,-Infinity];
function grow(r,x){r[0]=Math.min(r[0],x);r[1]=Math.max(r[1],x);}

// Work in the fixed front wall's frame. Recover the grid and diagonal
// from the live index buffer. No guessed rectangular falloff at corners.
function opening({scene,state:{hide:s,words}}){
  const mesh=scene.getObjectByName('xr hide'),g=mesh.geometry;
  const {position:p,color:c}=g.attributes,ix=g.index.array;
  // atan2(-0,+z) reports -0 for this north-facing door.
  eq([s.on,s.i,Math.abs(s.look),s.dim,s.side,s.corner],[true,21,0,.25,null,null]);
  const xyz=i=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld);
  const x=[],y=[],a=[],z=xyz(0).z;
  for(let j=0;j<6;j++)for(let i=0;i<6;i++){
    const k=j*6+i,v=xyz(k);
    if(!j)x.push(v.x);if(!i)y.push(v.y);
    eq([v.x,v.y,v.z],[x[i],y[j],z]);a.push(c.getW(k));
    eq(a[k],i>=2&&i<=3&&j>=2&&j<=3?s.dim:1);
    if(i<5&&j<5){
      const off=6*(5*j+i);
      eq([...ix.slice(off,off+6)],[k,k+1,k+6,k+1,k+7,k+6]);
    }
  }
  for(const v of [x,y])for(let j=1;j<v.length;j++)assert(v[j]>=v[j-1]);
  eq(z,s.at[2]);eq(y.slice(1,5).map(rd),[s.at[1]-s.under-s.soft.under,s.at[1]-s.under,
    s.at[1]+s.over,s.at[1]+s.over+s.soft.over].map(rd));
  const b=words.at.prompt;
  eq([b.fits,b.wall,b.z,Math.abs(b.yaw)],[true,'front',z,0]);
  const gap=y[1]-b.y-b.high/2;
  assert(Math.abs(gap-XR.words.inSpot.gap)<1e-6);
  // Share of the constant-dim pane's transmission. The two triangles
  // have distinct barycentric coordinates. Never count black as fringe.
  function light(X,Y){
    if(X<=x[1]||X>=x[4]||Y<=y[1]||Y>=y[4])return 0;
    const i=X<x[2]?1:X<=x[3]?2:3,j=Y<y[2]?1:Y<=y[3]?2:3;
    if(i===2&&j===2)return 1;
    const u=(X-x[i])/(x[i+1]-x[i]),v=(Y-y[j])/(y[j+1]-y[j]),k=6*j+i;
    const alpha=u+v<=1?(1-u-v)*a[k]+u*a[k+1]+v*a[k+6]:
      (1-v)*a[k+1]+(u+v-1)*a[k+7]+(1-u)*a[k+6];
    return Math.min(1,Math.max(0,(1-alpha)/(1-s.dim)));
  }
  return {x,y,z,gap:rd(gap),light};
}
// The centre of each screen sample defines a ray. The plane is fixed
// in the world, not the camera. This is perspective-correct even when
// the guard looks down. Other walls of this particular shell are black.
function panel(eye,grid,n){
  const m=eye.view,p=eye.proj;
  eq([p[0],p[5],p[8],p[9],p[11]],[1,1,0,0,-1]);
  return i=>{
    const u=(2*(i%n)+1)/n-1,v=1-(2*Math.floor(i/n)+1)/n;
    const dz=u*m[2]+v*m[6]-m[10];
    if(dz>=0)return 0;
    const t=(grid.z-m[14])/dz;
    return grid.light(m[12]+t*(u*m[0]+v*m[4]-m[8]),m[13]+t*(u*m[1]+v*m[5]-m[9]));
  };
}
// A box containing both eyes and the complete actor contains every
// possible blocker. Filter faces only outside it; test the survivors
// by actual depth rather than treating the whole box as opaque.
function nearby(raw,cache){
  const b=new Box3();
  for(const q of raw.actor)b.union(q.box);
  for(const eye of raw.lenses)b.expandByPoint(new Vector3().fromArray(eye.view,12));
  b.expandByScalar(1e-6);
  const faces=[];
  for(const o of raw.world)if(b.intersectsBox(o.box)){
    if(o.faces.length<40){faces.push(...o.faces);continue;}
    let tree=cache.get(o);
    if(!tree)cache.set(o,tree=o.faces.map(f=>[new Box3().setFromPoints(f.tri),f]));
    for(const [box,f] of tree)if(b.intersectsBox(box))faces.push(f);
  }
  return faces;
}
// Independent obstruction check only. Reverse copies of the *exported*
// front faces to test the back of the metal too. No copies enter the
// scene or the images. Include the plate, bevels and both groove sets.
function steel(raw){
  const parts=raw.world.filter(o=>o.name==='office_metal');eq(parts.length,1);
  const eps=1e-5;
  const faces=parts[0].faces.filter(f=>f.tri.every(({x,y,z})=>x>=H.x0-eps&&x<=H.x1+eps&&
    y>=-eps&&y<=H.h+eps&&z>=H.y0-eps&&z<=H.y0+.025+eps));
  assert(faces.length>0);
  const extent=new Box3().setFromPoints(faces.flatMap(f=>f.tri));
  for(const [v,expected] of [[extent.min.x,H.x0],[extent.max.x,H.x1],[extent.max.y,H.h],
    [extent.min.z,H.y0],[extent.max.z,H.y0+.025]])assert(Math.abs(v-expected)<eps,[v,expected].join('/'));
  return faces.flatMap(f=>[f,{name:f.name,tri:[...f.tri].reverse()}]);
}
function heights(raw,grid){
  const head=list(raw.actor).filter(f=>f.name==='head').flatMap(f=>f.tri);
  assert(head.length);
  return raw.lenses.map(({view:m})=>[grid.z,H.y0+.004].map(z=>{
    const x=span(),y=span();
    for(const v of head){
      assert(v.z<z);
      const t=(z-m[14])/(v.z-m[14]);
      grow(x,m[12]+t*(v.x-m[12]));grow(y,m[13]+t*(v.y-m[13]));
    }
    return [x.map(rd),y.map(rd)];
  }));
}
const counts=m=>[m.projected,m.total,m.core.head??0,m.core.ear0??0,m.core.ear1??0,
  m.faded,m.edge.head??0,m.lost.world,m.lost.grip,m.lost.black,m.steel.head??0];
function sample(q,e,near,grid,n,metal,control){
  const eye=q.lenses[e],t=panel(eye,grid,n),actor=distances(eye,list(q.actor),null,n);
  const world=distances(eye,near,actor.bounds,n),grip=distances(eye,list(q.grip),actor.bounds,n);
  const panelDepth=metal&&distances(eye,metal,actor.bounds,n);
  const core={},edge={},unmasked={},steel={},lost={world:0,grip:0,black:0},blocked={};
  const [l,top,r,b]=actor.bounds;
  let projected=0,peak=0,headPeak=0,gripOver=0,gripOnly=0,blackBeforeGrip=0;
  for(let y=top;y<=b;y++)for(let x=l;x<=r;x++){
    const i=y*n+x;if(!actor.owner[i])continue;
    projected++;
    const name=actor.names[actor.owner[i]],pass=t(i);
    if(panelDepth&&panelDepth.depth[i]>=actor.depth[i])add(steel,name);
    const front=actor.depth[i]>world.depth[i];
    // The grip is drawn over the shell, even where an opaque glove or
    // a solid wall had already obscured the same projected sample.
    if(grip.owner[i])gripOver++;
    if(front)add(unmasked,name);
    if(!front){lost.world++;add(blocked,world.names[world.owner[i]]);continue;}
    if(!pass)blackBeforeGrip++;
    if(grip.owner[i]){lost.grip++;if(pass)gripOnly++;continue;}
    if(!pass){lost.black++;continue;}
    if(pass===1)add(core,name);
    else{
      add(edge,name);peak=Math.max(peak,pass);
      if(name==='head')headPeak=Math.max(headPeak,pass);
    }
  }
  const total=sum(core),faded=sum(edge);
  eq(projected,total+faded+sum(lost));
  eq(sum(unmasked),blackBeforeGrip+gripOnly+total+faded);
  if(control){
    const m=control.out;
    eq([projected,total,core,unmasked],[m.projected,m.visible,m.seen,m.unmasked]);
    eq(m.blocked[inside]??0,gripOver);
    assert(m.count[inside]>0);
  }
  return {projected,total,core,edge,faded,peak:rd(peak),headPeak:rd(headPeak),
    unmasked,lost,blocked,gripOver,gripOnly,blackBeforeGrip,steel,control:control?.out.mask??null};
}
// Restore only the actual partial edge. Use the same frontmost depth
// winner as the full scene; never paste a hidden actor over the image.
// Opaque grip draws last. The diagnostic colours are not game light.
function picture(reader,art,raw,e,grid,hard){
  const open=reader.readEye({...raw,pane:null},e);
  const px=art.eyePixels(hard),room=art.eyePixels(open),pass=panel(raw.lenses[e],grid,640);
  const black=Buffer.from(art.palette.mask,'hex');
  let rim=0;
  for(let i=0;i<hard.mask.length;i++){
    if(hard.mask[i]===reader.id[inside]){eq(hard.mask[i],open.mask[i]);continue;}
    const a=pass(i);
    if(a===1){if(hard.mask[i]!==open.mask[i])assert.fail('core mismatch '+i);continue;}
    if(hard.mask[i]!==reader.id.mask)assert.fail('mask mismatch '+i);
    if(!a)continue;
    rim++;
    for(let j=0;j<3;j++)px[3*i+j]=Math.round(a*room[3*i+j]+(1-a)*black[j]);
  }
  assert(rim>0);return px;
}
export async function reader(setup=stereo()){
  await setup;
  const v=await import('./redial-depth.mjs?reboot'),art=await import('./redial-stills.mjs?reboot');
  const batches=v.batches(),cache=new WeakMap();
  return (ctx,n=160,pixels=false)=>{
    assert([160,640].includes(n)&&(!pixels||n===640));
    const raw=v.snapshot(ctx,batches,false),grid=opening(ctx),near=nearby(raw,cache);
    eq([raw.overlay.length,raw.pane.length,raw.grip.length],[0,4,1]);
    const full=n===640,metal=full?steel(raw):null,images=[];
    const eyes=raw.lenses.map((_,e)=>{
      const control=full?v.readEye(raw,e):null;
      if(pixels)images.push(picture(v,art,raw,e,grid,control));
      return sample(raw,e,near,grid,n,metal,control);
    });
    const step=ctx.k,pos=ctx.rig.root.position.toArray();
    const distance=rd(Math.hypot(pos[0]-ctx.state.hide.place[0],pos[2]-ctx.state.hide.place[2]));
    const notes={step,mode:ctx.game.session.night.C[2].mode,distance,eyes,gap:grid.gap};
    if(full)Object.assign(notes,{view:hash(raw.lenses),pose:hash(list(raw.actor)),actor:pos,
      opening:grid.y.slice(1,5).map(rd),panelFaces:metal.length/2,head:heights(raw,grid)});
    return {notes,pixels:pixels?art.together(...images):null};
  };
}
function runs(rows,p){
  const spans=[];
  for(const [k,,a,b] of rows)if(p(a,b)){
    if(spans.at(-1)?.[1]===k-1)spans.at(-1)[1]=k;
    else spans.push([k,k]);
  }
  return spans;
}
export async function watch(pool,read,key,hand='left',steps=anchors){
  const rows=[],fine=[];
  const r=await replay(pool,hand,key,ctx=>{
    if(ctx.phase!=='night')return;
    const {notes:d}=read(ctx);
    eq([d.step,d.gap],[first+rows.length,.01]);
    rows.push([d.step,d.distance,...d.eyes.map(counts)]);
    if(!steps.includes(d.step))return;
    const {notes:q}=read(ctx,640);
    fine.push(q);
    console.log('Anchor',key,d.step,d.distance,JSON.stringify(q.eyes.map(counts)));
    if(d.step===42496)console.log('Search',key,JSON.stringify(q));
  });
  eq(rows.length,last-first+1);eq(fine.map(f=>f.step),steps);
  const both=fn=>runs(rows,(a,b)=>fn(a)&&fn(b));
  const out={r,grid:hash(rows),detail:hash(fine),count:rows.length,nearest:rows.reduce((a,b)=>a[1]<b[1]?a:b),
    body:both(a=>a[1]),head:both(a=>a[2]),ears:both(a=>a[3]&&a[4]),
    any:both(a=>a[1]||a[5]),withHead:both(a=>a[2]||a[6]),
    neither:runs(rows,(a,b)=>a[0]&&b[0]&&!a[1]&&!b[1]&&!a[5]&&!b[5]),
    one:runs(rows,(a,b)=>!!(a[1]||a[5])!==!!(b[1]||b[5]))};
  console.log('Track',key,JSON.stringify(out));
  return out;
}
export function compare(r,s){
  for(const k of ['hand','held','stop','report','next','original','prefix','body','rules','actors','air','sound','cues'])
    eq(r[k],s[k],k);
  for(const k of ['controls','eyes'])assert.notEqual(r[k],s[k],k);
  const a=looks[r.key],b=looks[s.key];
  eq(r.centres===s.centres,a[0]===b[0]&&a[1]===b[1]);
  eq(r.attitude===s.attitude,a[2]===b[2]);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length);
  const pool=await lab(),read=await reader(),traces=[];
  for(const k of args){
    const item=await watch(pool,read,k);
    for(const old of traces)compare(old.r,item.r);
    traces.push(item);
  }
  console.log('Complete',args.join(','),hash(traces));
}
