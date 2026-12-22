// R585 | An independent read of the original RGB, not the plates.
// Count the established whole-frame contrast. Separately: how many
// strong cells are fully inside the outline projected by the head?
// This is NOT a part-ID buffer or an additional pass criterion.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {sensitivity} from './xr-booth-meter.mjs';
const eq=assert.deepEqual,n=640,sha=b=>createHash('sha256').update(b).digest('hex');
const [prefix,...extra]=process.argv.slice(2);eq(extra,[]);assert(prefix);
const file=dir=>readFileSync(dir+'/visit.json.gz');
const root='out/work/',old=root+'after442-rush',first=root+'return439-rush';
const stack=[old,first];
if(prefix!=='before')stack.unshift(prefix+'-rush');
const saved=stack.map(path=>{
  const b=file(path),v=JSON.parse(gunzipSync(b));eq([v.mode,v.eye,v.errors,v.failed,v.blocked],['rush',n,[],[],[]]);
  return {path,v,hash:sha(b)};
});
eq(saved.at(-1).hash,'5946f5dcac21de7079118d6e9c428868670c43091a847e3e035ce91ac6eac208');
eq(saved.at(-2).hash,'07b627419efafde95fcce8a03dd5be60a5f1a66ecb72e195ba39fa49ab2fca59');
for(let i=1;i<saved.length;i++)eq(saved[i-1].v.prior,saved[i].hash);
sharp.cache(false);sharp.concurrency(1);
async function decode(i,s){
  eq(s.frames.map(f=>f.mask),[false,true,false]);
  const images=[];
  for(const [j,f] of s.frames.entries()){
    let b=images[0];
    if(f.image.webp){
      const name=s.label+(j?'-xor'+j:'')+'.webp';
      assert(/^[a-z0-9-]+\.webp$/.test(name));let k=i;
      while(saved[k].v.reuse?.includes(name)){
        assert(!existsSync(saved[k].path+'/'+name));k++;assert(k<saved.length);
      }
      const raw=readFileSync(saved[k].path+'/'+name);
      eq(sha(raw),f.image.webp);
      b=await sharp(raw).removeAlpha().raw().toBuffer();eq(b.length,6*n*n);
      if(j)for(let p=0;p<b.length;p++)b[p]^=images[0][p];
    }
    eq(sha(b),f.image.rgb);images.push(b);
  }
  assert(images[0].equals(images[2]));return images;
}
function eye(a,b,runs,e){
  const head=new Uint8Array(n*n);
  for(const [i,len] of runs){
    assert(len>0&&i>=0&&i+len<=head.length);
    head.fill(1,i,i+len);
  }
  let projected=0,strong=0,changed=0,darker=0,sum=0,inside=0,total=0,innerChange=0;
  let first=n,last=-1;
  const y=(p,i)=>(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/16;
  for(let r=0;r<n;r+=4)for(let c=0;c<n;c+=4){
    let A=0,B=0,k=0;
    for(let yy=r;yy<r+4;yy++)for(let x=c;x<c+4;x++){
      const p=3*(yy*n*2+e*n+x);
      A+=y(a,p);B+=y(b,p);
      if(!head[yy*n+x])continue;
      k++;projected++;
      first=Math.min(first,yy);last=Math.max(last,yy);
      if(Math.abs(a[p]+a[p+1]+a[p+2]-b[p]-b[p+1]-b[p+2])>9)strong++;
    }
    if(k===16)total++;
    const delta=Math.abs(A-B);
    if(delta<=12)continue;
    sum+=delta;changed++;if(B>A)darker++;
    if(k===16){inside++;innerChange+=delta;}
  }
  const mean=(x,k)=>k?+(x/k).toFixed(1):0;
  return {projected,strong,rows:projected?[first,last]:null,changed,meanDifference:mean(sum,changed),
    darker,inside,total,innerMean:mean(innerChange,inside)};
}
// A few rays hitting the top of a lens might just mean a clipped crown.
// Measure the widest remaining row as well. Do not extrapolate beyond
// the edge or confuse a lit chest with contrast inside the head.
function outline(visit,rows){
  const pairs=rows.map(({label,eyes})=>{
    const s=visit.shots.find(x=>x.label===label);
    const shape=eyes.map(({projected,rows,inside,total},i)=>{
      const span=new Uint16Array(n);
      for(const [start,count] of s.head[i])for(let j=start;j<start+count;j++)span[Math.floor(j/n)]++;
      eq(span.reduce((a,b)=>a+b,0),projected);
      const peak=Math.max(...span);
      if(!peak){eq([rows,inside,total],[null,0,0]);return null;}
      eq([span.findIndex(Boolean),span.findLastIndex(Boolean)],rows);
      return {peak,first:span.indexOf(peak),last:span.lastIndexOf(peak),top:span[0],inside,total};
    });
    return {label,shape};
  });
  const at=label=>pairs.find(q=>q.label===label).shape;
  eq(at('step-32726').map(e=>[e.peak,e.first,e.last,e.top]),[[79,100,110,0],[78,100,110,0]]);
  eq(at('step-32730').map(e=>[e.peak,e.first,e.last,e.top]),[[96,0,0,96],[94,0,0,94]]);
  eq(at('interrupted').map(e=>[e.top,e.inside]),[[78,498],[76,493]]);
  return pairs;
}
// The guard and figure are interpolated between updates. Do not use
// the range from the last rules callback to place a visual warning.
function stride(visit){
  const last=visit.log.slice(visit.interruption.i-2,visit.interruption.i);
  const measures=last.map(r=>{
    const a=r.actors[0],f=r.figures[0],h=r.head;
    eq([r.phase,r.game.pace,r.torch.on,a.mode,f.name,f.shown],
       ['night','run',false,'chase','statue',true]);
    return {step:r.game.steps,up:Math.round(h.pitch),yaw:Math.round(h.yaw),
      alongZ:+(f.at[2]-h.z).toFixed(2),reported:a.far};
  });
  eq(measures.map(x=>[x.step,x.up,x.yaw,x.alongZ,x.reported]),
    [[32726,27,-180,.91,1.52],[32730,32,-180,.44,1.52]]);
  return measures;
}
async function contrast(i){
  const {v,hash}=saved[i],rows=[];
  for(const s of v.shots){
    const r=v.log[s.index];
    if(!(r.phase==='caught'&&!r.caught.black||r.phase==='night'&&r.game.steps>=32726))continue;
    const [a,b]=await decode(i,s),eyes=[0,1].map(e=>eye(a,b,s.head[e],e));
    const test={label:s.label,beam:r.torch.on,eyes};
    if(s.step===32730)test.shift=sensitivity(a,b,n,eyes);
    rows.push(test);
  }
  const off=k=>rows.find(r=>r.label==='end-'+k);
  if(saved[i].path===old){
    for(const k of [6,18])eq(off(k).eyes.map(e=>[e.projected,e.inside]),[[0,0],[0,0]]);
    eq(off(36).eyes.map(e=>e.meanDifference),[15.9,15.9]);
  }else{
    assert(off(6).eyes.every(e=>e.inside>0));
  }
  eq(rows[1].eyes.map(e=>[e.strong,e.changed,e.rows]),[[3004,8,[0,44]],[2958,7,[0,44]]]);
  return {hash,rows};
}
const before=await contrast(saved.length-2),report={before};
eq(before.rows.length,8);
if(saved.length===3){
  report.after=await contrast(0);eq(report.after.rows.length,15);
  eq(report.after.rows.slice(0,3),before.rows.slice(0,3));
  eq(report.after.rows.slice(-2),before.rows.slice(-2));
  report.outline=outline(saved[0].v,report.after.rows);
  eq(report.outline.slice(0,3),outline(saved[1].v,before.rows).slice(0,3));
  report.stride=stride(saved[0].v);
  eq(report.stride,stride(saved[1].v));
}
const line=JSON.stringify(report);
console.log(line);console.log('Independent head contrast',sha(line));
