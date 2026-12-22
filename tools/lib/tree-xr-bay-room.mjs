// R567. Front faces from Office through Lobby and Restrooms to Paintings,
// all three doors in line, plus the residual grey-box, including
// BOTH blue panes and the timber slab at the chained exit. This is not
// the game depth buffer. Glass, other rooms, loose props, UI and hands are
// deliberately not called opaque architecture here.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {map,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,vec=(...a)=>new T.Vector3(...a),json=p=>JSON.parse(read(p));
const show=json('config/showcase.json'),rooms=json('data/rooms.json'),draw=show.tiers.quest.draw;
const {floorLight:F}=draw;
eq(F,show.tiers.desktop.draw.floorLight);
eq([F.level,F.tint,show.look.bake.level,draw.creatureGlow.level],[.2,'#5878c8',3,0]);
const floor=new T.Color(F.tint).multiplyScalar(F.level).toArray();
const door=map.doors.find(d=>d.code==='D21'),exit=map.wallmarks.filter(d=>d.kind==='exit');
const east=map.doors.find(d=>d.code==='D22');
const end=map.doors.find(d=>d.code==='D23');
eq([door.x,door.y,door.w,door.a,door.b,door.wall],[26,37.5,1.4,'lobby','office','v']);
eq([east.x,east.y,east.w,east.a,east.b,east.wall],[34,37.5,1.4,'lobby','rest','v']);
eq([end.x,end.y,end.w,end.a,end.b,end.wall],[40,37.5,1.4,'rest','paintings','v']);
eq(exit.map(d=>[d.x0,d.x1,d.y0,d.y1]),[[28.5,31.5,40,40]]);

// Use the actual loaders (including room transformations, uv1 flip and
// light channel), leaving out the cosmetic wear textures. No HTTP.
async function load(api){
  const base='https://fixture.invalid/',files=new Map(),hashes={};
  const finished=api.roomsOf(rooms,draw),{lobby,office,rest,paintings}=finished;
  const line={lobby,office,rest,paintings};
  for(const r of Object.values(line)){
    eq(r.light.room_sha256,r.sha256);
    for(const f of [r,r.light]){
      const name=f.file??f.one,bytes=read('public/'+name);
      eq([bytes.length,sha(bytes)],[f.bytes,f.sha256]);
      files.set(base+name,bytes);hashes[name]=f.sha256;
    }
  }
  const {fetch,ProgressEvent}=globalThis;
  let scene;
  try{
    globalThis.ProgressEvent??=class{constructor(t,q){Object.assign(this,q);}};
    globalThis.fetch=async req=>{
      const f=files.get(req.url);assert(f,req.url);files.delete(req.url);return new Response(f);
    };
    scene=await api.loadRooms(line,base,{plain:true,baked:true,look:show.look});
    eq(files.size,0);
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;}
  const scans=Object.values(json('data/statues.json')).filter(p=>p.place.every(at=>finished[at.room]));
  const {buildGreybox}=await import('../../src/world/greybox.js');
  const grey=buildGreybox(map,{finished:Object.keys(finished),built:Object.values(finished).flatMap(r=>r.built??[]),
    scanned:scans.flatMap(p=>p.place.map(at=>at.code))});
  const meshes=[],skipped=[],identity=new T.Matrix4();
  for(const g of [scene.group,grey.group]){
    g.updateMatrixWorld(true);
    g.traverse(m=>{
      if(!m.isMesh)return;
      if(m.material.transparent||!m.material.depthWrite){skipped.push(m.name);return;}
      assert(m.matrixWorld.equals(identity)&&m.material.side===T.FrontSide&&m.visible);
      if(g===grey.group)m.name='grey_'+m.name+(m.userData.room?'_'+m.userData.room:'');
      if(m.material.lightMap){
        const s=m.material.lightMap;
        eq([s.channel,s.type,s.flipY,s.image.width,s.image.height,m.material.lightMapIntensity],
          [1,T.HalfFloatType,false,512,512,Math.PI*show.look.bake.level]);
      }
      meshes.push(m);
    });
  }
  eq(skipped.filter(n=>n.endsWith('_case')).sort(),['lobby_case','office_case','paintings_case']);
  return {hashes,meshes,skipped};
}

function faces(m){
  const {position,normal,uv1}=m.geometry.attributes,ix=m.geometry.index;
  const pts=Array.from({length:position.count},(_,i)=>vec().fromBufferAttribute(position,i));
  return Array.from({length:(ix?.count??position.count)/3},(_,i)=>{
    const ids=[0,1,2].map(k=>ix?ix.getX(i*3+k):i*3+k);
    const [a,b,c]=ids.map(j=>pts[j]),center=vec().copy(a).add(b).add(c).divideScalar(3);
    return {m,i,a,b,c,center,normal,uv1,ids};
  });
}
// Median split of face centroids. Recheck the nearest intersection by
// an unrestricted THREE.Raycaster on a separate sample of each class.
function split(fs){
  const box=new T.Box3(),centres=new T.Box3();
  for(const f of fs){
    box.expandByPoint(f.a).expandByPoint(f.b).expandByPoint(f.c);
    centres.expandByPoint(f.center);
  }
  box.expandByScalar(1e-9);
  if(fs.length<=8)return {box,fs};
  const span=centres.getSize(vec()).toArray(),d=span.indexOf(Math.max(...span));
  fs.sort((a,b)=>a.center.getComponent(d)-b.center.getComponent(d));
  const k=fs.length>>1;
  return {box,left:split(fs.slice(0,k)),right:split(fs.slice(k))};
}

// Bilinear, at the reporting ray, not an attempt to reproduce MSAA
// centroid interpolation or the normal map. A floor reading here means
// that the sheet does not beat the Play minimum in ANY colour channel.
function incident(f,p){
  const sheet=f.m.material.lightMap;
  if(!sheet)return null;
  const w=T.Triangle.getBarycoord(p,f.a,f.b,f.c,vec()).toArray();
  const at=(attr,axis)=>f.ids.reduce((a,j,i)=>a+w[i]*attr.getComponent(j,axis),0);
  const u=at(f.uv1,0),v=at(f.uv1,1);
  const normal=vec(...[0,1,2].map(i=>at(f.normal,i))).normalize();
  const {data,width,height}=sheet.image;
  const x=u*width-.5,y=v*height-.5,X=Math.floor(x),Y=Math.floor(y),i=x-X,j=y-Y;
  const clamp=(k,n)=>Math.min(n-1,Math.max(k,0));
  const val=(a,b,d)=>T.DataUtils.fromHalfFloat(data[(clamp(Y+b,height)*width+clamp(X+a,width))*4+d]);
  const rgb=floor.map((_,d)=>f.m.material.lightMapIntensity*
    ((1-j)*((1-i)*val(0,0,d)+i*val(1,0,d))+j*((1-i)*val(0,1,d)+i*val(1,1,d))));
  assert(rgb.every(Number.isFinite));
  const over=rgb.some((l,d)=>l>floor[d]*(.75+.25*normal.y));
  return {u,v,over};
}

export async function architecture(api){
  const {hashes,meshes,skipped}=await load(api),all=meshes.flatMap(faces);
  const root=split(all),ray=new T.Ray(),pt=vec(),pos=vec(),check=new T.Raycaster();
  const counts=Object.fromEntries(meshes.map(m=>[m.name,facesCount(m)]));
  function facesCount(m){return (m.geometry.index?.count??m.geometry.attributes.position.count)/3;}
  const roomFaces=all.filter(f=>!f.m.name.startsWith('grey_')).length;
  eq([roomFaces,all.length],[8908+1098+4380,8908+1098+4380+316]);
  function cast(o,dir,near=0,far=Infinity,cross=false){
    ray.set(o,dir);
    let hit=null,best=far*far;
    function visit(b){
      if(!ray.intersectsBox(b.box))return;
      if(!b.fs){visit(b.left);visit(b.right);return;}
      for(const f of b.fs){
        if(!ray.intersectTriangle(f.a,f.b,f.c,true,pt))continue;
        const dd=pt.distanceToSquared(o);
        if(dd>=near*near&&dd<best){best=dd;hit=f;pos.copy(pt);}
      }
    }
    visit(root);
    const distance=Math.sqrt(best);
    let sample;
    if(cross){
      check.set(o,dir);check.near=near;check.far=far;
      const hits=check.intersectObjects(meshes,false);
      if(!hit)eq(hits.length,0);
      else{
        assert(hits.length&&Math.abs(hits[0].distance-distance)<1e-8);
        const q=hits.find(r=>r.object===hit.m&&r.faceIndex===hit.i);
        assert(q&&q.point.distanceTo(pos)<1e-8);
        if(hit.m.material.lightMap){
          sample=incident(hit,pos);
          assert(Math.hypot(sample.u-q.uv1.x,sample.v-q.uv1.y)<1e-8);
        }
      }
    }
    // Resolve the point immediately, not when a later cast reuses pos.
    if(!hit)return null;
    const point=pos.clone();
    return {surface:hit.m.name,point,distance,light:()=>sample??incident(hit,point)};
  }
  const witness=[];
  for(const x of [29.25,30,30.75]){
    const h=cast(vec(x,1.6,39.5),vec(0,0,1),0,1,true);witness.push([h.surface,+h.point.z.toFixed(3)]);
  }
  eq(witness,[['grey_sky',39.77],['grey_things',39.79],['grey_sky',39.77]]);
  return {cast,detail:{hashes,skipped,counts,roomFaces,total:all.length,witness}};
}

export function profile(room,skin,n){
  const {front,depth,c,names}=skin,{position:o}=c;
  const dir=vec(),v=vec(),surfaces=[],marks=new Int16Array(front.length).fill(-1);
  const state=new Uint8Array(front.length),light=new Int8Array(front.length).fill(-1);
  // 0 outside, 1 open, 2 covered by architecture, 3 contact (within
  // 0.1 mm), 4 no known backdrop. Do not force contact into either side.
  const checks=new Set(),D=door.x-o.x,lo=door.y-door.w/2,hi=door.y+door.w/2;
  let probes=0,tested=0;
  const span={},beyond={};
  for(let j=0;j<front.length;j++){
    if(front[j]<0)continue;
    const x=(j%n+.5)*2/n-1,y=1-(Math.floor(j/n)+.5)*2/n;
    v.set(x,y,depth[j]).unproject(c).sub(o);
    const dist=v.length();dir.copy(v).normalize();
    const cos=-dir.clone().transformDirection(c.matrixWorldInverse).z;
    assert(cos>0&&dist*cos>=c.near-1e-7);
    const h=room.cast(o,dir,c.near/cos,c.far/cos);
    const id=h?.surface??'none',d=h?h.distance-dist:Infinity;
    let k=surfaces.indexOf(id);if(k<0){k=surfaces.length;surfaces.push(id);}
    marks[j]=k;state[j]=!h?4:Math.abs(d)<=.0001?3:d<0?2:1;
    const key=names[front[j]]+' '+state[j]+' '+id;
    if(!checks.has(key)||probes%1021===0){
      checks.add(key);tested++;
      const r=room.cast(o,dir,c.near/cos,c.far/cos,true);eq(h?.surface,r?.surface);
    }
    probes++;
    if(h){
      const q=h.light();
      if(q)light[j]=+q.over;
      const portals=id.startsWith('rest_')?[east]:id.startsWith('paintings_')?[east,end]:[];
      for(const p of portals){
        const k=(p.x-o.x)/dir.x,z=o.z+k*dir.z,y=o.y+k*dir.y;
        assert(k>dist&&k<h.distance&&Math.abs(p.y-z)<p.w/2);
        const t=beyond[p.code+' '+id]??={n:0,z:[Infinity,-Infinity],y:[Infinity,-Infinity]};
        t.n++;extend(t,z,y);
      }
    }
    if(D>0&&v.x>D){
      const z=o.z+D*v.z/v.x,y=o.y+D*v.y/v.x;
      const t=span[state[j]]??={n:0,inWidth:0,z:[Infinity,-Infinity],y:[Infinity,-Infinity]};
      t.n++;t.inWidth+=+(z>lo&&z<hi);
      extend(t,z,y);
    }
  }
  assert(probes&&tested);
  return {surfaces,marks,state,light,report:{probes,tested,span,beyond}};
}

function extend(t,z,y){
  for(const [name,num] of [['z',z],['y',y]]){
    t[name][0]=Math.min(t[name][0],num);t[name][1]=Math.max(t[name][1],num);
  }
}
