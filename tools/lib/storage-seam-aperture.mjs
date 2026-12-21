// R548. The H4 opening is not just the horizontal centre ray. Check the
// actual directions where the actor made a measurable difference in the
// original left and right images. Use the six recorded views from hiding.
// A pixel on the projected head is a screen region, not an anatomical ID.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {PerspectiveCamera,Raycaster,Vector2,Vector3} from 'three';
import {open,pixels} from './storage-cover-check.mjs';
import {tapes} from './storage-seam-plan.mjs';
import {sha} from './locker-night.mjs';

const eq=assert.deepEqual,n=640,steps=[8820,8850,8880];
function checkEye(head,index){
  // 90 degrees, square, zero pitch and roll. Looking south puts the
  // left eye at positive world X. See storage-turn-rack.mjs.
  eq([head.x,head.y,head.z,head.yaw,head.pitch,head.roll],[28.4,1.62,1.5,-180,0,0]);
  assert(Math.abs(head.eyesApart-.063)<1e-6);
  const c=new PerspectiveCamera(90,1,.05,140);c.position.copy(head);
  c.rotation.set(0,-Math.PI,0,'YXZ');c.translateX((index-.5)*head.eyesApart);c.updateMatrixWorld(true);
  return c;
}
const effect=([a,b],i)=>Math.abs(a[i]-b[i]+a[i+1]-b[i+1]+a[i+2]-b[i+2])>9;
function rays(sheet,s,eye,original,actual){
  const [f]=s.frames,c=checkEye(f.head,eye),ray=new Raycaster(),uv=new Vector2(),p=new Vector3();
  const head=new Uint8Array(n*n);
  for(const [a,b] of s.headPixels[eye])head.fill(1,a,a+b);
  const area=()=>({before:0,intersects:0,after:actual?0:null,retained:actual?0:null,lostOnSheet:actual?0:null});
  const rig=area(),face=area();let projected=0;
  for(let k=0;k<n*n;k++){
    projected+=head[k];
    const x=k%n,y=Math.floor(k/n),i=3*((2*y+eye)*n+x);
    const before=effect(original,i),after=actual&&effect(actual,i);
    if(after){rig.after++;face.after+=head[k];}
    if(!before)continue;
    ray.setFromCamera(uv.set(2*(x+.5)/n-1,1-2*(y+.5)/n),c);
    // The added triangles are all close to the opening, strictly
    // between the eyes and the three recorded patrol positions.
    const cross=sheet.some(t=>ray.ray.intersectTriangle(t.a,t.b,t.c,false,p)&&
      p.z>f.head.z+c.near&&p.z<f.actor[4]);
    for(const meter of head[k]?[rig,face]:[rig]){
      meter.before++;meter.intersects+=+cross;
      if(actual){meter.retained+=+after;meter.lostOnSheet+=+(cross&&!after);}
    }
  }
  assert(projected>=face.before&&face.before>0);
  return {eye,projected,rig,face};
}
export async function aperture(sheet,geometry,file,prior,trial,...more){
  eq(more,[]);eq(dirname(resolve(file)),realpathSync('out/work'));assert(file.endsWith('.json'));
  const a=open(prior),b=trial&&open(trial);
  eq([a.id,a.v.completed,a.v.pace],[tapes.ease,true,'ease']);
  if(b){
    eq([b.v.pace,b.v.previous,b.v.completed,b.v.errors,b.v.card,b.v.browser],
       ['ease',a.id,true,[],a.v.card,a.v.browser]);
    eq(b.v.requests.find(r=>r.key==='rooms/storage.glb').hash,geometry.room);
  }
  eq(a.v.requests.find(r=>r.key==='rooms/storage.glb').hash,geometry.source);
  const results=[];
  for(const step of steps){
    const s=a.v.shots.find(x=>x.label==='step-'+step),row=a.v.history.packets[s.index];
    eq([s.step,row.game.phase,row.hide.on,row.hide.i],[step,'hidden',true,3]);
    const [f]=s.frames;assert(f.actor[0]==='listener'&&f.actor[1]&&f.actor[4]>geometry.box[1][2]);
    const decode=async (d,t)=>{
      const u=await pixels(d,t);eq(u.length,3);assert(u[0].equals(u[2]));return u;
    };
    const old=await decode(prior,s);let updated;
    if(b){
      const t=b.v.shots.find(x=>x.label===s.label);
      eq([t.step,t.clock,t.headPixels,t.frames[0].head,t.frames[0].actor],[s.step,s.clock,s.headPixels,f.head,f.actor]);
      updated=await decode(trial,t);
    }
    results.push({step,t:row.t,eyes:[0,1].map(i=>rays(sheet,s,i,old,updated))});
  }
  const report={geometry:geometry.geometry,from:a.id,to:b?.id??null,results};
  const raw=JSON.stringify(report)+'\n';
  writeFileSync(file,raw,{flag:'wx',flush:true});eq(read(file,'utf8'),raw);
  console.log('APERTURE',sha(raw),raw.trim());
}
