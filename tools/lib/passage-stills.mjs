// R600. Reproduce a status plate from the first, unmodified drawing of
// each stopped sample. Both 640-square eyes remain full size.
// node tools/lib/passage-stills.mjs out/work/passage458 write|read out/work/NEW
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {packets,tracking,entry,reading,matchLean,matchSheet} from './passage-check.mjs';
import {examine} from './van-xr-pixels.mjs';
import {joined as game,tree,load} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1154,'Taking the Sculpture court crate grip and pulling it open in emulated VR',
    ['crate',206,'The Statue on its plinth','Crate in reach'],
    ['crate',285,'Left glove on the edge','Grip held'],
    ['crate',296,'Pulling the crate open','Entry triggered']],
  [1155,'Statue stand-in through the crate at rest and leaning forward in emulated VR',
    ['crate',10815,'Standing inside the crate','180 s',true],
    ['lean',10815,'Leaning down and forward','180 s'],
    ['lean',10935,'Still leaning, two seconds later','182 s']],
  [1156,'Sliding the scaffold sheet with the left glove and hiding in emulated VR',
    ['cross',635,'Approaching the scaffold','Flashlight off'],
    ['cross',871,'Sliding the sheet','Left grip'],
    ['cross',1136,'Looking through the tear','Hidden']],
  [1157,'Statue stand-in from the scaffold on two nights in emulated VR',
    ['cross',3435,'First patrol','57 s'],
    ['cross',3825,'First patrol, closest pass','63.5 s',true],
    ['stay',7515,'Second patrol','125 s']]
];
const dest=resolve(folder);
assert(dirname(dest)===resolve('out/work')&&fs.realpathSync(dirname(dest))===dirname(dest));
assert(dirname(resolve(prefix))===resolve('out/work'));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
for(const mode of ['crate','lean','cross','stay']){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  packets(v,plan);tracking(v,plan);rawGrips(v,plan);entry(v,plan);
  reading(v,plan,await examine(v,dir,'statue'));
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);visits[mode]={...x,dir};
}
for(const {v} of Object.values(visits))eq(v.summary,visits.crate.v.summary);
matchLean(visits.crate.v,visits.lean.v,visits.lean.plan);
matchSheet(visits.cross.v,visits.stay.v);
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
    eq([a.phase,a.catch,a.torch.on,a.tabletState],['night',null,false,false]);
    if(step>=q.plan.labels.patrol)eq([a.game.phase,a.actors[0].mode,a.figures[0].shown],['hidden','patrol',true]);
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
