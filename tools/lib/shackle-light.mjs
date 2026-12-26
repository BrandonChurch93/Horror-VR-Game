// R742. Diagnostic close cameras only. Draw the buffers used for depth;
// don't remodel a prettier chain, flatten the floor, or move the exit.
// The work lamps, swatches and projected grain are NOT game lighting.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import sharp from 'sharp';
import {raster,count} from './vessel-raster.mjs';
import {sha,hash} from './listener-walk.mjs';
import {V} from './shackle-contact.mjs';
import {links,lock} from './redial-metal.mjs';
import {finishes} from './shackle-object.mjs';

const eq=assert.deepStrictEqual;
const sat=x=>Math.min(1,Math.max(0,x)),sq=x=>x*x;
const warm=[1.18,.92,.64],cool=[.44,.72,1.2],fill=[.50,.63,.84];
export const angles={
  hanging:{eye:[30,1.20,37.68],at:[30,.943,39.70],fov:25.5,span:1.12},
  key:{eye:[30.29,.837,39.095],at:[30,.855,39.67],fov:35.5,span:.51},
  floor:{eye:[30.18,1.69,37.31],at:[30,.041,39.40],fov:19.35,span:1.16}
};
export const scans=[
  ['wood_table_worn',1.6,'a29bd4270460ba57d1abde58cfda3792452df806960a982007de419472e39979'],
  ['large_floor_tiles_02',3,'f825531868063011fe9f30429dcc54cb3282f36c79f718adfae54af95a9033ce']
];
let wood,stone;
export async function load(){
  const table=JSON.parse(read('data/materials.json')).textures,all=[];
  for(const [k,size,digest] of scans){
    eq(table[k].size,size);
    const b=read('public/tex/'+k+'/diff_1k.jpg');eq(sha(b),digest);
    const {data,info:{width:w,height:h,channels}}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(channels,3);
    all.push({w,h,size,data:Float32Array.from(data,x=>x<11?x/3294.6:((x/255+.055)/1.055)**2.4)});
  }
  [wood,stone]=all;
}
function sample(s,u,v,k){
  let a=u/s.size,b=1-v/s.size;
  a=(a-Math.floor(a))*s.w-.5;b=(b-Math.floor(b))*s.h-.5;
  const x=Math.floor(a),y=Math.floor(b),i=(x+s.w)%s.w,j=(y+s.h)%s.h,p=a-x,q=b-y;
  const h=(j+1)%s.h,l=(i+1)%s.w;
  return (1-q)*((1-p)*s.data[3*(j*s.w+i)+k]+p*s.data[3*(j*s.w+l)+k])+
    q*((1-p)*s.data[3*(h*s.w+i)+k]+p*s.data[3*(h*s.w+l)+k]);
}
function transfer(x){
  const a=x<.64?x:1-.36*Math.exp((.64-x)/.36);
  return Math.round(255*(a<=.0031308?12.92*a:1.055*a**(1/2.4)-.055));
}
function group(piece,surface,tint,obj=true){
  return {piece,surface,tint,obj,idx:[],pts:[]};
}
function vertex(g,p,n){
  g.idx.push(g.pts.length);g.pts.push([...p.toArray(),...n.toArray(),0,0]);
}
function staticPart({name,faces}){
  const g=group(name,name,null,false);
  for(const tri of faces){
    const normal=new T.Triangle(...tri).getNormal(V());
    for(const v of tri)vertex(g,v,normal);
  }
  return g;
}
// Three normals travel through the inverse-transpose matrix, including
// when the length of a pin changes. Check the vertex order and colours
// of every face against the other observer before retaining this frame.
export function keep(packet,study,variant){
  const {row,env,matrices,prior,c}=packet,{rig}=study;
  const arch=[...env.doors.map(staticPart),staticPart({name:'floor',faces:env.floor.faces})];
  eq(arch.map(o=>o.idx.length/3),[12,12,12,6]);
  const parts=new Map(),seen=variant==='forged'?study.read():null;
  let face=0;
  function mesh(g,m,k,col){
    const normal=new T.Matrix3().getNormalMatrix(m),{position:P,normal:N,color:C}=g.attributes;
    const index=i=>g.index?g.index.getX(i):i,len=g.index?.count??P.count;
    for(let i=0;i<len;i+=3){
      const match=seen?.[face++],piece=match?.part??k;
      const surface=match?.name??(piece===lock?'brass':'steel');
      const id=piece+'_'+surface;
      const tint=match?new T.Color(finishes[surface]).toArray():col;
      if(!parts.has(id))parts.set(id,group(piece,surface,tint));
      const a=parts.get(id);
      for(let t=0;t<3;t++){
        const j=index(i+t),p=V().fromBufferAttribute(P,j).applyMatrix4(m);
        const n=V().fromBufferAttribute(N,j).applyNormalMatrix(normal);
        if(match){
          assert(match.tri[t].equals(p));
          for(let l=0;l<3;l++)eq(C.array[3*j+l],Math.fround(tint[l]));
        }
        vertex(a,p,n);
      }
    }
  }
  if(seen){
    for(const o of rig.group.children)mesh(o.geometry,o.matrixWorld);
    eq(face,seen.length);eq(face,4193);
  }else{
    assert(['installed','flat'].includes(variant));
    const box=c.scene.getObjectByName('night things: boxes');
    for(const [j,k] of links.entries()){
      const colour=new T.Color();box.getColorAt(k,colour);
      mesh(box.geometry,(variant==='installed'?matrices:prior)[j],k,colour.toArray());
    }
  }
  const obj=[...parts.values()],triangles=obj.reduce((s,o)=>s+o.idx.length/3,0);
  eq(triangles,seen?4193:120);
  const {age,e,fade}=row;eq(fade,0);
  return {obj,arch,notes:{variant,age,e,mode:c.mode,triangles,geometry:hash(obj),setting:hash(arch)}};
}
function shadow(obj,centre,d,r,n){
  const camera=new T.OrthographicCamera(-r,r,r,-r,.01,6);
  camera.position.copy(centre).addScaledVector(d,3);camera.lookAt(centre);
  const {depth}=raster(camera,n,n,obj);
  return {d,m:camera.matrixWorldInverse.elements,depth,scale:n/(2*r),n};
}
function behind({m,depth,n,scale},x,y,z,bias){
  const i=Math.floor(n*.5+scale*(m[0]*x+m[4]*y+m[8]*z+m[12]));
  const j=Math.floor(n*.5-scale*(m[1]*x+m[5]*y+m[9]*z+m[13]));
  return i>=0&&j>=0&&i<n&&j<n&&depth[j*n+i]+bias<-(m[2]*x+m[6]*y+m[10]*z+m[14])?1:0;
}
const dir=(x,y,z)=>V(x,y,z).normalize(),K=dir(-.78,1.30,-.88),R=dir(1,.44,.29);
function lamps(obj,centre,r){
  // Separate penumbra and hemisphere probes from the scored cameras.
  const key=[],bounce=[];
  for(let i=0;i<12;i++){
    const phi=2.39996323*i,v=(i+.5)/12,s=Math.sqrt(v)*.16;
    const d=K.clone().add(V(s*Math.cos(phi),s*Math.sin(phi),s*.68*Math.sin(phi))).normalize();
    key.push(shadow(obj,centre,d,r,896));
    const u=Math.sqrt(1-v*v);
    bounce.push(shadow(obj,centre,V(u*Math.cos(phi),v,u*Math.sin(phi)),r,480));
  }
  return {key,bounce,rim:shadow(obj,centre,R,r,896)};
}
export async function light(scene,kind,width=1280,height=640){
  assert(wood&&stone);
  const {eye,at,fov,span:r}=angles[kind],centre=V(...at);
  const camera=new T.PerspectiveCamera(fov,width/height,.01,8);
  camera.position.set(...eye);camera.lookAt(centre);
  const {obj,arch,notes}=scene;
  const {key,bounce,rim}=lamps(obj,centre,r);
  const w=width*2,h=height*2,frame=raster(camera,w,h,obj,arch,true);
  const {ids,materials,attrs:a}=frame,coverage=count(frame);
  assert(coverage.pieces[lock]>0&&coverage.seen>0);
  // In the two full views, nothing from the new prop is behind a door
  // or below ground. Cropping is not used to establish this claim.
  if(notes.variant==='forged'){
    eq(coverage.obstacles,{});
    if(kind!=='key')for(const k of links)assert(coverage.pieces[k]>0,'incomplete view '+k);
  }
  const rgb=Buffer.alloc(w*h*3),edge=[.92,.72,.51],glaze=[.62,.81,1.03];
  let missing=0;
  for(let i=0;i<ids.length;i++){
    const mat=materials[ids[i]];
    if(!mat){missing++;continue;}
    const j=8*i,x=a[j],y=a[j+1],z=a[j+2];
    const nn=1/Math.sqrt(sq(a[j+3])+sq(a[j+4])+sq(a[j+5]));
    const nx=a[j+3]*nn,ny=a[j+4]*nn,nz=a[j+5]*nn;
    let vx=eye[0]-x,vy=eye[1]-y,vz=eye[2]-z;
    const inv=1/Math.sqrt(vx*vx+vy*vy+vz*vz);vx*=inv;vy*=inv;vz*=inv;
    const face=sat(vx*nx+vy*ny+vz*nz);
    const kn=sat(nx*K.x+ny*K.y+nz*K.z),rn=sat(nx*R.x+ny*R.y+nz*R.z);
    const d2=(sq(x-at[0])+sq(y-at[1])+sq(z-at[2]))/sq(r);
    const vignette=1-.48*sat(sq(i%w/w-.5)+sq(Math.floor(i/w)/h-.5));
    const fall=1/(1+1.75*d2);
    let kk=0,rr=0,dim=0;
    if(d2<1){
      const offset=mat.obj?.00255*r:.00045,ax=x+nx*offset,ay=y+ny*offset,az=z+nz*offset;
      if(kn>0)for(const m of key)kk+=behind(m,ax,ay,az,.00045)/key.length;
      if(rn>0)rr=behind(rim,ax,ay,az,.00065);
      let norm=0;
      for(const m of bounce){
        const a=nx*m.d.x+ny*m.d.y+nz*m.d.z;
        if(a>0){norm+=a;dim+=a*behind(m,ax,ay,az,.003*r);}
      }
      const w=sat(5*(1-d2));dim*=w/Math.max(norm,1);kk*=w;rr*=w;
    }
    const ao=sq(1-.85*dim),main=kn*(1-kk),side=rn*(1-rr);
    const rx=2*nx*face-vx,ry=2*ny*face-vy,rz=2*nz*face-vz;
    const spec=sat(rx*K.x+ry*K.y+rz*K.z);
    const strip=sat(rx*R.x+ry*R.y+rz*R.z);
    const metal=mat.obj&&mat.surface!=='key';
    const broad=metal?Math.pow(spec,19)*1.9*(1-kk):0;
    const bar=metal?Math.pow(strip,12)*1.55*(1-rr):0;
    const sheen=metal?.39*Math.pow(1-face,3)+.30*Math.exp(-20*sq(ry-.62)):0;
    const s=mat.surface;
    for(let b=0;b<3;b++){
      let value;
      if(mat.obj){
        const c=mat.tint[b];
        value=c*(.2*fill[b]*ao+fall*(1.23*main*warm[b]+side*cool[b]*1.42));
        value+=(.18+1.1*c)*(.5+.5*fall)*(warm[b]*broad+cool[b]*(bar+sheen))*ao;
      }else if(s==='slab'){
        const grain=sample(wood,1.04*y+.36,x-29.1,b);
        value=(.012+.82*grain)*edge[b]*(.13*ao+fall*1.04*main);
      }else if(s==='floor'){
        const tile=sample(stone,x-27.56,z-36.67,b);
        value=(.025+.46*tile)*glaze[b]*(.18*ao+fall*(.96*main*warm[b]+side*cool[b]*.65));
        value+=.062*sat(.72-ry)*ao*cool[b]*fall;
      }else{
        const glass=.26+.32*sat((y-.87)*1.55)+.035*Math.sin((x-30)*5);
        value=glass*cool[b]*(.46+.54*ao)*(1-.48*kk)*(.68+.55*fall);
      }
      assert(Number.isFinite(value));
      rgb[i*3+b]=transfer(vignette*value+.002*cool[b]);
    }
  }
  eq(missing,0,'uncovered room samples in '+kind);
  const pixels=await sharp(rgb,{raw:{width:w,height:h,channels:3}}).resize(width,height).raw().toBuffer();
  return {pixels,notes:{source:'work light',...notes,kind,eye,at,fov,coverage,scale:2}};
}
