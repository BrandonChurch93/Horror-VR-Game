// R583. A second reader for the unscaled stereo images, without recompiling
// or interpreting the game. Measure distances on each eye separately: a
// zero in a genuinely empty mask must NOT mean the subject was seen.
// node tools/lib/locker-cue-clearance.mjs PRIOR_PREFIX CURRENT_PREFIX
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {join,resolve,basename} from 'node:path';
import sharp from 'sharp';

const [before,now,...extra]=process.argv.slice(2),eq=assert.deepEqual;
assert(before&&now&&before!==now);eq(extra,[]);
const digest=b=>createHash('sha256').update(b).digest('hex');
const load=(dir,name)=>{
  eq(basename(name),name);
  const f=join(dir,name);eq(fs.realpathSync(f),resolve(f));
  return fs.readFileSync(f);
};
const n=640,size=6*n*n;
const steps=[36782,36792,36802,36812,36842,36898,36929,36949];
const types=['text','text+hands','hands','text+handle','handle','text+actors','actors','restored'];
const group=(v,tag)=>{
  const a=v.shots.filter(p=>p.label===tag);eq(a.length,1,tag);return a[0];
};
const channel=(x,y,e)=>3*((y*2+e)*n+x);
const changed=(a,b,p)=>a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2];
async function decode(b){
  const {data,info}=await sharp(b,{failOn:'warning',limitInputPixels:2*n*n}).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,data.length],[n*2,n,3,size]);return data;
}
const xor=(b,base)=>{
  eq(b.length,size);for(let k=0;k<b.length;k++)b[k]^=base[k];return b;
};
function read(mode){
  const d=now+'-'+mode,o=before+'-'+mode,prior=load(o,'visit.json.gz'),data=load(d,'visit.json.gz');
  const a=JSON.parse(gunzipSync(prior)),v=JSON.parse(gunzipSync(data));
  eq([v.prior,v.mode,v.eye,v.summary.game,v.commands],[digest(prior),mode,n,'b810b1dfedf69a58e569bda02010f95368753e95',a.commands]);
  eq([v.errors,v.blocked,v.failed,v.final],[[],[],[],a.final]);
  eq(digest(JSON.stringify(v.beats)),digest(JSON.stringify(a.beats)));
  const order=v.shots.flatMap(q=>q.frames.map(f=>f.frame)).concat(v.log.map(q=>q.count)).sort((x,y)=>x-y);
  eq(order,Array.from({length:order.length},(_,i)=>v.log[0].count+i));
  const at=q=>[q.controls,q.game,q.player,q.actors,q.figures,q.panel,q.bar,q.hand,q.edge,q.pulses,q.prompt,q.reports];
  eq(digest(JSON.stringify(v.log.map(at))),digest(JSON.stringify(a.log.map(at))));
  const frame=async(tag,i=0,past=false)=>{
    const f=group(past?a:v,tag).frames[i],name=tag+(i?'-xor'+i:'')+'.webp';
    const b=load(past||v.reuse.includes(name)?o:d,name);eq(digest(b),f.image.webp);
    let rgb=await decode(b);
    if(i)rgb=xor(rgb,await frame(tag,0,past));
    eq(digest(rgb),f.image.rgb);return rgb;
  };
  return {d,a,v,frame,visit:digest(data),order:[order[0],order.at(-1),order.length]};
}

// Minimum distance between pixel centres, using square rings. Row/column
// distance alone can miss a diagonal touch. Run the two exact raster
// passes separately for each eye so a point cannot wrap over a boundary.
function ring(mask,w=n){
  const a=new Uint16Array(mask.length);eq(a.length,w*w);
  for(let i=0;i<a.length;i++)a[i]=mask[i]?0:w;
  for(const step of [1,-1]){
    for(let k=0;k<a.length;k++){
      const i=step===1?k:a.length-1-k,x=i%w,j=i-step*w;
      const left=x-step>=0&&x-step<w,right=x+step>=0&&x+step<w;
      if(left)a[i]=Math.min(a[i],a[i-step]+1);
      if(j<0||j>=a.length)continue;
      a[i]=Math.min(a[i],a[j]+1,left?a[j-step]+1:w,right?a[j+step]+1:w);
    }
  }
  return a;
}
for(const id of [0,3,8,12,20,24]){
  const m=new Uint8Array(25);m[id]=1;
  eq([...ring(m,5)],Array.from(m,(_,j)=>Math.max(Math.abs(id%5-j%5),Math.abs(Math.floor(id/5)-Math.floor(j/5)))));
}
function measure(e,normal,[clear,noHands,hands,noGrip,grip,noActors,actors,restored],old){
  assert(normal.equals(restored));
  const mask=new Uint8Array(n*n),prior=new Uint8Array(n*n);
  let left=n,right=-1,top=n,bottom=-1,ink=0,incumbent=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const p=channel(x,y,e),k=y*n+x;
    if(changed(normal,clear,p)){
      mask[k]=1;ink++;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    if(old&&changed(old,clear,p)){prior[k]=1;incumbent++;}
  }
  assert(ink&&left>0&&top>0&&right<n-1&&bottom<n-1);
  const dist=ring(mask),oldDist=old?ring(prior):null;
  const entries=[['hands',noHands,hands],['handle',noGrip,grip],['actors',noActors,actors]];
  const subjects=entries.map(([name,neither,off])=>{
    let visible=0,without=0,gap=n,oldGap=n,touch=0;
    for(let i=0;i<n*n;i++){
      const p=channel(i%n,Math.floor(i/n),e);
      if(changed(normal,off,p))visible++;
      if(!changed(clear,neither,p))continue;
      without++;gap=Math.min(gap,dist[i]);if(!dist[i])touch++;
      if(old)oldGap=Math.min(oldGap,oldDist[i]);
    }
    return {name,visible,without,gap:without?gap:null,touch,oldGap:old&&without?oldGap:null};
  });
  return {bounds:[left,top,right,bottom],sides:[left,n-1-right],ink,prior:old?incumbent:null,subjects};
}
sharp.concurrency(1);sharp.cache(false);
const locker=read('locker'),stay=read('stay'),rows=[],control=[];
for(const k of steps){
  const tag='step-'+k,name='check-'+tag,{a,v,d,frame}=locker;
  const s=group(v,name),photo=group(v,tag),r=v.log[s.index],draws=[];
  eq([s.index,s.step,r.game.steps,r.cur.code,s.frames.map(x=>x.omit)],[photo.index,k,k,'H22',types]);
  for(const [i,f] of s.frames.entries()){
    const b=load(d,name+(i?'-'+i+'.gz':'.webp'));
    eq(digest(b),i?f.image.delta:f.image.base);
    const data=i?xor(gunzipSync(b,{maxOutputLength:size}),draws[0]):await decode(b);
    eq(digest(data),f.image.rgb);draws.push(data);
  }
  const normal=await frame(tag),old=a.shots.some(p=>p.label===tag)?await frame(tag,0,true):null;
  const eyes=[0,1].map(e=>measure(e,normal,draws,old));
  if(k<=36812){
    for(const eye of eyes)for(const q of eye.subjects){
      eq(q.visible,q.without);eq(q.touch,0);
    }
  }else assert(old&&old.equals(normal),'unchanged approach or grip');
  rows.push({k,changed:!old?null:!old.equals(normal),eyes});
}
// The paired images of the lunge are a positive control for actor
// detection, NOT evidence that an approaching actor was visible in play.
for(const p of stay.v.shots){
  const r=stay.v.log[p.index];
  if(r.phase!=='caught'||r.caught.black)continue;
  const tag=p.label,normal=await stay.frame(tag),absent=await stay.frame(tag,1);
  assert(normal.equals(await stay.frame(tag,0,true))&&absent.equals(await stay.frame(tag,1,true)));
  const eyes=[0,1].map(e=>{
    let body=0,edge=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(changed(normal,absent,channel(x,y,e))){
      body++;if(x===0||x===n-1||y===0||y===n-1)edge++;
    }
    return {body,edge};
  });
  control.push({tag,age:r.catch.steps,eyes});
}
eq(control.map(x=>x.age),[12,18,36,72,84]);assert(control.every(q=>q.eyes.every(e=>e.body>0)));
const output=JSON.stringify({records:[locker,stay].map(q=>[q.visit,q.order]),rows,control});
console.log(output);console.log('Independent locker clearance',digest(output));
