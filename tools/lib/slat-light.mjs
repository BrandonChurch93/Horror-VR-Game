// R601. Explain a weak result even when the main meter reports zero
// qualifying cells. Read the original bytes only. Never brighten the scene.
// node tools/lib/slat-light.mjs OLD_PREFIX NEW_PREFIX [crate|lean]
import assert from 'node:assert/strict';
import {load,itinerary} from './passage-live.mjs';
import {loadCopy} from './slat-live.mjs';
import {pixels,paired} from './slat-check.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
// Rec.709 weights on the encoded RGB values, as used in the
// existing grid test. Integer sums keep a delta of 12 exactly 12.
const Y=(b,i)=>2126*b[i]+7152*b[i+1]+722*b[i+2];
const round=x=>+x.toFixed(4),scale=10000;
function readEye(n,e,runs,[a,b,again]){
  assert(a.equals(again));
  eq([a.length,b.length],[6*n*n,6*n*n]);
  const side=n+1,area=new Float64Array(side*side),at=(x,y)=>3*((2*y+e)*n+x);
  for(let y=0;y<n;y++){
    let line=0;
    for(let x=0;x<n;x++){
      const i=at(x,y);
      line+=Y(a,i)-Y(b,i);
      area[(y+1)*side+x+1]=line+area[y*side+x+1];
    }
  }
  let max=0,main=0,blocks=0;
  for(let y=0;y<=n-4;y++)for(let x=0;x<=n-4;x++){
    const j=y*side+x,k=j+4*side;
    const d=Math.abs(area[k+4]-area[k]-area[j+4]+area[j]);
    max=Math.max(max,d);
    if((x%4===0)&&(y%4===0)){
      main=Math.max(main,d);
      blocks+=+(d>12*scale*16);
    }
  }
  // Separately measure displayed grey values under the projected
  // silhouette of the actual head, including obstructions and edges.
  let full=0,absent=0,delta=0,peak=0,above=0,total=0;
  for(const [first,count] of runs)for(let j=first;j<first+count;j++){
    const i=at(j%n,Math.floor(j/n)),A=Y(a,i),B=Y(b,i),d=Math.abs(A-B);
    full+=A;absent+=B;delta+=d;peak=Math.max(peak,d);total++;above+=+(d>12*scale);
  }
  assert(total);
  return {blocks,main:round(main/16/scale),any:round(max/16/scale),total,above,
    headMean:round(full/total/scale),backgroundMean:round(absent/total/scale),
    headDelta:round(delta/total/scale),headPeak:round(peak/scale)};
}
// A bright cell spanning the boundaries in both axes, on the right only.
const z=Buffer.alloc(6*8*8),lit=z.map((_,i)=>{
  const x=Math.floor(i/3)%16,y=Math.floor(i/48);
  return x>=10&&x<14&&y>=2&&y<6?40:0;
});
const probe=e=>readEye(8,e,[[0,64]],[lit,z,lit]);
eq([probe(0).any,probe(1).main,probe(1).any,probe(1).blocks,probe(1).above],[0,10,40,0,16]);
const [oldPrefix,newPrefix,only,...extras]=process.argv.slice(2);
eq(extras,[]);assert(oldPrefix&&newPrefix&&oldPrefix!==newPrefix);
if(only)assert(['crate','lean'].includes(only));
const out=[];
for(const mode of only?[only]:['crate','lean']){
  const control=oldPrefix+'-'+mode,test=newPrefix+'-'+mode;
  const a=load(control,mode).v,b=loadCopy(test,itinerary(mode)).v;
  paired(a,b);
  for(const step of [10800,10815,10875]){
    const row={mode,step};
    for(const [v,dir,key] of [[a,control,'before'],[b,test,'after']]){
      const shot=v.shots.find(f=>f.step===step),r=v.log[shot.index];
      eq([v.eye,r.t,r.player.hidden,r.veil.dark,r.veil.cut,r.torch.on,r.tabletState],
        [640,step/60-.25,'H14',0,0,false,false]);
      const rgb=await pixels(dir,shot,v.eye),grid=contrast(rgb[0],rgb[1],v.eye);
      row.t=r.t;
      row[key]=shot.head.map((runs,e)=>{
        const obs=readEye(v.eye,e,runs,rgb);
        eq(obs.blocks,grid[e].changed);
        assert(obs.any>=obs.main);
        return obs;
      });
    }
    out.push(row);console.log('Luma',JSON.stringify(row));
  }
}
console.log('Unscaled luminance',hash(out));
