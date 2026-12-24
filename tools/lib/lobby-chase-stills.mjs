// R649. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/lobby-chase-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './lobby-chase-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof406',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial495.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// See the lobby chase replay in FLOWS.md. Every row is an unscaled live
// stereo pair. No hidden geometry, stopped frames or lifted shadows.
const spec=[
 [1292,'Looking back at the Listener stand-in during the sprint to the office in emulated VR',[
   ['straight',2741,'Running west','Facing north across the Lobby'],
   ['look',2741,'Same stride','Looking back to the right']]],
 [1293,'Empty rail warning and the light switch on the run to the office in emulated VR',[
   ['warn',2641,'Lobby  /  left trigger','The rail has no coats'],
   ['warn',2663,'Turning away','The warning stays on screen'],
   ['warn',2756,'Office doorway','The switch prompt appears']]],
 [1294,'Listener stand-in at the office doorway and lunging in emulated VR',[
   ['look',2760,'Last running step','Looking back at the Listener'],
   ['look',2761,'Caught  /  46 seconds','First instant of the catch'],
   ['reach',2761,'The lunge','22 steps into the catch']]],
 [1295,'Taking the left grip and hiding in the office locker on the quiet route in emulated VR',[
   ['quiet',4267,'Security office','Left grip on the locker'],
   ['quiet',4283,'Pulling the edge','205 mm of hand travel'],
   ['quiet',4518,'Inside the locker','The Listener stayed on patrol']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/hunt496-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels496.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,8,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=file+':'+k;assert(!seen.has(id));seen.add(id);
    const item=proof.views.filter(x=>x.m===mode&&x.k===k);
    eq(item.length,1);const q=item[0];
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.catch?.steps??null,row.lines,f.rgb],
      [640,q.phase,false,q.cover,q.t,q.lunge,q.lines,q.live]);
    const b=rd(dir+'/'+f.image.file),{data:out,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([info.width,info.height,info.channels,f.image.file,f.rgb,f.image.webp,f.image.delta],
      [width,640,3,'step-'+k+'-live.webp',sha(out),sha(b),false]);
    eq(f.gl,[0,1].map(i=>gl(out,v.eye,i)));
    used.push({dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:sha(out),frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale:1,x0:[0,0],y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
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
