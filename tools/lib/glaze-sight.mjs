// R712. Attribute changes in the real level-three images. The separate
// centre sample only identifies a possible surface: it is not a claim
// about multisampling, perception, or a measurement on a real headset.
// node tools/lib/glaze-sight.mjs ROOT PREFIX pair|walk|both
import ok from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Vector3} from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import sharp from 'sharp';
import {collect} from './glaze-run.mjs';
import {contact} from './glaze-live.mjs';
import {decode,rig,placement} from './splinter-check.mjs';
import {room,raster} from './vessel-raster.mjs';
import {sha,hash,hz,rules,map} from './listener-walk.mjs';
const eq=ok.deepStrictEqual,H=640,W=H*2,xyz=new Vector3();
const at=(k,e)=>3*((k%H)+H*e+W*Math.floor(k/H));
const change=(a,b,j)=>Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));
const value=(b,j)=>Math.round((b[j]*.2126+b[j+1]*.7152+b[j+2]*.0722));

// At a pixel in the left or right half of the *original* capture.
// Rectangles below are inclusive and local to that eye; y=0 is the top.
export function delta(a,b,e){
  eq(a.length,3*W*H);eq(a.length,b.length);
  if(a===b||a.equals(b))return {count:0,sum:0,max:0,box:null};
  let count=0,sum=0,max=0,x0=H,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++){
    let j=3*(y*W+e*H);
    for(let x=0;x<H;x++,j+=3){
      const d=change(a,b,j);
      if(!d)continue;
      count++;sum+=d;max=Math.max(max,d);
      x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=y;
    }
  }
  return {count,sum,max,box:count?[x0,y0,x1,y1]:null};
}
function lens({vp,view,proj},e){
  eq(vp,[e*H,0,H,H]);
  const c=new PerspectiveCamera();
  ok(Math.abs(proj[8])+Math.abs(proj[9])<1e-7);
  eq([proj[11],proj[15]],[-1,0]);
  c.near=proj[14]/(proj[10]-1);c.far=proj[14]/(proj[10]+1);
  ok(c.near>0&&c.far>c.near);
  c.projectionMatrix.fromArray(proj);c.matrixAutoUpdate=false;
  c.matrix.fromArray(view);c.updateMatrixWorld(true);
  return c;
}
function points(a,first,last,matrix){
  return Array.from({length:last-first},(_,j)=>{
    xyz.fromBufferAttribute(a,first+j);
    if(matrix)xyz.applyMatrix4(matrix);
    return xyz.toArray();
  });
}
const signature=(name,g)=>{
  const {position,normal,uv}=g.attributes;
  // partsOf in src/world/props.js reverses glTF's downward v before
  // merging. Keep the decoded test geometry untouched across exposures.
  const tex=uv.clone();
  for(let k=0;k<tex.count;k++)tex.setY(k,1-uv.getY(k));
  return [name,position.count,sha(position.array),sha(normal.array),sha(tex.array)];
};
// Node 20 and the browser can differ in the last bit of atan2 or sin.
// Near contact with the floor even a 1e-16 m change can survive float32.
// Build a second, separate geometry with platform libm from the *arguments*
// alone. Nothing here takes values from an image or a browser hash. Only
// the synchronous construction of the offline piece transforms uses this
// adapter; restore Math before any await, subprocess or animation sample.
function platformRig(s){
  const kind={mid:s.kind.mid.clone(),meshes:s.kind.meshes.map(m=>({
    userData:{part:m.userData.part},geometry:m.geometry.clone()
  }))};
  const saved={sin:Math.sin,cos:Math.cos,atan2:Math.atan2},table=new Map();
  for(let pass=0;pass<4;pass++){
    const queries=new Map();let result;
    try{
      for(const [name,base] of Object.entries(saved))Math[name]=(...args)=>{
        const key=JSON.stringify([name,...args]);
        if(table.has(key))return table.get(key);
        queries.set(key,[name,...args]);return base(...args);
      };
      result=s.api.bindFracture(kind,s.parts,s.index.amphora_broken);
    }finally{Object.assign(Math,saved);}
    if(!queries.size)return result;
    const rows=[...queries.values()];
    const code='import math,json,sys; print(json.dumps([getattr(math,k)(*xs) for k,*xs in json.load(sys.stdin)]))';
    const answers=JSON.parse(execFileSync('python3',['-I','-c',code],{input:JSON.stringify(rows)}));
    eq(answers.length,rows.length);
    rows.forEach(([name,...args],i)=>{
      const x=answers[i];ok(Number.isFinite(x)&&Math.abs(x-saved[name](...args))<1e-14);
      table.set(JSON.stringify([name,...args]),x);
    });
  }
  ok.fail('non-converging transform inputs');
}
async function assets(root){
  const s=await rig(root),whole=await decode(root,s.index.amphora),fixed=[],arch=[];
  const gallery=await decode('.',room);
  eq(room.sha256,'167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6');
  gallery.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry.clone().applyMatrix4(o.matrixWorld),a=g.attributes.position;
    arch.push({obj:false,idx:g.index.array,pts:points(a,0,a.count),surface:o.name.slice('antiq_'.length)});
  });
  eq(arch.map(a=>a.surface).sort(),room.parts);
  const m=placement(false);m.elements=m.elements.map(Math.fround);
  whole.traverse(o=>{
    if(!o.isMesh)return;
    const [,piece,surface]=o.name.split('__'),g=o.geometry.clone().applyMatrix4(o.matrixWorld);
    const a=g.attributes.position;
    fixed.push({g,piece,surface,obj:true,idx:g.index.array,pts:points(a,0,a.count,m)});
  });
  fixed.sort((a,b)=>a.piece===b.piece?a.surface.localeCompare(b.surface):a.piece.localeCompare(b.piece));
  const unbroken=['crock','print'].map(name=>signature(name,
    mergeGeometries(fixed.filter(p=>p.surface===name).map(p=>p.g))));
  const lookup=new Map(s.parts.map(p=>[p.piece+'/'+p.surface,p.geo.index.array]));
  const height=map.noise[21].on-map.noise[21].shards;eq(height,.9);
  const light=new Map(),platform=platformRig(s);
  function pose({s:shot}){
    const cracked=shot.props[1].shown;
    const object=[],expected=[];let maximum=0,differences=0;
    if(cracked){
      // Same multiplication order as the 60 Hz body. A late sample
      // must clamp to the end of the last hop, not loop or reset.
      const t=(shot.step-contact)*(1/hz);
      s.pose(t,height,rules.hand.gravity);platform.pose(t,height,rules.hand.gravity);
      for(const [i,{mesh,spans,xyz:a,ns}] of platform.batches.entries()){
        const native=s.batches[i];
        eq(sha(native.ns.array),sha(ns.array));
        eq(native.xyz.array.length,a.array.length);
        for(let j=0;j<a.array.length;j++){
          const d=Math.abs(a.array[j]-native.xyz.array[j]);
          if(d)differences++;
          maximum=Math.max(maximum,d);
        }
        ok(maximum<1e-14);
        const surface=mesh.userData.part;
        expected.push(signature(surface,mesh.geometry));
        for(const {name:piece,first,last} of spans){
          const idx=lookup.get(piece+'/'+surface);ok(idx);
          object.push({piece,surface,idx,obj:true,pts:points(a,first,last,s.mat)});
        }
      }
    }else{object.push(...fixed);expected.push(...unbroken);}
    const actual=shot.parts.map(({name,vertices,xyz,normal,uv})=>[name,vertices,xyz,normal,uv]);
    eq(actual,expected,'browser geometry at '+shot.step);
    const air=shot.parts[0].air;
    eq(air.length,6);
    ok(air.every(a=>a.length===3&&a.every(Number.isFinite)));
    for(const part of shot.parts)eq([part.air,part.count,part.cast,part.receive],[air,1,true,true]);
    const id=hash(air);light.set(id,air);
    return {object,geometry:hash(actual),air:id,energy:air.flat().reduce((a,b)=>a+b,0),
      native:{differences,maximum}};
  }
  return {arch,pose,light};
}
function summary(h){
  const n=h.reduce((a,b)=>a+b,0);
  if(!n)return null;
  return [0,.1,.5,.9,1].map(f=>{
    let i=0,t=Math.floor(f*(n-1));while(t>=h[i])t-=h[i++];
    return i;
  });
}
const hist=()=>new Uint32Array(256);
function inspect(shot,e,object,arch){
  const {s,b}=shot,c=lens(s.draw.eyes[e],e);
  const {front,ids,materials}=raster(c,H,H,object,arch);
  const span=hist(),brightness=hist(),absent=hist(),pieces={},obstructed={};
  let projected=0,distinct=0,print=0,visible=0,paint=0,black=0,castOff=0;
  for(let k=0;k<front.length;k++){
    const j=at(k,e);
    if(!front[k]){
      if(change(b.held,b.noCast,j))castOff++;
      continue;
    }
    projected++;
    const m=materials[ids[k]];
    if(!m.obj){obstructed[m.surface]=(obstructed[m.surface]??0)+1;continue;}
    eq(ids[k],front[k]);visible++;
    if(m.surface==='print')paint++;
    // A match requires BOTH a projected centre and a changed RGB read.
    // Do not count shadow changes by themselves as visible ceramic.
    const p=pieces[m.piece]??=[0,0];p[0]++;
    const d=change(b.noCast,b.empty,j);
    if(!d)continue;
    distinct++;p[1]++;
    if(m.surface==='print')print++;
    const l=value(b.held,j);if(!l)black++;
    span[change(b.held,b.empty,j)]++;brightness[l]++;absent[value(b.empty,j)]++;
  }
  eq(visible+Object.values(obstructed).reduce((a,b)=>a+b,0),projected);
  const lit=Object.values(pieces).filter(([,n])=>n>0).length;
  return {projected,visible,distinct,black,paint,print,lit,pieces,obstructed,
    intensity:summary(brightness),background:summary(absent),maxChannelDifference:summary(span),castOff};
}

export async function sight(root,data){
  const {arch,pose,light}=await assets(root),report=[];
  for(const [mode,{observations}] of Object.entries(data.trial)){
    const base=data.stock[mode]?.observations;
    for(const [i,shot] of observations.entries()){
      const {s,b,r}=shot,ref=base?.[i];
      if(ref)eq([ref.s.step,ref.s.draw.eyes],[s.step,s.draw.eyes]);
      const {object,geometry,air,energy,native}=pose(shot),eyes=[];
      for(const e of [0,1]){
        const readings={};
        if(b.held)readings.stop=delta(b.live,b.held,e);
        if(ref)readings.replaced=delta(b.live,ref.b.live,e);
        if(b.empty){
          readings.full=delta(b.held,b.empty,e);
          readings.direct=delta(b.noCast,b.empty,e);
          readings.cast=delta(b.held,b.noCast,e);
          if(b.intact)readings.join=delta(b.held,b.intact,e);
          if(ref){
            readings.stock=delta(ref.b.held,ref.b.empty,e);
            readings.room=delta(b.empty,ref.b.empty,e);
          }
          readings.pixels=inspect(shot,e,object,arch);
        }
        eyes.push(readings);
      }
      const row={mode,step:s.step,night:r.night,phase:r.phase,frame:s.frames[0].rgb,torch:r.game.torch,
        split:s.props[1].shown,geometry,air,energy,native,eyes};
      report.push(row);
      console.log('Sight',JSON.stringify(row));
    }
  }
  // Test the return to standing clay independently of the reset in
  // the rules. The player is back in the office, not facing this stand.
  const look=report.filter(r=>r.mode==='turn');
  if(look.length){
    const later=look.filter(r=>r.night===2),start=look[0],rest=look.find(r=>r.step===contact+hz);
    eq(later.map(r=>[r.step,r.geometry,r.air]),[0,perStep()].map(k=>[k,start.geometry,start.air]));
    ok(rest.split&&rest.geometry!==start.geometry);
    for(const r of look)if(r.step>=rest.step&&r.night===1)eq([r.geometry,r.air],[rest.geometry,rest.air]);
  }
  for(const r of report.filter(r=>r.mode==='soft'))eq(r.split,false);
  const combined={report,light:Object.fromEntries(light)};
  console.log('Six faces',JSON.stringify(combined.light));
  console.log('Measured',hash(combined),report.length,'stereo views',light.size,'air samples');
  return combined;
}
function perStep(){return hz*rules.dt;}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,5);sharp.cache(false);sharp.concurrency(1);
  const [root,prefix,set]=process.argv.slice(2);
  await sight(root,await collect(prefix,set));
}
