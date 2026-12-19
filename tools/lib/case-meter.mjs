// R453. Work in each real viewport, with integer pixel centres in its
// own coordinates. "Clear" means clear of the moving wood, not necessarily
// of hands, glass, a prompt, the key or the rest of the case. Thus we also
// measure the colour of those pixels in the unmodified display images.
import assert from 'node:assert/strict';
import {cast} from './case-rays.mjs';

const eq=assert.deepEqual;
function grid(f,e){
  const {width:W,height:H,state:{views}}=f;
  const {world,projection,viewport}=views[e],w=W/views.length;
  eq(viewport,[w*e,0,w,H]);assert(Number.isInteger(w));
  const off=i=>3*(Math.floor(i/w)*W+w*e+i%w);
  return {width:w,height:H,world,projection,off};
}

// No threshold for a change. Report its bounds including the full
// post-process (not just the geometry). Count strong red and green by
// the existing QA 7 colour cutoffs, but on the original unsaved RGB.
const red=(b,i)=>b[i]>155&&b[i]-b[i+1]>70&&b[i]-b[i+2]>60;
const green=(b,i)=>b[i+1]>145&&b[i+1]-b[i]>60&&b[i+1]-b[i+2]>25;
const warm=(b,i)=>b[i]>b[i+1]&&b[i]>b[i+2];
const differs=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
export function delta(f,e,prior,after){
  const {width:w,height:h,off}=grid(f,e);
  eq(prior.length,after.length);eq(prior.length,3*f.width*f.height);
  let n=0,x0=w,y0=h,x1=-1,y1=-1;
  for(let j=0;j<w*h;j++){
    if(!differs(prior,after,off(j)))continue;
    const x=j%w,y=Math.floor(j/w);n++;
    x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
  }
  return {all:w*h,changed:n,bounds:n?[x0,y0,x1,y1]:null};
}

export function project(f,e,geometry,mark,image,prior){
  const v=grid(f,e),{report,clear}=cast(v,{...f.state.piece,...mark},geometry);
  let strongRed=0,strongGreen=0,redLed=0,different=0;
  for(const i of clear){
    const j=v.off(i);
    strongRed+=+red(image,j);strongGreen+=+green(image,j);redLed+=+warm(image,j);
    if(prior&&differs(prior,image,j))different++;
  }
  return {report,clear,strongRed,strongGreen,redLed,different};
}

// Demand a dim red return between bright samples at the *same* pixel.
// If a comparison is supplied require it to differ from the old build
// on all three instants as well. No assumption about moving hands.
export function blink(f,e,clear,rgb,base){
  const {off,width:w,height:h}=grid(f,e);
  const mask=new Uint8Array(w*h);
  let count=0,again=0,largest=0,peak=0,bounds=null;
  for(const i of clear){
    const j=off(i),{red:a,dim:b,ready:c}=rgb;
    if(!red(a,j)||!warm(b,j)||!red(c,j)||a[j]<=b[j]||c[j]<=b[j])continue;
    if(base&&(!differs(base.red,a,j)||!differs(base.dim,b,j)||!differs(base.ready,c,j)))continue;
    peak=Math.max(peak,Math.min(a[j],c[j])-b[j]);
    if(!differs(a,c,j))again++;
    mask[i]=1;count++;
  }
  for(const i of clear)if(mask[i]){
    const q=[i];mask[i]=0;
    let x0=w,y0=h,x1=-1,y1=-1;
    for(let k=0;k<q.length;k++){
      const p=q[k],x=p%w,y=Math.floor(p/w);
      x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
      for(const j of [p-w,p+w,x?p-1:-1,x<w-1?p+1:-1]){
        if(mask[j]){mask[j]=0;q.push(j);}
      }
    }
    if(q.length>largest){largest=q.length;bounds=[x0,y0,x1,y1];}
  }
  return {count,again,peak,largest,bounds};
}
