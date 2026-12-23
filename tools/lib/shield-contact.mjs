// R636. Test the model the browser loads, not the rounded box in props.json.
// Matrices come from each rendered InstancedMesh. Check the whole triangle
// (including its cuts across the changes of slope on the wall skirting).
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {Box3,Euler,Matrix4,Quaternion,Vector3,Ray} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,near=(a,b,d=.00001)=>assert(Math.abs(a-b)<d,a+' vs '+b);
async function load(root,spec){
  const b=read(join(root,'public',spec.file));eq(sha(b),spec.sha256);
  const file=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const result=[];
  file.scene.traverse(m=>{
    if(!m.isMesh)return;
    m.updateWorldMatrix(true,false);
    const g=m.geometry.clone().applyMatrix4(m.matrixWorld),pos=g.attributes.position;
    const v=Array.from({length:pos.count},(_,i)=>new Vector3().fromBufferAttribute(pos,i));
    const a=g.index?Array.from(g.index.array):v.map((_,i)=>i);
    eq(a.length%3,0);
    result.push({name:m.name,v,a});
  });
  assert(result.length);return result;
}
export function matrix(fallen,legacy=false){
  const y=fallen?(legacy?.9585:.030041):0,tip=fallen?(legacy?Math.PI/2:2.305362):0;
  const rot=new Quaternion().setFromEuler(new Euler(0,79*Math.PI/180,tip,'YXZ'));
  const tr=new Matrix4().compose(new Vector3(6.7,y,14.1),rot,new Vector3(1,1,1));
  return Array.from(new Float32Array(tr.elements));
}
export async function inspect(root,standing,fallen){
  const desc=JSON.parse(read(join(root,'data/props.json'))).shield;
  const room=JSON.parse(read(join(root,'data/rooms.json'))).armour;
  eq(room.sha256,'9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c');
  const models=await load(root,desc),hall=await load(root,room);
  const faces={floor:[],plaster:[]};
  for(const {name,v,a} of hall){
    const f=Object.keys(faces).find(k=>name.includes('armour_'+k));if(!f)continue;
    for(let i=0;i<a.length;i+=3){
      const pts=a.slice(i,i+3).map(j=>v[j]);
      const {min:l,max:h}=new Box3().setFromPoints(pts);
      if(h.x>=6&&l.x<=7.5&&l.y<1.1&&h.z>13&&l.z<16)faces[f].push(pts);
    }
  }
  // Shoot from inside the bay towards the actual north wall and floor.
  const ray=new Ray(),hit=new Vector3(),profile=[[0,13.21],[.26,13.21],[.30,13.195],[.32,13.17],[.34,13.15],[1.01,13.15]];
  const distance=(kind,p,d)=>{
    ray.set(p,d);let nearest=Infinity;
    for(const [a,b,c] of faces[kind])if(ray.intersectTriangle(a,b,c,false,hit))nearest=Math.min(nearest,p.distanceTo(hit));
    assert(Number.isFinite(nearest),kind+' at '+p.toArray());return nearest;
  };
  const zAt=y=>{
    if(y<=0)return profile[0][1];
    const j=profile.findIndex(([h])=>h>=y);assert(j>0);
    const [h0,z0]=profile[j-1],[h1,z1]=profile[j];
    return z0+(y-h0)*(z1-z0)/(h1-h0);
  };
  for(const x of [6,6.7,7.49]){
    for(const y of [.001,.25,.26,.27,.30,.31,.32,.33,.34,.5,.975,1]){
      near(16-distance('plaster',new Vector3(x,y,16),new Vector3(0,0,-1)),zAt(y));
    }
    for(const z of [13.22,14,14.1,15.46])near(distance('floor',new Vector3(x,1,z),new Vector3(0,-1,0)),1);
  }
  const surfaces=new Map(),bounds=new Box3();
  for(const {name,v,a} of models){
    const [id,piece,surface]=name.split('__');eq([id,piece],['shield','shield']);
    surfaces.set(surface,(surfaces.get(surface)??0)+a.length/3);for(const p of v)bounds.expandByPoint(p);
  }
  eq([...surfaces.keys()].sort(),['boards','metal','print','wood']);
  [...bounds.min.toArray(),...bounds.max.toArray()].forEach((a,i)=>near(a,desc.box.flat()[i],.00006));
  const down=new Vector3(0,-1,0),north=new Vector3(0,0,-1);
  function measure(parts,flat){
    const expected=matrix(flat);eq(parts.map(p=>p[0]).sort(),[...surfaces.keys()].sort());
    for(const [k,n,tris,m] of parts){eq([n,tris],[1,surfaces.get(k)]);eq(m.length,16);m.forEach((a,i)=>near(a,expected[i],.000001));}
    const actual=new Matrix4().fromArray(parts[0][3]);
    for(const p of parts)eq(p[3],actual.toArray());
    let count=0,triangles=0,cuts=0,wall=Infinity,skirt=Infinity,at;
    const box=new Box3(),contacts=new Map();
    function check(p){
      const gap=p.z-zAt(p.y);assert(gap>0&&p.y>-.00001&&p.x>6&&p.x<7.49&&p.z<16);
      if(gap<wall){wall=gap;at=p.toArray();}
      if(p.y<=.34)skirt=Math.min(skirt,gap);
    }
    for(const {v,a} of models){
      const points=v.map(p=>p.clone().applyMatrix4(actual));
      count+=points.length;triangles+=a.length/3;
      for(const p of points){
        box.expandByPoint(p);check(p);
        const hit=new Vector3(p.x,Math.max(.001,p.y),16);
        near(16-distance('plaster',hit,north),zAt(hit.y));
        near(distance('floor',new Vector3(p.x,1,p.z),down),1);
        if(p.y<=.00001)contacts.set([p.x,p.z].map(x=>x.toFixed(4)).join(','),p.toArray());
      }
      for(let i=0;i<a.length;i+=3)for(let j=0;j<3;j++){
        const u=points[a[i+j]],v=points[a[i+(j+1)%3]];
        for(const [h] of profile)if((u.y-h)*(v.y-h)<0){check(u.clone().lerp(v,(h-u.y)/(v.y-u.y)));cuts++;}
      }
    }
    near(box.min.y,0);assert(contacts.size>=(flat?4:1));
    if(flat){assert(wall>.8&&box.max.y<.106&&box.max.z>15.45);}
    else {near(wall,.0004,.0001);assert(skirt>.55&&box.max.y>.99);}
    return {count,triangles,cuts,min:box.min.toArray(),max:box.max.toArray(),wall,at,skirt,contacts:[...contacts.values()]};
  }
  const old=new Matrix4().fromArray(matrix(true,true)),legacy=Math.min(...models.flatMap(m=>m.v.map(p=>p.clone().applyMatrix4(old).y)));
  near(legacy,.9405,.0001);
  return {model:desc.sha256,room:room.sha256,profile,legacy,standing:measure(standing,false),fallen:measure(fallen,true)};
}
