// R452. All measurements use the original decoded RGB, at the resolution
// actually read. The two eyes never share a grid cell.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {contrast} from './xr-booth-meter.mjs';

const eq=assert.deepEqual;
const Y=(p,k)=>.2126*p[k]+.7152*p[k+1]+.0722*p[k+2];
const one=n=>Number(n.toFixed(1));

// "Changed" in the frame comparison means different RGB, no tolerance.
// Keep the 4x4 comparison separate: only those cells are used to judge
// a stand-in in the dark. Count in the order of the XR booth test.
export function measure(a,b,{width,height},stereo){
  assert(Buffer.isBuffer(a)&&Buffer.isBuffer(b));
  const w=stereo?width/2:width,h=height;
  eq(a.length,3*width*h);eq(b.length,a.length);
  assert(w>0&&h>0&&w%4===0&&h%4===0&&(!stereo||w===h));
  const results=[];
  for(let e=0;e<(stereo?2:1);e++){
    const eye=stereo?(e?'right':'left'):'screen';
    let changed=0,dimmer=0,lower=0,sum=0,peak=0;
    let cells=0,delta=0,darker=0;
    const bounds=[w,h,-1,-1];
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      let A=0,B=0;
      for(let r=0;r<4;r++)for(let c=0;c<4;c++){
        const i=x+c,j=y+r,k=3*(width*j+e*w+i);
        const left=Y(a,k),right=Y(b,k);
        A+=left/16;B+=right/16;
        if(a[k]===b[k]&&a[k+1]===b[k+1]&&a[k+2]===b[k+2])continue;
        changed++;if(j>=h/2)lower++;
        if(left<right)dimmer++;
        const d=Math.abs(left-right);sum+=d;peak=Math.max(peak,d);
        bounds[0]=Math.min(bounds[0],i);bounds[1]=Math.min(bounds[1],j);
        bounds[2]=Math.max(bounds[2],i);bounds[3]=Math.max(bounds[3],j);
      }
      const d=Math.abs(A-B);
      if(d>12){cells++;delta+=d;if(A<B)darker++;}
    }
    const mean=cells?one(delta/cells):0;
    results.push({eye,pixels:w*h,changed,lower,dimmer,mean:changed?one(sum/changed):0,
      peak:one(peak),bounds:changed?bounds:null,grid:{cells,mean,darker,pass:cells>=12&&mean>=16}});
  }
  if(stereo)eq(results.map(r=>r.grid),contrast(a,b,w).map(r=>({
    cells:r.changed,mean:r.meanDifference,darker:r.darker,pass:r.clears})));
  return results;
}

// Perceived identity needs a human. Count loss of cells clearing the
// existing cutoff rather than claiming a change of zero if counts match.
export function overlap(fog,clear,{width,height},stereo){
  const w=stereo?width/2:width;
  for(const b of [...fog,...clear])eq(b.length,width*height*3);
  return Array.from({length:stereo?2:1},(_,e)=>{
    let both=0,onlyClear=0,onlyFog=0;
    for(let y=0;y<height;y+=4)for(let x=0;x<w;x+=4){
      const read=b=>{
        let a=0;
        for(let r=0;r<4;r++)for(let c=0;c<4;c++)
          a+=Y(b,3*((y+r)*width+x+c+e*w))/16;
        return a;
      };
      const hit=([a,b])=>Math.abs(read(a)-read(b))>12;
      const f=hit(fog),c=hit(clear);
      if(f&&c)both++;else if(c)onlyClear++;else if(f)onlyFog++;
    }
    return {both,onlyClear,onlyFog};
  });
}

export function selfTest(){
  const flat={width:24,height:16},xr={width:32,height:16},z=Buffer.alloc(3*24*16);
  const a=Buffer.from(z),b=Buffer.from(z);
  function set(p,off,w,n){
    for(let j=0;j<16;j++)p.fill(n,3*(24*j+off),3*(24*j+off+w));
  }
  const test=()=>measure(a,z,flat,false)[0];
  set(a,0,12,12);eq(test().grid.cells,0);
  set(a,0,12,15);eq(test().grid,{cells:12,mean:15,darker:0,pass:false});
  set(a,0,12,16);eq(test().grid,{cells:12,mean:16,darker:0,pass:true});
  set(b,4,12,19);eq(overlap([a,z],[b,z],flat,false),[{both:8,onlyClear:4,onlyFog:4}]);
  const left=Buffer.alloc(3*32*16),right=Buffer.from(left);
  for(let i=0;i<16;i++){left.fill(24,3*32*i,3*(32*i+16));right.fill(15,3*(32*i+16),3*32*(i+1));}
  const rows=measure(left,right,xr,true);
  eq(rows.map(r=>[r.changed,r.lower,r.grid.pass,r.grid.darker]),[[256,128,true,0],[256,128,false,16]]);
  eq(measure(left,left,xr,true).map(r=>r.changed),[0,0]);
  assert.throws(()=>measure(z,z,xr,true));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  selfTest();console.log('Matched booth grid; strict cut, eye split, rectangular frame and overlap checks passed');
}
