// R642. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/rack-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {eyes} from './shield-pair.mjs';
import {eyeHashes} from './rack-pair.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof399',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pins=[488,489].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1268,'Old pail and new rack of halberds under the flashlight in emulated VR',[
  [0,'upright',2571,'Before  /  pail','After the wider pass'],
  [1,'upright',2571,'Now  /  three halberds','Same step and light']]],
 [1269,'Sprinting past the halberds and looking back after the clang in emulated VR',[
  [1,'knock199',2442,'Armour hall','Running past the rack'],
  [1,'floor',2565,'After the clang','Looking back  /  light off'],
  [1,'floor',2571,'Rack on the floor','Same view  /  light on']]],
 [1270,'Left glove at the campaign tent and the view from hiding in emulated VR',[
  [1,'knock199',2567,'First pull stops short','180 mm  /  left grip'],
  [1,'knock201',2592,'Second pull opens the tent','201 mm  /  left grip'],
  [1,'knock201',2941,'Inside the tent','Listener searching']]],
 [1271,'One backward step outside the tent and the Listener catch in emulated VR',[
  [1,'knock199back',3015,'Outside the tent','After a 20 cm step back'],
  [1,'knock199back',3028,'Listener catch','0.2 seconds into the lunge'],
  [1,'knock199back',3052,'Listener stand-in','0.6 seconds into the lunge']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/rack489-cloud/',receipt=JSON.parse(rd(root+'receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pins[1].game,21,[]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,mode,k,left,right] of items){
    const label=(version?'trial':'base')+'-'+mode,dir=root+label;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,pins[version]);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.ticks.length],[mode,640,'Meta Quest 3',mode==='floor'||mode==='upright'?2571:mode==='knock199back'?3016:4177]);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const q=row.now;
    eq([row.k,f.frame,row.views],[k,row.frame,2]);
    if(k>=3016){
      eq([mode,row.phase,row.game.steps,row.catch.steps],['knock199back','caught',3016,k-3016]);
      eq(v.interruption.result.caughtBy,'listener');
    }else{
      eq(q.k,k);
      const down=mode!=='upright'&&k>2460;
      eq([q.item.drawn,q.copy.kind,q.copy.turn[2]],[down?'fallen':'standing',version?'rack':'clang',down?Math.PI/2:0]);
      eq(q.mode,!down?'patrol':k>=2761?'search':'hunt');
      eq(q.torch,k===2571);eq(q.phase,k===2941?'hidden':'free');
      if(k===2442)eq(q.pace,'run');
      if(k===2567||k===2592)eq([row.grip.code,Math.round(row.grip.d*1000),row.pulses],['H12',k===2567?180:200,Number(k===2592)]);
      if(k===2941)eq(q.inside,11);
      if(k===3015)assert(Math.abs(v.ticks[2999].at[0]-q.at[0]-.2)<1e-6);
    }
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
