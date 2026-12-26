// R735. Stereo depth diagrams only. No browser or gameplay colours.
// node tools/lib/stillcut-stills.mjs labels
// node tools/lib/stillcut-stills.mjs write|read|delivered out/work/plates492
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {key} from './regrip-sight.mjs';
import {examine} from './stillcut-depth.mjs';
import {original} from './stillcut-source.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth only, no WebGL colour';
export const spec=[
  [1579,'Lamplighter at the same instant with two fades in a stereo depth test',[
    ['old','Installed fade   /   Step 8','Depth map   ·   55.6% black',true],
    ['trial','Trial fade   /   Step 8','Depth map   ·   No fade',false]]],
  [1580,'Where the head disappears during the Staff locker catch in a stereo depth test',[
    ['glimpse','Step 8   /   Head in blue','Depth map   ·   Bulb in gold',false],
    ['hidden','Step 12   /   Head hidden','Depth map   ·   Hidden area striped',true],
    ['back','Step 14   /   Head returns','Depth map   ·   Trial fade clear',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));

// A flat colour for the closest opaque triangle at each eye sample.
// In the second test only, indicate where the projected head is BEHIND
// a nearer triangle. No actor is drawn through an obstacle in the game.
const palette={
  background:'0a121b',body:'247293','lower neck':'4c8794','upper neck':'63b7b9',
  head:'62c4ef',jaw:'f46961',maw:'571f37',stalk:'b58962',bulb:'ffcf49',
  'arm 0':'5485a5','arm 1':'6192af','leg 0':'356582','leg 1':'31627b',
  plate:'34464e',cabinet:'253541','hand: left':'8a939e','hand: right':'748391',
  staff_floor:'1c2a33',staff_metal:'415861',staff_plaster:'293540',
  staff_wood:'493e3a',staff_glow:'827362',other:'5c696e'
};
eq(Object.keys(key),Object.keys(palette));
const colors=Object.values(palette).map(hex=>Buffer.from(hex,'hex'));
const stripe=Buffer.from('ff9c83','hex');
function diagram({maps,reports},k,age,version,striped){
  const report=reports.find(t=>t.k===k),row=report.rows.find(t=>t.age===age);
  const pair=maps.get(k).get(age),pixels=Buffer.alloc(3*width*eye);
  const alpha=row[version],opacity=Math.round(alpha*1000)/10;
  eq([version,opacity],version==='old'?['old',55.6]:['trial',0]);
  const eyes=pair.map(({mask,lost,blocked},e)=>{
    const q=row.eyes[e];
    eq([sha(mask),sha(lost),sha(blocked)],[q.mask,q.lost,q.blocked]);
    eq([mask.length,lost.length,blocked.length],[eye*eye,eye*eye,eye*eye]);
    let heads=0,occluded=0,bulb=0,front=0,behind=0;
    for(let i=0;i<mask.length;i++){
      const tag=mask[i],x=i%eye,y=Math.floor(i/eye);
      const actor=tag>=key.body&&tag<=key['leg 1'];
      if(actor)front++;
      if(tag===key.head)heads++;
      if(tag===key.bulb)bulb++;
      if(lost[i]){assert(tag!==key.head&&tag!==key.background);occluded++;}
      if(blocked[i]){assert(!actor);behind++;}
      // The example black layer scales this key, not scene radiance.
      // Do not infer tone mapping, glow or perceived contrast from it.
      const color=striped&&lost[i]&&(x+y)%12<4?stripe:colors[tag];
      const idx=3*(y*width+eye*e+x);
      for(let j=0;j<3;j++)pixels[idx+j]=Math.round(color[j]*(1-alpha));
    }
    eq([front,behind,heads,bulb,heads+occluded],[q.front,q.behind,q.head,q.bulb,q.projected]);
    return q;
  });
  return {pixels,notes:{source:'depth',k,age,version,opacity,striped,old:row.old,trial:row.trial,eyes}};
}

export async function plates(op,dest='out/work/plates492'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const sight=await examine([24060,24075],(k,a)=>k===24075?a===8:[8,12,14].includes(a));
  const {reports,trial}=sight;
  eq(reports.map(r=>[r.k,r.first,r.clear]),[[24060,[8,8],[18,8]],[24075,[7,7],[18,8]]]);
  const images=new Map();
  for(const v of ['old','trial'])images.set(v,diagram(sight,24075,8,v,false));
  for(const [name,age] of [['glimpse',8],['hidden',12],['back',14]])
    images.set(name,diagram(sight,24060,age,'trial',true));
  const {pixels:a,notes:A}=images.get('old'),{pixels:b,notes:B}=images.get('trial');
  eq(A.eyes,B.eyes);
  eq(A.eyes.map(e=>e.head),[24145,13660]);
  for(let i=0;i<a.length;i++)eq(a[i],Math.round(b[i]*(1-A.old)));
  const expect=[[1367,403],[0,0],[4267,4171]];
  for(const [j,tag] of ['glimpse','hidden','back'].entries()){
    const {eyes}=images.get(tag).notes;
    eq(eyes.map(e=>e.head),expect[j]);
    assert(eyes.every(e=>e.projected>0&&e.bulb>0));
  }
  const evidence={original,trial,renderer,palette,stripe:stripe.toString('hex'),
    reports:reports.map(hash),sessions:reports.map(r=>r.comparison)};
  eq(images.size,5);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dest);
}
