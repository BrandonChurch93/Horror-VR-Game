// R682. No still re-light, crop, stereo composite from different times
// or inset from the trial. Each band is above an entire moving frame.
// node tools/lib/dusk-stills.mjs write|read   (saved pairs required)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {archive,ages,visit,store} from './dusk-exposure.mjs';
import {size as eye,impact} from './dusk-replay.mjs';
import {current,match,recorded} from './keyway-id.mjs';
import {sha,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepStrictEqual,rd=fs.readFileSync,dest='out/work/proof439';
const cfg=JSON.parse(rd('config/showcase.json')).status;
const width=2*eye,band=60,rowHeight=eye+band,quality=cfg.jpgQuality;
const spec=[
  [1408,'The Statue closing in on the last sprint in Antiquities in emulated VR',[
    [-27,'The Statue in the aisle','Flashlight off'],
    [-12,'Running toward the Statue','0.20 s to contact'],
    [ -1,'The coat hides the chin','Last running step']]],
  [1409,'First flash and the dark turn during the Statue catch in emulated VR',[
    [  0,'The first flash','Contact'],
    [  6,'A sliver of the head at the top','0.10 s'],
    [ 12,'The flashlight is dark','0.20 s']]],
  [1410,'The Statue in the dark and back in the beam before the cut in emulated VR',[
    [ 22,'The arms swing out','0.37 s  /  Dark'],
    [ 42,'The beam is back','0.70 s  /  Lit'],
    [ 84,'Last view before black','1.40 s  /  Lit']]]
];
const [op,...extra]=process.argv.slice(2);eq(extra,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
const {v,get}=archive(),pictures=[],files=new Map(),seen=new Set();
sharp.cache(false);sharp.concurrency(1);
for(const [n,title,list] of spec){
  const used=[],blocks=[];
  for(const [age,left,right] of list){
    const i=ages.indexOf(age);assert(i>=0);
    const {s,r,b}=await get(i),f=s.frames[0],step=impact+Math.min(age,0),beam=age>=0&&(age<12||age>=42);
    eq([s.step,s.actor,r.phase,r.player.room,r.game.torch,r.torch.on,r.veil.dark],
       [step,0,age<0?'night':'caught','antiq',false,beam,0]);
    eq([r.player.hidden,r.game.tablet,r.game.pace,r.alerts.map(x=>x.fixedAt)],
       [null,false,age===-27?'still':'run',[116.75,343.5,602.25]]);
    if(age>=0){
      eq([r.caught.since,r.caught.black,r.catch.steps,r.caught.who],[+(age/hz).toFixed(3),false,age,'statue']);
      if(age)assert(right.startsWith((age/hz).toFixed(2)+' s'));
    }
    eq([f.mode,f.copy,b.live.length],['live',null,3*width*eye]);assert(!seen.has(f.rgb));seen.add(f.rgb);
    const warm=age>=0&&!beam||age===-1,y=band+blocks.length*rowHeight;
    used.push({step,age,eye,beam,left,right,warm,y,frame:f.frame,layer:f.mode,live:f.rgb,
      removed:sha(b.pursuer),source:f.image.webp,game:recorded.game,visit,scale:1,crop:'whole'});
    blocks.push(Buffer.concat([heading(left,right,warm),b.live]));
  }
  const height=blocks.length*rowHeight;assert(height<=cfg.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  const master=Buffer.concat(blocks);eq(master.length,width*height*3);
  const b=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((x,i)=>{
    const row=rgb.subarray(i*x.length,(i+1)*x.length);let sum=0;
    for(let j=0;j<x.length;j++)sum+=Math.abs(row[j]-x[j]);
    const mean=+(sum/x.length).toFixed(5);assert(mean<8);
    return {y:i*rowHeight,rgb:sha(row),mean};
  });
  files.set(name,b);
  pictures.push({name,n,width,height,used,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
  console.log(name,b.length,sha(b));
}
eq([seen.size,files.size],[9,3]);
const {game,tree,manifest}=current;
const record={game,tree,manifest,match,visit,store,renderer:v.card,band,quality,pictures};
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
