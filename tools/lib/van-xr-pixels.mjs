// R493. Lossless stereo frames, not presentation JPEGs. A projection
// can hit a head behind an opaque van. Count the effect on the actual
// picture and keep both views and both forms of evidence separate.
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,readdirSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {apart,contrast} from './xr-booth-meter.mjs';
const eq=assert.deepEqual;

function filename(label,i){
  assert(/^[a-z0-9-]+$/.test(label)&&Number.isInteger(i)&&i>=0&&i<3);
  return label+(i?'-xor'+i:'')+'.webp';
}
function xor(src,base){
  eq(src.length,base.length);
  const out=Buffer.alloc(src.length);
  for(let i=0;i<src.length;i++)out[i]=src[i]^base[i];
  return out;
}
async function rgb(bytes,n,format){
  const im=sharp(bytes,{failOn:'warning',limitInputPixels:2*n*n});
  const m=await im.metadata();
  eq([m.format,m.width,m.height,m.depth],[format,2*n,n,'uchar']);
  const raw=await im.removeAlpha().raw().toBuffer();eq(raw.length,6*n*n);
  return raw;
}
function probe(data,f,n){
  eq([0,1].map(k=>gl(data,n,k)),f.gl,'independent GL readout');
}
export async function store(s,save,n){
  const prefix='data:image/png;base64,';
  let base;
  for(const [i,f] of s.frames.entries()){
    assert(f.url.startsWith(prefix));
    const png=Buffer.from(f.url.slice(prefix.length),'base64');
    const pixels=await rgb(png,n,'png');probe(pixels,f,n);
    const image={raw:sha(png),rgb:sha(pixels)};
    if(!i||!pixels.equals(base)){
      const delta=i?xor(pixels,base):pixels;
      const opts={raw:{width:2*n,height:n,channels:3}};
      const b=await sharp(delta,opts).webp({lossless:true,effort:5}).toBuffer();
      assert((await rgb(b,n,'webp')).equals(delta));
      image.webp=sha(b);save(filename(s.label,i),b);
    }
    base??=pixels;
    f.image=image;delete f.url;
  }
}
export async function unpack(s,get,n){
  const images=[];
  for(const [i,f] of s.frames.entries()){
    const {image:h}=f;
    assert(/^[0-9a-f]{64}$/.test(h.raw));
    let data;
    if(h.webp){
      const b=get(filename(s.label,i));
      eq(sha(b),h.webp,'lossless bytes');
      const pixels=await rgb(b,n,'webp');
      data=i?xor(pixels,images[0]):pixels;
    }else{assert(i>0);data=images[0];}
    eq(sha(data),h.rgb,'original RGB');probe(data,f,n);images.push(data);
  }
  return images;
}

export function score(normal,removed,repeated,n,head,rays){
  assert(normal.equals(repeated),'restoration did not restore the RGB');
  assert(head?.length===2);
  const grid=contrast(normal,removed,n),change=apart(normal,removed,n);
  return [0,1].map(e=>{
    const v=compareEye(normal,removed,n,e,head[e]);
    eq(v.strong,change[e].changed); // RGB sum, NOT sum of absolute differences
    if(rays&&n===320)eq(v.coarse,rays[e],'head projections disagree');
    return {...v,change:change[e],grid:grid[e]};
  });
}

export async function examine(v,dir,subject='listener',source){
  assert(subject==='statue'||subject==='listener');
  assert(source===undefined||source instanceof Map);
  const index=subject==='statue'?0:2;
  const n=v.eye,files=new Set(['observations.json.gz','visit.json.gz']);
  const get=f=>{
    assert(!files.has(f));files.add(f);
    if(source){assert(source.has(f));return source.get(f);}
    const path=join(dir,f);eq(realpathSync(path),resolve(path));
    assert(lstatSync(path).isFile());return read(path);
  };
  const out=[];let last=-1,parts;
  for(const s of v.shots){
    assert(Number.isSafeInteger(s.index)&&s.index>last);last=s.index;
    const r=v.log[s.index];
    eq([s.clock,s.step],[r.clock,r.game.steps]);
    const compare=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq(s.frames.map(f=>f.mask),compare?[false,true,false]:[false]);
    if(compare){
      parts??=s.parts;assert(parts>0);eq(s.parts,parts);
    }else eq([s.parts,s.head],[undefined,undefined]);
    for(const [i,f] of s.frames.entries()){
      eq(f.frame,r.count+1+i,s.label);
      eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines],s.label);
    }
    const [normal,removed,repeat]=await unpack(s,get,n);
    const black=normal.every(v=>v===0);
    if(r.caught?.black)assert(black,'a lit frame after the catch cut');
    const eyes=compare?score(normal,removed,repeat,n,s.head,r.rays):null;
    const a=r.actors?.[index],p=r.figures?.[index];
    if(compare)eq(a.id,subject);
    out.push({label:s.label,phase:r.phase,body:r.game.phase,clock:r.clock,step:r.game.steps,
      catchStep:r.catch?.steps,t:r.t,offered:r.cur?.code,words:r.lines,hidden:r.player?.hidden,
      actor:a?.mode,drawn:p?.shown,at:p?.at,cut:r.veil.cut,black,eyes,rgb:s.frames[0].image.rgb});
  }
  eq([...files].sort(),(source?[...source.keys()]:readdirSync(dir)).sort());
  return out;
}
