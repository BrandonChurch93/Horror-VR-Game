// R584. Identify a contribution by switching off that draw, not by its hue.
// Work on unpacked original 640-square eyes. No screenshot, JPG or rescale
// participates. Positions and all gaps are local to one eye.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {readFrame} from './locker-cue-pixels.mjs';
import {baseline,load,base,checks,layers} from './sentry-exit-live.mjs';
import {eye as n} from './return-xr-route.mjs';

const eq=assert.deepEqual,N=n*n;
eq(n,640);
const both=f=>[0,1].map(f);
const different=(u,v,i)=>u[i]!==v[i]||u[i+1]!==v[i+1]||u[i+2]!==v[i+2];
const pale=(b,i)=>b[i]>=150&&b[i+1]>=135&&b[i+2]>=117&&b[i]>=b[i+1]&&b[i+1]>=b[i+2]&&b[i]-b[i+2]<84;
const one=(v,name)=>{const a=v.shots.filter(q=>q.label===name);eq(a.length,1,name);return a[0];};
const rgb=(a,k)=>a.subarray(k,k+3).toString('hex');
function bytes(dir,name){
  eq(basename(name),name);
  const p=join(dir,name);eq(realpathSync(p),resolve(p));return read(p);
}
export const frame=(dir,prior,v,s)=>unpack(s,k=>readFrame(dir,prior,v,k),n);
export async function group(dir,prior,v,k){
  const s=one(v,'step-'+k),c=one(v,'check-'+s.label),r=v.log[s.index];
  const [normal,absent,back]=await frame(dir,prior,v,s);
  eq([c.step,c.clock,c.index,s.step,s.clock],[k,r.clock,r.i,k,r.clock]);
  eq([s.frames.map(f=>f.mask),c.frames.map(f=>f.omit)],[[false,true,false],layers]);
  eq(c.planes.map(p=>[p.name,p.order]),[['xr words prompt',1000],['way edge inside',998]]);
  eq(c.eyes.map(e=>e.viewport),[[0,0,n,n],[n,0,n,n]]);
  assert(back.equals(normal),'Statue not restored');
  const items=c.frames.map((f,i)=>{
    const b=Buffer.from(normal),d=f.image.delta;
    if(d){
      const z=bytes(dir,c.label+'-'+i+'.gz');eq(sha(z),d);
      const x=gunzipSync(z,{maxOutputLength:6*N});eq(x.length,b.length);
      for(let j=0;j<b.length;j++)b[j]^=x[j];
    }
    eq([sha(b),both(e=>gl(b,n,e))],[f.image.rgb,f.gl],c.label+' '+f.omit);
    assert(/^[0-9a-f]{64}$/.test(f.image.raw));
    return b;
  });
  assert(items.at(-1).equals(normal),'drawing order or world changed');
  return {s,c,r,normal,absent,items};
}

// Two raster sweeps give exact minimum Chebyshev distance to a changed
// prompt pixel. Zero means the two contributions occupy the SAME pixel;
// one means two pixel centres are neighbours, not a blank row between.
function distance(d){
  for(let i=0;i<N;i++){
    const x=i%n;
    if(x)d[i]=Math.min(d[i],d[i-1]+1);
    if(i>=n)d[i]=Math.min(d[i],1+d[i-n],1+d[i-n+(x<n-1?1:0)],1+d[i-n-(x?1:0)]);
  }
  for(let i=N-1;i>=0;i--){
    const x=i%n;
    if(x<n-1)d[i]=Math.min(d[i],d[i+1]+1);
    if(i+n<N)d[i]=Math.min(d[i],1+d[i+n],1+d[i+n+(x<n-1?1:0)],1+d[i+n-(x?1:0)]);
  }
}
export function measure({r,normal,absent,items},e){
  const [bare,noHands,noEdge,neither,onlyWords,back]=items;
  assert(normal.equals(back),'failed to restore');
  const d=new Uint16Array(N);d.fill(n+1);
  const subjects={hand:[bare,noHands],grip:[bare,noEdge],full:[noHands,neither],statue:[normal,absent]};
  const blank=()=>({pixels:0,overlap:0,fill:0,gap:null});
  const details=Object.fromEntries(Object.keys(subjects).map(k=>[k,blank()]));
  let xmin=n,xmax=-1,ymin=n,ymax=-1,ink=0,letters=0,still=0,lost=0,example=null;
  const {across:[l,u],down:[t,b]}=r.inside[e];
  for(let y=0;y<n;y++)for(let x=0,p=3*(2*y+e)*n;x<n;x++,p+=3){
    if(!different(normal,bare,p))continue;
    assert(x>=Math.floor((l-.0005)*n)&&x<=Math.ceil((u+.0005)*n)&&
           y>=Math.floor((t-.0005)*n)&&y<=Math.ceil((b+.0005)*n),'outside board');
    xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
    d[y*n+x]=0;ink++;letters+=Number(pale(normal,p));
  }
  assert(ink>letters&&letters>0&&xmin>0&&xmax<n-1&&ymin>0&&ymax<n-1,'no complete lettering');
  distance(d);
  const entries=Object.entries(subjects);
  for(let y=0;y<n;y++)for(let x=0,p=3*(2*y+e)*n;x<n;x++,p+=3){
    const dist=d[y*n+x];
    for(const [key,[a,b]] of entries){
      if(!different(a,b,p))continue;
      const h=details[key];h.pixels++;h.gap=Math.min(h.gap??n+1,dist);
      if(!dist){h.overlap++;h.fill+=Number(pale(normal,p));}
    }
    const visible=different(normal,onlyWords,p),unlettered=different(bare,noEdge,p);
    if(visible)still++;
    if(unlettered&&!visible){
      lost++;
      if(!example)example={x,y,grip:rgb(bare,p),without:rgb(noEdge,p),seen:rgb(normal,p)};
    }
    if(!unlettered)assert(!visible,'text invented a grip pixel');
  }
  assert(details.grip.pixels>0&&details.full.pixels>0&&details.hand.pixels>0);
  eq(details.grip.pixels,still+lost);
  if(!details.grip.overlap)eq(lost,0);
  return {bounds:[xmin,ymin,xmax,ymax],ink,letters,...details,still,lost,example};
}
export function files(v,dir){
  const found=['visit.json.gz','observations.json.gz'],reused=[];
  for(const s of v.shots)for(const [i,{image}] of s.frames.entries()){
    if(image.webp){
      const f=s.label+(i?'-xor'+i:'')+'.webp';
      (v.reuse.includes(f)?reused:found).push(f);
    }
    if(image.delta)found.push(s.label+'-'+i+'.gz');
  }
  eq(found.length,new Set(found).size);eq(v.reuse,reused.sort());eq(readdirSync(dir).sort(),found.sort());
  return {local:found.length,reused:reused.length};
}
export async function evidence(dir,prior,mode,stage='before',target=base,compare){
  const {v,plan,visit,observations}=load(dir,mode,stage,target),old=baseline(prior,mode);
  const reference=compare?load(compare,mode,'before').v:null;
  const archive=files(v,dir),measurements=[];
  eq([v.version,v.card],[old.v.version,old.v.card]);
  for(const [j,k] of plan.keys.entries()){
    const a=await group(dir,prior,v,k),{s,r,c}=a;
    eq(r.game.steps,k);
    const prev=old.v.shots.find(t=>t.step===k);
    eq(!!prev,j<3);
    if(!reference&&prev)eq(s.frames.map(f=>f.image.rgb),prev.frames.map(f=>f.image.rgb),'R581 paused view');
    const eyes=both(e=>measure(a,e));
    const travel=1000*(r.hand[2]-r.cur.rest[2]);assert(Number.isFinite(travel));
    const sample={pose:checks[j],k,hand:Math.round(travel)||0,edge:+(1000*r.cur.d).toFixed(3),
      held:r.cur.held,pulses:r.pulses,texture:sha(c.texture),eyes};
    if(reference){
      const before=await group(compare,prior,reference,k);
      eq(c.texture,before.c.texture,'text or font changed');eq(c.eyes,before.c.eyes,'eye moved');
      eq(c.planes[1],before.c.planes[1],'handle moved');
      for(const i of [0,1,2,3])assert(a.items[i].equals(before.items[i]),layers[i]+' under text changed');
      sample.moved=both(e=>changes(a,before,e));
    }
    measurements.push(sample);
  }
  eq(new Set(measurements.map(m=>m.texture)).size,1);
  return {mode,stage,visit,observations,archive,measurements};
}
function changes(after,before,e){
  let changed=0;
  for(let y=0;y<n;y++)for(let x=0,p=3*(2*y+e)*n;x<n;x++,p+=3){
    const a=after.normal,b=before.normal;
    eq(different(a,after.absent,p),different(b,before.absent,p),'change to Statue contribution');
    if(!different(a,b,p))continue;
    assert(different(a,after.items[0],p)||different(b,before.items[0],p),'outside both instructions');
    changed++;
  }
  return changed;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,mode,compare,game,tree,...extra]=process.argv.slice(2);
  eq(extra,[]);
  const r=await evidence(dir,prior,mode,compare?'after':'before',compare?{game,tree}:base,compare);
  console.log(JSON.stringify(r));console.log('Sentry stereo',r.stage,mode,hash(r));
}
