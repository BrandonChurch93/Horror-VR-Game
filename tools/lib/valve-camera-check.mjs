// R402. The shader probe and the Storage point are not wheel tests.
// Project the actual wheel for the whole turn, using the game's spot camera.
// Usage from the lead checkout: node tools/lib/valve-camera-check.mjs <full-revision>
// Geometry only: no claim of a draw, illumination, occlusion or XR contact.
import assert from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PerspectiveCamera, Matrix4, Vector3, Vector4} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {spotTake} from '../../src/world/views.js';

const [ref,...extra]=process.argv.slice(2);
assert(/^[a-f0-9]{40}$/.test(ref)&&!extra.length);
const read=f=>exec('git',['show',ref+':'+f],{maxBuffer:5e6});
const load=f=>JSON.parse(read(f));
const eq=assert.deepEqual;
eq(read('src/world/views.js'),readFileSync('src/world/views.js'));
const main=read('src/main.js').toString();
assert(main.includes("camera.rotation.order = 'YXZ'")&&main.includes('camera.rotation.set(v.pitch, v.yaw, 0)'));
const lens=main.match(/camera = new THREE\.PerspectiveCamera\(70, 16 \/ 9, ([.\d]+), ([.\d]+)\)/);
assert(lens);
const cfg=load('config/measure.json'),rules=load('config/rules.json');
const job=load('data/map.json').jobs.find(j=>j.code==='J4');
const part=load('data/rooms.json').storage.own_things.find(t=>t.code===job.code).move;
const wheel=load('data/props.json').valve_wheel;
eq(part.length,1);eq(wheel.place.length,1);
const [move]=part,[hub]=wheel.place;
eq([move.body,move.axis,move.from,move.to,hub.rot,hub.code],['valve_wheel','z',120,0,0,'J4']);
const center=[hub.x,hub.y,hub.z],stand=[job.x,rules.hand.eye,job.y];
const raw=read('public/'+wheel.file);
eq(createHash('sha256').update(raw).digest('hex'),wheel.sha256);
eq(wheel.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
const {scene}=await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),'');
scene.updateMatrixWorld(true);
const vertices=[];let count=0;
scene.traverse(n=>{
  if(!n.isMesh)return;
  const p=n.geometry.getAttribute('position'),ids=n.geometry.index.array;
  for(const id of new Set(ids))vertices.push(new Vector3().fromBufferAttribute(p,id).applyMatrix4(n.matrixWorld));
  count+=ids.length/3;
});
eq(count,260);
const [w,h]=cfg.size;
const planes=['left','right','bottom','top','near','far'];
function report({id,eye,aim}){
  const v=spotTake(new URLSearchParams({eye:eye.join(','),aim:aim.join(','),fov:String(cfg.fov)})).view();
  const camera=new PerspectiveCamera(v.fov,w/h,+lens[1],+lens[2]);
  camera.position.fromArray(v.pos);camera.rotation.set(v.pitch,v.yaw,0,'YXZ');camera.updateMatrixWorld();
  const vp=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const transform=(x,y,z)=>new Vector4(x+hub.x,y+hub.y,z+hub.z,1).applyMatrix4(vp);
  const margins=({x,y,z,w})=>[w+x,w-x,w+y,w-y,w+z,w-z];
  const ranges=planes.map(()=>[Infinity,-Infinity]);
  // Every homogeneous clip half-space is linear. For one rotating vertex
  // the signed margin is c + a cos(theta) + b sin(theta). Bound it for
  // 360 degrees, including every pose in the prescribed 120-degree turn.
  for(const {x,y,z} of vertices){
    const c=margins(transform(0,0,z));
    const zero=margins(transform(x,y,z)),quarter=margins(transform(-y,x,z));
    for(let k=0;k<c.length;k++){
      const radius=Math.hypot(zero[k]-c[k],quarter[k]-c[k]);
      ranges[k][0]=Math.min(ranges[k][0],c[k]-radius);
      ranges[k][1]=Math.max(ranges[k][1],c[k]+radius);
    }
  }
  const excluded=planes.filter((_,k)=>ranges[k][1]<0);
  const entirelyInside=ranges.every(r=>r[0]>0);
  const extent=angle=>{
    const a=angle*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
    const pix=vertices.map(({x,y,z})=>{
      const p=transform(x*co-y*si,x*si+y*co,z);
      assert(p.w>0);return [(1+p.x/p.w)*w/2,(1-p.y/p.w)*h/2];
    });
    return ['x','y'].map((_,k)=>{
      const a=pix.map(p=>p[k]);return [Math.min(...a),Math.max(...a)];
    });
  };
  const result={id,eye,aim,excluded,entirelyInside,open:extent(move.from),shut:extent(move.to)};
  console.log('Projection',JSON.stringify(result));return result;
}
const [point]=cfg.points.filter(p=>p.id==='storage');
console.log('Mesh',JSON.stringify({ref,w,h,fov:cfg.fov,vertices:vertices.length,triangles:count}));
const old=report(point),direct=report({id:'J4',eye:stand,aim:center});
assert(old.excluded.length>0&&direct.entirelyInside);
console.log('The old point excludes the entire wheel. J4 frames its entire sweep. Neither establishes visibility.');
