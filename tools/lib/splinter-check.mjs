// R711. Test the actual two GLBs. Does every painted, inner and outer
// face of the model survive, and is every new face a pair of matching
// cut surfaces? Treat the seated handle plugs as part of the original.
// node tools/lib/splinter-check.mjs out/work/<trial>
import ok from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Box3,Vector3,Vector2,Mesh} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {decode,models,inspect,placement} from './vessel-check.mjs';
import {trial} from './splinter-stage.mjs';
export {decode,models,digest,placement,parent} from './vessel-check.mjs';
export const registry=root=>trial(root).index;
const eq=ok.deepStrictEqual;
const xyz=(a,i)=>new Vector3().fromBufferAttribute(a,i);
const uv=(a,i)=>new Vector2().fromBufferAttribute(a,i).toArray();
const k=v=>v.toArray().map(d=>Math.round(d*1e7)).join(',');
const ordered=t=>[t,t.slice(1).concat(t[0]),t.slice(2).concat(t.slice(0,2))].map(r=>r.join('|')).sort()[0];

export async function shells(root){
  const index=registry(root),faces=new Set(),seams=new Map(),parts=[];
  let volumes=[],retained=0,added=0,least=1;
  const solids=new Map();
  for(const [i,id] of models.entries()){
    const rec=index[id],scene=await decode(root,rec),all=new Box3(),tags=[];
    if(!i)inspect(scene,rec,id,placement(false));
    let volume=0,count=0;
    scene.traverse(m=>{
      if(!m.isMesh)return;
      const [kind,piece,surface]=m.name.split('__');
      eq([kind,surface],[id,m.material.name]);tags.push(piece+'__'+surface);
      const geo=m.geometry.clone().applyMatrix4(m.matrixWorld);
      const a=geo.attributes,ix=geo.index;
      if(i){
        parts.push({piece,surface,geo});
        if(!solids.has(piece))solids.set(piece,{edges:new Map(),volume:0,unique:new Map(),triangles:[]});
      }
      for(let j=0;j<ix.count;j+=3){
        const ids=[0,1,2].map(t=>ix.getX(j+t)),pts=ids.map(n=>xyz(a.position,n)),keys=pts.map(k);
        const norm=ids.map(n=>xyz(a.normal,n)),tex=ids.map(n=>uv(a.uv,n));
        const [p,q,r]=pts,cross=q.clone().sub(p).cross(r.clone().sub(p)),v=p.dot(cross)/6;
        ok(cross.length()>1e-10);volume+=v;count++;cross.normalize();
        const face=surface+':'+ordered(pts.map((p,t)=>{
          const row=[...p.toArray(),...norm[t].toArray(),...tex[t]];ok(row.every(Number.isFinite));
          all.expandByPoint(p);ok(Math.abs(norm[t].length()-1)<1e-6);
          const dot=cross.dot(norm[t]);ok(dot>0);least=Math.min(least,dot);
          return row.join(',');
        }));
        if(!i){ok(!faces.has(face));faces.add(face);continue;}
        if(faces.delete(face))retained++;
        else{
          eq(surface,'crock');added++;
          const label=keys.slice().sort().join('|'),reversed=ordered(keys.slice().reverse());
          const pair=seams.get(label);
          if(pair){
            ok(!pair.done&&pair.piece!==piece);eq(pair.orientation,reversed);
            ok(pair.normal.dot(cross)<-.999999);pair.done=true;
          }else seams.set(label,{piece,orientation:ordered(keys),normal:cross});
        }
        const solid=solids.get(piece);
        solid.volume+=v;solid.triangles.push(keys);
        for(let j=0;j<3;j++){
          const l=keys[j],r=keys[(j+1)%3];ok(l!==r);
          solid.unique.set(l,pts[j]);
          const line=[l,r].sort().join('|'),order=solid.edges.get(line)??[];
          order.push(l<r?1:-1);solid.edges.set(line,order);
        }
      }
    });
    eq(tags.sort(),rec.parts);eq(count,rec.quads*2);
    eq([all.min,all.max].map(p=>p.toArray().map(v=>+v.toFixed(4))),rec.box);
    volumes.push(volume);
  }
  eq([...solids.keys()].sort(),index.amphora_broken.pieces);
  eq([faces.size,retained,added,seams.size],[0,2592,576,288]);
  for(const pair of seams.values())ok(pair.done);
  ok(Math.abs(volumes[0]-volumes[1])<1e-12);
  let edges=0;
  for(const [name,s] of solids){
    ok(s.volume>0,name);edges+=s.edges.size;
    for(const [line,p] of s.edges)ok(p.length===2&&p[0]+p[1]===0,name+' '+line);
    // A ring (lip) has genus one; the other eleven are closed disks in section.
    eq(s.unique.size-s.edges.size+s.triangles.length,name==='mouth'?0:2);
    const ids=new Map([...s.unique.keys()].map((p,i)=>[p,i]));
    s.verts=[...s.unique.values()];s.tris=s.triangles.map(q=>q.map(t=>ids.get(t)));
  }
  const report={pieces:solids.size,originalFaces:retained,cutFaces:added,matchedPairs:seams.size,
    edges,minimumNormalCosine:+least.toFixed(7),signedVolumesM3:volumes};
  return {index,parts,solids,report};
}

// Use the same ordering as makeCopies. An independent check against
// actual in-game batch bytes is in splinter-draw.mjs.
export async function rig(root){
  const s=await shells(root),{parts,index}=s;
  parts.sort((a,b)=>a.piece===b.piece?(a.surface<b.surface?-1:1):a.piece<b.piece?-1:1);
  const api=await import(pathToFileURL(resolve(root,'src/world/splinter.js')));
  const kind={mid:new Vector3(),meshes:['crock','print'].map(surface=>{
    const g=mergeGeometries(parts.filter(p=>p.surface===surface).map(p=>p.geo));
    const mesh=new Mesh(g);mesh.userData.part=surface;return mesh;
  })};
  const animator=api.bindFracture(kind,parts,index.amphora_broken);
  const mat=placement(true);mat.elements=mat.elements.map(Math.fround);
  return {...s,kind,mat,api,...animator};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const s=await rig(process.argv[2]);console.log('Matched',JSON.stringify(s.report));
  eq(s.batches.length,2);eq(s.pieces.length,12);
}
