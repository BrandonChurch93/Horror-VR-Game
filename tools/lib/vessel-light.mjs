// R710. Work-light inspection only. CPU depth maps, room diffuse scans
// and prop swatches. NOT the game renderer, exposure, shadows or fog.
import ok from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Color,Vector3,OrthographicCamera} from 'three';
import sharp from 'sharp';
import {raster,x,z,room} from './vessel-raster.mjs';
import {digest} from './vessel-check.mjs';
const mats=JSON.parse(read('data/materials.json')),swatches={};
const lin=Array.from({length:256},(_,i)=>i<11?i/3294.6:((i/255+.055)/1.055)**2.4);
const square=x=>x*x,clamp=x=>Math.min(1,Math.max(0,x));
function transfer(x){
  const a=x<.64?x:1-.36*Math.exp((.64-x)/.36);
  return Math.round(255*(a<=.0031308?12.92*a:1.055*a**(1/2.4)-.055));
}
export async function scans(){
  for(const key of [...room.parts,'print','crock']){
    const spec=mats.props[key]??mats.rough[room.surfaces[key]]??{tint:'#37485a'};
    const tint=new Color(spec.tint).multiplyScalar(spec.gain??1).toArray();
    const s=swatches[key]={tint};
    if(!spec.tex)continue;
    const file='public/tex/'+spec.tex+'/diff_1k.jpg';
    const bytes=read(file),q=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
    const {width:w,height:h,channels}=q.info;ok(channels===3);
    Object.assign(s,{w,h,data:q.data,hash:digest(bytes),size:mats.textures[spec.tex].size});
  }
  return Object.entries(swatches).filter(([,s])=>s.hash).map(([k,s])=>[k,s.hash]);
}

// Retain just the turned oak stand as a shadow caster; other room
// elements still occlude the pottery in the main depth test.
function oak(arch){
  const p=arch.find(m=>m.surface==='wood'),idx=[];
  const local=p.pts.map(([a,b,c])=>Math.hypot(a-x,c-z)<.19&&b<.901);
  for(let i=0;i<p.idx.length;i+=3){
    const q=p.idx.slice(i,i+3);
    if(q.every(k=>local[k]))idx.push(...q);
  }
  ok(idx.length>0);
  return {...p,idx};
}
function orthographic(obj,at,dir,r,n){
  const c=new OrthographicCamera(-r,r,r,-r,.01,5);
  c.position.copy(at).addScaledVector(dir,2.5);c.lookAt(at);c.updateMatrixWorld(true);
  const {depth}=raster(c,n,n,obj);
  const m=c.matrixWorldInverse.elements;
  return {depth,m,n,scale:n/(2*r),d:dir};
}
function shade(map,a,b,c,bias){
  const {m,n,scale,depth}=map;
  const i=Math.floor(n*.5+scale*(m[0]*a+m[4]*b+m[8]*c+m[12]));
  const j=Math.floor(n*.5-scale*(m[1]*a+m[5]*b+m[9]*c+m[13]));
  return i>=0&&j>=0&&i<n&&j<n&&depth[j*n+i]+bias<-(m[2]*a+m[6]*b+m[10]*c+m[14])?1:0;
}
function hemisphere(obj,focus,r){
  return Array.from({length:18},(_,i)=>{
    const y=(i+.5)/18,a=i*2.3999632,s=Math.sqrt(1-y*y);
    const dir=new Vector3(s*Math.cos(a),y,s*Math.sin(a));
    return orthographic(obj,focus,dir,r,448);
  });
}
function texture(s,u,v,k){
  if(!s.data)return s.tint[k];
  let a=u/s.size,b=1-v/s.size;
  a=(a-Math.floor(a))*s.w-.5;b=(b-Math.floor(b))*s.h-.5;
  let i=Math.floor(a),j=Math.floor(b);
  const f=a-i,g=b-j;
  i=(i+s.w)%s.w;j=(j+s.h)%s.h;
  const l=(i+1)%s.w,o=(j+1)%s.h;
  const data=s.data,w=s.w;
  return s.tint[k]*((1-g)*((1-f)*lin[data[3*(j*w+i)+k]]+f*lin[data[3*(j*w+l)+k]])+
    g*((1-f)*lin[data[3*(o*w+i)+k]]+f*lin[data[3*(o*w+l)+k]]));
}

// Common warm grazing key and cool reverse fill. Work at two samples
// along each axis for the plates. The coverage test never uses this RGB.
export async function study(scene,group,camera,width,height,studio){
  const obj=scene.groups[group],broken=group%2===1;
  const at=new Vector3(x,broken?.025:1.03,z);
  const focus=studio?at:new Vector3(x,.6,z);
  const extent=studio?(broken?.72:.46):1.35;
  const lights=[...obj,oak(scene.arch)];
  const L=new Vector3(.84,1.15,.26).normalize();
  const R=new Vector3(-.86,.38,-.09).normalize();
  const bounce=hemisphere(lights,focus,extent*1.12);
  const sun=Array.from({length:8},(_,i)=>{
    const s=Math.sqrt((i+.5)/8)*.14,t=i*2.3999632;
    const d=L.clone().add(new Vector3(s*Math.cos(t),-s*Math.cos(t)*.75,s*Math.sin(t))).normalize();
    return orthographic(lights,focus,d,extent,768);
  });
  const rim=orthographic(lights,focus,R,extent,768);
  const w=width*2,h=height*2;
  const frame=raster(camera,w,h,obj,scene.arch,true);
  const {ids,attrs,materials}=frame;
  const out=Buffer.alloc(w*h*3),eye=camera.position;
  const warm=[1.13,1,.79],cool=[.48,.73,1.25],floor=[.42,.52,.7];
  for(let i=0;i<w*h;i++){
    const m=materials[ids[i]];
    if(!m){out.set([14,20,30],3*i);continue;}
    const a=attrs[8*i],b=attrs[8*i+1],c=attrs[8*i+2];
    const s=swatches[m.surface],clay=m.obj;
    let nx=attrs[8*i+3],ny=attrs[8*i+4],nz=attrs[8*i+5];
    const n=1/Math.sqrt(nx*nx+ny*ny+nz*nz);
    nx*=n;ny*=n;nz*=n;
    let vx=eye.x-a,vy=eye.y-b,vz=eye.z-c;
    const dist=Math.sqrt(vx*vx+vy*vy+vz*vz);
    vx/=dist;vy/=dist;vz/=dist;
    const ln=nx*L.x+ny*L.y+nz*L.z,rn=nx*R.x+ny*R.y+nz*R.z;
    const facing=clamp(nx*vx+ny*vy+nz*vz);
    const d2=square(a-focus.x)+square(b-focus.y)+square(c-focus.z);
    let shadeKey=0,occ=0,occluded=0;
    if(d2<extent*extent){
      const off=extent/390;
      const ax=a+nx*off,ay=b+ny*off,az=c+nz*off;
      if(ln>0)for(const t of sun)shadeKey+=shade(t,ax,ay,az,.00045)/sun.length;
      if(rn>0)occluded=shade(rim,ax,ay,az,.00065);
      let sum=0;
      for(const t of bounce){
        const k=Math.max(0,nx*t.d.x+ny*t.d.y+nz*t.d.z);
        if(k>0){occ+=k*shade(t,ax,ay,az,off);sum+=k;}
      }
      occ=occ/Math.max(sum,1);
      const fall=clamp(4*(1-d2/(extent*extent)));
      occ*=fall;shadeKey*=fall;occluded*=fall;
    }
    const light=studio?1/(1+8*d2/extent**2):1/(1+1.5*d2);
    const ao=(1-.85*occ)**2;
    const key=(1-shadeKey)*clamp(ln),rimLight=(1-occluded)*clamp(rn);
    const glow=clay?1.06:m.surface==='wood'?.67:.51;
    const keyPower=(studio?2.45:3.1)*light*glow;
    const ambient=(.065+.27*light)*ao*(.72+.28*ny);
    const hv=clamp((2*ln*facing-(vx*L.x+vy*L.y+vz*L.z)));
    const spec=(1-shadeKey)*light*(clay?(m.surface==='print'?.065:.285)*hv**28:.032*hv**10);
    const fresnel=clay?.11*(1-facing)**3*(1-occluded):0;
    const vignette=1-.30*clamp(square((i%w)/w-.5)+square(Math.floor(i/w)/h-.5));
    for(let k=0;k<3;k++){
      const diffuse=texture(s,attrs[8*i+6],attrs[8*i+7],k);
      const l=ambient*floor[k]+keyPower*key*warm[k]+(.12+light*.68)*rimLight*cool[k];
      const fog=clamp((dist-.55)*.29);
      const value=(diffuse*l+spec*warm[k]+fresnel*cool[k])*vignette*(1-.88*fog)+(.003+.009*fog)*cool[k];
      out[3*i+k]=transfer(value);
    }
  }
  const rgb=await sharp(out,{raw:{width:w,height:h,channels:3}}).resize(width,height).raw().toBuffer();
  return rgb;
}
