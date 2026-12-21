// R550. A zero-pixel result is not a darkness measurement. Look up the
// guard's actual sight grid and intersect front-facing opaque room triangles
// in the recorded player view. No new pictures or changes to the game.
// node tools/lib/pipe-window-sight.mjs DIRECTORY-OF-QUIET-VISIT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Matrix4,Ray,Vector3 as V} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {makeBody} from '../../src/game/body.js';
import {sha,digest} from './locker-night.mjs';

const eq=assert.deepEqual,db=f=>JSON.parse(read(f));
async function wall(hall,caseWest){
  const b=read('public/'+hall.file);
  eq([sha(b),b.length],[hall.sha256,hall.bytes]);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  const faces=[];
  scene.traverse(m=>{
    // Do not use the transparent front, a collision box or the ceiling.
    if(!m.isMesh||!['hall_wood','hall_plaster'].includes(m.name))return;
    const g=m.geometry,p=g.attributes.position;
    const v=i=>new V().fromBufferAttribute(p,g.index?g.index.getX(i):i).applyMatrix4(m.matrixWorld);
    for(let i=0;i<(g.index?.count??p.count);i+=3){
      const a=[v(i),v(i+1),v(i+2)];
      // Only count a triangle if every corner lies within the depth of
      // this display and the wall behind it. A pier cannot give a hit.
      if(a.every(p=>p.z>=caseWest.y0-1e-4&&p.z<=caseWest.y1+1e-4))
        faces.push({a,name:m.name});
    }
  });
  assert(faces.length>0);
  return faces;
}

function trace(f,faces,entry,display){
  const {camera,lens,box:[x0,y0,x1,y1],at}=f.view,[w,h]=f.viewport;
  const inv=new Matrix4().fromArray(camera).multiply(new Matrix4().fromArray(lens).invert());
  const from=new V().fromArray(camera,12),ray=new Ray(from),hit=new V(),counts={};
  const edge=entry.x-entry.w/2;
  assert(from.z>display.y1&&at[2]<entry.y&&entry.y<display.y0);
  let rays=0,blocked=0,lo=Infinity,hi=-Infinity,near=-Infinity,far=Infinity;
  // Pixel centres of the *entire bounding rectangle*, not a claim about
  // which multisamples or how many pixels the actor alone would fill.
  for(let y=Math.ceil(y0-.5);y+.5<=y1;y++)for(let x=Math.ceil(x0-.5);x+.5<=x1;x++){
    rays++;
    const d=ray.direction.set((x+.5)/w*2-1,1-(y+.5)/h*2,0).applyMatrix4(inv).sub(from).normalize();
    assert(d.z<0);
    const reach=(entry.y-from.z)/d.z,cross=from.x+reach*d.x;
    lo=Math.min(cross,lo);hi=Math.max(cross,hi);
    let depth=reach,found;
    for(const {a,name} of faces){
      if(!ray.intersectTriangle(...a,true,hit))continue;
      const t=from.distanceTo(hit);
      if(t<depth){depth=t;found=name;}
    }
    if(!found)continue;
    blocked++;counts[found]=(counts[found]??0)+1;
    const z=from.z+d.z*depth;
    near=Math.max(near,z);far=Math.min(far,z);
  }
  assert(rays>0&&blocked>0&&hi<edge);
  return {rays,blocked,counts,z:[far,near],xAtWall:[lo,hi],doorEdge:edge};
}
export async function sightReport(z){
  const {hall}=db('data/rooms.json'),map=db('data/map.json');
  eq(hall,db('data/rooms/hall.json'));
  const display=map.furn.find(v=>v.id==='diorama_w'),entry=map.doors.find(v=>v.code==='D11');
  const {clearLine}=makeBody({nav:db('data/nav.json'),rules:db('config/rules.json'),map,
    free:read('data/free.u8'),sight:read('data/sight.u8')});
  const faces=await wall(hall,display);
  const rows=['first','unseen','behind','search'].map((tag,i)=>{
    const f=z.frames.find(f=>f.tag===tag),b=z.log.beats[f.rule-1];
    const {at,camera,inside,vertices,behind,drawn}=f.view;
    eq([b.t,b.id,f.test.again,f.black],[f.t,f.rule,f.rgb,0]);
    assert(inside===vertices&&behind===0&&drawn>0);
    const grid=clearLine(...b.pose.slice(0,2),...b.listener.at);
    const shownGrid=clearLine(camera[12],camera[14],at[0],at[2]);
    const pixels=f.test.delta.count;
    const rays=i<2?trace(f,faces,entry,display):null;
    if(rays){
      eq([grid,shownGrid,pixels,f.player.room,f.listener.room],[false,false,0,'hall','corridor']);
      eq(rays.blocked,rays.rays);
    }else assert(pixels>0&&f.player.room==='storage');
    return {tag,t:f.t,grid,shownGrid,pixels,rays};
  });
  return {hall:hall.sha256,steps:z.log.beats.length,faces:faces.length,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,3);
  const b=read(process.argv[2]+'/visit.json.gz'),z=JSON.parse(gunzipSync(b));
  const report={visit:sha(b),...await sightReport(z)};
  console.log('PIPE SIGHT',digest(report),JSON.stringify(report));
}
