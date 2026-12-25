// R697. The two tests answer different questions. The four draws tell
// us how many screen pixels lost a contribution from the repair line.
// Separately, project the actual source ink through the measured LCD
// and locate it in the grip-only difference mask. Do not equate the
// number of source texels with a number of readable screen pixels.
// node tools/lib/valance-lcd.mjs [second recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Vector4} from 'three';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {obstruction} from './valance-eyes.mjs';
import {panel} from './valance-live.mjs';
import {pair} from './valance-run.mjs';

const eq=assert.deepStrictEqual,n=640,W=1024,H=128;
const at=(g)=>{
  const samples=g.result.sneak.observations.filter(o=>o.s.step===panel);
  eq(samples.length,1);return samples[0];
};
const matrix=a=>new Matrix4().fromArray(a);
const changed=(a,b,i)=>a.readUIntBE(i,3)!==b.readUIntBE(i,3);
// The inner handle is a unit box scaled by its world transform (way.js).
// Row two of the four-row plane spans y=0 to +h/4 in tablet coordinates.
// Bound both objects in metres along the eye axis, before projection.
// A nearer grip could really obstruct the row. Here even its nearest
// corner is farther away than the farthest corner of the message.
export function depths(s,e){
  const view=matrix(s.draw.eyes[e].view).invert(),f=s.draw.faces.strip;
  const [w,h]=f.size,bar=matrix(s.innerWorld),strip=matrix(f.world);
  const z=(m,x,y,d)=>-new Vector3(x,y,d).applyMatrix4(m).applyMatrix4(view).z;
  const ends=[-.5,.5],handle=[],text=[];
  for(const x of ends){
    for(const y of ends)for(const d of ends)handle.push(z(bar,x,y,d));
    for(const y of [0,.25])text.push(z(strip,x*w,y*h,0));
  }
  assert(Math.min(...text)>0&&Math.max(...text)<Math.min(...handle),'expected grip behind the message');
  const range=a=>[Math.min(...a),Math.max(...a)].map(x=>+x.toFixed(6));
  return {text:range(text),handle:range(handle)};
}
// Give the next trial a lower bound on the handle it must keep. Avoid
// approximating the slab by its middle plane: include its 8 mm depth
// (game/tablet.js). Count only pixels on entire rows below its lowest
// corner and the other tablet faces, not through a register of the text.
export function exposed({s,b},e){
  const lens=s.draw.eyes[e],faces=s.draw.faces,slab=faces.slab;
  const [w,h]=slab.size,z=.008/2;
  const p=matrix(lens.proj).multiply(matrix(lens.view).invert()).multiply(matrix(slab.world));
  const ends=[-.5,.5],ys=[];
  for(const x of ends)for(const y of ends)for(const d of [-z,z]){
    const a=new Vector4(x*w,y*h,d,1).applyMatrix4(p);
    assert(a.w>0&&Math.abs(a.z)<a.w);
    ys.push((1-a.y/a.w)*n/2);
  }
  for(const f of ['picture','strip','tiles'])ys.push(plane(lens,faces[f],n).box[3]);
  const first=Math.ceil(Math.max(...ys));
  assert(first>=0&&first<n);
  let solid=0,edge=0;
  for(let y=first;y<n;y++){
    let line=0;
    for(let x=0,j=3*n*(2*y+e);x<n;x++,j+=3){
      if(!changed(b.live,b.noInner,j))continue;
      assert(!changed(b.live,b.noTablet,j));
      if(b.live.readUIntBE(j,3)===0x8a8f96)line++;
      else edge++;
    }
    assert(line>0,'missing grip below tablet at row '+y);
    solid+=line;
  }
  return {first,rows:n-first,solid,edge};
}
export async function source(s){
  const {row,font,align,baseline,widths,image}=s.print;
  eq([row,font,align,baseline,widths.length,widths[0]],
    [s.draw.strip[1],'30px ui-monospace, Menlo, Consolas, monospace','start','middle',row.length+1,0]);
  eq(row,'Nothing broken right now.');
  assert(widths.every((v,i)=>Number.isFinite(v)&&(!i||v>widths[i-1]))&&widths.at(-1)<W-18);
  const prefix='data:image/png;base64,';assert(image.startsWith(prefix));
  const png=Buffer.from(image.slice(prefix.length),'base64');
  const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[W,H,3]);
  const cells=Array.from(row,(c,i)=>({c,x0:18+widths[i],x1:18+widths[i+1],ink:[]}));
  for(let y=H/4;y<H/2;y++)for(let x=0;x<W;x++){
    const j=3*(W*y+x);
    // Keep the solid green fill only. Exclude blending at the edge.
    if(data[j+1]<128||data[j+1]<=data[j])continue;
    const cell=cells.find(c=>x+.5>=c.x0&&x+.5<c.x1);
    assert(cell&&cell.c!==' ','unexpected source ink at '+x+','+y);
    cell.ink.push([x+.5,y+.5]);
  }
  assert(cells.every(c=>!!c.ink.length===(c.c!==' ')));
  return {cells,seal:sha(png),font,align,baseline,widths};
}
export function project(o,e,cells){
  const {s,b}=o,lens=s.draw.eyes[e],surface=s.draw.faces.strip;
  const [w,h]=surface.size,screen=plane(lens,surface,n);
  const P=matrix(lens.proj).multiply(matrix(lens.view).invert()).multiply(matrix(surface.world));
  const p=new Vector4(),row=[],marks=[];
  for(const [index,{ink,c}] of cells.entries()){
    if(!ink.length)continue;
    const indices=new Set(),hidden=new Set();
    let masked=0,restored=0,edge=0;
    for(const [u,v] of ink){
      p.set((u/W-.5)*w,(.5-v/H)*h,0,1).applyMatrix4(P);
      assert(p.w>0&&Math.abs(p.z)<p.w);
      const x=(1+p.x/p.w)*n/2,y=(1-p.y/p.w)*n/2;
      const back=screen.inside(x-.5,y-.5);
      assert(back&&Math.abs(back[0]*W-u)<1e-6&&Math.abs(back[1]*H-v)<1e-6);
      const j=3*((2*Math.floor(y)+e)*n+Math.floor(x));
      indices.add(j);
      if(!changed(b.live,b.noInner,j))continue;
      if(b.live.readUIntBE(j,3)!==0x8a8f96){
        // A blended boundary is not an opaque obstruction.
        edge++;continue;
      }
      assert(!changed(b.live,b.noRow,j));
      masked++;hidden.add(j);
      if(changed(b.noInner,b.noInnerRow,j))restored++;
    }
    const stat={position:index+1,c,source:ink.length,masked,restored,edge,samples:indices.size,covered:hidden.size};
    row.push(stat);if(masked)marks.push(stat);
  }
  return {eye:e?'right':'left',row,marks};
}
export async function attribution(sets){
  const a=at(sets.before),b=at(sets.after);
  eq([a.s.draw.eyes,a.s.draw.faces.strip,a.s.innerWorld,a.s.draw.strip],
    [b.s.draw.eyes,b.s.draw.faces.strip,b.s.innerWorld,b.s.draw.strip]);
  eq(Object.keys(a.b),Object.keys(b.b));
  for(const key of Object.keys(b.b))assert(a.b[key].equals(b.b[key]),key);
  assert(!a.s.print&&b.s.print);
  const {cells,...texture}=await source(b.s);
  const eyes=[0,1].map(e=>{
    const loss=obstruction(b,e);eq(loss,obstruction(a,e));
    const map=project(b,e,cells);
    const depth=depths(b.s,e);eq(depth,depths(a.s,e));
    const below=exposed(b,e);eq(below,exposed(a,e));
    return {...map,loss,depth,below};
  });
  return {step:panel,texture,eyes};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);sharp.cache(false);sharp.concurrency(1);
  const a=await attribution(await pair(process.argv[2]));
  for(const {eye,marks,loss,depth,below} of a.eyes)console.log('Message',eye,JSON.stringify({marks,loss,depth,below}));
  console.log('Source',hash(a),JSON.stringify(a.texture));
}
