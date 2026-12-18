// Independent spatial checks on the poses recorded in the browser.
// Never infer light from a line to the roof. First measure a light's
// contribution to the rendered image, then ask where the pixel lies.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Box3,DoubleSide,Matrix4,PerspectiveCamera,Raycaster,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {sha} from './statue-light-pixels.mjs';

export async function roof(){
  const json=p=>JSON.parse(read(p));
  const map=json('data/map.json'),rules=json('config/rules.json'),show=json('config/showcase.json');
  const moon=show.look.moon,dir=new Vector3(...moon.dir).negate().normalize();
  const bytes=read('public/rooms/sculpture.glb');
  assert.equal(sha(bytes),json('data/rooms.json').sculpture.sha256);
  const court=(await new GLTFLoader().parseAsync(
    bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')).scene;
  court.updateMatrixWorld(true);
  court.traverse(o=>{if(o.isMesh)o.material.side=DoubleSide;});
  const loose=[];
  for(const catalog of ['data/statues.json','data/props.json']){
    for(const [name,model] of Object.entries(json(catalog)))for(const p of model.place??[]){
      if(p.room!=='sculpture')continue;
      const m=new Matrix4().makeRotationY((p.rot??0)*Math.PI/180).setPosition(p.x,p.y??0,p.z);
      const bounds=new Box3(...model.box.map(v=>new Vector3(...v))).applyMatrix4(m).expandByScalar(.005);
      assert(!bounds.isEmpty());loose.push({name,bounds});
    }
  }
  const trace=(origin,direction=dir,far=Infinity)=>{
    const rc=new Raycaster(origin,direction,0,far),temp=new Vector3();
    const hits=rc.intersectObject(court,true).map(h=>h.object.name);
    const near=loose.filter(({bounds:b})=>b.containsPoint(origin)||
      (rc.ray.intersectBox(b,temp) && origin.distanceTo(temp)<=far)).map(a=>a.name);
    return {hits,near,clear:!near.length && hits.join(',')==='sculpture_glass,sculpture_sky'};
  };
  const glass=trace(new Vector3(9.6,2.8,35.4)),solid=trace(new Vector3(7,2.8,35));
  assert(glass.clear && !solid.clear && solid.hits[0]==='sculpture_ceiling');
  assert.equal(loose.length,12);
  const rig=buildCreatures(map,rules).rigs[0],root=rig.root;
  const mesh=root.getObjectByName('the Statue, one mesh'),camera=new PerspectiveCamera(),ray=new Raycaster();
  // The offline occlusion test has to check backs as well as fronts.
  mesh.material.side=DoubleSide;
  const {part,skinIndex,position}=mesh.geometry.attributes;
  const bone=i=>mesh.skeleton.bones[skinIndex.getX(i)].name;
  const verify=(pose,w,h)=>{
    // Reconstruct the displayed skin in memory, not in the running game.
    root.position.fromArray(pose.drawn);root.rotation.set(0,pose.yaw,0);
    assert.equal(pose.joints.length,mesh.skeleton.bones.length);
    mesh.skeleton.bones.forEach((j,i)=>j.quaternion.fromArray(pose.joints[i]));
    root.updateMatrixWorld(true);
    mesh.computeBoundingSphere();
    camera.matrixWorld.fromArray(pose.camera);
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camera.projectionMatrix.fromArray(pose.view);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const bounds={},v=new Vector3(),top=new Vector3();
    let best=-Infinity,at;
    for(let i=0;i<position.count;i++){
      mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld);
      const a=v.dot(dir);
      if(a>best){best=a;at=i;top.copy(v);}
      v.project(camera);
      const b=bounds[bone(i)]??=[w,h,0,0],x=(1+v.x)*w/2,y=(1-v.y)*h/2;
      b[0]=Math.min(b[0],Math.floor(x)-2);b[1]=Math.min(b[1],Math.floor(y)-2);
      b[2]=Math.max(b[2],Math.ceil(x)+2);b[3]=Math.max(b[3],Math.ceil(y)+2);
    }
    assert.deepEqual(bounds,pose.bounds);
    assert.equal(at,pose.top.i);assert.equal(bone(at),'head');assert.equal(part.getW(at),0);
    assert(top.distanceTo(new Vector3(...pose.top.world))<1e-8);
    return trace(top);
  };
  // A witness, not a coverage estimate. Take only an interior texel with
  // a positive response on at least one channel at *all nine pixels*.
  // Prefer the strongest centre. Reject overlapping head bounds and
  // near-edge samples of the skin. Check both rays against the exact room
  // and every placed bound; also reject self-intersection toward the moon.
  function witness(pose,normal,muted,w,h){
    const positive=i=>Math.max(normal[i]-muted[i],normal[i+1]-muted[i+1],normal[i+2]-muted[i+2]);
    const choices=[];
    const [l,t,r,b]=pose.bounds.head;
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
      if(l-1<=x && x<=r && t-1<=y && y<=b)continue;
      const i=3*(w*y+x),gain=positive(i);
      if(gain<=0)continue;
      let floor=gain;
      for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)floor=Math.min(floor,positive(i+3*(j*w+k)));
      if(floor>0)choices.push({x,y,i,gain,floor});
    }
    choices.sort((a,b)=>b.gain-a.gain||b.floor-a.floor);
    const centre=(x,y)=>{
      ray.setFromCamera({x:2*(x+.5)/w-1,y:1-2*(y+.5)/h},camera);
      return ray.intersectObject(mesh,false)[0];
    };
    for(const {x,y,i,gain,floor} of choices){
      const hit=centre(x,y);
      if(!hit||part.getW(hit.face.a)!==1)continue;
      const piece=bone(hit.face.a),p=hit.point.clone();
      const sight=trace(ray.ray.origin,ray.ray.direction,hit.distance-1e-5);
      if(sight.hits.length||sight.near.length)continue;
      if(![-1,1].every(dx=>[-1,1].every(dy=>{
        const corner=centre(x+dx,y+dy);
        return corner && bone(corner.face.a)===piece;
      })))continue;
      const sky=trace(p);
      if(!sky.clear || new Raycaster(p,dir,.0001).intersectObject(mesh,false).length)continue;
      return {x,y,piece,gain,floor,point:p.toArray(),original:Array.from(normal.subarray(i,i+3)),
        noMoon:Array.from(muted.subarray(i,i+3)),sky,sight};
    }
    return null;
  }
  return {verify,witness,controls:{glass,solid,placedBounds:loose.length,court:sha(bytes)}};
}
