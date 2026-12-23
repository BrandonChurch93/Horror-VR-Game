// R601. Reproduce a status plate from the first, unmodified drawing of
// each stopped sample. Both 640-square eyes remain full size.
// node tools/lib/slat-stills.mjs PATH/BASE PATH/TRIAL PATH/OUTSIDE PATH/TURN write|read PATH/NEW
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {tracking} from './passage-check.mjs';
import {paired} from './slat-check.mjs';
import {loadCopy,original,changed} from './slat-live.mjs';
import {scan} from './scaffold-scan.mjs';
import {outside} from './slat-outside.mjs';
import {examine} from './van-xr-pixels.mjs';
import {joined as game,tree,load,itinerary} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,trial,front,look,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1158,'Standing in the Sculpture court crate before and during the slat trial in emulated VR',
    ['crate',10815,'Standing   /   Original boards','180 s',true],
    ['slat',10815,'Standing   /   Thin slat','180 s',true],
    ['slat',10875,'Thin slat   /   One second later','181 s']],
  [1159,'Leaning down as the Statue stand-in passes the crate in emulated VR',
    ['lean',10815,'Leaning   /   Original boards','180 s',true],
    ['lower',10815,'Leaning   /   Thin slat','180 s'],
    ['lower',10875,'Thin slat   /   One second later','181 s']],
  [1160,'The crate from outside with the original boards and the thin slat in emulated VR',
    ['stock',1062,'Original boards','Flashlight on'],
    ['test',1062,'Thin slat   /   Same spot','Flashlight on'],
    ['test',551,'Thin slat   /   Same spot','Flashlight off']],
  [1161,'Looking straight ahead and turning left inside the scaffold in emulated VR',
    ['cross',3435,'Scaffold   /   Straight ahead','57 s'],
    ['look',3435,'Looking 61 degrees left','57 s'],
    ['look',3825,'Still looking left   /   Closest pass','63.5 s',true]]
];
const dest=resolve(folder);
assert(dirname(dest)===resolve('out/work')&&fs.realpathSync(dirname(dest))===dirname(dest));
for(const d of [prefix,trial,front,look])eq(dirname(resolve(d)),resolve('out/work'));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
for(const [key,dir,mode] of [
  ['crate',prefix+'-crate','crate'],['slat',trial+'-crate','crate'],
  ['lean',prefix+'-lean','lean'],['lower',trial+'-lean','lean'],
  ['cross',prefix+'-cross','cross'],['look',look,'look'],
  ['stock',front+'-stock','outside'],['test',front+'-trial','outside']]){
  const test=['slat','lower','test'].includes(key);
  const x=key==='look'?loadCopy(dir,scan()):mode==='outside'?loadCopy(dir,outside()):
    test?loadCopy(dir,itinerary(mode)):load(dir,mode);
  const {v,plan}=x;
  tracking(v,plan);rawGrips(v,plan);
  eq(v.requests.filter(r=>r.key==='rooms/sculpture.glb').map(r=>r.hash),[test?changed:original]);
  await examine(v,dir,'statue');
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);visits[key]={...x,dir};
}
for(const k of ['cross','look','lean','stock'])eq(visits[k].v.summary,visits.crate.v.summary);
for(const [u,v] of [['crate','slat'],['lean','lower'],['stock','test']])paired(visits[u].v,visits[v].v);
eq(visits.cross.v.beats,visits.look.v.beats);
const frame=(mode,tag)=>visits[mode].v.shots.find(s=>s.label===tag);
const unique=new Set();
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,step,left,right,alarm=false] of rows){
    const tag='step-'+step;
    const q=visits[visit],f=frame(visit,tag);
    assert(f,visit+' '+tag);
    const a=q.v.log[f.index],img=f.frames[0];
    if(/^\d+(?:\.\d+)? s$/.test(right))eq(a.t,parseFloat(right));
    eq([f.step,f.clock],[a.game.steps,a.clock]);
    const outside=visit==='stock'||visit==='test',scaffold=visit==='cross'||visit==='look';
    eq([a.phase,a.catch,a.torch.on,a.tabletState,a.veil.dark,a.veil.cut],
      ['night',null,outside&&step===1062,false,0,0]);
    eq([a.game.phase,a.player.hidden,a.actors[0].mode],
       outside?['free',null,'dormant']:['hidden',scaffold?'H13':'H14','patrol']);
    if(!outside)assert(a.figures[0].shown);
    if(scaffold)assert(Math.abs(a.head.yaw-a.hide.look-(visit==='look'?61:0))<.0001||
      Math.abs(a.head.yaw+360-a.hide.look-(visit==='look'?61:0))<.0001);
    assert(!img.mask&&img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:q.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),data]));
  }
  const master=Buffer.concat(blocks);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const shown=rgb.subarray(row.length*i,row.length*(i+1));
    let sum=0;for(let k=0;k<row.length;k++)sum+=Math.abs(row[k]-shown[k]);
    return {y:i*rh,height:rh,rgb:sha(shown),mean:+(sum/row.length).toFixed(5)};
  });
  add(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
  console.log(n,name,sha(b),b.length);
}
eq(unique.size,12);
const record={game,tree,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
