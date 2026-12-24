// R645. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/valve-glance-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './valve-glance-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof402',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial491.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// A title band is outside each picture. Never crop or change exposure.
const spec=[
 [1278,'Turning the Storage wheel as the Listener closes in and catches the guard in emulated VR',[
  ['beam',7242,'Wheel held  /  1.5 s left','Listener on the right'],
  ['beam',7290,'Last step before contact','Left grip still on the rim'],
  ['catch',7291,'Listener catch','Repair interrupted']]],
 [1279,'Clipped valve instruction before and after raising the tablet in emulated VR at 2x',[
  ['tablet',7053,'Before the lift  /  2x','Start of the line cut off'],
  ['tablet',7137,'Camera 1 up  /  2x','Still cut off on the left'],
  ['tablet',7167,'Looking farther right  /  2x','Whole instruction back']]],
 [1280,'Cloakroom warning as the tablet lowers in emulated VR at 2x',[
  ['rail',534,'Looking away  /  2x','Camera 1 up'],
  ['rail',535,'First step down  /  2x','Rail warning returns'],
  ['rail',551,'Tablet out of view  /  2x','Warning still up']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/glance492-cloud/',receipt=JSON.parse(rd(root+'receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,13,[]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right] of items){
    const label=mode,dir=root+mode;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,pin);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const scale=640/v.eye;
    eq([row.game.steps,f.frame,row.views,f.mode,f.copy,f.image.delta],[k,row.count,2,'live',null,false]);
    if(mode==='rail'){
      eq([row.game.tablet,s.draw.drawn,!!row.prompt,row.message[2]],[k<535,k<551,k>=535,591]);
    }else if(mode==='catch'){
      eq([k,row.phase,row.result.caughtBy,row.wheel.work],[7291,'caught','listener',5.5]);
    }else{
      eq([row.wheel.left.held,row.phase,row.game.tablet,row.actors[2].mode],
        [true,'night',k>=7056,'hunt']);
      if(mode==='beam')eq([row.game.torch,row.wheel.work],[true,k===7242?4.5:5.25]);
      if(mode==='tablet')eq(row.inside.map(t=>t.whole),[k===7167,k===7167]);
    }
    const b=rd(dir+'/'+f.image.file),raw=await sharp(b).removeAlpha().raw().toBuffer();
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([f.rgb,f.image.webp,raw.length],[sha(raw),sha(b),6*v.eye*v.eye]);
    eq(f.gl,[0,1].map(i=>gl(raw,v.eye,i)));
    assert(scale===1||scale===2);
    const out=scale===1?raw:await sharp(raw,{raw:{width:v.eye*2,height:v.eye,channels:3}})
      .resize(1280,640,{kernel:'nearest'}).raw().toBuffer();
    used.push({dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:f.rgb,frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale,x0:0,y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(left,right,false),out]));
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
  files.set(name,b);pictures.push({name,n,width,height,used,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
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
