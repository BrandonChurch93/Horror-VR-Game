// R628. Independently reconstruct one instant using the three compressed
// differences, not the recording host's totals. A mask where the image
// was unchanged has no saved difference. Input is always the original RGB.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,stock} from './breaker-clear-build.mjs';

const [dir,pin,delta,...more]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(more,[]);
const original=pin==='stock',k=22275,n=640;
const {v,visit}=load(dir,'left',original?stock:JSON.parse(read(pin)));
const grab=label=>v.shots.find(s=>s.label===label+'-'+k);
const shot=grab('step'),r=v.log[shot.index];
eq([r.game.steps,r.breaker.panel.held,r.torch.on,r.prompt],
  [22275,true,false,'Lift the lever with your left hand (0.3 s)']);
async function image(folder,file,id){
  const path=join(folder,file);
  eq(realpathSync(path),resolve(path));const data=read(path);eq(sha(data),id);
  const im=sharp(data,{failOn:'warning',limitInputPixels:2*n*n}),m=await im.metadata();
  eq([m.width,m.height,m.format],[1280,640,'webp']);
  const b=await im.removeAlpha().raw().toBuffer();eq(b.length,6*n*n);return b;
}
function check(buf,f){
  eq(sha(buf),f.image.rgb);eq([0,1].map(e=>gl(buf,n,e)),f.gl);
}
const normal=await image(dir,shot.label+'.webp',shot.frames[0].image.webp);
check(normal,shot.frames[0]);check(normal,shot.frames.at(-1));
async function subtract(part,base){
  const h=grab(part),[a,b,c]=h.frames;
  eq([h.index,h.clock,a.mask,b.mask,c.mask],[shot.index,shot.clock,0,part,0]);
  check(base,a);check(base,c);
  const off=Buffer.from(base);
  if(b.image.webp){
    const diff=await image(delta,h.label+'-xor1.webp',b.image.webp);
    for(let i=0;i<off.length;i++)off[i]^=diff[i];
  }
  check(off,b);return off;
}
const bare=await subtract('panel',normal),results=[];
for(const part of ['hand','lever','statue','lamp','listener']){
  const off=await subtract(part,bare),eyes=[];
  for(const e of [0,1]){
    let total=0,ink=0,overlap=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x);
      const change=b=>[0,1,2].some(j=>b[i+j]!==bare[i+j]);
      const mark=change(normal),visible=change(off);
      if(mark)ink++;
      if(visible)total++;
      if(visible&&mark)overlap++;
    }
    assert(ink>0);
    if(!original)eq(overlap,0);
    eyes.push({ink,total,overlap});
  }
  results.push({part,eyes,off:sha(off)});
}
if(original)eq(results.slice(0,2).map(q=>q.eyes.map(e=>e.overlap)),[[1395,1479],[158,193]]);
console.log('Sample',JSON.stringify({visit,k,normal:sha(normal),bare:sha(bare),results}));
