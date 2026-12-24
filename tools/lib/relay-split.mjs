// Shared independent measurements for R659–662 and R673–674. Split before
// measuring, so a pixel crossing the centre never moves to the other eye.
// Independent of the GL sampler, projection grid and gameplay modules.
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
const eq=assert.deepStrictEqual,n=640,clip=[0,1],f=x=>+x.toFixed(6);
export {halves,pixels,match,matrix,diff,recount,support,marks};
function halves(b){
  const split=clip.map(()=>Buffer.allocUnsafe(3*n*n));
  for(let y=0,i=0;y<n;y++)for(const e of clip){
    b.copy(split[e],3*n*y,i,i+3*n);i+=3*n;
  }
  return split;
}
function pixels(eye,without,runs){
  const mask=Buffer.alloc(n*n);
  let projected=0;
  for(const [a,len] of runs){
    assert(a>=0&&len>0&&a+len<=n*n);mask.fill(1,a,a+len);projected+=len;
  }
  let changed=0,strong=0,inside=0,headStrong=0,peakSum=0;
  for(let i=0;i<eye.length;i+=3){
    const d=eye[i]-without[i],g=eye[i+1]-without[i+1],b=eye[i+2]-without[i+2];
    if(!(d||g||b))continue;
    const delta=Math.abs(d+g+b),h=mask[i/3];
    changed++;inside+=h;peakSum=Math.max(peakSum,delta);
    if(delta>9){strong++;headStrong+=h;}
  }
  return {changed,strong,projected,inside,headStrong,peakSum};
}
function match(row,live,eyes,daybreak=false){
  const size=3*n;
  for(const e of clip){
    for(let y=0;y<n;y++)assert(live.subarray((2*y+e)*size,(2*y+e+1)*size)
      .equals(eyes[e].subarray(y*size,(y+1)*size)),'wrong live eye '+e);
    const {range}=row;
    let peak=0,sum=0,lit=0,bright=0;
    for(let i=0,a=eyes[e];i<a.length;i+=3){
      const l=Math.max(a[i],a[i+1],a[i+2]);
      if(l)lit++;
      if(l>=128)bright++;
      peak=Math.max(peak,l);sum+=a[i]+a[i+1]+a[i+2];
    }
    eq(range[e],{peak,lit,...(daybreak&&row.m!=='probe'?{bright}:{}),mean:f(sum/(3*n*n))});
  }
}
// Cast every eye ray into the plane's own coordinates. Evaluate the
// surface at z=0, counting real RGB changes only at eligible samples.
const matrix=x=>new Matrix4().fromArray(x);
const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function recount(d,parts,e,which,b){
  const lens=d.eyes[e],item=d.faces[which],[width,height]=item.size;
  eq(lens.vp,[e*n,0,n,n]);
  const m=matrix(item.world).invert().multiply(matrix(lens.view)).multiply(matrix(lens.proj).invert()).elements;
  const a=b.live,c=b.bare??a,off=b.noTablet??b.clear,none=b.clear;
  const bins=Array.from({length:which==='tiles'?9:which==='strip'?4:1},()=>({
    pixels:0,visible:0,plain:0,ink:0,lost:0,bright:0,peak:0
  }));
  for(let y=0;y<n;y++){
    const Y=1-(2*y+1)/n;
    for(let x=0;x<n;x++){
      const X=(2*x+1)/n-1,Z=-(m[2]*X+m[6]*Y+m[14])/m[10];
      if(Z<-1||Z>1)continue;
      const w=m[3]*X+m[7]*Y+m[11]*Z+m[15];
      if(w<=0)continue;
      const u=.5+(m[0]*X+m[4]*Y+m[8]*Z+m[12])/(width*w);
      if(u<0||u>=1)continue;
      const v=.5-(m[1]*X+m[5]*Y+m[9]*Z+m[13])/(height*w);
      if(v<0||v>=1)continue;
      const i=(x+n*y)*3,part=bins[Math.floor((which==='tiles'?u:v)*bins.length)];
      const here=diff(a,off,i),plain=diff(c,none,i);
      part.pixels++;if(here){
        part.visible++;const peak=Math.max(a[i],a[i+1],a[i+2]);
        if(peak>=128)part.bright++;part.peak=Math.max(part.peak,peak);
      }
      if(plain){part.plain++;if(!here)part.lost++;}
      if(diff(a,c,i))part.ink++;
    }
  }
  eq(parts,bins,which+' samples in eye '+e);return bins;
}
// Independent set differences on the split images. The two pairs share
// the same prompt (grip test) or the same grip (letter test).
function support(a,b,c,d,reported,letters=false){
  const actual=new Set(),reference=new Set();
  for(let i=0;i<a.length;i+=3){
    if(diff(a,b,i))actual.add(i);
    if(diff(c,d,i))reference.add(i);
  }
  let common=0,altered=0;
  for(const i of reference)if(actual.has(i)){
    common++;if(diff(a,c,i)||diff(b,d,i))altered++;
  }
  const lost=reference.size-common,gained=actual.size-common;
  const details={};
  if(letters){
    details.missing=[];details.bright=0;
    for(const i of reference){
      if(!actual.has(i))details.missing.push([i/3%n,Math.floor(i/(3*n)),...([c,d,a].map(x=>x.readUIntBE(i,3)))]);
      if(c.subarray(i,i+3).some(channel=>channel>=128)){
        details.bright++;assert(actual.has(i)&&a.subarray(i,i+3).some(channel=>channel>=128));
      }
    }
  }
  eq(reported,{drawn:actual.size,possible:reference.size,lost,gained,altered,...details});
  return reported;
}
// The case marks sit on the negative-x front. Intersect the actual
// pixel-centre rays with that plane in world coordinates. This avoids
// the forward projection, bounds and homography in the first reader.
function marks(s,e,b,d){
  const eye=s.draw.eyes[e],m=matrix(eye.view).multiply(matrix(eye.proj).invert()).elements;
  const marks=[['tell',23.545,.06],['lens',22.88,.015]];
  const out=marks.map(()=>({pixels:0,red:0,green:0,ink:0}));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const X=(2*x+1)/n-1,Y=1-(2*y+1)/n;
    const Z=((59.2-.012)*(m[3]*X+m[7]*Y+m[15])-(m[0]*X+m[4]*Y+m[12]))/(m[8]-(59.2-.012)*m[11]);
    if(Z< -1||Z>1)continue;
    const w=m[3]*X+m[7]*Y+m[11]*Z+m[15];
    if(w<=0||Math.abs((m[1]*X+m[5]*Y+m[9]*Z+m[13])/w-1.25)>.025)continue;
    const z=(m[2]*X+m[6]*Y+m[10]*Z+m[14])/w;
    for(let j=0;j<marks.length;j++){
      const [,centre,half]=marks[j];
      if(Math.abs(z-centre)>half)continue;
      const i=(y*n+x)*3,t=out[j],a=b.live;
      t.pixels++;
      if(a[i]-a[i+1]>12&&a[i]-a[i+2]>12)t.red++;
      if(a[i+1]-a[i]>12&&a[i+1]-a[i+2]>12)t.green++;
      if(b.bare&&diff(a,b.bare,i))t.ink++;
    }
  }
  eq(out,[d.tell,d.lens]);return out;
}
