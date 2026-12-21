// R553. Only the normal, unmodified first view of each checkpoint.
// Both 640 x 640 eyes, unchanged brightness. No diagnostic masks.
// node tools/lib/tree-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {pin} from './pipe-window-live.mjs';
import {saved,controls,gesture,wholePair} from './tree-xr-check.mjs';
import {eye as h} from './tree-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1034,'The burst pipe alert and the run to the hollow tree in emulated VR',
    ['left','step-1561','Burst pipe in Storage','26 s  /  Office',true],
    ['left','step-2386','Running backward','39.75 s  /  Great Hall',true],
    ['left','step-2481','Turning for the hollow tree','41.25 s',false]],
  [1035,'Sliding the cloth with the left glove at the hollow tree in emulated VR',
    ['left','step-2504','Reach for the upright bar','Left hand open',false],
    ['left','step-2530','Sliding across the cloth','100 mm',false],
    ['left','step-2535','The game accepts the slide','200 mm',false]],
  [1036,'Hiding from the Listener stand-in and getting caught on the later slide in emulated VR',
    ['left','step-2611','In cover at 43.5 s','Earlier slide',false],
    ['later','interrupted','Caught at 43.5 s','Later slide',true],
    ['later','end-18','Listener stand-in','0.3 s into the catch',true]],
  [1037,'Holding the grip, squeezing again and stepping out of the tree in emulated VR',
    ['left','step-3733','Same grip held','Still hidden',true],
    ['left','step-3761','Release, grip again and slide','150 mm',false],
    ['left','step-3860','Back in the Great Hall','Flashlight off',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=saved(dir,mode),{v,plan}=x;
  controls(v,plan);gesture(v,plan);eq([v.errors,v.failed,v.blocked],[[],[],[]]);
  for(const [k,m] of Object.entries(pin))eq(v.summary[k],m);
  visits[mode]={...x,dir};
}
wholePair(visits.left,visits.later);
const frame=(mode,tag)=>visits[mode].v.shots.find(s=>s.label===tag);
const labels=plates.flatMap(([, , ...rows])=>rows.map(([m,t])=>m+':'+t));
eq(new Set(labels).size,labels.length);
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const q=visits[visit],f=frame(visit,tag);
    const a=q.v.log[f.index],img=f.frames[0];
    assert(!img.mask&&img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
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
const record={game:pin.game,tree:pin.tree,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
