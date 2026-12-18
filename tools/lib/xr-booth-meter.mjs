// QA 16. Two different existing measures. Work on original, unscaled
// stereo RGB; never on a labelled plate, crop or status JPEG.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const rgb=(n,e,x,y)=>3*((2*y+e)*n+x);
const sum=(b,k)=>b[k]+b[k+1]+b[k+2];
const luma=(b,k)=>.2126*b[k]+.7152*b[k+1]+.0722*b[k+2];
const same=(a,b,k)=>a[k]===b[k]&&a[k+1]===b[k+1]&&a[k+2]===b[k+2];
const one=v=>+v.toFixed(1);
const eye=e=>e?'right':'left';
function valid(n,list){
  assert(Number.isSafeInteger(n)&&n>0&&n%4===0);
  for(const b of list)assert(Buffer.isBuffer(b)&&b.length===6*n*n);
}

// tools/xrtest.mjs apart: the absolute difference of the two channel
// SUMS, not the sum of absolute differences. Optional second pair: how
// many beam changes survive *unchanged* without the stand-in's meshes?
export function apart(a,b,n,omitted=null){
  if(omitted)assert.equal(omitted.length,2);
  valid(n,[a,b,...(omitted??[])]);
  return [0,1].map(e=>{
    let changed=0,bright=0,stable=0,sa=0,sb=0,overlap=0,distinct=0;
    const bounds=[n,n,-1,-1];
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=rgb(n,e,x,y),A=sum(a,k),B=sum(b,k);
      if(Math.abs(A-B)<=9)continue;
      changed++;bright+=Number(A>B);sa+=A;sb+=B;
      if(omitted){
        if(same(a,omitted[0],k)&&same(b,omitted[1],k))stable++;
        const C=sum(omitted[0],k),D=sum(omitted[1],k);
        // Does the pixel brighten AND respond to removing the meshes in
        // BOTH beam states? Is the light response itself different there?
        // These are picture differences; this is not a material ID buffer.
        if(A>B&&Math.abs(A-C)>9&&Math.abs(B-D)>9){
          overlap++;if(Math.abs((A-B)-(C-D))>9)distinct++;
        }
      }
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
      bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    }
    const mean=v=>changed?v/changed/3:null;
    return {eye:eye(e),of:n*n,changed,bright,darker:changed-bright,mean:mean(sa),other:mean(sb),
      bounds:changed?bounds:null,...(omitted?{sameWithoutMeshes:stable,overlap,distinct}:{})};
  });
}

// Sensitivity only. Each of the 16 origins partitions one eye into 4x4
// cells, ignoring partial boundary cells. Do not add the overlapping
// counts together or use a better origin to replace the owner's grid.
export function sensitivity(a,b,n,grid){
  valid(n,[a,b]);
  return [0,1].map(e=>{
    const cells=Array.from({length:16},()=>({count:0,delta:0,darker:0}));
    const f=new Float64Array(n*n),g=new Float64Array(n*n);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=rgb(n,e,x,y);f[y*n+x]=luma(a,k)/16;g[y*n+x]=luma(b,k)/16;
    }
    const bounds=[n,n,-1,-1];
    for(let y=0;y<=n-4;y++)for(let x=0;x<=n-4;x++){
      let full=0,empty=0;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
        const k=(i+y)*n+x+j;full+=f[k];empty+=g[k];
      }
      const delta=Math.abs(full-empty);
      if(delta<=12)continue;
      const c=cells[4*(y%4)+x%4];
      c.count++;c.delta+=delta;c.darker+=Number(empty>full);
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
      bounds[2]=Math.max(bounds[2],x+3);bounds[3]=Math.max(bounds[3],y+3);
    }
    const counts=cells.map(c=>c.count),means=cells.map(c=>c.count?one(c.delta/c.count):0);
    assert.deepEqual([counts[0],cells[0].darker,means[0]],
      [grid[e].changed,grid[e].darker,grid[e].meanDifference]);
    const span=v=>[Math.min(...v),Math.max(...v)];
    return {eye:eye(e),countRange:span(counts),meanRange:span(means),
      originsClearing:counts.filter((c,j)=>c>=12&&means[j]>=16).length,
      bounds:bounds[2]<0?null:bounds};
  });
}

// tools/xrhides.mjs grid / differ. Float64 per cell, same addition order
// and same rounding point. Bounds here are inclusive whole pixels per eye.
export function contrast(a,b,n){
  valid(n,[a,b]);
  const w=n/4;
  return [0,1].map(e=>{
    const A=new Float64Array(w*w),B=new Float64Array(w*w);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=rgb(n,e,x,y),j=Math.floor(y/4)*w+Math.floor(x/4);
      A[j]+=luma(a,k)/16;B[j]+=luma(b,k)/16;
    }
    let changed=0,bright=0,max=0,total=0,sa=0,sb=0;
    const bounds=[n,n,-1,-1];
    for(let j=0;j<A.length;j++){
      const d=Math.abs(A[j]-B[j]);
      if(d<=12)continue;
      const x=4*(j%w),y=4*Math.floor(j/w);
      changed++;total+=d;max=Math.max(max,d);sa+=A[j];sb+=B[j];bright+=Number(A[j]>B[j]);
      bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
      bounds[2]=Math.max(bounds[2],x+3);bounds[3]=Math.max(bounds[3],y+3);
    }
    const mean=v=>changed?one(v/changed):null,delta=mean(total)??0;
    return {eye:eye(e),squares:A.length,changed,bright,darker:changed-bright,meanDifference:delta,
      greatestDifference:one(max),itsBrightness:mean(sa),behindIt:mean(sb),bounds:changed?bounds:null,
      clears:changed>=12&&delta>=16};
  });
}

// Restoration is checked exactly, not only to the difference threshold.
// xrtest's own empty-frame noise test remains separate (its two frames
// advanced in time); here the repeat is the shown figure, at one instant.
export const enough=p=>p.changed>=50;
export const reaches=p=>p.changed/p.of>=.01&&p.mean>p.other;
export function selfTest(){
  const n=20,zero=Buffer.alloc(6*n*n),a=Buffer.from(zero),b=Buffer.from(zero);
  a[0]=9;a[3]=10;a[6]=42;b[7]=42;
  const m=rgb(n,1,19,19);b[m+2]=30;
  const [L,R]=apart(a,b,n,[a,zero]);
  assert.deepEqual([L.changed,L.mean,L.bright,L.sameWithoutMeshes,L.bounds],[1,10/3,1,1,[1,0,1,0]]);
  assert.deepEqual([R.changed,R.other,R.darker,R.sameWithoutMeshes,R.bounds],[1,10,1,0,[19,19,19,19]]);
  const lit=Buffer.from(zero),muted=Buffer.from(zero);
  lit[0]=70;muted[0]=20;
  const altered=apart(lit,muted,n,[zero,zero])[0],common=apart(lit,muted,n,[lit,muted])[0];
  assert.deepEqual([altered.sameWithoutMeshes,altered.overlap,altered.distinct],[0,1,1]);
  assert.deepEqual([common.sameWithoutMeshes,common.overlap,common.distinct],[1,0,0]);
  lit[0]=100;muted[0]=60;
  const light=Buffer.from(zero),dark=Buffer.from(zero);light[0]=70;dark[0]=30;
  const equal=apart(lit,muted,n,[light,dark])[0];
  assert.deepEqual([equal.sameWithoutMeshes,equal.overlap,equal.distinct],[0,1,0]);
  assert(!reaches(L)&&!enough(L));
  assert(!reaches({...L,changed:4,mean:0}));
  assert(reaches({...L,changed:4})&&enough({...L,changed:50}));
  const test=(count,v)=>{
    const c=Buffer.from(zero);
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      if(Math.floor(y/4)*5+Math.floor(x/4)<count){
        const k=rgb(n,1,x,y);
        c.fill(v,k,k+3);
      }
    }
    const [l,r]=contrast(c,zero,n);
    assert.equal(l.changed,0);assert.equal(l.bounds,null);
    assert.equal(contrast(zero,c,n)[1].darker,r.changed);
    return r;
  };
  assert.equal(test(12,12).changed,0);
  assert(!test(11,20).clears);assert(!test(12,15).clears);
  const edge=test(12,16);
  assert(edge.clears);assert.deepEqual(edge.bounds,[0,0,19,11]);
  const solid=Buffer.alloc(zero.length,24);
  const moved=sensitivity(solid,zero,n,contrast(solid,zero,n));
  for(const m of moved)assert.deepEqual([m.countRange,m.meanRange,m.originsClearing,m.bounds],[[16,25],[24,24],16,[0,0,19,19]]);
  for(const m of sensitivity(zero,zero,n,contrast(zero,zero,n)))assert.deepEqual([m.originsClearing,m.bounds],[0,null]);
  assert.throws(()=>apart(a,b.subarray(1),n));
  assert.throws(()=>contrast(a,b,19));
  console.log('Booth meter: separate eyes, equal sums, strict cutoffs, sign, common beam, 4x4 grid, boundaries and truncation passed.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)selfTest();
