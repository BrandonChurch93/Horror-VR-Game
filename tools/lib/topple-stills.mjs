// R644. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/topple-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {eyes} from './shield-pair.mjs';
import {eyeHashes} from './topple-pair.mjs';
import {verifyPose} from './topple-sweep.mjs';
import {schedule} from './topple-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof401',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pins=[489,491].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1275,'Halberd rack on the same step before and during the fall in emulated VR',[
  [0,'retreat',2480,'Before  /  already flat','Backing away  /  light on'],
  [1,'retreat',2480,'Now  /  still falling','Same step and light']]],
 [1276,'Halberds tipping through the flashlight beam in emulated VR',[
  [1,'retreat',2472,'Backing away','The rack starts to tip'],
  [1,'retreat',2488,'Under the flashlight','Halberds tipping faster'],
  [1,'retreat',2503,'Armour hall','Rack on the floor']]],
 [1277,'Running past the rack and pulling the campaign tent open in emulated VR',[
  [1,'knock199',2442,'Armour hall','Running toward the rack'],
  [1,'knock201',2592,'Left grip  /  second pull','Opening the tent'],
  [1,'knock201',2821,'Looking out from cover','Listener searching']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/topple491-cloud/',receipt=JSON.parse(rd(root+'receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pins[1].game,23,[]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,mode,k,left,right] of items){
    const label=(version?'trial':'base')+'-'+mode,dir=root+label;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,pins[version]);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.ticks.length],[mode,640,'Meta Quest 3',schedule(mode).last]);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const q=row.now;
    eq([row.k,f.frame,row.views],[k,row.frame,2]);
    eq(q.k,k);verifyPose(q,true,version===1);
    eq(q.mode,k<2461?'patrol':k>=2761?'search':'hunt');
    eq(q.torch,mode==='retreat'&&k>=2468);
    eq(q.phase,k===2821?'hidden':'free');
    if(k===2442)eq(q.pace,'run');
    if(k===2592)eq([row.grip.code,Math.round(row.grip.d*1000),row.pulses],['H12',200,1]);
    if(k===2821)eq(q.inside,11);
    if(mode==='retreat'&&version===1&&k>2461&&k<2503)assert(q.copy.turn[2]>0&&q.copy.turn[2]<Math.PI/2);
    const b=rd(dir+'/'+f.image.file),out=await eyes(dir,s);
    eq(receipt.entries[label+'/'+f.image.file],[b.length,sha(b)]);
    eq(eyeHashes(out),f.eyes);eq(f.rgb,sha(out));eq(out.length,1280*640*3);
    used.push({dir,visit,version,mode,step:k,eye:v.eye,source:sha(b),rgb:f.rgb,frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale:1,x0:0,y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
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
const {game,tree,manifest}=pins[1],record={game,tree,manifest,render,band,quality,pictures};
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
