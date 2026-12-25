// R688. A catch outside the locked sentry box is not a view from hiding.
// Intersect the real room triangles with each lens ray, then compare the
// first front surface with the near side of the projected head ellipsoid.
// node tools/lib/crossing-cover.mjs [recording]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Ray,Sphere,Vector3,DoubleSide,Box3} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {triangles} from './pass-room.mjs';
import {map,sha,hash} from './listener-walk.mjs';
import {projection} from './diorama-eyes.mjs';
import {readVisit,folder} from './crossing-run.mjs';
import {contacts} from './crossing-route.mjs';
const eq=assert.deepStrictEqual,V=()=>new Vector3(),M=a=>new Matrix4().fromArray(a);
const room='9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c';
const n=640,ball=new Sphere(V(),1),mm=x=>Math.round(x*1000);

export async function wood(){
  const h=map.hides.find(o=>o.code==='H11'),o=map.furn.find(o=>o.id===h.obj);
  eq([o.id,o.x0,o.y0,o.x1,o.y1,o.h],['sentry',.3,13.3,1.5,14.5,2.4]);
  const b=readFileSync('public/rooms/armour.glb');eq(sha(b),room);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const oak=scene.getObjectByName('armour_wood');
  // The GLB and the in-game surface are different (corner-views.mjs).
  // Trace front-only and double-sided below, requiring the same first hit.
  assert(oak?.isMesh);eq(oak.material.side,DoubleSide);
  const extent=new Box3(V().set(o.x0,0,o.y0),V().set(o.x1,o.h,o.y1)).expandByScalar(.0001);
  const shell=triangles(oak,oak.matrixWorld,oak.name).filter(f=>extent.containsBox(f.box));
  const faces=shell.map(f=>f.t).filter(t=>t.getArea()>0);
  eq([shell.length,faces.length],[16,14]);
  return {faces,front:o.y1,x0:o.x0,x1:o.x1,ridge:o.h};
}

export function depth({s,b},e,{faces,front,x0,x1,ridge}){
  const lens=s.draw.eyes[e],head=s.drawnPose.head;
  const spans=projection(head,lens,e);eq(spans,s.head[e]);
  const view=M(lens.view),fromClip=view.clone().multiply(M(lens.proj).invert());
  const centre=V().setFromMatrixPosition(view);assert(centre.z>front);
  const world=M(head).multiply(new Matrix4().makeScale(.13,.2,.15)),local=world.clone().invert();
  const ray=new Ray(centre),unit=new Ray(),point=V(),test=V();
  let projected=0,behind=0,changed=0,both=0,nearest=Infinity,farthest=-Infinity;
  let outside=0;
  for(const [start,len] of spans)for(let p=start;p<start+len;p++){
    const x=p%n,y=Math.floor(p/n),i=3*(2*n*y+e*n+x);
    ray.direction.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(fromClip).sub(centre).normalize();
    unit.copy(ray).applyMatrix4(local);
    assert(unit.intersectSphere(ball,point),'ray missed the projected head');
    const skull=point.applyMatrix4(world).distanceTo(centre);
    let wall=Infinity,twoSided=Infinity;
    for(const {a,b,c} of faces){
      if(ray.intersectTriangle(a,b,c,true,test))wall=Math.min(wall,test.distanceTo(centre));
      if(ray.intersectTriangle(a,b,c,false,test))twoSided=Math.min(twoSided,test.distanceTo(centre));
    }
    const hit=b.live[i]!==b.pursuer[i]||b.live[i+1]!==b.pursuer[i+1]||b.live[i+2]!==b.pursuer[i+2];
    projected++;if(hit)changed++;
    // The late close-ups reach out past the gable or the sides. Check
    // their misses against the finite outline in armour.py, pitched().
    assert(ray.direction.z<0);
    ray.at((front-centre.z)/ray.direction.z,test);
    const roof=ridge-(ridge-2.05)*Math.abs((2*test.x-x1-x0)/(x1-x0));
    const margin=Math.min(test.x-x0,x1-test.x,test.y,roof-test.y);
    if(!Number.isFinite(wall)){
      assert(twoSided===Infinity&&margin<.00001,'miss inside the front face');
      outside++;continue;
    }
    assert(margin>-.00001&&Math.abs(centre.z+wall*ray.direction.z-front)<.00001);
    assert(Math.abs(wall-twoSided)<1e-8);
    const d=skull-wall;
    nearest=Math.min(nearest,d);farthest=Math.max(farthest,d);
    if(d>0)behind++;if(d>0&&hit)both++;
  }
  assert(projected>outside);
  return {projected,outside,behind,changed,both,near:mm(nearest),far:mm(farthest)};
}
export async function cover(dir=folder){
  const {v,observations,visit}=await readVisit(dir,'again'),oak=await wood();
  eq([v.mode,contacts.again,v.eye],['again',7051,n]);
  const rows=[];
  for(const age of [12,22,42,84]){
    const group=observations.filter(({s})=>s.step===contacts.again&&s.age===age);
    eq(group.length,1);
    const [o]=group,{r,s,b}=o;
    eq([s.actor,r.game.phase,r.game.tablet,r.veil.dark,r.catch.steps], [0,'free',false,0,age]);
    assert(b.live.equals(b.held)&&b.held.equals(b.again));
    const eyes=[0,1].map(e=>depth(o,e,oak));
    if(age<=22){
      assert(b.live.equals(b.pursuer));
      assert(eyes.every(x=>x.behind===x.projected&&x.near>0&&x.changed===0));
    }else{
      assert(!b.live.equals(b.pursuer));
      assert(eyes.every(x=>x.behind<x.projected&&x.near<0&&x.changed>0));
    }
    rows.push({age,eyes});
  }
  return {room,visit,faces:oak.faces.length,front:oak.front,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [d,...extra]=process.argv.slice(2);eq(extra,[]);
  const report=await cover(d);
  console.log('Depth',JSON.stringify(report));
  console.log('Cover',hash(report));
}
