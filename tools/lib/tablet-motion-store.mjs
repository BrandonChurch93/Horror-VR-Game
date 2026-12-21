// Consecutive moving images as lossless RGB differences. A stationary
// control is always relative to its own moving image, not the previous
// control. Never throw away a moving image when a redraw differs.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';

const eq=assert.deepEqual;
function xor(a,b){
  if(!b)return a;
  eq(a.length,b.length);
  const d=Buffer.alloc(a.length);
  for(let i=0;i<d.length;i++)d[i]=a[i]^b[i];
  return d;
}
async function decode(buf,n,format){
  const im=sharp(buf,{failOn:'warning',limitInputPixels:2*n*n}),m=await im.metadata();
  eq([m.depth,m.format,m.width,m.height],['uchar',format,2*n,n]);
  const raw=await im.removeAlpha().raw().toBuffer();eq(raw.length,6*n*n);return raw;
}
function probe(raw,n,f){
  eq([gl(raw,n,0),gl(raw,n,1)],f.gl,'independent stereo framebuffer read');
}
const name=(i,j)=>'set-'+i+'-'+j+'.webp';
export async function saveFrames(v,save){
  let base=null,bytes=0,count=0;
  const n=v.eye;
  for(const [i,s] of v.shots.entries())for(const [j,f] of s.frames.entries()){
    const prefix='data:image/png;base64,';
    assert(f.url.startsWith(prefix));
    const png=Buffer.from(f.url.slice(prefix.length),'base64'),rgb=await decode(png,n,'png');
    probe(rgb,n,f);
    const image={png:sha(png),rgb:sha(rgb)};
    if(!base||!base.equals(rgb)){
      const diff=xor(rgb,base);
      const b=await sharp(diff,{raw:{width:2*n,height:n,channels:3}}).webp({lossless:true,effort:3}).toBuffer();
      assert((await decode(b,n,'webp')).equals(diff));
      save(name(i,j),b);image.file=sha(b);bytes+=b.length;count++;
    }
    f.image=image;delete f.url;
    if(!j)base=rgb;
  }
  console.log('Lossless images',count,'bytes',bytes);
}
export async function load(dir){
  const files=new Set();
  function get(k){
    const p=join(dir,k);eq(realpathSync(p),resolve(p));
    assert(!files.has(k)&&lstatSync(p).isFile());files.add(k);return read(p);
  }
  const bytes=get('visit.json.gz'),obs=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes)),n=v.eye;
  assert([320,640].includes(n));
  const out=[],plain={...v,shots:v.shots.map(({frames,...s})=>({...s,frames:frames.map(({image,...r})=>r)}))};
  eq(plain,JSON.parse(gunzipSync(obs)),'independent frame list');
  let base;
  for(const [i,s] of v.shots.entries()){
    const set=[];
    for(const [j,f] of s.frames.entries()){
      const h=f.image;assert(/^[0-9a-f]{64}$/.test(h.png));let rgb=base;
      if(h.file){
        const b=get(name(i,j));eq(sha(b),h.file);
        rgb=xor(await decode(b,n,'webp'),base);assert(!base||!rgb.equals(base));
      }
      assert(rgb);eq(sha(rgb),h.rgb);probe(rgb,n,f);set.push(rgb);
      if(!j)base=rgb;
    }
    out.push(set);
  }
  eq(readdirSync(dir).sort(),[...files].sort());
  return {v,pixels:out,visit:sha(bytes),obs:sha(obs)};
}
