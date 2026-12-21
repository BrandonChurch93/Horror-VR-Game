// R542. Keep projection, the rendered effect and overlap with the hiding
// instruction separate. The four images are at the very same instant:
// all / without the rig / without the prompt / without either.
import assert from 'node:assert/strict';
import {unpack} from './van-xr-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';

const eq=assert.deepEqual;
function meter(frames,n,eye,runs,coarse){
  const [all,blank,plain,neither]=frames;
  const a=compareEye(all,blank,n,eye,runs);
  const b=compareEye(plain,neither,n,eye,runs);
  const head=new Uint8Array(n*n);
  for(const [p,len] of runs)head.fill(1,p,p+len);
  // Independent coarse projection: 128 cell centres are the centres
  // of every fifth 640-pixel ray, starting at 2. The two must agree.
  eq(n,640);let rays=0;
  const diff=(a,b,i)=>Math.abs(a[i]-b[i]+a[i+1]-b[i+1]+a[i+2]-b[i+2]);
  let ink=0,overRig=0,overHead=0,lost=0,weaker=0,through=0,gone=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+eye)*n+x),h=head[n*y+x];
    if(y%5===2&&x%5===2)rays+=h;
    const withText=diff(all,blank,i),noText=diff(plain,neither,i);
    // Require visible ink on at least one background and independent
    // evidence of the rig before the words were composited.
    if(Math.max(diff(all,plain,i),diff(blank,neither,i))<=9)continue;
    ink++;
    if(noText<=9)continue;
    overRig++;overHead+=h;
    if(withText<noText)weaker+=h;
    if(withText<=9){lost++;gone+=h;}
    else through+=h;
  }
  eq(rays,coarse);eq(through+gone,overHead);
  assert(overHead<=b.headStrong&&overRig<=b.strong);
  return {projected:a.projected,inside:a.inside,strong:a.strong,head:a.headStrong,
    bareHead:b.headStrong,bareRig:b.strong,ink,overRig,overHead,weaker,lost,gone,through};
}
export async function inspect(s,q,ordinary,get,n){
  const [all,blank,again]=ordinary;
  assert(again.equals(all));eq(s.headPixels.length,2);
  let plain=all,neither=blank;
  eq(!!s.text,!!q.prompt);
  if(s.text){
    const d=s.text;
    eq(d.label,s.label+'-text');eq(d.frames.map(f=>f.mask),[false,true,false]);
    for(const [i,f] of d.frames.entries()){
      const p=s.frames[i];
      eq([f.clock,f.index,f.head,f.rig,f.veil,f.parts,f.eyes,f.actor],
         [p.clock,p.index,p.head,p.rig,p.veil,p.parts,p.eyes,p.actor]);
      eq(f.frame,p.frame+3);
      if(i===2)eq(f.wordsOut,undefined);
      else{
        eq(f.wordsOut[0],'xr words prompt');eq(f.wordsOut[2],2**31);
        assert(f.wordsOut[1]>0&&f.wordsOut[1]!==f.wordsOut[2]);
      }
    }
    eq(d.frames[0].wordsOut,d.frames[1].wordsOut);
    const extra=await unpack(d,get,n);
    assert(extra[2].equals(all),'restoring words changed the picture');
    [plain,neither]=extra;
  }
  const leftRight=s.headPixels.map((runs,eye)=>
    meter([all,blank,plain,neither],n,eye,runs,s.frames[0].eyes[eye]));
  for(const a of leftRight)eq(a.ink>0,!!q.prompt);
  return {words:q.prompt,eyes:leftRight};
}
