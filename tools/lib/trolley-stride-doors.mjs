// R605. A projected head isn't a visible one. Trace the recorded pixel
// centres through the static rooms only. Compare with the separate
// present/absent/redrawn measurements in trolley-stride-eyes.mjs.
// node tools/lib/trolley-stride-doors.mjs ONE TWO
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import {DoubleSide,Raycaster,Vector2} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {map,hash,sha} from './listener-walk.mjs';
import {camera} from './amphora-sight.mjs';
import {schedules,saved} from './trolley-stride-live.mjs';

const eq=assert.deepStrictEqual;
const cross=[6460,6473,6562,6575];
const round=x=>+x.toFixed(5);
export async function rooms(list){
  const surfaces=[],models=[];
  const driver=read('node_modules/iwer/build/iwer.min.js');
  for(const item of list)eq(sha(driver),item.v.iwer);
  for(const token of ['ipd:.063,fovy:Math.PI/2','device.stereoEnabled?.5:1)',
    'projectionMatrices[Vt.Left],this[be].device.fovy','projectionMatrices[Vt.Right],this[be].projectionMatrices[Vt.Left]']){
    assert(driver.includes(token),token);
  }
  for(const [code,x,z,a,b] of [['D4',46,10,'corridor','staff'],['D9',50,5,'staff','plant']]){
    const d=map.doors.find(q=>q.code===code);
    eq([d.x,d.y,d.w,d.a,d.b],[x,z,1.4,a,b]);
  }
  for(const room of ['corridor','staff','plant']){
    const key='rooms/'+room+'.glb',b=read('public/'+key);
    const raw=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
    eq([raw.images,raw.textures,raw.buffers.map(q=>q.uri)],[undefined,undefined,[undefined]]);
    for(const {v} of list)eq(v.requests.filter(r=>r.key===key).map(r=>r.hash),[sha(b)],key);
    const model=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
    model.scene.updateMatrixWorld(true);
    const names=[];
    model.scene.traverse(m=>{
      if(!m.isMesh)return;
      eq([m.material.side,m.material.opacity,m.material.transparent],[DoubleSide,1,false]);
      surfaces.push(m);names.push(m.name);
    });
    eq(names.sort(),raw.nodes.map(m=>m.name).sort());
    models.push([key,sha(b),names]);
  }
  return {models,surfaces};
}

// Range here is horizontal, measured to the rounded figure root, not
// the moving skin. Report hits at least a full metre nearer the eye
// than that reference, and return their ranges, not a depth mask.
function nearest(scene,r,runs,e,n){
  const c=camera(r,e),pos=c.position,[x,,z]=r.figures[1].at;
  const range=Math.hypot(pos.x-x,pos.z-z),caster=new Raycaster(),uv=new Vector2();
  const byMesh={},early=[],coords=[],rays=[];
  let last=-1;
  for(const [start,count] of runs){
    assert(Number.isInteger(start)&&Number.isInteger(count)&&start>last&&count>0&&start+count<=n*n);
    for(let a=start;a<start+count;a++){
      last=a;
      uv.set(2*(a%n+.5)/n-1,1-2*(Math.floor(a/n)+.5)/n);
      caster.setFromCamera(uv,c);caster.near=c.near;caster.far=c.far;
      const hit=caster.intersectObjects(scene,false)[0];
      const d=hit?Math.hypot(hit.point.x-pos.x,hit.point.z-pos.z):Infinity;
      const k=hit?.object.name??null;
      rays.push([a,k,hit?.faceIndex??null,Number.isFinite(d)?round(d):null]);
      if(d+1>=range)continue;
      early.push(d);byMesh[k]=(byMesh[k]??0)+1;
      coords.push(hit.point.toArray());
    }
  }
  const span=a=>[round(Math.min(...a)),round(Math.max(...a))];
  return {pixels:rays.length,eye:pos.toArray().map(round),range:round(range),nearer:early.length,byMesh,
    distances:early.length?span(early):null,box:coords.length?[0,1,2].map(i=>span(coords.map(v=>v[i]))):null,
    rays:hash(rays)};
}
export function sample(v,scene){
  return cross.map(step=>{
    const s=v.shots.find(s=>s.label==='step-'+step),r=v.log[s.index];
    eq([r.phase,r.game.phase,r.game.pace,r.figures[1].name,r.figures[1].shown,r.head.pitch,r.head.roll,
      r.veil.dark,r.veil.cut,r.torch.on,s.display.identical,s.frames[0].mask,s.head.length,v.eye],
      ['night','free','run','lamp',true,0,0,0,0,false,true,false,2,640]);
    eq(s.display.gl.map(e=>[e.x,e.y,e.width,e.height]),[[0,0,640,640],[640,0,640,640]]);
    assert(Math.abs(r.head.yaw+90)<1e-5);
    const eyes=s.head.map((runs,e)=>nearest(scene,r,runs,e,v.eye));
    return {step,t:r.t,door:step<6500?'D4':'D9',actor:r.figures[1].at,eyes,rgb:s.frames[0].image.rgb};
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dirs=process.argv.slice(2);eq(dirs.length,2);
  const p=await schedules(),list=dirs.map((d,i)=>saved(d,i?p.two:p.one));
  const {models,surfaces}=await rooms(list);
  const [a,b]=list.map(q=>sample(q.v,surfaces));eq(a,b);
  for(const row of a)console.log('Door crossing',JSON.stringify(row));
  eq(a.map(q=>q.eyes.map(e=>e.pixels)),[[56,58],[54,56],[115,114],[136,135]]);
  eq(a.map(q=>q.eyes.map(e=>e.nearer)),[[0,0],[54,56],[0,0],[0,0]]);
  for(const e of a[1].eyes){
    eq(e.byMesh,{staff_plaster:e.pixels});eq(e.box[2],[9.85,9.85]);
    assert(e.distances[1]<4&&e.range>8);
  }
  const bare=surfaces.filter(s=>s.name!=='staff_plaster');
  // Removing one mesh from the calculation must remove those exact
  // first hits. Other geometry may still be in the way.
  const test=sample(list[0].v,bare);
  for(const [i,e] of test[1].eyes.entries()){
    assert(!e.byMesh.staff_plaster&&e.rays!==a[1].eyes[i].rays);
  }
  console.log('Door evidence',hash({models,visits:list.map(q=>q.visit),a}));
}
