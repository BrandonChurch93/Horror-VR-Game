// R671. A line from the hunter's navigation node to the guard's node
// is not a line from either eye to a moving head. Compare the latter
// to the *installed mesh*, without brightening the room or moving it.
// node tools/lib/flue-depth.mjs software | scan | write | read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Matrix4 as M,Vector3 as V} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {map,rules,nav,world,sim,sha,hash} from './listener-walk.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {plant} from './trolley-pass-play.mjs';
import {engine} from './dock-throw-replay.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {distances} from './parallax-depth.mjs';
import {managed} from './flue-live.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync,w='out/work/';
const room=JSON.parse(read('data/rooms.json')).plant,part=map.furn.find(f=>f.id==='chiller');
const inChiller=({x,y,z})=>x>=part.x0-1e-5&&x<=part.x1+1e-5&&
  z>=part.y0-1e-5&&z<=part.y1+1e-5&&y>=-1e-5&&y<=part.h+1e-5;
const round=v=>+v.toFixed(6);

// Same horizontal sample spacing as night.js, once between graph nodes
// and once between the continuous positions at the same rules update.
// Neither test replaces the eye rays. The map rectangle is not the GLB.
function crossing(a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
  const n=Math.max(2,Math.ceil(length/.1)),blocked=[];
  for(let j=1;j<n;j++){
    const t=j/n,x=Math.floor((a[0]+t*dx)/nav.res),z=Math.floor((a[1]+t*dz)/nav.res);
    if(world.sight[z*nav.NX+x])blocked.push([j,x,z]);
  }
  let lo=0,hi=1;
  for(const [p,d,min,max] of [[a[0],dx,part.x0,part.x1],[a[1],dz,part.y0,part.y1]]){
    if(d===0){if(p<min||p>max)hi=-1;continue;}
    const s=(min-p)/d,t=(max-p)/d;
    lo=Math.max(lo,Math.min(s,t));hi=Math.min(hi,Math.max(s,t));
  }
  return {samples:n-1,blocked,through:round(Math.max(0,hi-lo)*length)};
}
function corner(before,beat){
  const {input,witness:now}=beat,xy=i=>[world.X[i],world.Y[i]];
  const grid=crossing(xy(before.node),xy(now.guardNode)),feet=crossing(before.at,[input.x,input.y]);
  eq(!!sim.los(before.node,now.guardNode),!grid.blocked.length);
  return {grid,feet};
}

function triangles(mesh,tag){
  const {position}=mesh.geometry.attributes,index=mesh.geometry.index;
  assert(!mesh.isSkinnedMesh);eq(index.count%3,0);
  const vertices=Array.from({length:position.count},(_,i)=>
    new V().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld));
  const out=[];
  for(let i=0;i<index.count;i+=3){
    const tri=[0,1,2].map(j=>vertices[index.getX(i+j)]);
    const name=tag==='plant_metal'&&tri.every(inChiller)?'chiller':tag;
    out.push({name,tri});
  }
  return out;
}
async function walls(){
  const b=read('public/'+room.file),meta=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
  eq([b.length,sha(b),room.file],[room.bytes,room.sha256,'rooms/plant.glb']);
  eq([meta.images,meta.textures,meta.buffers.map(x=>x.uri)],[undefined,undefined,[undefined]]);
  const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'');
  const faces=[],names=[];
  scene.updateMatrixWorld(true);
  scene.traverse(o=>{
    if(!o.isMesh)return;
    names.push(o.name);faces.push(...triangles(o,o.name));
  });
  eq(names.sort(),['plant_floor','plant_metal','plant_plaster','plant_wood']);
  assert(faces.some(f=>f.name==='chiller'));
  return faces;
}

// Step the animated joints once per body step, not once per sampled
// frame. The draw uses interpolation alpha zero, whereas the joints
// already used alpha one. Check root AND swinging bulb against the page.
async function poses(api,m,keys,plan){
  const actors=buildCreatures(map,rules),rig=actors.rigs[1],out=new Map();
  let step=0;
  actors.reset();
  const tape=plan(m);
  const played=await traceLever({...api,makeHands(o){
    const hands=api.makeHands(o),{game}=o;
    return {...hands,rest(...args){
      const ret=hands.rest(...args),s=game.session,b=game.body.state,k=b.steps;
      if(!s||k===step)return ret;
      eq(k,++step);
      const at=[0,1,2].map(i=>s.creature(i,1)),heard=at[2].heard;
      actors.step(at,heard<0?null:[nav.x[heard],nav.y[heard]],b.phase==='free'?[b.x,b.eye,b.z]:null);
      if(!keys.has(k))return ret;
      eq([s.over,b.phase],[false,'free']);
      actors.place([0,1,2].map(i=>s.creature(i,0)));rig.root.updateMatrixWorld(true);
      const faces=[],bulbs=[];
      rig.root.traverseVisible(obj=>{
        if(!obj.isMesh)return;
        const bulb=!!obj.material.isMeshBasicMaterial;
        if(bulb)bulbs.push(obj.getWorldPosition(new V()).toArray());
        faces.push(...triangles(obj,bulb?'bulb':obj===rig.head?'head':'body'));
      });
      eq(bulbs.length,1);
      out.set(k,{faces,head:rig.head.matrixWorld.clone(),bulb:bulbs[0],root:rig.root.position.toArray()});
      return ret;
    }};
  }},tape,plant);
  eq([played.summary.steps,step,...out.keys()],[tape.last,tape.last-1,...keys]);
  return out;
}

// Check every recorded analytic head ray against a newly solved
// ellipsoid intersection. Its nearest point is a conservative test:
// a blocker closer still obscures even the full, unfaceted shape.
function rays(eye,runs,head,solid,n){
  const camera=new M().fromArray(eye.view),proj=new M().fromArray(eye.proj).invert();
  const inv=head.clone().invert(),origin=new V().setFromMatrixPosition(camera).applyMatrix4(inv);
  const d=new V(),c=origin.lengthSq()-1,mask=new Uint8Array(n*n);
  assert(c>0);for(const [at,len] of runs)mask.fill(1,at,at+len);
  const tally={projected:0,covered:0,chiller:0,minimum:null};
  for(let i=0;i<n*n;i++){
    const x=i%n,y=(i-x)/n;
    d.set((2*x+1)/n-1,1-(2*y+1)/n,.5).applyMatrix4(proj);
    const far=-d.z;
    d.applyMatrix4(camera).applyMatrix4(inv).sub(origin);
    const a=d.lengthSq(),b=d.dot(origin),det=b*b-a*c;
    const hit=b<0&&det>=0;
    if(+hit!==mask[i])assert.fail('head footprint differs at '+i);
    if(!hit)continue;
    tally.projected++;
    const first=far*(-b-Math.sqrt(det))/a,block=1/solid.depth[i];
    if(first<=block)continue;
    tally.covered++;
    if(solid.names[solid.owner[i]]==='chiller')tally.chiller++;
    const dz=first-block;
    tally.minimum=Math.min(tally.minimum??Infinity,dz);
  }
  if(tally.minimum!==null)tally.minimum=round(tally.minimum);
  return tally;
}
function compare(eye,pose,faces,mask,n){
  const actor=distances(eye,pose.faces,null,n),solid=distances(eye,faces,null,n);
  const count=()=>({total:0,clear:0,chiller:0,other:0});
  const mesh={head:count(),body:count(),bulb:count()};
  for(let i=0;i<n*n;i++){
    if(!actor.owner[i])continue;
    const piece=mesh[actor.names[actor.owner[i]]];
    piece.total++;
    if(actor.depth[i]>=solid.depth[i])piece.clear++;
    else if(solid.names[solid.owner[i]]==='chiller')piece.chiller++;
    else piece.other++;
  }
  return {...mesh,rays:rays(eye,mask,pose.head,solid,n)};
}
export async function audit(soft=false,trial=null){
  const {api}=await engine(),faces=await walls(),results=[],n=soft?320:640;
  const pick=trial?.plan??managed,root=w+(trial?.name??'flue518')+'-';
  const dir=root+(soft?'control':'cloud')+'/';
  const receipt=soft?null:read(dir+'receipt.json'),book=soft?null:JSON.parse(read(w+(trial?.book??'pixels518.json')));
  if(book)eq(book.receipt,sha(receipt));
  for(const m of ['sprint','wait','check','lit']){
    const zip=read(dir+(soft?m+'-':m+'/')+'visit.json.gz'),v=JSON.parse(gunzipSync(zip));
    eq([v.mode,v.eye],[m,n]);eq(v.commands,pick(m).commands);
    if(receipt)eq(JSON.parse(receipt).entries[m+'/visit.json.gz'],[zip.length,sha(zip)]);
    const request=v.requests?.find(r=>r.key===room.file);
    if(soft)eq([request.status,request.hash,request.n],[200,room.sha256,room.bytes]);
    else {assert(v.assets.includes(room.file));
      eq(JSON.parse(read(root+'stage/site.json')).game.rows.find(r=>r[0]===room.file),
        [room.file,room.bytes,room.sha256,'model/gltf-binary']);}
    const shots=v.shots.filter(s=>s.step>=7064&&s.step<=(trial?.end??7171)&&!s.age&&v.log[s.index].game.pace==='run');
    const saved=await poses(api,m,new Set(shots.map(s=>s.step)),pick);
    for(const s of shots){
      const p=saved.get(s.step),r=v.log[s.index];
      // Compare the animated positions across JS engines without
      // rounding the transforms used for the actual ray intersections.
      for(const key of ['root','bulb']){
        const q=s.source[key];eq([q.length,p[key].length],[3,3]);
        assert(p[key].every((x,i)=>Math.abs(x-q[i])<=2**-40),m+' '+key+' '+s.step);
      }
      const bi=v.beats.findLastIndex(b=>b.step<s.step),prev=v.beats[bi-1].witness,now=v.beats[bi].witness;
      eq([now.t,now.sees],[r.t,r.actors[1].sees]);
      const eyes=s.draw.eyes.map((e,i)=>compare(e,p,faces,s.head[i],n));
      const live=book?.views.find(q=>q.m===m&&q.k===s.step);
      if(book)eq([live.live,live.eyes.map(e=>e.body.projected)],[s.frames[0].rgb,eyes.map(e=>e.rays.projected)]);
      const nodes=[prev.node,now.guardNode,!!sim.los(prev.node,now.guardNode)];
      const pixels=live?.eyes.map(e=>[e.body.changed,e.body.strong,e.body.headStrong,e.bulb.changed]);
      const sample=corner(prev,v.beats[bi]);
      if(!trial&&m==='check'&&s.step===7156){
        eq([r.t,nodes,now.sees,v.beats[bi].input.flash,v.beats[bi].input.tablet],
          [119.25,[683,868,true],true,false,false]);
        eq([sample.grid.samples,sample.grid.blocked.length,sample.feet.samples,sample.feet.blocked.length],
          [35,0,25,5]);
        assert(sample.grid.through>0&&sample.grid.through<.01&&sample.feet.through>.45);
      }
      const row={m,k:s.step,t:r.t,sees:now.sees,nodes,sample,eyes,pixels};
      if(trial)trial.observe(row,prev,v.beats[bi]);
      results.push(row);console.log('Depth',JSON.stringify(row));
    }
  }
  return {size:n,input:book?.receipt,room:room.sha256,triangles:faces.length,
    chiller:faces.filter(f=>f.name==='chiller').length,results};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['software','scan','write','read'].includes(op));
  const report=await audit(op==='software'),path=w+'depth518.json';
  const raw=Buffer.from(JSON.stringify(report)+'\n');
  if(op==='write')fs.writeFileSync(path,raw,{flag:'wx',flush:true});
  if(op==='write'||op==='read')assert(read(path).equals(raw));
  console.log('Depth evidence',sha(raw),report.triangles,report.chiller,report.results.length,hash(report.results));
}
