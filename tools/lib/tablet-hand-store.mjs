// R429. Keep each stereo control in full. In a zero-step pair most of the
// RGB bytes agree. Store the XOR against the *original* lossless shot.
import a from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {deflateSync,inflateSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import {hash} from './tablet-warning-fixture.mjs';
import {pack} from './valve-sight-live.mjs';

const eq=a.deepEqual;
const later=['blank','again','second','third'];
const xor=(l,r)=>{
  eq(l.length,r.length);
  const out=Buffer.allocUnsafe(l.length);
  for(let k=0;k<l.length;k++)out[k]=l[k]^r[k];
  return out;
};
async function raw(bytes,w,h,format){
  const img=sharp(bytes),m=await img.metadata();
  eq([m.width,m.height,m.format],[w,h,format]);
  const rgb=await img.removeAlpha().toColourspace('srgb').raw().toBuffer();
  eq(rgb.length,w*h*3);return rgb;
}
export async function unpack(dir,id,m,w,h){
  a(/^[a-z]+$/.test(id));
  eq([m.name,m.width,m.height],[id+'.webp',w,h]);
  const file=read(join(dir,m.name));eq(hash(file),m.digest);
  const live=await raw(file,w,h,'webp');eq(hash(live),m.rgb);
  const result={live};
  for(const key of later){
    if(!m[key])continue;
    const entry=m[key];eq(entry.name,id+'-'+key+'.xor');
    const bytes=read(join(dir,entry.name));eq(hash(bytes),entry.digest);
    result[key]=xor(live,inflateSync(bytes,{maxOutputLength:live.length}));
    eq(hash(result[key]),entry.rgb);
  }
  return result;
}
export async function store(tag,id,frames,w,h){
  const dir='out/work/tablet-warning-'+tag;
  const m=await pack(tag,id,frames.live,w,h);
  const original=await raw(frames.live,w,h,'png');
  for(const key of later){
    if(!frames[key])continue;
    const alt=await raw(frames[key],w,h,'png');
    const name=id+'-'+key+'.xor',data=deflateSync(xor(original,alt));
    write(join(dir,name),data,{flag:'wx'});
    m[key]={name,digest:hash(data),rgb:hash(alt)};
  }
  const restored=await unpack(dir,id,m,w,h);
  for(const [k,b] of Object.entries(frames))a(restored[k].equals(await raw(b,w,h,'png')));
  return m;
}
