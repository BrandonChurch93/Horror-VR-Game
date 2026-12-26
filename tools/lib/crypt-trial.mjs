// R723. Same display schedule, joints, camera matrices and player pose.
// Separate the old one-sided room from an opening with a real lining.
// node tools/lib/crypt-trial.mjs [out/work/clasp569]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {rejoin} from '../../src/world/joined.js';
import {map,hash,sha} from './listener-walk.mjs';
import {capture,inspect,nearest} from './crypt-depth.mjs';
import {interrupted,hinge,lidFor,proposal} from './crypt-source.mjs';
const eq=assert.deepStrictEqual;
const box=map.furn.find(f=>f.id==='sarcophagus');
export const control='f2e64855a17c898951b6c3fb121aa09bf1dbade9712b31feb955acb917fe5c5a';
export const geometryHash=g=>hash([g.index,...Object.values(g.attributes)].map(a=>
  sha(Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength))));

export async function load(){
  const spec=JSON.parse(read('data/rooms.json')).antiq,b=read('public/'+spec.file);
  eq(sha(b),spec.sha256);
  const glb=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const m=glb.scene.getObjectByName('antiq_metal'),g=m.geometry;
  const scene=new THREE.Scene(),group=new THREE.Group(),room=new THREE.Group();
  room.name='antiq'; group.name='rooms';scene.add(group);group.add(room);
  // Same room meshes, distinct surfaces and caster selection as rooms.js.
  // This is a geometry check, not a simulation of the baked materials.
  const pieces=[];glb.scene.traverse(o=>{if(o.isMesh)pieces.push(o);});
  eq(pieces.length,5);
  for(const part of pieces){
    part.material=new THREE.MeshStandardMaterial();
    part.castShadow=!['antiq_floor','antiq_case'].includes(part.name);
    room.add(part);
  }
  eq([g.index.count,g.attributes.position.count,g.groups],[858,572,[]]);
  m.updateWorldMatrix(true,false);eq(m.matrixWorld.elements,new THREE.Matrix4().elements);
  return {scene,m,g};
}

const point=(g,i)=>new THREE.Vector3().fromBufferAttribute(g.attributes.position,i);
const ids=(g,j)=>[0,1,2].map(k=>g.index.getX(j+k));
export function split(g,hand,lined){
  const {copy:h,shell,moving}=hinge(g,box,hand,lined),faces=[],indices=new Set(shell);
  eq([h.index.count,h.attributes.position.count],[lined?1032:858,lined?688:572]);
  eq(Array.from(h.index.array.slice(0,g.index.count)),Array.from(g.index.array));
  for(let i=0;i<g.attributes.position.count;i++){
    for(const [key,a] of Object.entries(g.attributes)){
      if(moving.has(i)&&['position','normal'].includes(key))continue;
      for(let k=0;k<a.itemSize;k++)eq(h.attributes[key].getComponent(i,k),a.getComponent(i,k));
    }
  }
  const label=(lid,back)=>back?(lid?'reverse lid':'lining'):(lid?'lid':'sarcophagus');
  for(let j=0;j<h.index.count;j+=3){
    const back=j>=g.index.count;
    if(!indices.has(j)&&!back)continue;
    const base=back?shell[(j-g.index.count)/3]:j;
    const orig=ids(g,base),lid=orig.every(i=>moving.has(i));
    const corners=ids(h,j),tri=corners.map(i=>point(h,i));
    const face=new THREE.Triangle(...tri),normal=face.getNormal(new THREE.Vector3());
    const stock=new THREE.Triangle(...orig.map(i=>point(g,i)));
    assert(Math.abs(stock.getArea()-face.getArea())<1e-5);
    for(const i of corners)assert(normal.dot(new THREE.Vector3().fromBufferAttribute(h.attributes.normal,i))>.9999);
    if(back)eq(tri,orig.reverse().map(i=>point(h,i)));
    faces.push({tri,name:label(lid,back)});
  }
  eq(faces.filter(f=>f.name==='lid').length,18);
  eq(faces.filter(f=>f.name==='sarcophagus').length,40);
  eq(faces.filter(f=>f.name==='lining').length,lined?40:0);
  const fingerprint=geometryHash(h);h.dispose();
  return {faces,fingerprint};
}

function guard(){
  let tests=0,hits=0;
  for(const h of map.hides)for(const phase of ['title','night','caught','dawn'])
    for(const mode of ['free','entering','hidden','exiting'])for(const who of ['statue','listener','lamp'])
      for(const black of [true,false]){
        const spot={...h,piece:map.furn.find(f=>f.id===h.obj)};
        const got=interrupted(phase,{phase:mode},spot,{who,black});
        const want=phase==='caught'&&mode==='entering'&&h.code==='H17'&&who==='statue'&&!black;
        eq(got,want?box:null);tests++;hits+=Number(!!got);
      }
  eq(hits,1);
  return {tests,hits};
}

export async function exercise(v,draw=null,extra=null){
  const {scene,m,g}=await load(),before=geometryHash(g),scope=guard(),sets={};
  for(const hand of ['left','right'])for(const lined of [false,true]){
    const id=(lined?'lined':'open')+(hand==='right'?'Right':'');
    const part=sets[id]=split(g,hand,lined);
    const lid=lidFor(scene,rejoin,lined);
    let activations=0,restored=0,active=null;
    for(const r of v.log){
      const h=map.hides[r.game.hidden];
      const need=interrupted(r.phase,r.game,h&&{code:h.code,piece:box},r.caught);
      eq(!!need,r.night===1&&r.phase==='caught'&&!r.caught.black);
      lid(need,hand);
      if(need){
        if(!active){
          activations++;active=m.geometry;assert(active!==g);eq(geometryHash(active),part.fingerprint);
          active.addEventListener('dispose',()=>restored++);
        }
        assert(active===m.geometry);
      }else{
        active=null;assert(m.geometry===g);
      }
    }
    eq([activations,restored],[1,1]);
    lid(box,hand);assert(m.geometry!==g);
    lid(null);assert(m.geometry===g);eq(geometryHash(g),before);
  }
  const rows=[];
  const base=await inspect(v,null,frame=>{
    const {age,s,mesh,eyes,room}=frame;
    const remaining=room.faces.filter(f=>f.name!=='sarcophagus'),out={};
    for(const [id,part] of Object.entries(sets)){
      const solid=remaining.concat(part.faces);
      out[id]=[0,1].map(e=>{
        const q=nearest(s.draw.eyes[e],mesh,solid,s.head[e],null,draw?.(age,id,e));
        for(const k of ['all','head','hands'])eq(q[k].projected,eyes[e][k].projected);
        return q;
      });
    }
    if(draw)for(const e of [0,1])eq(nearest(s.draw.eyes[e],mesh,room.faces,s.head[e],null,draw(age,'stock',e)),eyes[e]);
    if(extra)extra(frame,sets);
    rows.push({age,stock:eyes,...out});
  });
  eq(hash(base),control);
  const parts=Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,v.fingerprint]));
  return {control,scope,before,parts,code:[false,true].map(l=>sha(proposal('.',l))),rows};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=await exercise(capture(process.argv[2]??'out/work/clasp569'));
  for(const row of a.rows)for(const kind of ['stock','open','lined','linedRight']){
    console.log(row.age,kind,...row[kind].map(v=>[v.all.front,v.head.front,v.hands.front,JSON.stringify(v.by)].join('/')));
  }
  console.log('Trial',hash(a),JSON.stringify(a));
}
