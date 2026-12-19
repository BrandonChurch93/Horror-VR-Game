// Lead 957. At one recorded eye, which *pixel centres* on the J7
// tell-tale are in front of the case door's opaque wood? Geometry check
// only: other occluders, glass, glare and visibility are tested in pixels.
import q from 'node:assert/strict';
import * as T from 'three';
import {digest} from './locker-night.mjs';

// In the compiled page. Read the matrices off the draw, not the nominal
// undo/redo angles in the room list. This function can be serialised.
export function sampleCase(full=false){
  const d=window.__court,g=window.__game,o=g.things(),scene=d.scene;
  const {set,colour}=o.tellLight.tells.find(t=>t.code==='J7');
  if(set!==colour)throw Error('tell not posted');
  const door=scene.getObjectByName('case_door@J7'),key=scene.getObjectByName('case_key@J7');
  if(!door.visible||!key.visible)throw Error('missing working pieces');
  const boxes=scene.getObjectByName('night things: boxes'),c=boxes.material.color.clone();
  const m=boxes.matrixWorld.clone(),marks=[];
  for(let i=0;i<boxes.count;i++){
    boxes.getColorAt(i,c);
    if('#'+c.getHexString()!==colour)continue;
    boxes.getMatrixAt(i,m);m.premultiply(boxes.matrixWorld);
    const [x,y,z]=m.elements.slice(12,15);
    if(Math.hypot(x-59.2,y-1.25,z-23.545)<1.5)marks.push([i,m.toArray()]);
  }
  if(![1,2].includes(marks.length)||!boxes.material.depthTest||!boxes.material.depthWrite||boxes.material.transparent)
    throw Error('warning geometry: '+JSON.stringify(marks));
  // Identify the key backing by its measured position, never its slot
  // in the batch. The hinge lens is allowed only as a separate instance.
  const backing=marks.filter(([,a])=>Math.abs(a[14]-23.545)<.00001);
  if(backing.length!==1)throw Error('missing or duplicate key backing');
  const [index,matrix]=backing[0],second=marks.find(([i])=>i!==index);
  const lens=second?{index:second[0],matrix:second[1],glow:boxes.geometry.attributes.glow.getX(second[0])}:null;
  if(lens){
    const posted=o.tellLight.lenses;
    if(posted?.length!==1||posted[0].code!=='J7'||posted[0].colour!==colour||posted[0].set!==set)
      throw Error('lens readback and backing disagree');
    lens.posted=posted[0];
  }
  const frame=door.children.filter(v=>v.isMesh&&v.visible&&
    v.material.depthWrite&&!v.material.transparent&&v.material.opacity===1&&v.userData.part!=='glass');
  const wood=frame.map(v=>{
    const p=v.geometry.attributes.position;
    const geom=full?{vertices:Array.from({length:p.count},(_,i)=>[p.getX(i),p.getY(i),p.getZ(i)]).flat(),
      indices:v.geometry.index?Array.from(v.geometry.index.array):null}:null;
    return {id:v.name,world:v.matrixWorld.toArray(),side:v.material.side,geom};
  });
  return {index,matrix,colour,glow:boxes.geometry.attributes.glow.getX(index),wood,...(lens?{lens}:{}),
    door:door.matrixWorld.toArray(),key:key.matrixWorld.toArray(),grips:o.grips.filter(t=>t.code==='J7'),
    light:[o.tellLight.code,o.tellLight.at,o.tellLight.strength,o.tellLight.reach,o.tellLight.hand]};
}

export function cast({world,projection,width,height},piece,geometry){
  const camera=new T.PerspectiveCamera();
  camera.matrixAutoUpdate=false;camera.matrix.fromArray(world);camera.updateMatrixWorld(true);
  camera.projectionMatrix.fromArray(projection);
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  function at(geo,m,side=T.FrontSide){
    const o=new T.Mesh(geo,new T.MeshBasicMaterial({side}));o.matrixAutoUpdate=false;
    o.matrix.fromArray(m);o.updateMatrixWorld(true);return o;
  }
  const mark=at(new T.BoxGeometry(),piece.matrix);
  const opaque=piece.wood.map(({id,side,world},i)=>{
    q.equal(geometry[i].id,id);const {vertices,indices}=geometry[i].geom;
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    if(indices)g.setIndex(indices);const mesh=at(g,world,side);mesh.name=id;return mesh;
  });
  q(opaque.length>0&&piece.glow===1);
  const a=mark.geometry.attributes.position,rect=new T.Box2();
  for(let i=0;i<a.count;i++){
    const v=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(mark.matrixWorld).project(camera);
    q(v.z>-1&&v.z<1);
    rect.expandByPoint(new T.Vector2((1+v.x)*width/2,(1-v.y)*height/2));
  }
  const ray=new T.Raycaster(),min=rect.min.floor(),max=rect.max.ceil(),hits=[],clear=[],blocked={};
  const bounds=[min.x,min.y,max.x,max.y];q(bounds.every(Number.isFinite));
  for(let y=Math.max(0,min.y);y<Math.min(height,max.y);y++){
    for(let x=Math.max(0,min.x);x<Math.min(width,max.x);x++){
      ray.setFromCamera(new T.Vector2(2*(x+.5)/width-1,1-2*(y+.5)/height),camera);
      const [target]=ray.intersectObject(mark,false);if(!target)continue;
      const [bar]=ray.intersectObjects(opaque,false);
      const first=bar&&bar.distance<target.distance?bar.object.name:null;
      if(first)blocked[first]=(blocked[first]??0)+1;else clear.push(y*width+x);
      hits.push([x,y,first]);
    }
  }
  const report={bounds,sampled:hits.length,blocked,clear:clear.length,digest:digest(hits)};
  for(const obj of [mark,...opaque]){obj.geometry.dispose();obj.material.dispose();}
  return {report,clear};
}
