// R746. Diagnostic work lamps on the active meshes, not the museum
// shaders. The ground is the room's floor. The only other scenery is
// the standing or fallen cart. Nothing here feeds back into a run.
import assert from 'node:assert/strict';
import * as T from 'three';
import sharp from 'sharp';
import {raster,count} from './vessel-raster.mjs';
import {hash} from './listener-walk.mjs';
import {shape} from './caddy-check.mjs';

const V=(...p)=>new T.Vector3(...p),eq=assert.deepStrictEqual;
const sat=x=>x<0?0:x>1?1:x,sq=x=>x*x;
const material=(part,piece,tint,obj=true)=>({part,piece,tint,obj,surface:piece,pts:[],idx:[]});
// Copy the buffers before the next input sample. Keep every seam and
// every actual triangle. For the glove use the posed vertices (including
// the mirrored wrist); two extra attributes carry the wear mask.
function extract(o,m=o.matrixWorld,kind='bottles',color=o.material.color){
  let g=o.geometry;
  const glove=o.isSkinnedMesh;
  if(glove){
    g=g.clone();o.skeleton.update();const p=g.attributes.position,v=V();
    for(let i=0;i<p.count;i++){
      o.getVertexPosition(i,v);p.setXYZ(i,v.x,v.y,v.z);
    }
    g.computeVertexNormals();
  }
  const {position:P,normal:N,color:C}=g.attributes;
  const normal=new T.Matrix3().getNormalMatrix(m);
  const parts=[];
  const bottle=kind==='bottles';
  const ranges=bottle?o.userData.parts:[{piece:kind,start:0,end:P.count,first:0,count:g.index.count}];
  const p=V(),n=V();
  let all=0;
  for(const {piece,start,end,first,count} of ranges){
    const tint=bottle?[C.getX(start),C.getY(start),C.getZ(start)]:color.toArray();
    const group=material(kind,piece,tint,!['cart','floor'].includes(kind));
    for(let j=start;j<end;j++){
      p.fromBufferAttribute(P,j).applyMatrix4(m);
      n.fromBufferAttribute(N,j).applyNormalMatrix(normal);
      group.pts.push([p.x,p.y,p.z,n.x,n.y,n.z,glove?C.getX(j):0,glove?C.getY(j):0]);
    }
    for(let j=first;j<first+count;j++){
      const k=g.index.getX(j);assert(k>=start&&k<end);
      group.idx.push(k-start);
    }
    parts.push(group);all+=count;
  }
  eq(all,g.index.count);
  if(glove)g.dispose();
  return parts;
}

export function capture(q,{showHand=true}={}){
  const {pool,b,down,up,box,i,held,trial,state,o}=q;
  const floor=pool.room.group.getObjectByName('corridor_floor');
  const cart=down.visible?down.children.find(c=>c.isMesh):up;
  const deck=extract(cart,cart.matrixWorld,'cart',up.material.color);
  const base=extract(floor,floor.matrixWorld,'floor');
  const palm=pool.hands.left.mesh;
  const glove=showHand?extract(palm,palm.matrixWorld,'glove'):[];
  const object=b.holding===i?held:box,k=object===held?0:i;
  const m=new T.Matrix4();object.getMatrixAt(k,m);
  const color=new T.Color();object.getColorAt(k,color);
  eq(m.determinant()===0,!!trial);
  const prop=trial?extract(trial.mesh):extract(object,m.premultiply(object.matrixWorld),'box',color);
  const triangles=prop.reduce((s,p)=>s+p.idx.length/3,0);
  eq(triangles,trial?9136:12);eq(deck[0].idx.length,30);
  const top=Math.max(...deck[0].pts.map(p=>p[1]));
  const notes={step:b.steps,hand:q.hand,grip:state.hand,cart:down.visible?'fallen':'upright',
    inHand:b.holding===i,air:o.air,trial:!!trial,top,triangles,
    buffers:trial?hash(shape(trial.mesh)):null,prop:hash(prop),glove:hash(glove),deck:hash(deck),floor:hash(base)};
  return {prop,glove,deck,base,notes};
}

// Each comparison keeps the same camera, including the cutaway.
// Distance and aim are in room metres. Positive z faces the labels.
export const views={
  standing:[[15.60,1.172,10.55],[.46,.31,1.02],.48],
  seated:[[15.60,1.166,10.56],[-.37,.27,-.99],.46],
  down:[[15.60,.821,10.53],[.81,.72,.52],.39],
  turn:[[15.64,1.014,10.63],[.82,.55,.58],.51],
  cast:[[17.216,1.312,11.74],[.15,.205,.93],.458],
  tile:[[21.36,.163,11.745],[.36,.34,.87],.484],
  low:[[15.60,.912,10.674],[.42,.31,.95],.595]
};
const warm=[1.18,.99,.77],ice=[.46,.85,1.34],air=[.7,.83,1.05];
function lamps(casters,r,at,K,R){
  function depth(d,n){
    const eye=new T.OrthographicCamera(-r,r,r,-r,.005,6);
    eye.position.copy(at).addScaledVector(d,3);eye.lookAt(at);
    return {m:eye.matrixWorldInverse.elements,t:raster(eye,n,n,casters).depth,n,d,k:n/(2*r)};
  }
  const lights=[],sky=[];
  for(let j=0;j<10;j++){
    const a=j*2.3999632,b=(j+.5)/10,u=Math.sqrt(1-b*b);
    const v=V(Math.cos(a),0,Math.sin(a));
    lights.push(depth(v.clone().multiplyScalar(.18*Math.sqrt(b)).add(K).normalize(),768));
    v.multiplyScalar(u);v.y=b;sky.push(depth(v,432));
  }
  return {lights,sky,edge:depth(R,768)};
}
function hidden({m,t,n,k},x,y,z,bias){
  const i=Math.floor(n/2+(m[0]*x+m[4]*y+m[8]*z+m[12])*k);
  const j=Math.floor(n/2-(m[1]*x+m[5]*y+m[9]*z+m[13])*k);
  return i>=0&&j>=0&&i<n&&j<n&&t[n*j+i]+bias<-(m[2]*x+m[6]*y+m[10]*z+m[14])?1:0;
}
function toByte(v){
  v=Math.max(0,v);
  if(v>.62)v=1-.38*Math.exp((.62-v)/.38);
  return Math.round(255*(v<.0031308?v*12.92:1.055*v**(1/2.4)-.055));
}
const blend=(x,y,t)=>x+t*(y-x);
export async function light(scene,view,cut=false,width=1280,height=640){
  const {prop,glove,deck,base,notes}=scene;
  const [aim,offset,span]=views[view],at=V(...aim),eye=V(...offset).add(at);
  const camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(.5*span/eye.distanceTo(at)),width/height,.01,6);
  camera.position.copy(eye);camera.lookAt(at);
  const w=2*width,h=2*height,r=span*1.43;
  const obj=prop.concat(glove),arch=cut?base:deck.concat(base);
  const {ids,materials,attrs:p,...rest}=raster(camera,w,h,obj,arch,true);
  const coverage=count({ids,materials,...rest});
  const forward=V(...offset);forward.y=0;forward.normalize();
  const right=V(forward.z,0,-forward.x),Y=V(0,1,0);
  const dir=(x,y,z)=>V().addScaledVector(forward,z).addScaledVector(Y,y).addScaledVector(right,x).normalize();
  const K=dir(-.82,1.31,.96),R=dir(.91,.54,-.77);
  const {lights,sky,edge}=lamps(obj,r,at,K,R);
  const raw=Buffer.alloc(w*h*3);
  let coloured=0,blank=0;
  for(let j=0;j<ids.length;j++){
    const a=8*j,u=j%w/w-.5,v=Math.floor(j/w)/h-.5;
    const vig=1-.83*(u*u+v*v),part=materials[ids[j]];
    const mist=(1.08-.45*v+.25*u)*vig;
    if(!part){
      blank++;
      raw[3*j]=Math.round(17*mist);raw[3*j+1]=Math.round(34*mist);raw[3*j+2]=Math.round(46*mist);
      continue;
    }
    const x=p[a],y=p[a+1],z=p[a+2],iw=1/Math.sqrt(sq(p[a+3])+sq(p[a+4])+sq(p[a+5]));
    const nx=p[a+3]*iw,ny=p[a+4]*iw,nz=p[a+5]*iw;
    let vx=eye.x-x,vy=eye.y-y,vz=eye.z-z;
    const iv=1/Math.sqrt(sq(vx)+sq(vy)+sq(vz));vx*=iv;vy*=iv;vz*=iv;
    const f=sat(nx*vx+ny*vy+nz*vz),rx=2*f*nx-vx,ry=2*f*ny-vy,rz=2*f*nz-vz;
    const kn=sat(nx*K.x+ny*K.y+nz*K.z),rn=sat(nx*R.x+ny*R.y+nz*R.z);
    const d=(sq(x-at.x)+sq(y-at.y)+sq(z-at.z))/sq(r),fall=1/(1+1.6*d);
    let shadow=0,rim=0,shade=0;
    if(d<1){
      const off=part.obj?r*.00265:.00025,ax=x+nx*off,ay=y+ny*off,az=z+nz*off;
      if(kn>0)for(const lamp of lights)shadow+=hidden(lamp,ax,ay,az,.00028)/lights.length;
      if(rn>0)rim=hidden(edge,ax,ay,az,.00025);
      let total=0;
      for(const lamp of sky){
        const weight=nx*lamp.d.x+ny*lamp.d.y+nz*lamp.d.z;
        if(weight>0){shade+=weight*hidden(lamp,ax,ay,az,.00255*r);total+=weight;}
      }
      const t=sat(5*(1-d));shade*=t/Math.max(total,1);rim*=t;shadow*=t;
    }
    const ao=sq(1-.82*shade),main=kn*(1-shadow)*fall,back=rn*(1-rim)*fall;
    const cloth=part.part==='glove',floor=part.part==='floor',cart=part.part==='cart';
    const metal=['shoe','spine'].includes(part.piece),plastic=part.part==='bottles'&&!metal;
    const intensity=cloth?.055:metal?.68:plastic?.37:.085;
    const glint=intensity*Math.pow(sat(rx*K.x+ry*K.y+rz*K.z),metal?37:24)*(1-shadow);
    const edgeLight=intensity*Math.pow(sat(rx*R.x+ry*R.y+rz*R.z),metal?47:16)*(1-rim);
    const arc=(cloth?.10:metal?.42:.18)*Math.pow(1-f,3)*(.41+.58*sat(.6+ny));
    const grain=cloth?.96+.048*Math.sin(2357*x+842*y)*Math.cos(2676*z-1301*y):1;
    const fog=part.obj?0:sat(.25*d);
    const under=cut&&part.obj&&y<notes.top;
    if(under)coloured++;
    for(let c=0;c<3;c++){
      let tint=part.tint[c];
      if(floor)tint=[.082,.103,.118][c];
      if(cart)tint*=.88;
      if(cloth)tint*=grain*(1-.7*sat(p[a+7]))*(1-[.37,.82,.94][c]*sat(p[a+6]));
      const base=tint*(air[c]*.31*ao+warm[c]*main*1.45+ice[c]*back*1.55);
      const spec=(glint*warm[c]+(edgeLight+arc)*ice[c])*ao*fall;
      let value=(base+spec)*vig+.002;
      if(under)value=blend(value,[.82,.084,.025][c],.48);
      value=blend(value,[.006,.016,.027][c]*mist,fog);
      assert(Number.isFinite(value),view+' invalid surface '+part.piece);
      raw[3*j+c]=toByte(value);
    }
  }
  const pixels=await sharp(raw,{raw:{width:w,height:h,channels:3}}).resize(width,height).raw().toBuffer();
  return {pixels,notes:{...notes,view,cut,coverage,blank,coloured}};
}
