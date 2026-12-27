// R783. Measure drawn vertices, including the caster tread. No dummy
// plane, substitute desk or change to the player's collision shape.
// node tools/lib/swivel-clearance.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {sha,hash,map,nav,hz,rules} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {triangles} from './pass-room.mjs';
import {chair,pose,when,duration,radius,sides,stroke,slot} from './swivel-object.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const pitch=2*Math.PI/sides,step=2*radius*Math.sin(pitch/2),yaw=47*Math.PI/180;
const close=(a,b,t=1e-7)=>assert(Math.abs(a-b)<t,a+' vs '+b);
export const mm=x=>Math.round(1e6*x)/1e3;
const extent=b=>[b.min,b.max].map(v=>v.toArray().map(mm));
const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const bits=attr=>sha(Buffer.from(attr.array.buffer,attr.array.byteOffset,attr.array.byteLength));
export function shape(mesh){
  const g=mesh.geometry,{position:p,normal:n,color:c}=g.attributes,ix=g.index;
  const v=V(),norm=V(),tri=new T.Triangle(),buf=[p,n,c,ix];
  for(const a of buf)assert(a.array.every(Number.isFinite));
  eq([n.count,c.count],[p.count,p.count]);
  let start=0,first=0,area=Infinity,dot=Infinity;
  for(const r of mesh.userData.parts){
    eq([r.start,r.first,r.count%3],[start,first,0]);
    const rgb=new T.Color(r.tint).toArray().map(Math.fround);
    for(let j=start;j<r.end;j++){
      close(v.fromBufferAttribute(n,j).length(),1,2e-7);
      assert(c.getX(j)===rgb[0]&&c.getY(j)===rgb[1]&&c.getZ(j)===rgb[2]);
    }
    for(let t=first;t<first+r.count;t+=3){
      const ids=[ix.getX(t),ix.getX(t+1),ix.getX(t+2)];
      for(const j of ids)assert(j>=start&&j<r.end);
      tri.a.fromBufferAttribute(p,ids[0]);tri.b.fromBufferAttribute(p,ids[1]);tri.c.fromBufferAttribute(p,ids[2]);
      area=Math.min(area,tri.getArea());tri.getNormal(norm);
      for(const j of ids)dot=Math.min(dot,norm.dot(v.fromBufferAttribute(n,j)));
    }
    first+=r.count;start=r.end;
  }
  eq([start,first],[p.count,ix.count]);assert(area>1e-11&&dot>.1);
  return {vertices:start,faces:first/3,parts:mesh.userData.parts.length,area,dot,box:extent(g.boundingBox),
    buffers:buf.map(bits),pieces:hash(mesh.userData.parts)};
}

// For each saddle vertex, z(t) = z cos(t) - x sin(t). Bound it over
// the entire turn by the endpoints and any interior positive maximum.
// The base only rolls north. Its wheel axles translate by at most
// eight chord lengths. The star and the saddle share the axle lift.
function sweep(model,home){
  const {root,upper,feet,wheels}=model;
  eq(root.children.length,7);eq(wheels.length,5);
  pose(model,home,0);
  let back=-Infinity,reach=0,top=0,touch=null;
  const from=home.rot-2*Math.PI,to=from+yaw;
  for(const m of [upper,feet]){
    const p=m.geometry.attributes.position;
    for(const row of m.userData.parts)for(let j=row.start;j<row.end;j++){
      const x=p.getX(j),z=p.getZ(j),r=Math.hypot(x,z),on=Math.atan2(-x,z);
      const value=t=>z*Math.cos(t)-x*Math.sin(t);
      const bound=m===feet?z:Math.max(value(from),value(to),on>=from&&on<=to?r:-Infinity);
      if(bound>back){back=bound;touch={piece:row.piece,x:mm(x*Math.cos(from)+z*Math.sin(from)),y:mm(p.getY(j))};}
      reach=Math.max(reach,r);top=Math.max(top,p.getY(j));
      assert(p.getY(j)+radius*(Math.cos(pitch/2)-1)>0);
    }
  }
  eq(touch.piece,'rib');close(back,.409);assert(Math.abs(touch.x)<rules.hand.body*1000);
  for(const w of wheels){
    assert(w.geometry===wheels[0].geometry);close(w.position.y,radius);
    const p=w.geometry.attributes.position;
    for(let j=0;j<p.count;j++){
      const r=Math.hypot(p.getY(j),p.getZ(j));
      assert(r<=radius+1e-8&&w.position.z+r<back&&radius+r<top);
      assert(Math.hypot(w.position.x+p.getX(j),Math.abs(w.position.z)+r)<reach);
      if(Math.abs(p.getX(j))>.0149)assert(Math.abs(p.getX(j))<.017);
    }
  }
  const bounds=new T.Box3(V(home.x-reach,0,home.z-reach-stroke*step),
    V(home.x+reach,top,home.z+back)).expandByScalar(1e-7);
  const path=[],v=V(),box=new T.Box3(),tire=wheels[0].geometry.attributes.position;
  let contacts=0,worst=0;
  function check(age){
    const q=pose(model,home,age),{turn,roll,support,distance}=q;
    assert(turn>=0&&turn<=yaw+1e-12&&roll>=0&&roll<=pitch*stroke+1e-12);
    assert(distance>=0&&distance<=stroke*step+1e-12);
    const b=box.makeEmpty().setFromObject(root,true);
    assert(bounds.containsBox(b));close(b.min.y,0);
    for(const w of wheels){
      // Verify the material point that pivots on the floor. Not just
      // a minimum y: a slipping tyre also satisfies that weaker test.
      const a=support*pitch,cy=-radius*Math.cos(a),cz=-radius*Math.sin(a);
      let found=false;
      for(let j=0;j<tire.count;j++){
        if(Math.abs(tire.getY(j)-cy)>1e-8||Math.abs(tire.getZ(j)-cz)>1e-8)continue;
        v.fromBufferAttribute(tire,j).applyMatrix4(w.matrixWorld);
        const error=Math.hypot(v.y,v.z-(home.z+w.position.z-support*step));
        assert(error<1e-8);worst=Math.max(error,worst);found=true;
      }
      assert(found);contacts++;
    }
    return [q,extent(b),hash(root.children.map(m=>m.matrixWorld.elements))];
  }
  for(let k=0;k<=duration*4;k++)path.push(check(k/4));
  for(const age of [0,19,27.5,99,75.25,1,120,103,441,0])eq(check(age),path[Math.min(age,duration)*4]);
  eq(path[0],path.at(-1));eq(path[0],check(-1));
  const crest=check(.46*hz),stop=check(.32*hz);
  close(crest[0].turn,yaw);close(stop[0].distance,stroke*step);
  const q={b:{steps:31},session:{story:[{t:.25,what:'N29',type:'bump'}]}};
  eq(when(q),null);q.session.story.push({t:.5,what:'N30',type:'bump'});eq(when(q,.5),.5);
  q.b.steps+=7*hz;q.session.story.push({t:7.5,what:'N30',type:'bump'});eq(when(q),0);
  q.session.story=[];eq(when(q),null);eq(check(when(q)??0),path[0]);
  const arc={bound:extent(bounds),back:mm(back),touch,travel:mm(stroke*step),atRest:path[0][1],
    mostTurn:crest[1],mostRoll:stop[1],poses:path.length,contacts,worst,path:hash(path)};
  return {bounds,arc};
}

// Require two complete, adjoining rectangles in the actual exported
// office floor. The line where they meet runs under the caster path.
function rectangle(tiles){
  eq(tiles.length,2);
  const panel=new T.Box3(),counts=new Map(),diag=[];
  for(const f of tiles){
    close(f.t.getNormal(V()).y,1);
    for(const p of [f.t.a,f.t.b,f.t.c]){
      panel.expandByPoint(p);const k=p.toArray().join();counts.set(k,(counts.get(k)??0)+1);
    }
  }
  eq(counts.size,4);
  for(const x of [panel.min.x,panel.max.x])for(const z of [panel.min.z,panel.max.z]){
    const n=counts.get([x,0,z].join());assert(n===1||n===2);if(n===2)diag.push(V(x,0,z));
  }
  eq(diag.length,2);close(diag[0].distanceTo(diag[1]),panel.getSize(V()).length());
  close(tiles[0].t.getArea()+tiles[1].t.getArea(),panel.getSize(V()).x*panel.getSize(V()).z);
  return panel;
}
export function room(pool,model){
  const home=pool.api.copyAt('N30').home;
  eq(pool.clatter.place[slot],{code:'N30',room:'office',rot:330,x:23,y:0,z:36.55});
  eq([pool.old.length,pool.old[0].count,pool.old[0].geometry.index.count],[1,10,600]);
  eq([home.x,home.y,home.z,home.swing],[23,0,36.55,0]);close(home.rot,330*Math.PI/180);
  const shapes=[model.upper,model.feet,model.wheels[0]].map(shape);
  eq(shapes.map(s=>[s.vertices,s.faces,s.parts]),[[11444,8152,122],[7240,3104,51],[972,624,9]]);
  const {bounds,arc}=sweep(model,home),tiles=[],solid={};
  const floor=pool.room.group.getObjectByName('office_floor');assert(floor&&floor!==pool.floor);
  pool.room.group.updateMatrixWorld(true);
  pool.room.group.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('office_'))return;
    assert(m.visible);
    for(const f of triangles(m,m.matrixWorld,m.name)){
      if(m===floor){
        eq([f.box.min.y,f.box.max.y],[0,0]);
        if(f.box.intersectsBox(bounds))tiles.push(f);
      }else{
        const r=solid[m.name]??={count:0,min:Infinity};
        r.count++;r.min=Math.min(r.min,gap(bounds,f.box));
      }
    }
  });
  const groups=new Map();
  for(const f of tiles){
    const k=f.box.min.z;
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(f);
  }
  const [a,b]=[...groups.keys()].sort((x,y)=>x-y).map(k=>rectangle(groups.get(k)));
  eq(groups.size,2);eq([a.min.x,a.max.x,a.max.z],[b.min.x,b.max.x,b.min.z]);
  const panel=a.clone().union(b);
  const edge=Math.min(bounds.min.x-panel.min.x,panel.max.x-bounds.max.x,bounds.min.z-panel.min.z,panel.max.z-bounds.max.z);
  assert(edge>0);assert(solid.office_wood&&solid.office_metal&&solid.office_case&&solid.office_plaster);
  for(const f of Object.values(solid)){assert(f.min>0);f.min=mm(f.min);}
  const desk=map.furn.find(d=>d.id==='desk'&&d.room==='office');
  const furniture=new T.Box3(V(desk.x0,0,desk.y0),V(desk.x1,desk.h,desk.y1));
  const wood=mm(gap(bounds,furniture));assert(wood>0);
  const proof={shapes,arc,panels:[extent(a),extent(b)],edge:mm(edge),solid,desk:wood,assets:hash(pool.assets)};
  return {home,bounds,proof,floor};
}

// Every sweep of the 80 mm player square, not just the rule ticks.
// The static extent is conservative even while the chair rolls away.
export function lane({bounds,proof:{arc}}){
  const R=rules.hand.body,S=nav.noise[29],cross=[],touch=[];
  eq([S.code,R],['N30',.04]);
  let x=map.start.x,z=map.start.y,tick=0,minimum=Infinity,nearest=Infinity,at=null;
  function each({b,body}){
    const {steps:k,x:u,z:v}=b,o=body.makers[29];eq(k,++tick);
    const dz=Math.min(v,z)-R-bounds.max.z;
    assert(dz>=-1.1e-7,'crossed chair on step '+k);
    const dx=Math.max(0,Math.min(x,u)-R-bounds.max.x,bounds.min.x-Math.max(x,u)-R);
    minimum=Math.min(minimum,Math.hypot(dx,Math.max(0,dz)));
    const d=Math.hypot(u-S.x,v-S.y);
    if(d<nearest){nearest=d;at=k;}
    if(d<=o.knock)cross.push(k);
    if(Math.abs(v-S.y-arc.back/1000-R)<1e-7&&Math.abs(u-S.x-arc.touch.x/1000)<R)touch.push(k);
    x=u;z=v;
  }
  return {each,report:()=>({steps:tick,gap:mm(minimum),nearest:mm(nearest),at,inside:cross,touch})};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {proof}=room(await prepare('N29',true),chair());console.log('Chair',hash(proof),JSON.stringify(proof));
}
