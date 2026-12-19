// Lead 944. Does a known clear grid sample lie inside the room the player
// actually sees? Measure the compiled office throw against the shipped GLBs.
// Sampled lines of sight are not an occlusion query or a pixel count.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {FrontSide,Matrix4,Vector3,Raycaster,Euler} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {near,distance} from './xr-shelter-stick.mjs';
import {digest,sha} from './locker-night.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {blocked,add} from './throw-line.mjs';
import {recorded,matrix} from './throw-rendered.mjs';

const [dir,path,base,file,mode,...more]=process.argv.slice(2);
assert(dir&&path&&base&&file&&!more.length&&['--test','--make','--read','--strict'].includes(mode));
const eq=assert.deepEqual,V=a=>new Vector3(...a),rad=x=>x*Math.PI/180;
const pair=a=>[Math.min(...a),Math.max(...a)];
const lab=await setup(dir);
try{
  const {m,props,copies,api}=lab,{site}=m.pkg,{map,nav,sight}=m.data;
  const {s,result}=await recorded(lab,matrix(lab,path),base,'office');
  const {mark,floor,arc,code}=result,stop=mark+arc.stop-1;
  const {office}=JSON.parse(site.read('data/rooms.json'));
  const b=site.read('public/'+office.file);
  eq(b,site.read('dist/'+office.file));eq(sha(b),office.sha256);
  assert(s.requests.some(q=>q.key===office.file&&q.hash===sha(b)));
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const locker=map.furn.find(q=>q.id==='office_lockers');
  const end=map.rooms.find(q=>q.id==='office').rects[0][3]-map.wall;
  eq([locker.room,locker.y1],['office',end]);
  const walls=['metal','plaster'].map(k=>{
    const t=scene.getObjectByName('office_'+k);
    assert(t.isMesh&&t.geometry.index);t.material.side=FrontSide;return t;
  });
  const ray=new Raycaster(),dirs=new Vector3();
  function hit(start,target,meshes=walls){
    const a=V(start),d=dirs.subVectors(V(target),a);
    ray.near=.000001;ray.far=d.length()-.000001;
    ray.set(a,d.normalize());
    return ray.intersectObjects(meshes,false);
  }
  const lookup=(f,l)=>f.find(q=>q.label===l);
  // Read the world transforms from the live instances at each step of the
  // matching source run. Substitute only the measured browser translation.
  const frames=new Map();
  const replay=drive(lab,s.test,null,t=>{
    if(t.step<mark||t.step>floor)return;
    const name=t.broken?code+'/broken':code,kind=t.model;
    const f=s.trace.find(q=>q.step===t.step);
    near(distance(t.point,f.point),0,.0001);
    const item=api.copyAt(name),index=props[kind].place.findIndex(v=>v.code===name);
    assert(item.shown&&index>=0);eq([item.kind,item.at],[kind,t.point]);
    const a=copies.children.filter(t=>t.userData.prop===kind);
    eq(a.length,1);const mesh=a[0],mat=new Matrix4();
    mesh.getMatrixAt(index,mat);near(mat.determinant(),1,.000001);
    near(distance(new Vector3().setFromMatrixPosition(mat).toArray(),t.point),0,.000006);
    mat.setPosition(...f.point.map(Math.fround));
    frames.set(f.step,{f,geometry:mesh.geometry,mat});
  });
  eq(digest(replay),s.plan);eq(frames.size,arc.steps);
  const cell=p=>{
    const x=Math.floor(p[0]/nav.res),z=Math.floor(p[2]/nav.res);
    return {x,z,value:sight[z*nav.NX+x]};
  };
  const trajectory=[],crossings=[];
  let prev=lookup(s.trace,'release').thrown.foot;
  const centre=q=>add(q,[0,props.shatter.box[1][1]/2,0]);
  for(const {f} of frames.values()){
    assert(!blocked(m,f.point));
    if(f.step<stop){
      const a=centre(prev),c=centre(f.point);
      for(const h of hit(a,c)){
        const point=h.point.toArray(),mesh=h.object.name;
        const tip=h.point.clone().lerp(V(a),.1).toArray();
        // Truncating a segment just short must lose that triangle.
        assert(!hit(a,tip).some(q=>q.object===h.object&&q.faceIndex===h.faceIndex));
        crossings.push({step:f.step,mesh,face:h.faceIndex,point,cell:cell(f.point),foot:f.point});
      }
    }
    trajectory.push([f.step,f.point,cell(f.point)]);prev=f.point;
  }
  const edge=lookup(s.trace,'edge'),land=lookup(s.trace,'floor');
  const next=arc.hit;
  eq([edge.step,land.step,edge.air,land.air,blocked(m,next)],[stop-1,floor,true,false,true]);
  eq([edge.point[0],edge.point[2]],[land.point[0],land.point[2]]);
  function eyes(h){
    const r=new Euler(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ');
    const pair=[-1,1].map(side=>new Vector3(side*h.eyesApart/2,0,0).applyEuler(r)
      .add(new Vector3(h.x,h.y,h.z)).toArray());
    near(distance(...pair),h.eyesApart);return pair;
  }
  function points({geometry:g,mat}){
    const pts=new Map(),centroids=[];
    for(let j=0;j<g.index.count;j+=3){
      const mid=new Vector3();
      for(let i=j;i<j+3;i++){
        const p=new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(i)).applyMatrix4(mat);
        pts.set(p.toArray().join(','),p.toArray());mid.add(p);
      }
      centroids.push(mid.multiplyScalar(1/3).toArray());
    }
    assert(pts.size&&centroids.length);
    return {verts:[...pts.values()],centroids};
  }
  function seen(eye,verts,centroids){
    const samples=verts.concat(centroids);
    const counts={locker:0,otherMetal:0,plaster:0,unblocked:0};
    const margin=[],clear=[];
    for(const [i,p] of samples.entries()){
      const h=hit(eye,p)[0];
      if(!h){counts.unblocked++;clear.push(i);continue;}
      const {x,y,z}=h.point;
      const side=Math.abs(x-locker.x1)<.00001&&z>=locker.y0-.00001&&z<=locker.y1+.00001&&y>=0&&y<=locker.h;
      const what=h.object===walls[1]?'plaster':side?'locker':'otherMetal';
      counts[what]++;margin.push(distance(eye,p)-h.distance);
    }
    eq(Object.values(counts).reduce((u,v)=>u+v),samples.length);
    const clearVertices=clear.filter(i=>i<verts.length).length;
    const clearCentroids=clear.length-clearVertices;
    eq(clearVertices+clearCentroids,counts.unblocked);
    return {...counts,clearVertices,clearCentroids,margin:margin.length?pair(margin):null};
  }
  const views=s.views.filter(q=>q.step>=mark).map(q=>{
    const {verts,centroids}=points(frames.get(q.step));
    const depth=verts.map(p=>p[2]-end),lateral=verts.map(p=>p[0]-locker.x1);
    return {label:q.label,step:q.step,vertices:verts.length,faces:centroids.length,
      wallDepth:pair(depth),east:pair(lateral),pastWall:depth.filter(v=>v>0).length,
      eyes:eyes(q.head).map(p=>seen(p,verts,centroids))};
  });
  const report={room:sha(b),receipt:result.receipt,code,mark,stop,floor,crossings,locker,end,
    path:digest(trajectory),last:edge.point,cell:cell(edge.point),blocked:cell(next),wallDepth:edge.point[2]-end,views};
  console.log(JSON.stringify(report));
  eq(views.map(v=>v.label),['release','edge','blocked','floor']);
  const [metal,plaster]=crossings;
  eq(crossings.map(q=>q.mesh),['office_metal','office_plaster']);
  eq([code,mark,metal.step,plaster.step,stop,floor],['N31',309,323,324,325,347]);
  eq([metal.face,plaster.face],[1034,51]);
  eq([report.cell,report.blocked],[{x:219,z:398,value:0},{x:218,z:399,value:1}]);
  near(report.wallDepth,.025144,.000001);
  near(metal.point[0],locker.x1,.00001);near(plaster.point[2],end,.00001);
  assert(metal.point[2]>locker.y0&&metal.point[2]<locker.y1&&metal.point[1]<locker.h);
  assert(metal.step<=plaster.step&&plaster.step<stop&&report.wallDepth>0);
  eq(metal.cell.value,0);eq(plaster.cell.value,0);
  assert(views[0].eyes.every(q=>q.unblocked===views[0].vertices+views[0].faces));
  for(const v of views.slice(1)){
    assert(v.wallDepth[0]<0&&v.wallDepth[1]>0);
    assert(v.eyes.every(q=>q.locker>0&&q.plaster>0&&q.otherMetal===0&&q.margin[0]>0));
  }
  // Pin the failing run, including the gaps: neither "all the pieces
  // vanished" nor "the break is visible" follows from two room meshes.
  eq(views.map(v=>[v.vertices,v.faces,v.pastWall,...v.eyes.map(q=>q.unblocked)]),[
    [226,480,0,706,706],[226,480,139,0,0],[226,480,139,0,0],[146,288,85,12,12]
  ]);
  assert(views.slice(1,3).every(v=>v.east[1]<0));
  assert(views[3].east[1]>0);
  if(mode==='--make')write(file,JSON.stringify(report)+'\n',{flag:'wx'});
  if(mode!=='--test'){
    eq(JSON.parse(read(file)),report);console.log('Geometry SHA-256',sha(read(file)));
  }
  console.log('FAIL N31: two solid surfaces crossed before the grid refused travel. Ray samples, not a visibility pass.');
  if(mode==='--strict')process.exitCode=2;
}finally{await lab.close();}
