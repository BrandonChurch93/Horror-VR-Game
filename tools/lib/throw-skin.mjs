// Lead 949, R464. Geometry independent of the game's collision tables.
// A thin plate can fit between two samples. Test triangles in continuous
// translation, not just their centres or the vertices at either endpoint.
import assert from 'node:assert/strict';
import {Vector3,Matrix4,Triangle,Box3,Ray} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha,digest} from './locker-night.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {codes} from './throw-line.mjs';

const eq=assert.deepEqual,V=a=>new Vector3(...a);
const delta=(a,b)=>a.clone().sub(b),cross=(a,b)=>a.clone().cross(b);
const zero=new Vector3(),eps=1e-8,sole=.00001;
const skins=['plaster','wood','metal','wall','trim','iron','dark'];
const each=(a,f)=>a.map((v,j)=>f(v,a[(j+1)%a.length]));
function tri(points,part,face){
  const [a,b,c]=points;
  return {part,face,points,edges:each(points,delta),box:new Box3().setFromPoints(points),
    normal:new Triangle(a,b,c).getNormal(new Vector3())};
}
function triangles(g,w,name){
  const p=g.attributes.position,index=g.index;assert(index&&index.count%3===0);
  const verts=Array.from({length:p.count},(_,i)=>new Vector3().fromBufferAttribute(p,i).applyMatrix4(w));
  const out=[];
  for(let j=0;j<index.count;j+=3){
    const face=tri([0,1,2].map(k=>verts[index.getX(j+k)]),name,j/3);
    if(face.normal.lengthSq())out.push(face);
  }
  assert(out.length);return out;
}

// Intersection of the time intervals for all separating axes. Normals
// and pairwise edge crosses suffice unless both triangles are coplanar;
// include in-plane edge normals as well. Tangencies count, except a
// level supporting face touched only by the sole (10 micrometres).
function entry(m,f,shift,d){
  let low=0,high=1;
  function joined(v){
    if(v.lengthSq()<1e-24)return true;
    const axis=v.clone().normalize(),u=axis.dot(shift),speed=axis.dot(d);
    const a=m.points.map(p=>axis.dot(p)),b=f.points.map(p=>axis.dot(p));
    const start=Math.min(...b)-Math.max(...a)-u-eps,end=Math.max(...b)-Math.min(...a)-u+eps;
    if(Math.abs(speed)<1e-13)return start<=0&&end>=0;
    const left=start/speed,right=end/speed;
    low=Math.max(low,Math.min(left,right));high=Math.min(high,Math.max(left,right));
    return low<=high;
  }
  if(!joined(f.normal)||!joined(m.normal))return null;
  for(const e of m.edges){
    if(!joined(cross(e,m.normal)))return null;
    for(const g of f.edges)if(!joined(cross(e,g)))return null;
  }
  for(const e of f.edges)if(!joined(cross(e,f.normal)))return null;
  return low;
}

export function examples(){
  const one=(...xyz)=>tri(xyz.map(V),'control',0);
  const z=one([0,0,0],[1,0,0],[0,1,0]);
  const a=one([.2,.2,-1],[.6,.2,-1],[.2,.7,-1]),v=V([0,0,2]);
  eq(entry(a,z,zero,zero),null);eq(entry(a,z,v,zero),null);
  near(entry(a,z,zero,v),.5,eps);
  eq(entry(a,z,V([.61,.61,1]),zero),null);
  eq(entry(a,z,V([0,0,1]),zero),0);
  const x=one([.4,.1,-1],[.4,.1,1],[.4,.6,0]);
  eq(entry(x,z,zero,zero),0);
  const tip=one([1.1,0,-.4],[1.1,0,.4],[1.3,.2,0]);
  eq(entry(tip,z,zero,zero),null);
  near(entry(tip,z,zero,V([-.5,0,0])),.2,1e-6);
  return 8;
}

export async function world(lab,reference){
  eq(reference.skins,skins);
  const {site}=lab.m.pkg,rooms=JSON.parse(site.read('data/rooms.json')),fixed={};
  for(const code of codes){
    const room=lab.routes.get(code).item.room,{file,sha256}=rooms[room];
    const b=site.read('public/'+file);
    eq(sha(b),sha256);assert(b.equals(site.read('dist/'+file)));
    const data=b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
    const {scene}=await new GLTFLoader().parseAsync(data,'');
    const parts=[],faces=fixed[room]=[];
    scene.updateMatrixWorld(true);
    scene.traverse(q=>{
      if(!q.isMesh||!skins.some(s=>q.name===room+'_'+s))return;
      assert(q.visible);parts.push([q.name,q.geometry.index.count/3]);
      for(const t of triangles(q.geometry,q.matrixWorld,q.name))faces.push(t);
    });
    eq({file,sha256,parts},reference.sources[room]);assert(faces.length);
  }
  eq(Object.keys(fixed).length,codes.length);
  return fixed;
}

// A zero in the game's height field is not a drawing. Read the actual
// floor faces, including the adjoining room if a throw clears a door.
export async function floors(lab,solids=null,fittings=null){
  const {site}=lab.m.pkg,rooms=JSON.parse(site.read('data/rooms.json')),planes=[];
  eq(Object.keys(rooms).length,14);
  for(const [room,{file,sha256}] of Object.entries(rooms)){
    const b=site.read('public/'+file);
    eq(sha(b),sha256);assert(b.equals(site.read('dist/'+file)));
    const data=b.buffer.slice(b.byteOffset,b.byteOffset+b.length);
    const {scene}=await new GLTFLoader().parseAsync(data,'');
    scene.updateMatrixWorld(true);
    const name=room+'_floor',q=scene.getObjectByName(name);
    assert(q?.isMesh&&q.visible&&q.geometry.index,name);
    const faces=triangles(q.geometry,q.matrixWorld,name);
    assert(faces.some(t=>t.normal.y>1-1e-10&&Math.abs(t.box.max.y)<sole),name);
    planes.push(...faces);
    if(solids){
      // Keep the flat materials from src/world/rooms.js separate from
      // the opaque controls; do not make switchable pieces permanent.
      const skip=['glass','sky','led','case','glow','floor'];
      solids[room]=rooms[room].parts.flatMap(part=>{
        if(part.includes('__')||part==='sky'||part==='floor')return [];
        const id=room+'_'+part,mesh=scene.getObjectByName(id);
        assert(mesh?.visible&&mesh.isMesh&&mesh.geometry.index,id);
        if(skip.includes(part)){
          if(fittings)fittings[id]=triangles(mesh.geometry,mesh.matrixWorld,id);
          return [];
        }
        return triangles(mesh.geometry,mesh.matrixWorld,id);
      });
    }
  }
  return planes;
}

// The corridor cart uses an instance of the game's box, NOT the tray
// placeholder. Broken crockery has its own matrix and its own footprint.
function shape(lab,things,item,q,forms){
  const id=q.model,box=id==='box',code=item.code+(q.broken?'/broken':'');
  const k=box?item.i:lab.props[id].place.findIndex(v=>v.code===code);
  const list=box?[things.boxes.makers]:lab.copies.children.filter(m=>m.userData.prop===id);
  assert(k>=0&&list.length);eq(box,item.code==='N12');
  const matrices=list.map(mesh=>{
    assert(mesh.visible&&mesh.isInstancedMesh&&mesh.count>k);
    const w=new Matrix4();mesh.getMatrixAt(k,w);mesh.updateWorldMatrix(true,false);
    w.premultiply(mesh.matrixWorld);assert(Math.abs(w.determinant())>1e-10);
    return w;
  });
  const foot=w=>new Vector3().setFromMatrixPosition(w).sub(V([0,box?item.height/2:0,0]));
  const at=foot(matrices[0]),basis=[];
  for(const w of matrices){
    near(foot(w).distanceTo(at),0,sole);w.setPosition(0,box?item.height/2:0,0);
    basis.push(w.toArray());
  }
  near(distance(q.point,at.toArray()),0,sole);
  if(!forms[id]){
    const faces=list.flatMap((mesh,j)=>triangles(mesh.geometry,matrices[j],mesh.name));
    const bounds=faces.reduce((b,t)=>b.union(t.box),new Box3());
    forms[id]={id,basis,faces,bounds};
  }
  eq(forms[id].basis,basis);
  return {id,at};
}

function span(box,a,b){
  return box.clone().translate(a).union(box.clone().translate(b)).expandByScalar(eps);
}
export function hits(part,room,from,to,step,stage){
  const swept=span(part.bounds,from,to),speed=delta(to,from);
  const touched=[],soles=[];
  for(const f of room){
    if(!swept.intersectsBox(f.box))continue;
    const flat=Math.abs(f.normal.y)>1-1e-10&&f.box.max.y-f.box.min.y<sole;
    if(flat&&swept.min.y>=f.box.max.y-sole){soles.push(f);continue;}
    if(!swept.intersectsTriangle(new Triangle(...f.points)))continue;
    let first=null;
    for(const m of part.faces){
      if(!span(m.box,from,to).intersectsBox(f.box))continue;
      const t=entry(m,f,from,speed);
      if(t!==null&&(!first||t<first.when)){
        first={step,stage,id:part.id,mesh:f.part,face:f.face,piece:m.part,triangle:m.face,
          when:t,at:from.clone().lerp(to,t).toArray()};
        if(t===0)break;
      }
    }
    if(first)touched.push(first);
  }
  return {touched,soles:soles.length};
}

// Which fixed top, if any, lies below the resting form? Sample actual
// vertices and the foot. A near miss is not evidence of surface contact.
function support(form,end,room){
  if(end.y<sole)return {type:'floor',height:end.y};
  const band=form.bounds.clone().translate(end);band.min.y=-sole;
  const faces=room.filter(f=>f.box.intersectsBox(band)&&Math.abs(f.normal.y)>eps);
  const down=V([0,-1,0]),hit=new Vector3(),ray=new Ray();
  let best=null;
  const look=p=>{
    ray.set(p.clone().add(V([0,sole,0])),down);
    for(const f of faces)if(ray.intersectTriangle(...f.points,false,hit)){
      const gap=p.y-hit.y;
      if(!best||gap<best.gap)best={mesh:f.part,face:f.face,at:hit.toArray(),gap};
    }
  };
  look(end);
  for(const p of new Set(form.faces.flatMap(f=>f.points)))look(p.clone().add(end));
  return {type:'raised',height:end.y,best};
}

// Counterfactual only: if we could cancel horizontal travel one whole
// step at a time but not change gravity, how late could we do it? The
// original path must already be clear up to the proposed brake. The
// remainder is vertical; test it as one segment spanning the apex and
// the floor, then test the actual settled form independently. A raised
// landing is NOT modelled here. These are never game or input records.
function latestFloor(forms,frames,start,room,contacts){
  const travel=contacts.filter(c=>c.stage==='travel');
  const first=Math.min(...travel.map(c=>c.step)),mark=frames[0].step;
  assert(Number.isInteger(first)&&first>=mark);
  const model=forms[frames[0].id],last=forms[frames.at(-1).id];
  const checks=[];
  for(let j=first-mark;j>=0;j--){
    const stop=j?frames[j-1].at:start;
    const top=stop.clone(),bottom=stop.clone();bottom.y=0;
    top.y=Math.max(stop.y,...frames.slice(j).map(f=>f.at.y));
    const drop=hits(model,room,top,bottom,mark+j,'fall').touched;
    const rest=hits(last,room,bottom,bottom,mark+j,'rest').touched;
    const free=!drop.length&&!rest.length;
    checks.push({step:mark+j,at:stop.toArray(),drop:drop.length,rest:rest.length,free});
    if(free)break;
  }
  return {mark,first,checks,latest:checks.at(-1).free?checks.at(-1).step:null};
}

// Measure the actual visible forms, not the radius used in the bake. The
// broken jar is a *single* mesh. Weld coincident triangle corners (including
// normal seams) to recover its foot and each of the eight disconnected bits.
function pieces(form){
  if(form.id!=='shatter_broken')return [form];
  const labels=new Map(),groups=new Set();
  for(const face of form.faces){
    const keys=face.points.map(p=>p.toArray().join(','));
    const parts=[...new Set(keys.map(k=>labels.get(k)).filter(Boolean))];
    const group=parts.shift()??{keys:new Set(),faces:[]};
    groups.add(group);group.faces.push(face);
    for(const p of parts){
      groups.delete(p);group.faces.push(...p.faces);
      for(const k of p.keys){group.keys.add(k);labels.set(k,group);}
    }
    for(const k of keys){group.keys.add(k);labels.set(k,group);}
  }
  const parts=[...groups].map(({faces})=>({id:form.id,faces,
    bounds:faces.reduce((b,f)=>b.union(f.box),new Box3())}));
  eq(parts.map(p=>p.faces.length).sort((a,b)=>b-a),[160,...Array(8).fill(12)]);
  return parts;
}

// Drop the intact object or one detached part straight down from the
// reported rest. The first contact limits how far it could still fall.
// Floor means y=0 for the authored assembly; the small, intentional lift
// of the tilted pieces (loose.py) isn't accumulated as a collision error.
function descend(part,room,at){
  assert(at.y>=-sole);
  const base=at.clone();base.y=0;
  const floor={gap:Math.max(0,at.y),mesh:'floor',face:null};
  if(at.y<sole)return floor;
  const {touched}=hits(part,room,at,base,0,'probe');
  if(!touched.length)return floor;
  const v=touched.reduce((x,y)=>x.when<=y.when?x:y);
  return {gap:at.y*v.when,mesh:v.mesh,face:v.face};
}

// Positive and negative fixtures use the same jar as the visit, not
// guessed radii. Cut the shelf just short of one detached shard. The jar
// and its remaining pieces must not vouch for the unsupported one.
function supportExamples(forms,frames){
  const bits=pieces(forms.shatter_broken);
  // The leftmost vertex of a tilted shard need not be its lowest one.
  // Exercise both a broad overhang and a cut between the last two soles.
  const cut=xs=>{
    xs.sort((a,b)=>b-a);
    const edge=(xs[0]+xs[1])/2;
    assert(edge>0&&edge<xs[0]);return edge;
  };
  const edge=cut(bits.map(p=>p.bounds.min.x));
  const soles=cut(bits.map(p=>Math.min(...p.faces.flatMap(f=>f.points)
    .filter(v=>v.y<=p.bounds.min.y+eps).map(v=>v.x))));
  function test(right,lift){
    const shelf=[[-1,.9,-1],[right,.9,-1],[right,.9,1],[-1,.9,1]].map(V);
    const top=[[0,1,2],[0,2,3]].map((ids,i)=>tri(ids.map(j=>shelf[j]),'shelf',i));
    const t=[frames[0],{...frames.at(-1),at:V([0,.9+lift,0])}];
    return bearings(forms,t,null,top,[],true).actual;
  }
  const on=test(1,0),short=test(edge,0),single=test(soles,0),up=test(1,.001);
  assert(on.worst<=sole&&short.flight.gap<=sole);
  eq(on.landed.map(q=>q.mesh),Array(9).fill('shelf'));
  eq(short.excess.filter(v=>v>sole).length,2);
  eq(short.excess.filter(v=>v>=.9),[.9]);
  eq(short.excess.filter(v=>v>.011&&v<.012).length,1);
  eq(short.landed.filter(q=>q.mesh==='floor').length,1);
  assert(single.flight.gap<=sole);
  eq(single.excess.filter(v=>v>sole).length,1);
  assert(up.excess.every(v=>Math.abs(v-.001)<sole));
  near(up.flight.gap,.001,sole);
  console.log('Support controls: all nine on top, two overhangs, one overhang, all nine 1 mm high',
    digest([on,short,single,up]));
}

function bearings(forms,frames,start,room,contacts,actual){
  const end=frames.at(-1),moving=forms[frames[0].id],rest=forms[end.id],bits=pieces(rest);
  function below(pos){
    const flight=descend(moving,room,pos),landed=bits.map(q=>descend(q,room,pos));
    // A tilted piece would already sit just above horizontal ground in
    // its original file. Subtract only its measured mesh lift, never an
    // allowance for bake resolution. Keep raw travel and lift separately.
    const lift=bits.map(q=>Math.max(0,q.bounds.min.y));
    const excess=landed.map((q,j)=>q.mesh==='floor'?q.gap:Math.max(0,q.gap-lift[j]));
    return {at:pos.toArray(),flight,landed,lift,excess,worst:Math.max(flight.gap,...excess)};
  }
  // If a candidate still clips a surface, report it alongside (not as)
  // the support measurement. A side collision can itself mask free fall.
  // Do not replace a candidate's flight by any theoretical earlier stop.
  if(actual)return {actual:below(end.at)};
  // Only for the original failure. Can one whole-step horizontal stop
  // give a clear fall, then leave the intact form and ALL of its pieces
  // supported? This is an offline comparison, never a modified game run.
  const first=Math.min(...contacts.filter(q=>q.stage==='travel').map(q=>q.step));
  const mark=frames[0].step,attempts=[];
  assert(Number.isInteger(first)&&first>=mark);
  for(let j=first-mark;j>=0;j--){
    const stop=j?frames[j-1].at:start,top=stop.clone();
    top.y=Math.max(stop.y,...frames.slice(j).map(f=>f.at.y));
    const rise=hits(moving,room,stop,top,0,'probe').touched.length;
    const at=top.clone();at.y-=descend(moving,room,top).gap;
    const clash=hits(rest,room,at,at,0,'rest').touched.length;
    const test=below(at),supported=!rise&&!clash&&test.worst<=sole;
    attempts.push({brake:mark+j,rise,clash,supported,...test});
    if(supported)break;
  }
  return {first,attempts};
}
export function watcher(lab,test,world,diagnostic=null){
  const {item}=lab.routes.get(test.code),forms={},frames=[],contacts=[];
  let feet=0;
  function watch(q,things){
    if(!frames.length&&q.label!=='release')return;
    if(q.label==='again')return;
    const {id,at}=shape(lab,things,item,q,forms);
    if(q.label==='settled'){
      assert(frames.length);eq([id,at],[frames.at(-1).id,frames.at(-1).at]);return;
    }
    frames.push({id,at,step:q.step,label:q.label,broken:q.broken});
  }
  function sweep(a){
    const {mark,floor,flight,breaks}=a.row,model=frames[0].id;
    eq(frames.length,flight.length);eq(frames.at(-1).step,floor);
    const start=V(a.command.from),box=new Box3().expandByPoint(start);
    for(const f of frames)box.expandByPoint(f.at);
    const max=Math.max(...Object.values(forms).map(q=>Math.max(q.bounds.max.length(),q.bounds.min.length())));
    box.expandByScalar(max*2+sole);
    const room=world[item.room].filter(f=>box.intersectsBox(f.box));
    const others=diagnostic?.nearby?.(box);
    function check(id,p,v,j,part){
      const {touched,soles}=hits(forms[id],room,p,v,j,part);
      feet+=soles;contacts.push(...touched);
      if(others?.length)diagnostic.outside.push(...hits(forms[id],others,p,v,j,part).touched);
    }
    let prev=start;
    for(const [j,f] of frames.entries()){
      eq([f.step,f.broken,f.id],[mark+j,breaks&&f.step===floor,breaks&&f.step===floor?'shatter_broken':model]);
      const still=Math.hypot(f.at.x-prev.x,f.at.z-prev.z)<sole;
      check(model,prev,f.at,f.step,still?'fall':'travel');
      if(f.step===floor)check(f.id,f.at,f.at,f.step,f.broken?'pieces':'rest');
      prev=f.at;
    }
    const end=frames.at(-1);
    const formsSeen=Object.values(forms).map(q=>({id:q.id,faces:q.faces.length,
      bounds:[q.bounds.min.toArray(),q.bounds.max.toArray()],matrix:digest(q.basis)}));
    const closest=support(forms[end.id],end.at,world[item.room]);
    if(diagnostic){
      // Let the independent footprint test see the same *drawn* triangles
      // and transforms, never the outline or height in the candidate bake.
      diagnostic.footprint?.(forms[model],pieces(forms[end.id]),end.at,world[item.room]);
      if(diagnostic.mode==='--rest'&&test.code==='N26'&&test.method==='left')supportExamples(forms,frames);
      const which=diagnostic.mode==='--brake'?latestFloor:bearings;
      diagnostic.add(which(forms,frames,start,world[item.room],contacts,diagnostic.actual));
    }
    return {forms:formsSeen,feet,steps:frames.length,frames:digest(frames),closest,
      stages:[...new Set(contacts.map(c=>c.stage))],hits:contacts.length,proof:digest(contacts),
      witnesses:contacts.filter((c,j)=>!contacts.slice(0,j).some(o=>c.mesh===o.mesh&&c.stage===o.stage))};
  }
  return {watch,sweep};
}
