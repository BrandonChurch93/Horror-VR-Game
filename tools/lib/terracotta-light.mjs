// R713. Projection diagnostic, NOT a WebGL or headset image. The two
// conditions share one depth test. A second light-space depth test lets
// us remove the pot from the shadow map without hiding its surface.
import ok from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Color,DataUtils,PerspectiveCamera,Vector3} from 'three';
import {EXRLoader} from 'three/addons/loaders/EXRLoader.js';
import sharp from 'sharp';
import {raster,room,count} from './vessel-raster.mjs';
import {digest,decode} from './splinter-check.mjs';
import {core} from './terracotta-motion.mjs';
import {loadAir} from '../../src/world/air.js';
import {Random} from '../../src/core/random.js';
import {makeTorchCookie} from '../../src/core/look.js';

const eq=ok.deepStrictEqual,cfg=JSON.parse(read('config/showcase.json'));
const {look,tiers:{quest:{draw}}}=cfg,{torch,exposure,bake}=look;
const mats=JSON.parse(read('data/materials.json')),pi=Math.PI;
const xyz=v=>new Vector3(...v),tone=v=>new Color(v).toArray();
const torchRGB=tone(torch.color),minRGB=tone(draw.floorLight.tint).map(c=>c*draw.floorLight.level);
const byte=Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);
const clip=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
const curve=x=>clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14));
const lum=(r,g,b)=>r*.2126+g*.7152+b*.0722;
const display=x=>Math.round(255*(x<=.0031308?12.92*x:1.055*clip(x)**(1/2.4)-.055));

// src/core/look.js, in linear light. No gain adjustment for these plates.
function grade(rgb,j,r,g,b){
  r*=exposure;g*=exposure;b*=exposure;
  const l=lum(r,g,b),f=.35*curve(l)/Math.max(l,1e-5);
  r=clip(f*r+.65*curve(r));g=clip(f*g+.65*curve(g));b=clip(f*b+.65*curve(b));
  const y=lum(r,g,b),cold=1-smooth(clip(y/.3)),warm=smooth(clip((y-.35)/.65));
  rgb[j]=display((r+.0006*cold)*(1+.035*warm));
  rgb[j+1]=display(g+.0016*cold);
  rgb[j+2]=display((b+.0042*cold)*(1-.05*warm));
}

// Bilinear samples. Repeating floor and wood scans use their real sizes.
// The light map and torch lens clamp at the edge.
function texture(width,height,channels,data,repeat=false){
  return (u,v,k)=>{
    const x=width*(repeat?u-Math.floor(u):clip(u))-.5,y=height*(repeat?v-Math.floor(v):clip(v))-.5;
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;
    const l=repeat?(i+width)%width:Math.max(i,0),r=repeat?(i+1)%width:Math.min(i+1,width-1);
    const t=repeat?(j+height)%height:Math.max(j,0),s=repeat?(j+1)%height:Math.min(j+1,height-1);
    return (1-b)*((1-a)*data[channels*(t*width+l)+k]+a*data[channels*(t*width+r)+k])+
              b*((1-a)*data[channels*(s*width+l)+k]+a*data[channels*(s*width+r)+k]);
  };
}
function half({width,height,data}){
  ok(data instanceof Uint16Array);eq(data.length,width*height*4);
  return texture(width,height,4,Float32Array.from(data,v=>DataUtils.fromHalfFloat(v)));
}
function parse(loader,s){
  const b=read('public/'+s.one);eq([s.sha256,s.bytes],[digest(b),b.length]);
  const a=loader.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));
  eq(a.flipY,false);return a;
}
async function lighting(scene){
  eq([draw.path,bake.level,exposure,draw.shadowSize],['direct',3,2.6,1024]);
  // The crossing is recorded with ?seed=1 (glaze-live.schedule), not
  // the default showcase camera seed.
  const lens=makeTorchCookie(new Random(1).fresh('torch lens'));
  const cookie=half(lens.image),sheet=half(parse(new EXRLoader(),room.light));
  // Read the real lattice through loadAir. Only its network read changes
  // for this offline, single-room process, and is restored immediately.
  const proto=EXRLoader.prototype,descriptor=Object.getOwnPropertyDescriptor(proto,'loadAsync');
  let air;
  try{
    proto.loadAsync=async function(file){
      eq(file,'public/'+room.air.one);const a=parse(this,room.air);
      return {image:a,type:a.type};
    };
    air=await loadAir({antiq:room},'public/',look);
  }finally{
    if(descriptor)Object.defineProperty(proto,'loadAsync',descriptor);
    else delete proto.loadAsync;
  }
  eq(air.rooms.size,1);
  const hashes={lens:digest(lens.image.data),air:room.air.sha256,sheet:room.light.sha256};
  const surface={},gallery=await decode('.',room),lit=[];
  for(const s of ['crock','print','clay']){
    const spec=mats.props[s==='clay'?'crock':s],rgb=tone(s==='clay'?core:spec.tint);
    surface[s]={rough:spec.rough,albedo:(_u,_v,k)=>rgb[k]};
  }
  // Reproject a second set of UVs without changing the sealed rasterizer.
  // The glass of the display cases is omitted, not a black occluder.
  const arch=scene.arch.filter(p=>p.surface!=='case');
  for(const p of arch){
    const g=gallery.getObjectByName('antiq_'+p.surface).geometry;
    const {uv1}=g.attributes;eq(uv1.count,p.pts.length);eq(p.idx,g.index.array);
    const pts=p.pts.map((v,i)=>[...v.slice(0,6),uv1.getX(i),1-uv1.getY(i)]);
    lit.push({...p,pts});
    const s=mats.rough[room.surfaces[p.surface]],rgb=tone(s.tint),size=mats.textures[s.tex].size;
    const file=read('public/tex/'+s.tex+'/diff_1k.jpg');hashes[p.surface]=digest(file);
    const {data,info}=await sharp(file).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(info.channels,3);
    const scan=texture(info.width,info.height,3,Float32Array.from(data,n=>byte[n]),true);
    // GLB v points down. rooms.js first reverses it, and a JPG upload
    // reverses it again after applying the material's repeat.
    const albedo=(u,v,k)=>scan(u/size,1-(1-v)/size,k)*rgb[k]*(s.gain??1);
    surface[p.surface]={albedo,rough:s.rough};
  }
  return {sheet,cookie,air,hashes,surface,arch,lit};
}

// Only the colour of the two mating surfaces is different. Preserve the
// original piece name and indices for the coverage and shadow tests.
function split(group,cuts){
  const list=[];
  for(const m of group){
    if(m.surface!=='crock'){list.push(m);continue;}
    const idx=cuts.get(m.piece),set=new Set(idx),glaze=[];
    for(let n=0;n<m.idx.length;n+=3){
      const q=m.idx.slice(n,n+3);
      if(set.has(q[0]))ok(q.every(i=>set.has(i)));
      else {ok(q.every(i=>!set.has(i)));glaze.push(...q);}
    }
    eq(glaze.length+idx.length,m.idx.length);
    list.push({...m,idx:glaze},{...m,surface:'clay',idx});
  }
  eq(list.filter(m=>m.surface==='clay').reduce((n,p)=>n+p.idx.length,0),288*6);
  return list;
}

// Project back faces for the shadow map, not first-hit front faces.
// Use a bounded 3x3 filter instead of mimicking browser-specific PCF.
function shadow(view,obj,arch,cookie){
  const n=draw.shadowSize,near=.08,far=torch.reach,o=xyz(view.from);
  const c=new PerspectiveCamera(2*torch.angle*180/pi,1,near,far);
  c.position.copy(o);c.lookAt(o.clone().add(xyz(view.dir)));c.updateMatrixWorld(true);
  const m=c.matrixWorldInverse.elements,f=c.projectionMatrix.elements[0]/2;
  const backs=list=>list.map(p=>{
    const idx=[];
    for(let i=0;i<p.idx.length;i+=3){
      const ids=p.idx.slice(i,i+3),[a,b,d]=Array.from(ids,k=>xyz(p.pts[k]));
      if(b.sub(a).cross(d.sub(a)).dot(a.sub(o))>0)idx.push(...ids);
    }
    return {...p,idx};
  });
  const fixed=raster(c,n,n,backs(arch)).depth,moving=raster(c,n,n,backs(obj)).depth;
  const outer=Math.cos(torch.angle),inner=Math.cos(torch.angle*(1-torch.penumbra));
  return (v,normal,p)=>{
    p[0]=p[1]=0;
    const d=v.length();if(d<near||d>=far)return;
    const z=-(m[2]*v.x+m[6]*v.y+m[10]*v.z),cos=z/d;
    if(cos<=outer)return;
    const x=m[0]*v.x+m[4]*v.y+m[8]*v.z,y=m[1]*v.x+m[5]*v.y+m[9]*v.z;
    const power=torch.candela*cookie(.5+f*x/z,.5+f*y/z,0)*smooth(clip((cos-outer)/(inner-outer)))
      *(1-(d/far)**4)**2/(d*d+torch.soft**2);
    const ax=v.x+.02*normal.x,ay=v.y+.02*normal.y,az=v.z+.02*normal.z;
    const deep=-(m[2]*ax+m[6]*ay+m[10]*az);
    const u=Math.floor(n*(.5+f*(m[0]*ax+m[4]*ay+m[8]*az)/deep));
    const w=Math.floor(n*(.5-f*(m[1]*ax+m[5]*ay+m[9]*az)/deep));
    const ref=1/(1/deep+.0004*(1/near-1/far));
    let free=0,shown=0;
    for(let j=w-1;j<=w+1;j++)for(let i=u-1;i<=u+1;i++){
      const k=j*n+i;
      if(i<0||i>=n||j<0||j>=n||fixed[k]<ref)continue;
      free++;if(moving[k]>=ref)shown++;
    }
    p[0]=power*shown/9;p[1]=power*free/9;
  };
}
function quantiles(values){
  values.sort((a,b)=>a-b);
  return values.length?[.1,.5,.9].map(f=>values[Math.floor(f*values.length)]):[];
}
const luma=(a,j)=>Math.round(lum(a[j],a[j+1],a[j+2]));
const difference=(a,b,j)=>Math.max(Math.abs(a[j]-b[j]),Math.abs(a[j+1]-b[j+1]),Math.abs(a[j+2]-b[j+2]));

export async function setupLight(scene,cuts){
  const {sheet,cookie,air,hashes,surface,arch,lit}=await lighting(scene);
  const w=640;
  function light(view,group){
    const obj=group===3?split(scene.groups[group],cuts):scene.groups[group];
    const six=air.at('antiq',...view.middle),project=shadow(view,obj,arch,cookie);
    ok(six.every(x=>Number.isFinite(x)&&x>=0));
    function inspect(c){
      const frame=raster(c,w,w,obj,arch,true),uv=raster(c,w,w,[],lit,true);
      const {materials,attrs,ids}=frame,cover=count(frame);
      const off=Buffer.alloc(3*w*w),on=Buffer.alloc(3*w*w),base=Buffer.alloc(3),plain=Buffer.alloc(3);
      const litSamples=[],darkSamples=[],casts=[],gain=[[],[]],cuts=[[],[]],part={};
      const origin=xyz(view.from),p=new Vector3(),N=new Vector3(),V=new Vector3(),L=new Vector3(),H=new Vector3();
      const beam=[0,0],amb=[0,0,0],a=[0,0,0],b=[0,0,0],d=[0,0,0],e=[0,0,0];
      for(let i=0;i<ids.length;i++){
        const j=i*3,k=i*8,m=materials[ids[i]];
        if(!m){grade(off,j,0,0,0);grade(on,j,0,0,0);continue;}
        const {albedo,rough}=surface[m.surface],cut=m.surface==='clay';
        p.fromArray(attrs,k);N.fromArray(attrs,k+3).normalize();V.subVectors(c.position,p).normalize();
        L.subVectors(p,origin);project(L,N,beam);L.negate().normalize();H.addVectors(L,V).normalize();
        const light=clip(L.dot(N)),v=clip(V.dot(N)),h=clip(N.dot(H));
        const r=rough**4,f=.04+.96*(1-clip(V.dot(H)))**5,dist=1+(r-1)*h*h;
        const vis=light*Math.sqrt(v*v*(1-r)+r)+v*Math.sqrt(light*light*(1-r)+r);
        const gloss=light>0?.5*f*r/Math.max(1e-8,dist*dist*vis):0;
        if(!m.obj)eq(frame.depth[i],uv.depth[i]);
        for(let l=0;l<3;l++){
          if(m.obj){
            amb[l]=N.x*N.x*six[(N.x>0?0:3)+l]+N.y*N.y*six[(N.y>0?6:9)+l]+N.z*N.z*six[(N.z>0?12:15)+l];
          }else{
            const baked=sheet(uv.attrs[k+6],uv.attrs[k+7],l)*bake.level*pi;
            amb[l]=Math.max(baked,minRGB[l]*(.75+.25*N.y));
          }
          const color=albedo(attrs[k+6],attrs[k+7],l),direct=torchRGB[l]*light;
          const lambert=color*amb[l],hit=direct*(color+gloss);
          a[l]=lambert/pi;b[l]=(lambert+hit*beam[0])/pi;d[l]=(lambert+hit*beam[1])/pi;
          if(cut){
            const old=surface.crock.albedo(0,0,l);
            e[l]=(old*amb[l]+direct*(old+gloss)*beam[0])/pi;
            amb[l]=old*amb[l]/pi;
          }
        }
        grade(off,j,...a);grade(on,j,...b);
        if(m.obj){
          darkSamples.push(luma(off,j));litSamples.push(luma(on,j));
          if(cut){
            grade(base,0,...amb);grade(plain,0,...e);
            for(const [n,pixels] of [off,on].entries()){
              const value=luma(pixels,j);
              cuts[n].push(value);gain[n].push(value-luma(n?plain:base,0));
            }
          }
        }else if(beam[1]>beam[0]){
          grade(plain,0,...d);
          const diff=Math.max(...[0,1,2].map(l=>plain[l]-on[j+l]));
          if(diff>0){casts.push(diff);part[m.surface]=(part[m.surface]??0)+1;}
        }
      }
      eq(darkSamples.length,cover.seen);ok(cover.seen>0);
      const report={cover,six:[...six],clay:cuts[0].length,cast:casts.length,receivers:part,
        drop:quantiles(casts),luma:[darkSamples,litSamples].map(quantiles),edges:cuts.map(quantiles),
        edgeGain:gain.map(quantiles),changed:gain.map(v=>v.filter(x=>x>0).length),
        raw:[off,on].map(digest),extent:[],changedByBeam:0};
      let minX=w,minY=w,maxX=-1,maxY=-1;
      for(let i=0;i<ids.length;i++)if(materials[ids[i]]?.obj){
        minX=Math.min(minX,i%w);minY=Math.min(minY,Math.floor(i/w));
        maxX=Math.max(maxX,i%w);maxY=Math.max(maxY,Math.floor(i/w));
        if(difference(off,on,i*3))report.changedByBeam++;
      }
      report.extent=[minX,minY,maxX,maxY];
      console.log('Illumination',view.t,JSON.stringify(report));
      return {off,on,report};
    }
    return inspect;
  }
  return {light,hashes};
}
