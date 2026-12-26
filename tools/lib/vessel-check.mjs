// R710. Read the finished GLBs, not the Python mesh or the registry's
// bounding box. Check split-normal/material seams in position space.
// node tools/lib/vessel-check.mjs [candidate root]
import ok from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {Vector3,Vector2,Box3,Matrix4} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const eq=ok.deepStrictEqual;
export const parent='ba04712368c5c3e4ed6439347906ef3c798dd88f';
export const digest=b=>createHash('sha256').update(b).digest('hex');
export const models=['amphora','amphora_broken'];
export const crc=[
  'ad8099c30c270ef11fa5d033c3267593b863ae2ab7e9887171e8db087df353e9',
  '1e45d76650bf6f24d82af9da6c97ba83986d1d51577a56108a865fefc8c9ba20'
];
export function registry(root,trial=true){
  const doc=read(join(root,'data/props.json')),index=JSON.parse(doc);
  const prev=execFileSync('git',['show',parent+':data/props.json']);
  eq(digest(prev),'32a9b1a92456e5434f55eb9b12615f31548cb46b5d41349b74cffc6bca3646d6');
  const old=JSON.parse(prev);
  if(!trial){ok(doc.equals(prev));return index;}
  for(const [i,id] of models.entries()){
    const slot=i?'N22/broken':'N22',jar=old[i?'shatter_broken':'shatter'];
    const rec=index[id],was=jar.place.filter(p=>p.code===slot);
    eq(was,[{code:slot,x:44.2,y:.9,z:19.3,rot:314,room:'antiq'}]);
    jar.place=jar.place.filter(p=>p.code!==slot);
    eq([rec.copies,rec.night,rec.file,rec.sha256,rec.place],[true,true,'props/'+id+'.glb',crc[i],was]);
    eq(Object.values(index).filter(r=>r.place?.some(x=>x.code===slot)),[rec]);
    if(!i)eq(rec.box,jar.box);
    old[id]=rec;
  }
  eq(index,old,'Only the two new models and their old slots may change');
  return index;
}
export async function decode(root,rec){
  const b=read(join(root,'public',rec.file));
  eq([b.length,digest(b)],[rec.bytes,rec.sha256]);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  scene.updateMatrixWorld(true);
  return scene;
}
const point=(a,i)=>new Vector3().fromBufferAttribute(a,i);
const key=v=>v.toArray().map(x=>Math.round(x*1e7)).join(',');
const mm=v=>+(1000*v).toFixed(4);
const size=v=>v.toArray().map(x=>+x.toFixed(4));
const reach=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z);
export function inspect(scene,rec,id,matrix){
  const byPiece=new Map(),bounds=new Box3(),all=[],tags=[];
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const [kind,piece,surface,...rest]=m.name.split('__');
    eq([kind,rest,m.material.name],[id,[],surface]);
    ok(['print','crock'].includes(surface));
    tags.push(piece+'__'+surface);
    const g=m.geometry.clone().applyMatrix4(m.matrixWorld);
    const {position,normal,uv}=g.attributes;
    eq([normal.count,uv.count,g.index.count%3],[position.count,position.count,0]);
    if(!byPiece.has(piece))byPiece.set(piece,{edges:new Map(),points:[],volume:0,alignment:1,facets:0});
    const part=byPiece.get(piece);
    for(let i=0;i<position.count;i++){
      const u=new Vector2().fromBufferAttribute(uv,i);
      ok(u.toArray().every(Number.isFinite)&&Math.abs(point(normal,i).length()-1)<1e-6);
      const p=point(position,i);ok(p.toArray().every(Number.isFinite));bounds.expandByPoint(p);
      part.points.push(p.applyMatrix4(matrix));
    }
    for(let k=0;k<g.index.count;k+=3){
      const ix=[0,1,2].map(j=>g.index.getX(k+j));
      ok(ix.every(n=>n>=0&&n<position.count));
      const vertices=ix.map(i=>point(position,i)),[a,b,c]=vertices;
      const cross=b.clone().sub(a).cross(c.clone().sub(a));
      ok(cross.length()>1e-10,m.name+' collapsed face '+k);
      part.volume+=a.dot(cross)/6;
      cross.normalize();part.facets++;
      for(let j=0;j<3;j++){
        const d=cross.dot(point(normal,ix[j]));
        ok(d>0,m.name+' inverted or transverse normal '+d);
        part.alignment=Math.min(part.alignment,d);
        const l=key(vertices[j]),r=key(vertices[(j+1)%3]);
        ok(l!==r);
        const edge=l<r?l+'|'+r:r+'|'+l;
        const signs=part.edges.get(edge)??[];
        signs.push(l<r?1:-1);part.edges.set(edge,signs);
      }
    }
  });
  eq(tags.sort(),rec.parts);eq([...byPiece.keys()].sort(),rec.pieces);
  eq([size(bounds.min),size(bounds.max)],rec.box);
  const broken=id===models[1],centre=new Vector3(44.2,0,19.3);
  let gap=Infinity,closest=Infinity,tops=0,triangles=0,alignment=1;
  for(const [piece,p] of byPiece){
    for(const [edge,signs] of p.edges)ok(signs.length===2&&signs[0]+signs[1]===0,piece+' open or twisted '+edge);
    ok(p.volume>0);triangles+=p.facets;alignment=Math.min(alignment,p.alignment);
    const box=new Box3().setFromPoints(p.points),mid=box.getCenter(new Vector3());
    const radius=Math.max(...p.points.map(v=>reach(mid,v)));
    const base=box.min.y;
    ok(Math.abs(base-(broken?0:.9))<1e-6,piece+' floor '+base);
    const support=p.points.filter(v=>Math.abs(base-v.y)<1e-6);
    ok(support.length);
    if(!broken)ok(support.every(v=>reach(v,centre)<.16));
    else{
      // A disk about each piece encloses its full horizontal projection.
      const clearance=reach(mid,centre)-radius-.18;
      ok(clearance>0,piece+' touches oak');closest=Math.min(closest,clearance);
      for(const a of all){
        const d=reach(mid,a.mid)-radius-a.radius;
        ok(d>0,piece+' overlaps '+a.piece);gap=Math.min(gap,d);
      }
    }
    tops=Math.max(tops,box.max.y);
    all.push({piece,mid,radius});
  }
  eq(triangles,2*rec.quads);eq(all.length,broken?12:1);
  return {id,triangles,closedEdges:triangles*1.5,minimumNormalCosine:+alignment.toFixed(6),
    contactPieces:all.length,topMM:mm(tops),...(broken?{standGapAtLeastMM:mm(closest),pairGapAtLeastMM:mm(gap)}:{})};
}
export const placement=broken=>new Matrix4().makeRotationY(314*Math.PI/180).setPosition(44.2,broken?0:.9,19.3);
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const root=resolve(process.argv[2]??'.'),idx=registry(root);
  for(const [i,id] of models.entries()){
    const rec=idx[id],scene=await decode(root,rec);
    console.log('Model',JSON.stringify(inspect(scene,rec,id,placement(i))));
  }
}
