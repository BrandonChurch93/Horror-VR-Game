// R641. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/fall-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {eyes} from './shield-pair.mjs';
import {eyeHashes} from './fall-pair.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof398',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pins=[487,488].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1264,'The run past the Armour hall shield and the first clang in emulated VR',[
  [1,2395,'Armour hall','Before the run'],
  [1,2458,'Passing the shield','Listener on patrol'],
  [1,2461,'One clang','The hunt begins']]],
 [1265,'Same running step with the shield flat before and tipping now in emulated VR',[
  [0,2477,'Before  /  already flat','16 steps after the clang'],
  [1,2477,'Now  /  going over','Same running step']]],
 [1266,'Shield tipping away from the wall and settling on the floor in emulated VR',[
  [1,2469,'Leaving the wall','8 steps after the clang'],
  [1,2485,'Tipping over','24 steps'],
  [1,2497,'On the floor','36 steps  /  0.6 seconds']]],
 [1267,'Sprint to the sentry box and the Listener search from hiding in emulated VR',[
  [1,2554,'Sprint to the sentry box','Light on'],
  [1,2585,'Pulling the edge','Light off  /  left grip'],
  [1,2805,'Inside the box','Listener searching']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/fall488-cloud/',receipt=JSON.parse(rd(root+'receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pins[1].game,5,[]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,k,left,right] of items){
    const mode='knock',label=(version?'trial':'base')+'-'+mode,dir=root+label;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,pins[version]);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.ticks.length],[mode,640,'Meta Quest 3',3510]);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const q=row.now,tip=q.copy.turn[2];
    eq([row.k,q.k,f.frame,row.views],[k,k,row.frame,2]);
    eq(q.mode,k<2461?'patrol':k>=2790?'search':'hunt');
    eq(q.pace,k>=2458&&k<=2554?'run':'still');
    eq(q.torch,k<=2554);eq(q.phase,k===2805?'hidden':'free');
    if(k===2585)eq([row.grip.code,row.grip.spent,row.pulses],['H11',true,1]);
    if(k<=2461)eq(tip,0);
    else if(!version||k>=2497)eq(tip,2.305362);
    else assert(tip>0&&tip<2.305362);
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
