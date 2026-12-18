// The light study uses RGB values from the WebGL canvas, not JPEGs,
// the page's crosshair, the tablet, or the space between two eye views.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {deflateRawSync,inflateRawSync} from 'node:zlib';
import sharp from 'sharp';

export const sha=b=>createHash('sha256').update(b).digest('hex');
const xor=(a,b)=>{
  assert.equal(a.length,b.length);
  const bytes=Buffer.allocUnsafe(a.length);
  for(let i=0;i<bytes.length;i++)bytes[i]=a[i]^b[i];
  return bytes;
};
const file=(dir,h)=>{
  assert.match(h,/^[a-f0-9]{64}$/);
  return join(dir,h+'.rgbz');
};

// One full base per light. Subsequent frames are lossless differences
// from that base, or from the untouched view for the same timestamp.
export function archive(dir,width,height){
  const n=3*width*height;
  function read(f,base){
    const packed=readFileSync(file(dir,f.pack));
    assert.equal(sha(packed),f.pack);
    const delta=inflateRawSync(packed,{maxOutputLength:n});
    assert.equal(delta.length,n);
    assert.equal(base?sha(base):null,f.from);
    const rgb=base?xor(base,delta):delta;
    assert.equal(sha(rgb),f.rgb);
    return rgb;
  }
  async function save(f,base){
    const prefix='data:image/png;base64,';
    assert(f.image.startsWith(prefix));
    const png=Buffer.from(f.image.slice(prefix.length),'base64');
    f.png=sha(png); delete f.image;
    const {data:rgb,info}=await sharp(png,{limitInputPixels:width*height}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    assert.deepEqual([info.width,info.height,info.channels],[width,height,3]);
    f.rgb=sha(rgb);f.from=base?sha(base):null;
    const packed=deflateRawSync(base?xor(rgb,base):rgb,{level:6});
    f.pack=sha(packed);
    const path=file(dir,f.pack);
    if(!existsSync(path))writeFileSync(path,packed,{flag:'wx'});
    assert(read(f,base).equals(rgb));
    return rgb;
  }
  return {read,save};
}

export function pair(frames){
  const [a,b,c]=frames;
  assert.equal(frames.length,3);
  for(const f of frames){
    assert(f.verified && f.calls===1);
    assert.equal(f.source,a.source);
    assert.deepEqual(f.pose,a.pose);
    assert.deepEqual(f.targets,a.targets);
    assert.match(f.png,/^[a-f0-9]{64}$/);
    assert.equal(f.mute,f===b);
  }
  assert.deepEqual(c.colors,a.colors);
  const muted=structuredClone(a.colors);
  for(const k of a.targets){
    assert(a.colors[k].some(x=>x>0));
    muted[k]=[0,0,0];
  }
  assert.deepEqual(b.colors,muted);
  assert.equal(a.rgb,c.rgb,'changed during A/B/A');
  assert.equal(a.png,c.png,'PNG did not restore');
  assert.equal(a.targets.length,a.source==='moon'?1:a.source==='room'?a.pose.lamps.length:+a.pose.torch);
}

// No one number is used as a claim about how easily a person sees a
// monster. Count any RGB response, increases of >=8 digital levels on a
// channel, and the largest one. The direct path has no spatial glow.
export function response(a,b,bounds,width){
  const empty=()=>({changed:0,up:0,eight:0,peak:0,down:0});
  const result={all:empty(),head:empty(),receiver:empty(),mixed:empty(),outside:empty()};
  const rest=Object.entries(bounds).filter(([k])=>k!=='head').map(([,v])=>v);
  assert.equal(a.length,b.length);
  for(let i=0;i<a.length;i+=3){
    const r=a[i]-b[i],g=a[i+1]-b[i+1],bl=a[i+2]-b[i+2];
    if(!(r||g||bl))continue;
    const x=i/3%width,y=Math.floor(i/(3*width));
    const contains=([l,t,u,v])=>l<=x && x<u && t<=y && y<v;
    const head=contains(bounds.head),receiver=rest.some(contains);
    const part=head?(receiver?'mixed':'head'):(receiver?'receiver':'outside');
    const high=Math.max(r,g,bl),low=Math.min(r,g,bl);
    for(const p of [result.all,result[part]]){
      p.changed++;if(high>0)p.up++;
      if(high>=8)p.eight++;
      if(low<0)p.down++;
      p.peak=Math.max(p.peak,high);
    }
  }
  return result;
}
