// R704. Repeat each example on the original indexed meshes. No analytic
// footprint, partition, manual winding test or projection helper here.
import {readFileSync as read} from 'node:fs';
import {DoubleSide,PerspectiveCamera,Raycaster,Vector2,Vector3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import assert from 'node:assert/strict';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const bytes=(buf,x,y,e)=>[...buf.subarray(3*((2*y+e)*640+x),3*((2*y+e)*640+x+1))];
// Locate the door area a real opening would have to clear. The centre
// can be off screen: unlike the witnesses below, this is not pixel proof.
function doorHits({taps,lenses,faces,times},metal,print){
  const ray=new Raycaster(),side=metal.material.side;
  metal.material.side=DoubleSide;
  const rows=taps.map(({r},i)=>{
    const target=new Vector3(...r.catch.head);
    const pair=lenses.slice(0,2).map(eye=>{
      const d=target.clone().sub(eye);ray.far=d.length();ray.set(eye,d.normalize());
      const hit=ray.intersectObject(metal,false)[0];if(!hit)return null;
      const p=hit.point,front=faces.front.includes(hit.faceIndex*3);
      // office.py lockers(): centre panel, 40 mm stiles and 60 mm head rail.
      const leaf=front&&p.x>20.94&&p.x<21.46&&p.y>.1&&p.y<1.84;
      return [front?'front':'other',...p.toArray().map(a=>+(a*1000).toFixed(2)),leaf?'middle leaf footprint':'elsewhere'];
    });
    if(print)console.log('Head centre (mm)',times[i],JSON.stringify(pair));
    return [times[i],...pair];
  });
  metal.material.side=side;
  return hash(rows);
}
export async function witnesses(path,raw,mesh,print=false){
  const source=read('public/rooms/office.glb');
  eq(sha(source),'5f5b76b91a7100d4a5098ee740b7db9f180a17fa8da6046c3e3843ce49d6d31b');
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(source).buffer,'');
  scene.updateMatrixWorld(true);
  const room=['metal','plaster'].map(name=>scene.getObjectByName('office_'+name));
  const {faces,wall,times,taps,eyes}=path;
  // Work on detached materials: the drawn sides are the ones the browser
  // recorded. A second ray tests the same object as a two-sided solid.
  const sides=[wall.steel.side,wall.plaster.side];
  for(const m of room)m.material=m.material.clone();
  const door=doorHits(path,room[0],print);
  const lens=eyes.map(({view,proj})=>{
    const camera=new PerspectiveCamera();
    camera.matrixWorld.fromArray(view);
    camera.projectionMatrix.fromArray(proj);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    return camera;
  });
  const {a,frames}=raw,ray=new Raycaster(),checked=[];
  eq(a.meshes.length,1);const [body]=a.meshes;
  for(const [i,pair] of mesh.rows.entries()){
    const age=times[i],{b}=taps[i],pose=frames[4*age];
    eq(pose.k,age);a.at(pose.pose);
    // Skinned bounds from the previous instant are not valid on a lunge.
    body.computeBoundingBox();body.computeBoundingSphere();
    for(const [e,{behind,example}] of pair.entries()){
      eq(!!example,behind>0);if(!example)continue;
      const {x,y,part,blocker,delta}=example;
      eq(bytes(b.live,x,y,e),example.live);eq(bytes(b.pursuer,x,y,e),example.absent);
      eq(example.live.reduce((s,v,k)=>s+v-example.absent[k],0),delta);
      assert(Math.abs(delta)>9);
      ray.setFromCamera(new Vector2((x+.5)/320-1,1-(y+.5)/320),lens[e]);
      const hit=ray.intersectObject(body,false)[0];assert(hit);
      const ids=a.meshIds.get(body);
      eq(['a','b','c'].map(k=>a.parts[ids[hit.face[k]]].name),[part,part,part]);
      for(const [j,o] of room.entries())o.material.side=sides[j];
      const visible=ray.intersectObjects(room,false)[0];
      for(const o of room)o.material.side=DoubleSide;
      const solid=ray.intersectObjects(room,false)[0];assert(solid);
      const index=solid.faceIndex*3;
      const group=solid.object===room[1]?'plaster':faces.front.includes(index)?'front':
        faces.steel.includes(index)?'case':'other metal';
      eq(group,blocker);
      const depth=q=>ray.ray.origin.z-q.point.z;
      assert(depth(solid)+.001<depth(hit)&&(!visible||depth(hit)+.001<depth(visible)));
      for(const [v,w] of [[solid,example.solid],[hit,example.skin]])assert(Math.abs(depth(v)-w)<.000001);
      const row={age,eye:e,x,y,part,blocker,index,delta,metalOrWall:round(solid.distance),
        statue:round(hit.distance),gap:round(hit.distance-solid.distance),point:solid.point.toArray().map(round)};
      if(print)console.log('Witness',JSON.stringify(row));checked.push(row);
    }
  }
  const summary={samples:checked.length,stamp:hash(checked),door};
  if(print)console.log('Direct',JSON.stringify(summary));
  return {summary,checked};
}
