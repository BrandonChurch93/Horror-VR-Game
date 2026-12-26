// R744. Two diagnostic sheets. Never substitute the plan, a lit pass or
// the other eye for a submitted view. Do not paint in a hidden feature.
// node tools/lib/scuttle-stills.mjs labels
// node tools/lib/scuttle-stills.mjs write|read|delivered out/work/plates501
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';

import {paint} from './scuttle-scene.mjs';
import {stereo,resolution,eyeSeal,motionSeal} from './scuttle-eyes.mjs';
import {tracks,overhead} from './scuttle-plan.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;

const renderer='Overhead path and stereo depth of the stand-in. Not game light or headset pixels.';
export const spec=[
  [1610,'Two paths to the cupboard and the first clear view of the Listener in stereo depth',[
    ['path','Head path   /   Shaded at +8','Dots: 1/60 s apart',false],
    ['stock17','Original   /   Only the jaw shows','Depth +17   ·   Fade over',true],
    ['trial17','Trial   /   Head and both ears','Depth +17   ·   Same eyes',false]]],
  [1611,'The Listener lunging through the opening and two views before black in stereo depth',[
    ['trial22','Trial   /   Through the gap','Depth +22   ·   Jaw in red',false],
    ['stock84','Original   /   Ears out of sight','Depth +84   ·   Before black',true],
    ['trial84','Trial   /   Both ears in view','Depth +84   ·   Before black',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
export async function plates(op,dest='out/work/plates501'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  eq(eye,resolution);
  const {eyePixels,together,palette}=await paint();
  const images=new Map(),map=tracks();
  const {motion,rows}=await stereo((tag,row,data)=>{
    const key=tag+row.t;
    if(key==='stock22')return;
    eq([row.fade,data.length],[0,2]);
    const eyes=data.map(e=>e.out);
    assert(eyes[0].mask!==eyes[1].mask);
    const pixels=together(...data.map(eyePixels));
    const notes={source:'depth',variant:tag,t:row.t,fade:row.fade,view:row.view,eyes};
    images.set(key,{pixels,notes});
    console.log('Pair',key,sha(pixels),JSON.stringify(eyes.map(e=>[e.through,e.count.head??0,
      e.count.jaw??0,e.count.ear0??0,e.count.ear1??0,e.count.front0??0,e.count.front1??0])));
  },new Set([17,22,84]),map.add);
  images.set('path',await overhead(map.plans));
  eq(images.size,6);eq(hash(motion),motionSeal);
  const at=k=>images.get(k).notes;
  for(const t of [17,84])eq(at('stock'+t).view,at('trial'+t).view);
  eq(at('stock17').eyes.map(e=>[e.count.head??0,e.count.jaw,e.through]),[[0,1025,1025],[0,1021,1021]]);
  eq(at('trial17').eyes.map(e=>e.count.head),[21080,20335]);
  eq(at('stock84').eyes.map(e=>e.through),[330522,334979]);
  eq(at('trial84').eyes.map(e=>e.through),[118302,118185]);
  for(const key of ['trial17','trial22','trial84']){
    for(const e of at(key).eyes){
      assert(e.count.jaw&&e.count.ear0&&e.count.ear1&&!e.overHead.corridor_metal);
      if(key!=='trial17')assert(e.count.front0&&e.count.front1);
    }
  }
  const evidence={renderer,palette,control:motion.control,room:motion.outcome.roomHash,
    motion:motionSeal,eyeSeal,subset:hash(rows),path:hash(map.plans)};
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
