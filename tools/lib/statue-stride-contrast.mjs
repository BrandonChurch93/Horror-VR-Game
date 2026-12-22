// R586 | Independent decode: compare the last run with its exact R585 control.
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
const stack=[root+'lunge443-rush',old,first];
if(prefix!=='before')stack.unshift(prefix+'-rush');
const saved=stack.map(path=>{
  const b=file(path),v=JSON.parse(gunzipSync(b));eq([v.mode,v.eye,v.errors,v.failed,v.blocked],['rush',n,[],[],[]]);
  return {path,v,hash:sha(b)};
});
eq(saved.at(-1).hash,'5946f5dcac21de7079118d6e9c428868670c43091a847e3e035ce91ac6eac208');
eq(saved.at(-2).hash,'07b627419efafde95fcce8a03dd5be60a5f1a66ecb72e195ba39fa49ab2fca59');
eq(saved.at(-3).hash,'729610e73c771cd9da679b286d2813e7fa0a8215d99ed7436b8b4b7b8c73a281');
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
// Hold the room fixed across revisions too. These are recovered RGB
// frames, not compressed XORs (the base frame can have changed).
// Count intact high-contrast cells at ALL phases of the 4x4 grid.
// A single edge-straddling cell is never counted as internal.
async function compare(label,rows){
  const pair=await Promise.all([1,0].map(async i=>{
    const {v}=saved[i],s=v.shots.find(x=>x.label===label),r=v.log[s.index];
    const [normal,empty]=await decode(i,s);
    return {normal,empty,at:[s.step,r.head,r.rig,r.controls,r.torch,r.veil],head:s.head};
  }));
  const [old,now]=pair;
  eq(now.at,old.at,label+' controller and camera');
  assert(old.empty.equals(now.empty),label+' room without the Statue');
  const eyes=[0,1].map(e=>{
    let changed=0;
    for(let i=0;i<n*n;i++){
      const k=3*(2*n*Math.floor(i/n)+n*e+i%n);
      if(old.normal[k]!==now.normal[k]||old.normal[k+1]!==now.normal[k+1]||old.normal[k+2]!==now.normal[k+2])changed++;
    }
    const inside=pair.map(({normal:a,empty:b,head},j)=>{
      const mask=new Uint8Array(n*n),cells=Array(16).fill(0);
      for(const [p,len] of head[e])mask.fill(1,p,p+len);
      for(const [p,len] of head[e])pixel:for(let q=p;q<p+len;q++){
        const x=q%n,y=Math.floor(q/n);
        if(y>n-4||x>n-4)continue;
        let A=0,B=0;
        for(let row=y;row<y+4;row++)for(let col=x;col<x+4;col++){
          if(!mask[n*row+col])continue pixel;
          const i=3*(n*(2*row+e)+col);
          A+=(.2126*a[i]+.7152*a[i+1]+.0722*a[i+2])/16;
          B+=(.2126*b[i]+.7152*b[i+1]+.0722*b[i+2])/16;
        }
        if(Math.abs(A-B)>12)cells[4*(y%4)+x%4]++;
      }
      eq(cells[0],rows[j].eyes[e].inside);
      return [Math.min(...cells),Math.max(...cells)];
    });
    return {changed,inside};
  });
  return {label,background:sha(now.empty),eyes};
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
  eq(rows.length,15);assert(off(6).eyes.every(e=>e.inside>0));
  const shape=outline(v,rows);
  return {hash,rows,shape,stride:stride(v)};
}
const before=await contrast(saved.length-3),report={before};
const at=(p,s)=>p.rows.find(x=>x.label===s);
const outlineAt=(p,s)=>p.shape.find(x=>x.label===s).shape;
const earlier=at(before,'step-32726'),last=at(before,'step-32730');
eq(earlier.eyes.map(e=>[e.rows,e.inside]),[[[46,165],119],[[46,165],120]]);
eq(last.eyes.map(e=>[e.strong,e.changed,e.rows,e.inside,e.total]),
 [[3004,8,[0,44],0,172],[2958,7,[0,44],0,168]]);
eq(last.shift.map(x=>[x.countRange,x.originsClearing]),[[[6,10],0],[[5,8],0]]);
eq(outlineAt(before,'step-32730').map(e=>[e.peak,e.first,e.last,e.top]),[[96,0,0,96],[94,0,0,94]]);
eq(outlineAt(before,'interrupted').map(e=>[e.top,e.inside]),[[78,498],[76,493]]);
if(saved.length===4){
  const now=report.after=await contrast(0);
  eq(now.stride,before.stride);
  eq(now.rows.map(x=>[x.label,x.beam]),before.rows.map(x=>[x.label,x.beam]));
  const changed=now.rows.filter((r,i)=>JSON.stringify(r)!==JSON.stringify(before.rows[i])).map(x=>x.label);
  report.changed=changed;
  const late=at(now,'step-32730');
  // Never pool one eye with the other. Keep the usual contrast measure
  // separate from the independent count inside the projected head.
  report.last=late.eyes.map((e,i)=>({extent:e.rows,strong:e.strong,wholeEye:e.changed,
    mean:e.meanDifference,inside:e.inside,complete:e.total,origins:late.shift[i].originsClearing,
    whole:e.rows!==null&&e.rows[0]>0&&e.rows[1]<n-1,
    signal:e.strong>0&&e.changed>=12&&e.meanDifference>=16}));
  const contact=at(now,'interrupted');
  // How the top and bottom of the projected head move on entering the
  // catch: measures of what was drawn, not the trajectory of the root.
  report.handoff=late.eyes.map((e,i)=>[e.rows,contact.eyes[i].rows]);
  report.controls=[];
  for(const label of ['step-32726','step-32730','interrupted']){
    const test=await compare(label,[at(before,label),at(now,label)]);
    if(label==='interrupted')eq(test.eyes.map(e=>e.changed),[0,0]);
    if(label==='step-32730')assert(test.eyes.every(e=>e.changed>0));
    report.controls.push(test);
  }
}
const line=JSON.stringify(report);
console.log(line);console.log('Independent stride contrast',sha(line));
