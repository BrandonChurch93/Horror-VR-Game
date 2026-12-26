// R664. A separate depth test, not an illustration or a claim about
// recognition. Rebuild the moving, skinned Statue from the actual inputs.
// Test the front faces of solid Antiquities geometry at pixel centres;
// no glass, loose objects, other creatures, signs, controllers or shadows.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Matrix4 as M,Vector3 as V} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import sharp from 'sharp';
import {map,rules,sha,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {play} from './relay-replay.mjs';
import {managed,clocks} from './parallax-live.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
const eq=assert.deepStrictEqual,N=640,w='out/work/',read=fs.readFileSync;
const db=f=>JSON.parse(read(f)),round=x=>+x.toFixed(6);
const groups=map.furn.filter(f=>f.room==='antiq'),roof=groups.find(f=>f.id==='tomb_roof');
const course=.28; // The full thickness of antiq.py's ROOF. Check against the export.

function nameOf(part,triangle){
  const e=.00001;
  const within=(x,a,b)=>x>=a-e&&x<=b+e;
  const at=groups.filter(f=>triangle.every(({x,y,z})=>{
    if(f===roof)return within(y,f.h,f.h+course)&&within(x,f.x0,f.x1)&&within(z,f.y0,f.y1);
    if(!within(y,0,f.h))return false;
    return f.shape==='circle'?Math.hypot(x-f.cx,z-f.cy)<=f.r+e:
      within(x,f.x0,f.x1)&&within(z,f.y0,f.y1);
  }));
  return at.length===1?at[0].id:part;
}
export async function fixed({recording=true}={}){
  const room=db('data/rooms.json').antiq,b=read('public/'+room.file),stamp=sha(b);
  if(recording){
    const pack=db(w+'parallax511-stage/site.json').game;
    eq(pack.rows.filter(r=>r[0]===room.file),[[room.file,b.length,stamp,'model/gltf-binary']]);
  }
  eq([room.bytes,room.sha256],[b.length,stamp]);
  const meta=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
  eq([meta.images,meta.textures,meta.buffers.map(x=>x.uri)],[undefined,undefined,[undefined]]);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const faces=[],seen=[];
  scene.updateMatrixWorld(true);
  scene.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const {name,geometry:g}=mesh;seen.push(name);
    if(name==='antiq_case')return; // src/world/rooms.js: transparent, depthWrite false
    const p=g.attributes.position,ix=g.index;
    const points=Array.from({length:p.count},(_,i)=>new V().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld));
    eq(ix.count%3,0);
    for(let i=0;i<ix.count;i+=3){
      const tri=[0,1,2].map(j=>points[ix.getX(i+j)]);
      faces.push({tri,name:nameOf(name,tri)});
    }
  });
  eq(seen.sort(),['antiq_case','antiq_floor','antiq_metal','antiq_plaster','antiq_wood']);
  const roofY=faces.filter(f=>f.name===roof.id).flatMap(f=>f.tri.map(p=>p.y));
  eq([Math.min(...roofY),Math.max(...roofY)].map(round),[roof.h,roof.h+course]);
  return {faces,stamp,file:room.file};
}

// Do not pose the figure at the sim's current node. Session.creature(0,0)
// interpolates the feet; the joint animation has already advanced at alpha 1.
export async function reconstruct(api,m,steps){
  const actors=buildCreatures(map,rules),rig=actors.rigs[0],root=rig.root;
  const mesh=root.getObjectByName('the Statue, one mesh'),g=mesh.geometry;
  const {skinWeight,skinIndex,position}=g.attributes;
  eq([g.index.count,position.count],[436*3,389]);
  const bones=mesh.skeleton.bones;
  const bind=Array.from({length:position.count},(_,i)=>{
    const j=skinIndex.getX(i);eq(skinWeight.getX(i),1);
    return [j,new V().fromBufferAttribute(position,i).applyMatrix4(mesh.skeleton.boneInverses[j])];
  });
  const saved=new Map(),shape=rig.shapes.find(q=>q.name==='head');
  eq(shape.at,[0,0,0]);eq(shape.on,rig.head);
  let last=0;
  actors.reset();
  const played=await play({...api,makeHands(o){
    const hand=api.makeHands(o),{game}=o;
    return {...hand,rest(...args){
      const ret=hand.rest(...args),s=game.session,b=game.body.state,k=b.steps;
      if(!s||k===last)return ret;
      eq(k,++last);
      actors.step([s.creature(0,1)],null,b.phase==='free'?[b.x,b.eye,b.z]:null);
      if(!steps.has(k))return ret;
      eq([s.over,b.phase,b.torch],[false,'free',false]);
      actors.place([s.creature(0,0)]);root.updateMatrixWorld(true);
      const head=rig.head.matrixWorld.clone().scale(new V(...shape.ball));
      const points=bind.map(([j,p],i)=>{
        const world=p.clone().applyMatrix4(bones[j].matrixWorld);
        assert(world.distanceTo(mesh.getVertexPosition(i,new V()).applyMatrix4(mesh.matrixWorld))<1e-9);
        return world;
      });
      const faces=[];
      for(let i=0;i<g.index.count;i+=3){
        const indices=[0,1,2].map(t=>g.index.getX(i+t)),j=bind[indices[0]][0];
        assert(indices.every(t=>bind[t][0]===j));
        faces.push({tri:indices.map(t=>points[t]),name:bones[j].name});
      }
      const top=faces.filter(f=>f.name==='head').flatMap(f=>f.tri.map(v=>v.y));
      const foot=root.position.toArray(),centre=new V().setFromMatrixPosition(head).toArray();
      saved.set(k,{head,faces,foot,centre,heights:[Math.min(...top),Math.max(...top)].map(round),
        pose:hash(bones.map(a=>a.matrixWorld.toArray()))});
      return ret;
    }};
  }},managed(m));
  eq([played.summary.steps,last,...saved.keys()],[clocks[m][1],clocks[m][1]-1,...steps]);
  return saved;
}

// Strictly front-facing, pixel centres, reciprocal camera depth. Only
// triangles between the eye and the back of the actor can block it.
// This is not GPU raster precision; keep discrepancies, including edges.
export function distances(eye,list,region,N=640){
  const view=new M().fromArray(eye.view).invert(),p=eye.proj;
  eq([p[0],p[5],p[8],p[9],p[11]],[1,1,0,0,-1]);
  const near=p[14]/(p[10]-1),depth=new Float64Array(N*N),owner=new Uint16Array(N*N);
  const names=[null],bounds=[N,N,-1,-1],rect=region??[0,0,N-1,N-1];
  const screen=v=>[(1-v.x/v.z)*N/2,(1+v.y/v.z)*N/2,-1/v.z];
  function draw([ax,ay,ad],[bx,by,bd],[cx,cy,cd],id){
    const D=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);
    if(!(D<0))return;
    const x0=Math.max(rect[0],Math.ceil(Math.min(ax,bx,cx)-.5)),x1=Math.min(rect[2],Math.floor(Math.max(ax,bx,cx)-.5));
    const y0=Math.max(rect[1],Math.ceil(Math.min(ay,by,cy)-.5)),y1=Math.min(rect[3],Math.floor(Math.max(ay,by,cy)-.5));
    if(x0>x1||y0>y1)return;
    bounds[0]=Math.min(bounds[0],x0);bounds[1]=Math.min(bounds[1],y0);
    bounds[2]=Math.max(bounds[2],x1);bounds[3]=Math.max(bounds[3],y1);
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const u=x+.5-cx,v=y+.5-cy,a=((by-cy)*u+(cx-bx)*v)/D,b=((cy-ay)*u+(ax-cx)*v)/D,c=1-a-b;
      if(a<0||b<0||c<0)continue;
      const d=a*ad+b*bd+c*cd,i=N*y+x;
      if(d>depth[i]){depth[i]=d;owner[i]=id;}
    }
  }
  for(const {tri,name} of list){
    const t=tri.map(v=>v.clone().applyMatrix4(view)),cut=[];
    for(let i=0;i<3;i++){
      const a=t[i],b=t[(i+1)%3],A=a.z<=-near,B=b.z<=-near;
      if(A)cut.push(screen(a));
      if(A!==B)cut.push(screen(a.clone().lerp(b,(-near-a.z)/(b.z-a.z))));
    }
    if(cut.length<3)continue;
    const id=names.includes(name)?names.indexOf(name):names.push(name)-1;
    for(let j=2;j<cut.length;j++)draw(cut[0],cut[j-1],cut[j],id);
  }
  return {depth,owner,names,bounds};
}

// Independently reproduce the recorded analytic head (not the faceted
// triangle mesh). Compare every index, including those lost above the eye.
export function checkHead(eye,head,runs){
  const m=new M().fromArray(eye.view),p=new M().fromArray(eye.proj).invert();
  const inv=head.clone().invert(),at=new V().setFromMatrixPosition(m).applyMatrix4(inv);
  const d=new V(),q=at.lengthSq()-1,mask=new Uint8Array(N*N);
  let pixels=0,disagree=0;
  for(const [start,n] of runs)mask.fill(1,start,start+n);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    d.set((2*x+1)/N-1,1-(2*y+1)/N,.5).applyMatrix4(p).applyMatrix4(m).applyMatrix4(inv).sub(at);
    const b=d.dot(at),has=Number(b<0&&b*b>=d.lengthSq()*q);
    pixels+=has;disagree+=Number(mask[y*N+x]!==has);
  }
  eq(disagree,0);return pixels;
}
const inc=(o,name)=>o[name]=(o[name]??0)+1;
export function test(eye,j,pose,room,runs,b,metric){
  const projected=checkHead(eye,pose.head,runs);
  eq(projected,metric.body.projected);
  const figure=distances(eye,pose.faces),fixed=distances(eye,room,figure.bounds);
  const bin=()=>({mesh:0,open:0,blocked:0,blocks:{},stage:0,live:0,lit:0,blockedLive:0,blockedStage:0});
  const all=bin(),head=bin();
  let otherLive=0,otherStage=0;
  const delta=(p,q,i)=>{
    const r=p[i]-q[i],g=p[i+1]-q[i+1],b=p[i+2]-q[i+2];
    return !(r||g||b)?0:Math.abs(r+g+b)>9?2:1;
  };
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const i=y*N+x,a=3*((2*y+j)*N+x);
    const live=delta(b.live,b.pursuer,a),stage=delta(b.scenery,b.sceneryEnemy,a);
    if(!figure.owner[i]){otherLive+=+!!live;otherStage+=+!!stage;continue;}
    const blocked=fixed.depth[i]>figure.depth[i];
    const region=figure.names[figure.owner[i]]==='head'?[all,head]:[all];
    for(const q of region){
      q.mesh++;q.live+=+!!live;q.stage+=+!!stage;q.lit+=+(live===2);
      if(!blocked){q.open++;continue;}
      q.blocked++;q.blockedLive+=+!!live;q.blockedStage+=+!!stage;
      inc(q.blocks,fixed.names[fixed.owner[i]]);
    }
  }
  eq([all.live+otherLive,all.stage+otherStage,all.open+all.blocked],[metric.body.changed,metric.stage.changed,all.mesh]);
  return {projected,all,head,otherLive,otherStage};
}
export async function depth(){
  const dir=w+'parallax511-cloud/',receipt=read(dir+'receipt.json'),r=JSON.parse(receipt),proof=db(w+'pixels511.json');
  eq([proof.receipt,r.ok,r.errors],[sha(receipt),true,[]]);
  const {api}=await engine(),room=await fixed(),views=[];
  for(const m of Object.keys(clocks)){
    const get=name=>{
      const k=m+'/'+name,b=read(dir+k);eq(r.entries[k],[b.length,sha(b)]);return b;
    };
    const v=JSON.parse(gunzipSync(get('visit.json.gz'))),marks=v.shots.filter(s=>s.audit);
    eq([v.mode,v.commands,v.assets.filter(s=>s===room.file)],[m,managed(m).commands,[room.file]]);
    const rows=proof.views.filter(q=>q.m===m&&q.pose);
    eq(rows.map(q=>q.k),marks.map(s=>s.step));
    const poses=await reconstruct(api,m,new Set(marks.map(s=>s.step)));
    for(const [i,s] of marks.entries()){
      const k=s.step,a=poses.get(k),q=rows[i],b=await decode(s,N,get);
      eq([q.pose.root,q.live,q.pose.lens],[a.foot.map(x=>+x.toFixed(2)),sha(b.live),hash(s.draw.eyes)]);
      const eyes=s.draw.eyes.map((e,j)=>test(e,j,a,room.faces,s.head[j],b,q.eyes[j]));
      const out={m,k,pose:a.pose,centre:a.centre.map(round),heights:a.heights,eyes};
      views.push(out);
      console.log('Depth',m,k,...eyes.map(({all:t,head:h,otherLive:v,otherStage:d})=>
        [t.mesh,t.open,t.live,t.stage,t.blockedLive,v,d,h.mesh,h.open,JSON.stringify(t.blocks)].join('/')));
    }
  }
  return {input:sha(read(w+'pixels511.json')),room:room.stamp,triangles:room.faces.length,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const b=Buffer.from(JSON.stringify(await depth())+'\n'),file=w+'depth511.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(read(file)));
  console.log('Depth evidence',sha(b),b.length);
}
