// Lead 944. Test the same centre line in every room with a throwable.
// "Open" is a name for a grid result. It need not describe the drawn room.
// This is not a swept-volume test, and it doesn't include switchable props,
// transparent cases, other rooms or the size of any individual fragment.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {Vector3,Raycaster,FrontSide,Triangle,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha,digest} from './locker-night.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {matrix} from './throw-rendered.mjs';
import {cases,key} from './throw-check.mjs';
import {blocked,add,codes} from './throw-line.mjs';

const [dir,path,office,out,mode,...other]=process.argv.slice(2);
assert(dir&&path&&office&&out&&!other.length&&['--test','--make','--read','--strict'].includes(mode));
const eq=assert.deepEqual,V=q=>new Vector3(...q);
const skins=['plaster','wood','metal','wall','trim','iron','dark'];
const eps=1e-6;
const lab=await setup(dir);
try{
  const {m,routes}=lab,{site}=m.pkg;
  const rooms=JSON.parse(site.read('data/rooms.json')),record=matrix(lab,path);
  const meshes={},sources={},routesRead=[],cast=new Raycaster();
  const routeBox=new Box3(),segmentBox=new Box3();
  const origin=JSON.parse(read(office));
  for(const code of codes){
    const {room}=routes.get(code).item;
    const {sha256,file}=rooms[room],f=site.read('public/'+file);
    eq(sha(f),sha256);eq(f,site.read('dist/'+file));
    if(room==='office')eq(sha256,origin.room);
    const data=f.buffer.slice(f.byteOffset,f.byteOffset+f.byteLength);
    const {scene}=await new GLTFLoader().parseAsync(data,'');
    scene.updateMatrixWorld(true);
    const solid=meshes[room]=[];
    scene.traverse(q=>{
      if(!q.isMesh||!skins.some(s=>q.name===room+'_'+s))return;
      assert(q.geometry.index&&q.visible);
      q.material.side=FrontSide;
      q.geometry.computeBoundingBox();
      q.userData.box=q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld);
      solid.push(q);
    });
    assert(solid.length&&solid.some(q=>q.name===room+'_plaster'),room);
    sources[room]={file,sha256,parts:solid.map(q=>[q.name,q.geometry.index.count/3])};
  }
  // Restrict each probe to the actual distance travelled. Keep a normal
  // and barycentric witness in world coordinates, not just a GLB face ID.
  function probe(a,b,parts){
    const d=b.clone().sub(a),length=d.length();
    if(length<=2*eps)return [];
    cast.set(a,d.normalize());cast.near=eps;cast.far=length-eps;
    segmentBox.setFromPoints([a,b]);
    const group=parts.filter(t=>segmentBox.intersectsBox(t.userData.box));
    const raw=cast.intersectObjects(group,false);
    return raw.map(h=>{
      const {object:q,faceIndex,point}=h,{index,attributes}=q.geometry;
      const tri=new Triangle(...[0,1,2].map(i=>new Vector3()
        .fromBufferAttribute(attributes.position,index.getX(3*faceIndex+i)).applyMatrix4(q.matrixWorld)));
      const normal=tri.getNormal(new Vector3()),w=tri.getBarycoord(point,new Vector3());
      const front=normal.dot(a.clone().sub(tri.a)),back=normal.dot(tri.a.clone().sub(b));
      assert(front>0&&back>0&&w&&Math.min(...w.toArray())>=-eps);
      const fraction=front/(front+back);
      near(fraction,h.distance/length,eps);
      near(distance(a.clone().lerp(b,fraction).toArray(),point.toArray()),0,eps);
      cast.far=h.distance*.99;
      assert(!cast.intersectObject(q,false).some(s=>s.faceIndex===faceIndex));
      // Axis-aligned faces may have -0 components. Use JSON's sign for
      // zero without rounding the intersection, weights or distances.
      return {mesh:q.name,face:faceIndex,point:point.toArray(),fraction,
        normal:normal.toArray().map(n=>Object.is(n,-0)?0:n),weights:w.toArray(),through:back};
    });
  }
  for(const t of cases){
    const {code,method,kind}=t,id=key(t),r=record.records.find(x=>x.row.key===id).row;
    const {item:{room}}=routes.get(code),run=drive(lab,{...t,quiet:false});
    eq(digest(run),r.active);
    const {mark,floor,height,flight}=run.row,stop=r.arc.stop===null?null:mark+r.arc.stop-1;
    eq([floor,flight.length,!!stop],[mark+r.arc.steps-1,r.arc.steps,kind==='wall']);
    const centres=[r.arc.release,...flight].map(q=>{
      assert(!blocked(m,q));return V(add(q,[0,height/2,0]));
    });
    routeBox.setFromPoints(centres);
    const parts=meshes[room].filter(q=>routeBox.intersectsBox(q.userData.box)),hits=[];
    for(let j=1;j<centres.length;j++){
      const step=mark+j-1;
      for(const h of probe(centres[j-1],centres[j],parts)){
        hits.push({step,part:stop===null?'no grid stop':step<stop?'before stop':'fall after stop',...h});
      }
    }
    const report={id,code,method,kind,room,mark,floor,stop,path:digest(centres.map(q=>q.toArray())),hits};
    if(method==='right'){
      const left=routesRead.find(q=>q.code===code&&q.method==='left'&&q.kind===kind);
      eq([report.path,report.hits],[left.path,left.hits]);
    }
    if(code==='N31'&&kind==='wall'&&method!=='mouse'){
      eq([mark,stop,floor],[origin.mark,origin.stop,origin.floor]);
      const block=hits.filter(h=>h.step<stop&&['office_metal','office_plaster'].includes(h.mesh));
      eq(block.length,origin.crossings.length);
      for(const [i,h] of block.entries()){
        const p=origin.crossings[i];
        eq([h.mesh,h.step,h.face],[p.mesh,p.step,p.face]);near(distance(h.point,p.point),0,.0001);
      }
    }
    if(hits.length)console.log(id,room,'grid',stop,'hits',hits.map(h=>h.mesh+':'+h.face+'@'+h.step).join(' '));
    routesRead.push(report);
  }
  const report={matrix:sha(read(path)),office:sha(read(office)),skins,sources,routes:routesRead};
  const bucket=list=>({
    tested:list.length,crossed:list.filter(x=>x.hits.length).length,
    before:list.filter(x=>x.hits.some(h=>h.part==='before stop')).length,
    falling:list.filter(x=>x.hits.some(h=>h.part==='fall after stop')).length,
    items:codes.filter(code=>list.some(x=>x.code===code&&x.hits.length))
  });
  report.summary=Object.fromEntries(['all','open','wall','drop'].map(k=>[k,
    bucket(routesRead.filter(x=>k==='all'||k===x.kind))]));
  eq(Object.keys(sources).length,codes.length);eq(routesRead.length,72);
  console.log('Static room sweeps',JSON.stringify(report.summary));
  if(mode==='--make')write(out,JSON.stringify(report)+'\n',{flag:'wx'});
  if(mode!=='--test'){
    eq(JSON.parse(read(out)),report);
    console.log('Sweep SHA-256',sha(read(out)));
  }
  if(report.summary.all.crossed){
    console.log('FAIL: the centre of a throwable crossed a static room surface. Other paths are not certified clear.');
    if(mode==='--strict')process.exitCode=2;
  }
}finally{await lab.close();}
