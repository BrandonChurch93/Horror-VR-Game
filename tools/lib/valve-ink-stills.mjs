// R646. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/valve-ink-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './valve-glance-live.mjs';
import {detail} from './valve-ink-rim.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof403',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial493.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// Whole views at original brightness. A separate labelled inset and mask
// enlarge the contact area in the right eye, not a stereo pair.
const spec=[
 [1281,'Storage valve instruction in the game and the rejected VR trial',[
  ['beam',7137,'Current build  /  3.3 s left','Start of the instruction cut off',true],
  ['beam',7137,'Rejected trial  /  3.3 s left','Same turn, words in view']]],
 [1282,'Where the instruction crosses the wheel in the rejected VR trial',[
  ['right',7203,'Current build  /  2x','Right grip, no tablet',true],
  ['right',7203,'Rejected trial  /  2x','Last letter over the rim']]],
 [1283,'Tablet covering the red light and the Listener closing in during the VR trial',[
  ['beam',7212,'Rejected trial  /  2.0 s left','Tablet in front of the light'],
  ['beam',7242,'Rejected trial  /  1.5 s left','Red light in view'],
  ['beam',7272,'Rejected trial  /  1.0 s left','Listener on the right']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const prior=JSON.parse(rd(w+'/trial491.package'));
const receipts=new Map();
for(const [root,which] of [['glance492',prior],['ink493',pin]]){
  const dir=w+'/'+root+'-cloud/',bytes=rd(dir+'receipt.json'),doc=JSON.parse(bytes);
  eq([doc.ok,doc.game,doc.passes.length,doc.errors],[true,which.game,13,[]]);
  if(which===prior)eq(sha(bytes),'bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708');
  receipts.set(dir,doc);
}
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right,before=false] of items){
    const root=w+'/'+(before?'glance492':'ink493')+'-cloud/',receipt=receipts.get(root);
    const label=mode,dir=root+mode;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,before?prior:pin);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const scale=640/v.eye;
    eq([row.game.steps,f.frame,row.views,f.mode,f.copy,f.image.delta],[k,row.count,2,'live',null,false]);
    eq([row.wheel.left.held,row.phase,row.game.tablet,row.actors[2].mode],
      [true,'night',mode==='beam','hunt']);
    eq([row.game.torch,row.light],[mode==='beam',mode==='beam'?'right':'left']);
    const time={7137:'3.3',7203:'2.0',7212:'2.0',7242:'1.5',7272:'1.0'}[k];
    eq(row.prompt,'Turn the wheel valve shut ('+time+' s)');
    const b=rd(dir+'/'+f.image.file),raw=await sharp(b).removeAlpha().raw().toBuffer();
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([f.rgb,f.image.webp,raw.length],[sha(raw),sha(b),6*v.eye*v.eye]);
    eq(f.gl,[0,1].map(i=>gl(raw,v.eye,i)));
    assert(scale===1||scale===2);
    const out=scale===1?raw:await sharp(raw,{raw:{width:v.eye*2,height:v.eye,channels:3}})
      .resize(1280,640,{kernel:'nearest'}).raw().toBuffer();
    used.push({before,dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:f.rgb,frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale,x0:0,y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(left,right,false),out]));
  }
  let inset=null;
  if(n===1282){
    const {raster,desc}=await detail(w);
    const left='Right eye  /  16x',right='Blue: rim   /   Orange: overlap';
    inset={...desc,left,right};
    blocks.push(Buffer.concat([heading(left,right,true),raster]));
  }
  const height=blocks.length*heightPerRow;assert(height<=config.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((v,i)=>{
    const a=rgb.subarray(v.length*i,v.length*(i+1));let sum=0;
    for(let j=0;j<a.length;j++)sum+=Math.abs(v[j]-a[j]);
    const mean=+(sum/v.length).toFixed(5);assert(mean<8);
    return {y:i*heightPerRow,rgb:sha(a),mean};
  });
  files.set(name,b);pictures.push({name,n,width,height,used,inset,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
  console.log(name,b.length,sha(b));
}
const {game,tree,manifest}=pin,record={game,tree,manifest,render,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');files.set('record.json',serial);
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((t,b)=>t+b.length+4096,8192));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
for(const [name,b] of files)assert(rd(join(dest,name)).equals(b),name);
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
console.log('record.json',op,sha(serial));
