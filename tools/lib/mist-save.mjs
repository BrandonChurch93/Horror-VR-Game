// One original RGB record per distinct frame. Use only lossless formats;
// bytewise differences from another frame are storage, not a test metric.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,statfsSync,linkSync,realpathSync,lstatSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {deflateRawSync,inflateRawSync,gunzipSync} from 'node:zlib';
import {sha} from './locker-night.mjs';
import sharp from 'sharp';

export function store(dir,paired,{reuseIdentical=false}={}){
  const seen=new Map(),cache=new Map(),files={};
  // Desktop dither varies with the body step. Store a lossless delta
  // against the SAME step, not a different frame of the room. Each
  // session remains independently readable, including the base RGB.
  const match=paired?JSON.parse(gunzipSync(read(join(paired,'session.json.gz')))):null;
  if(reuseIdentical)assert(match);
  // Capture the new image FIRST. For exact matches only, the immutable
  // lossless bytes can have a second directory entry. A difference image
  // is reusable only when its full base has already been recorded here.
  async function identical(tag,id,rgb){
    const f=match.frames.find(x=>x.tag===tag);
    if(f?.raw!==id||seen.has(id))return;
    const meta=match.files[id];
    if(meta.from&&!files[meta.from])return;
    assert((await decode(paired,match.files,id)).equals(rgb));
    const where=join(paired,meta.path),name='same-'+tag+(meta.from?'.rgbz':'.webp');
    assert.equal(realpathSync(where),resolve(where));
    assert(lstatSync(where).isFile()&&/^[a-zA-Z0-9-]+$/.test(tag));
    linkSync(where,join(dir,name));files[id]={...meta,path:name};
    assert((await decode(dir,files,id)).equals(rgb));
    cache.set(tag,rgb);seen.set(id,tag);
  }
  async function pair(tag){
    const f=match?.frames.find(x=>x.tag===tag);
    if(!f)return;
    const meta=match.files[f.raw];
    if(meta.from)return;
    const rgb=await decode(paired,match.files,f.raw);
    if(!files[f.raw]){
      const where=join(paired,meta.path),name='base-'+meta.path;
      assert.equal(realpathSync(where),resolve(where));
      assert(lstatSync(where).isFile()&&meta.path===tag+'.webp');
      linkSync(where,join(dir,name)); // immutable; all writes use O_EXCL
      files[f.raw]={...meta,path:name};
      assert((await decode(dir,files,f.raw)).equals(rgb));
      cache.set('base-'+tag,rgb);seen.set(f.raw,'base-'+tag);
    }
    return rgb;
  }
  const add=(key,b)=>{
    const s=statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+b.length+1024*1024,'scratch reserve');
    write(join(dir,key),b,{flag:'wx'});assert(read(join(dir,key)).equals(b));
  };
  async function save(tag,png,base){
    const {data:rgb,info:{width,height,channels}}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
    assert.equal(channels,3);
    const id=sha(rgb);
    if(reuseIdentical)await identical(tag,id,rgb);
    const exact=reuseIdentical?null:await pair(tag);
    if(!seen.has(id)){
      const name=tag+'.rgbz',first=exact??cache.get(base);
      let data,from=null;
      if(first){
        assert.equal(rgb.length,first.length);
        const delta=Buffer.allocUnsafe(rgb.length);
        for(let i=0;i<rgb.length;i++)delta[i]=rgb[i]^first[i];
        data=deflateRawSync(delta,{level:6});
        from=sha(first);
      }
      if(!data||data.length>rgb.length/9){
        const lossless=await sharp(rgb,{raw:{width,height,channels}}).webp({lossless:true,effort:4}).toBuffer();
        if(!data||lossless.length<data.length){data=lossless;from=null;}
      }
      const path=from?name:tag+'.webp';
      add(path,data);files[id]={path,width,height,from,stored:sha(data),bytes:data.length};
      seen.set(id,tag);
      assert((await decode(dir,files,id)).equals(rgb));
    }else assert(cache.get(seen.get(id)).equals(rgb));
    cache.set(tag,rgb);
    return {raw:id,png:sha(png),width,height,rgb};
  }
  return {files,add,save};
}

export async function decode(dir,files,id,cache=new Map()){
  if(cache.has(id))return cache.get(id);
  const f=files[id];
  assert(f&&/^[a-zA-Z0-9-]+\.(webp|rgbz)$/.test(f.path));
  const b=read(join(dir,f.path));assert.equal(b.length,f.bytes);assert.equal(sha(b),f.stored);
  const n=f.width*f.height*3;
  let rgb;
  if(f.from){
    const reference=files[f.from];assert(reference&&!reference.from);
    const prior=await decode(dir,files,f.from,cache);
    rgb=inflateRawSync(b,{maxOutputLength:n});
    assert.equal(prior.length,n);for(let i=0;i<n;i++)rgb[i]^=prior[i];
  }else rgb=await sharp(b).removeAlpha().raw().toBuffer();
  assert.equal(rgb.length,n);assert.equal(sha(rgb),id);cache.set(id,rgb);return rgb;
}
