// Optional, lossless storage for the large R442 comparison. The first
// picture at each view stays a PNG. Store subsequent RGB frames by XOR
// against that view (or the matching shown figure for its omission).
// The transport digest is kept even when we save pixels, not PNG bytes.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {deflateRawSync,inflateRawSync} from 'node:zlib';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';

export const sha=b=>createHash('sha256').update(b).digest('hex');
export const packed='rgb-xor-1';
const digest=s=>assert.match(s,/^[0-9a-f]{64}$/);

async function decode(bytes,n){
  const im=sharp(bytes,{limitInputPixels:2*n*n});
  const {width,height,format}=await im.metadata();
  assert.deepEqual([format,width,height],['png',2*n,n]);
  const b=await im.removeAlpha().raw().toBuffer();
  assert.equal(b.length,6*n*n);
  return b;
}

function xor(a,b){
  assert.equal(a.length,b.length);
  const out=Buffer.alloc(a.length);
  for(let i=0;i<a.length;i++)out[i]=a[i]^b[i];
  return out;
}

function store(dir,suffix,data){
  const id=sha(data),file=join(dir,id+suffix);
  if(!existsSync(file))writeFileSync(file,data,{flag:'wx'});
  assert(readFileSync(file).equals(data));
  return id;
}

// One reader per study. An XOR reference must already have been verified,
// so a cycle, an unknown parent, or a truncated image cannot supply pixels.
export function frameReader(dir,n,format){
  assert(format===undefined||format===packed);
  const previous=new Map();
  return async f=>{
    digest(f.png);digest(f.rgb);
    let rgb;
    if(f.delta!==undefined){
      assert.equal(format,packed);
      const {from,hash}=f.delta;
      digest(from);digest(hash);
      const ref=previous.get(from);
      assert(ref,'Missing or forward RGB reference');
      const raw=readFileSync(join(dir,hash+'.xor'));
      assert.equal(sha(raw),hash);
      const diff=inflateRawSync(raw,{maxOutputLength:6*n*n});
      rgb=xor(ref,diff);
    }else{
      const data=readFileSync(join(dir,f.png+'.png'));
      assert.equal(sha(data),f.png);
      rgb=await decode(data,n);
    }
    assert.equal(sha(rgb),f.rgb);
    if(format===packed)previous.set(f.rgb,rgb);
    return rgb;
  };
}

export function frameWriter(dir,n,format){
  const seen=new Map(),bases=new Map(),readBack=frameReader(dir,n,format);
  return async (frames,view)=>{
    assert(['front','turn','rim'].includes(view));
    assert.deepEqual(frames.map(f=>f.masked),[false,true,false]);
    let shown;
    for(const f of frames){
      const prefix='data:image/png;base64,';
      assert(f.url.startsWith(prefix));
      const png=Buffer.from(f.url.slice(prefix.length),'base64');
      delete f.url;
      const rgb=await decode(png,n);
      f.png=sha(png);f.rgb=sha(rgb);
      if(format===packed && seen.has(f.png)){
        const saved=seen.get(f.png);
        assert.equal(f.rgb,saved.rgb);
        if(saved.delta)f.delta=saved.delta;
      }else if(format===packed && bases.has(view)){
        const ref=f.masked?shown:bases.get(view);
        const data=deflateRawSync(xor(rgb,ref),{level:6});
        f.delta={from:sha(ref),hash:store(dir,'.xor',data)};
      }else{
        assert.equal(store(dir,'.png',png),f.png);
        if(format===packed)bases.set(view,rgb);
      }
      if(!shown)shown=rgb;
      seen.set(f.png,f);
      assert((await readBack(f)).equals(rgb),'Archived RGB differs from the picture');
    }
  };
}
