// R622. A dark antialiasing fringe counts in a whole-layer intersection.
// Separately count pixels that cross the RGB midpoint in the actual view.
// Do not promote either measurement to a readability or contrast test.
// node tools/lib/staff-turn-detail.mjs PREFIX REPORT
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {layers} from './staff-turn-check.mjs';
import {angles,pairs} from './staff-turn-live.mjs';
import {game,manifest} from './trolley-right-live.mjs';

const n=640,eq=assert.deepStrictEqual;
function visitEye(a,b,e,callback){
  eq([a.length,b.length],[6*n*n,6*n*n]);
  // Visit columns. Address the eye on every row instead of reusing
  // the distance-transform scan in staff-turn-check.
  for(let x=0;x<n;x++)for(let y=0,i=(e*n+x)*3;y<n;y++,i+=6*n){
    const peak=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
    if(peak)callback(x,y,i,peak);
  }
}
function first(a,b,e){
  let pixels=0,peak=0,x0=n,y0=n,x1=-1,y1=-1;
  visitEye(a,b,e,(x,y,i,d)=>{
    pixels++;peak=Math.max(peak,d);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
  });
  return {pixels,peak,box:pixels?[x0,y0,x1,y1]:null};
}
function lit(a,b,h,e){
  let shape=0,on=0,bright=0;
  visitEye(b,h,e,(x,y,i)=>{
    shape++;
    const before=Math.min(b[i],b[i+1],b[i+2]);
    const after=Math.min(a[i],a[i+1],a[i+2]);
    if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])on++;
    if(before<128&&after>=128)bright++;
  });
  assert(bright<=on&&on<=shape);
  return {shape,on,bright};
}
export async function inspect(dir,report){
  const get=k=>{
    const p=join(dir,k);eq(dirname(resolve(p)),resolve(dir));eq(realpathSync(p),resolve(p));
    assert(lstatSync(p).isFile());return read(p);
  };
  const raw=get('visit.json.gz');eq(sha(raw),report.id);
  const v=JSON.parse(gunzipSync(raw,{maxOutputLength:48e6}));
  eq([v.config.mode,v.config.eye,v.summary.manifest,v.summary.game],[report.mode,n,report.manifest,game]);
  const result={};
  for(const k of [3731,3736]){
    const s=v.shots.find(q=>q.step===k),saved=report.seen.find(q=>q.step===k);
    eq(s.study.rows.map(q=>q.angle),k===3731?[0]:angles);
    for(const row of s.study.rows){
      const sample=saved.samples.find(q=>q.angle===row.angle);
      const {normal,m}=await layers({dir},s,row,get);
      eq([sha(normal),sha(m.text)],[sample.rgb,sample.bare]);
      if(k===3731){
        const a=[0,1].map(e=>first(normal,m.glove,e));
        const b=[0,1].map(e=>first(m.shell,m['shell+glove'],e));
        eq(a.map(q=>q.pixels),sample.contact.glove.live);
        eq(b.map(q=>q.pixels),sample.contact.glove.withoutShell);
        // A shell omission alone leaves the words in the picture. The
        // alternate layout can therefore change which finger pixels show.
        // Compare two matched omissions with the words out of the way.
        const all='text+handle+locker'+(v.config.carry?'+jar':'');
        const pair=k=>[0,1].map(e=>first(m[k],m[k+'+glove'],e));
        const shellOnly=pair(all),stripped=pair(all+'+shell');
        eq(shellOnly.map(q=>q.pixels),sample.contact.glove.shellOnly);
        eq(stripped.map(q=>q.pixels),sample.contact.glove.stripped);
        result.first={live:a,withoutShell:b,shellOnly,stripped};
      }else{
        const h=m['text+handle'];
        const a=[0,1].map(e=>lit(normal,m.text,h,e));
        eq(a.map(q=>[q.on,q.shape]),sample.handle.map(q=>[q.overlap,q.area]));
        (result.turns??=[]).push({angle:row.angle,eyes:a});
      }
    }
  }
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,file,...rest]=process.argv.slice(2);eq(rest,[]);
  const base=resolve('out/work');
  for(const p of [prefix,file]){eq(dirname(resolve(p)),base);eq(realpathSync(dirname(p)),base);}
  const received=read(file),audit=JSON.parse(received);
  eq([audit.game,audit.baseline.manifest,audit.angles],[game,manifest,angles]);
  sharp.concurrency(1);sharp.cache(false);
  const output={};
  for(const mode of pairs){
    const trial=output[mode]={};
    for(const kind of ['stock','aside']){
      const report=audit.visits[mode][kind];
      eq([report.mode,report.which],[mode,kind]);
      const d=await inspect(prefix+'-'+kind+'-'+mode,report);
      trial[kind]=d;
      console.log('Detail',mode,kind,JSON.stringify(d));
    }
    for(const field of ['live','shellOnly','stripped'])eq(trial.stock.first[field],trial.aside.first[field]);
    eq(trial.stock.turns.at(-1),trial.aside.turns.at(-1));
  }
  console.log('Checked',sha(received),hash(output));
  process.exit(0);
}
