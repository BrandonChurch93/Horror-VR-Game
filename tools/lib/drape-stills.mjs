// R652. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/drape-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './drape-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof409',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial499.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// See the cloakroom grip replay in FLOWS.md. Every row is an unscaled live
// stereo pair. No hidden geometry, stopped frames or lifted shadows.
const spec=[
 [1304,'Left glove sliding the cloakroom grip before and now in emulated VR',[
   ['oldFlight',2679,'Before  /  left grip','The bar leaves both coats behind'],
   ['flight',2679,'Same pull now','The near coat moves 20 cm with the bar']]],
 [1305,'Letting go just short of hiding with the right glove in emulated VR',[
   ['releaseRight',2683,'Right grip  /  199 mm','One millimetre short of the stop'],
   ['releaseRight',2695,'Hand open  /  0.2 s','The coat is sliding back'],
   ['releaseRight',2707,'Hand open  /  0.4 s','Back at rest without hiding']]],
 [1306,'Sliding the coat with the right glove and looking out into the Lobby in emulated VR',[
   ['rightNear',2670,'Closer to the rail','Right grip on the edge'],
   ['rightNear',2684,'Full slide','The Listener is on patrol'],
   ['rightNear',2910,'Inside the coats','Looking out at the Lobby window']]],
 [1307,'Listener stand-in reaching the guard during the entry fade in emulated VR',[
   ['flight',2678,'Listener hunting','Left glove just short of the stop'],
   ['flight',2716,'First contact','The entry fade still darkens both eyes'],
   ['lunge',2716,'During the lunge','The Listener stand-in comes into view']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/drape499-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels499.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,19,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,mode.startsWith('old')?JSON.parse(rd(w+'/trial498.package')):pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=file+':'+k;assert(!seen.has(id));seen.add(id);
    const item=proof.views.filter(x=>x.m===mode&&x.k===k);
    eq(item.length,1);const q=item[0];
    if(n===1304){
      eq([q.held,q.used,q.cover,q.coats[0][2]],[true,true,'free',mode==='flight'?35.72:35.52]);
      eq(q.coats[1][2],35.36);
    }
    if(n===1305)eq([q.held,q.used,q.cover,q.coats[0][2]],[k===2683,false,'free',k===2683?35.719:k===2695?35.619:35.52]);
    if(n===1306)eq([q.mode,q.used,q.cover],['patrol',k===2684,k===2910?'hidden':'free']);
    if(n===1307)eq([q.phase,q.cover,q.lunge],k===2716?['caught','entering',mode==='lunge'?22:0]:['night','free',null]);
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
