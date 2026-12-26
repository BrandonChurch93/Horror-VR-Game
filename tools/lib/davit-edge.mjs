// R717. Diagnose the failing visibility guard, without changing that
// guard or the subject under test. No browser, no new actor variant.
// node tools/lib/davit-edge.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {room} from './davit-room.mjs';
import {round} from './creature-geometry.mjs';
import {distances} from './parallax-depth.mjs';
const eq=assert.deepStrictEqual;
export const sweepSeal='1ce10ceeace7caaef58eb37e886c55f1955c34c1657321b58b296f0b5bc0e65e';
export async function edges(verbose=false){
  const examined=[],n=640;
  function inspect({name,k,eyes,proj,list,projected,near}){
    for(const [eye,counts] of projected.entries()){
      if(k<25&&!(name==='fixed'&&k>=10))continue;
      assert(counts.slice(0,3).every(c=>c>0)||k<12);
      if(counts[3]&&name!=='fixed')continue;
      const lens={view:eyes[eye].elements,proj},inv=eyes[eye].clone().invert();
      const glass=list.filter(f=>f.name==='bulb');
      const corners=glass.flatMap(f=>f.tri.map(p=>p.clone().applyMatrix4(inv)));
      // All vertices outside one plane certify a fully clipped mesh,
      // including subpixel triangles. A centre outside would not suffice.
      const extrema=fn=>Math.max(...corners.map(fn));
      const boundaries={
        right:extrema(p=>-p.x-p.z),left:extrema(p=>p.x-p.z),
        top:extrema(p=>-p.y-p.z),bottom:extrema(p=>p.y-p.z),
        near:extrema(p=>-p.z-near)
      };
      const outside=Object.entries(boundaries).filter(([,v])=>v<0).map(([key])=>key);
      const b=distances(lens,glass,null,n);
      let solo=0,visible=0;
      const cover={};
      if(b.bounds[2]>=0){
        const d=distances(lens,list,b.bounds,n);
        for(let i=0;i<n*n;i++)if(b.owner[i]){
          solo++;
          const key=d.names[d.owner[i]];
          if(key==='bulb')visible++;
          else cover[key]=(cover[key]??0)+1;
        }
      }
      if(outside.length)eq(solo,0);
      const cause=visible?'sampled':solo?'hidden':outside.length?'outside':'no centre';
      const c={name,k,eye,low:counts[3],solo,visible,cause,outside,cover,
        bounds:Object.values(boundaries).map(round)};
      examined.push(c);
      if(verbose&&(name==='fixed'&&k>=18&&k<=20))console.log('Gap',JSON.stringify(c));
    }
  }
  const {summary,rows}=await room(false,inspect);
  eq(hash(summary),sweepSeal);eq(summary.obscured.length,12);
  const fixed=examined.filter(c=>c.name==='fixed');
  eq(fixed.length,150);eq(fixed.filter(c=>!c.visible).map(c=>[c.k,c.eye]),[[19,0],[19,1]]);
  const late=examined.filter(c=>!c.low&&c.k>=25);
  eq([...new Set(late.map(c=>c.name))],summary.obscured);
  for(const r of rows)for(const eye of r.display)assert(eye.slice(0,3).every(p=>p[4]>0));
  const count=(samples,key)=>Object.fromEntries([...new Set(samples.map(key))].map(value=>
    [value,samples.filter(c=>key(c)===value).length]));
  const counts=ss=>({n:ss.length,ages:new Set(ss.map(c=>c.name+' '+c.k)).size,
    cause:count(ss,c=>c.cause),edge:count(ss,c=>c.outside.join('+')||'none')});
  const inputs=summary.obscured.map(name=>[name,counts(late.filter(c=>c.name===name))]);
  const result={sweep:sweepSeal,trace:hash(examined),gap:fixed.filter(c=>!c.visible),late:counts(late),inputs};
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const r=await edges(true);
  eq(r.late,{n:286,ages:173,cause:{outside:4,sampled:16,hidden:266},edge:{right:4,none:282}});
  eq(hash(r),'e26e9df29e7889a7e918fe5e196d0d3143a0e3c5319ae075d459318e781fe87f');
  console.log('Edges',hash(r),JSON.stringify(r));
}
