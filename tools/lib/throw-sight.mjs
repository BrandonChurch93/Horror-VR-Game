// Same eye rays as the original N31 failure. Keep the original metal
// and plaster test intact. Include the wooden table in Paintings
// and use the Lobby's actual two opaque groups (it has no metal).
// This is not a test of contrast, recognition or audibility.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Vector3,Raycaster,FrontSide,Matrix4,Euler} from 'three';
import {sha,digest} from './locker-night.mjs';
import {distance,near} from './xr-shelter-stick.mjs';
import {pins} from './comfort-release.mjs';
import {plan} from './throw-room.mjs';
import {releaseLab} from './throw-contact.mjs';
import {drive} from './throw-controls.mjs';
import {tape} from './throw-rendered.mjs';

const eq=assert.deepEqual,rad=x=>x*Math.PI/180;
function eyes(h){
  const r=new Euler(rad(h.pitch),rad(h.yaw),rad(h.roll),'YXZ');
  return [-1,1].map(side=>new Vector3(side*h.eyesApart/2,0,0).applyEuler(r).add(new Vector3(h.x,h.y,h.z)));
}
function samples(lab,state,code,point){
  const {model:id,broken}=state,k=code+(broken?'/broken':'');
  const copies=lab.copies.children.filter(m=>m.userData.prop===id);
  const index=lab.props[id].place.findIndex(v=>v.code===k);assert(index>=0);
  const verts=new Map(),centres=[];
  for(const mesh of copies){
    const mat=new Matrix4(),g=mesh.geometry;mesh.getMatrixAt(index,mat);
    near(mat.determinant(),1,.000001);near(distance(state.point,point),0,.0001);
    near(distance(new Vector3().setFromMatrixPosition(mat).toArray(),state.point),0,.000006);
    mat.setPosition(...point.map(Math.fround));
    for(let j=0;j<g.index.count;j+=3){
      const c=new Vector3();
      for(let i=j;i<j+3;i++){
        const p=new Vector3().fromBufferAttribute(g.attributes.position,g.index.getX(i)).applyMatrix4(mat);
        verts.set(p.toArray().join(','),p);c.add(p);
      }
      centres.push(c.divideScalar(3));
    }
  }
  assert(verts.size&&centres.length);return [...verts.values(),...centres];
}
function clear(from,targets,meshes){
  const ray=new Raycaster();ray.near=.000001;
  let n=0;
  for(const to of targets){
    const d=to.clone().sub(from);
    ray.far=d.length()-.000001;ray.set(from,d.normalize());
    if(!ray.intersectObjects(meshes,false).length)n++;
  }
  return n;
}
export async function inspectVisit(lab,report,base,id,mutate=false){
  const room=plan(lab,report,id),{a,control:c,test}=room;
  room.solid=pins(lab.identity.game).solid;
  const row={key:c.id,active:c.active,height:a.row.height,event:c.event,arc:{steps:c.air}};
  const {result,s,pixels}=await tape(lab,base,id,a,row,mutate,room);
  const site=lab.m.pkg.site,{file,sha256}=JSON.parse(site.read('data/rooms.json'))[id];
  eq(s.requests.filter(q=>q.key===file).map(q=>q.hash),[sha256]);
  const b=site.read('public/'+file);eq(sha(b),sha256);assert(b.equals(site.read('dist/'+file)));
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
  scene.updateMatrixWorld(true);
  const surfaces=id==='paintings'?['metal','plaster','wood']:
    id==='lobby'?['plaster','wood']:['metal','plaster'];
  const walls=surfaces.map(surface=>{
    const q=scene.getObjectByName(id+'_'+surface);assert(q?.visible&&q.isMesh&&q.geometry.index,id+'_'+surface);
    q.material.side=FrontSide;return q;
  });
  const sight=[];
  const replay=drive(lab,test,null,state=>{
    const view=s.views.find(q=>q.step===state.step);
    if(!view||state.step<c.mark||state.step>c.floor)return;
    const point=s.trace.find(q=>q.step===state.step).point;
    const targets=samples(lab,state,test.code,point);
    const free=eyes(view.head).map(from=>clear(from,targets,walls));
    sight.push({label:view.label,step:view.step,n:targets.length,free});
  },c.air);
  eq(digest(replay),c.active);assert(sight.length>=4);
  eq(sight[0].label,'release');eq(sight.at(-1).label,'floor');
  return {s,pixels,verified:{result,sight,room:sha256,game:lab.identity.game,report:sha(read(report))}};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,report,base,id,out,mode,...extra]=process.argv.slice(2);
  assert(out&&!extra.length&&['--make','--read','--test'].includes(mode));
  const lab=await releaseLab(dir);
  try{
    const {verified}=await inspectVisit(lab,report,base,id,true);
    const data=JSON.stringify(verified)+'\n';
    console.log(data);
    if(mode==='--make')write(out,data,{flag:'wx'});
    if(mode!=='--test'){
      eq(read(out,'utf8'),data);
      console.log('Room verification SHA-256',sha(read(out)));
    }
  }finally{await lab.close();}
}
