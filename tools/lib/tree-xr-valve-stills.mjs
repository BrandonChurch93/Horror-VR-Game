// R560–561. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/tree-xr-valve-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {controls,gesture} from './tree-xr-check.mjs';
import {fold} from './tree-xr-fold-live.mjs';
import {load} from './tree-xr-valve-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './tree-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1042,'From the hollow tree back to Storage with the flashlight off in emulated VR',
    ['ten','step-4475','Outside the hollow tree','After a 10 s wait',false],
    ['ten','step-5549','Sneaking back','92.25 s',false],
    ['ten','step-6491','Following the pipe alarm','108 s',false]],
  [1043,'Taking the Storage valve with the left grip and finishing the repair in emulated VR',
    ['ten','step-7557','Left grip on the rim','125.75 s',false],
    ['ten','step-7737','Halfway through the turn','3 of 6 s',true],
    ['ten','step-7917','Pipe fixed','131.75 s',false]],
  [1044,'Clear tablet and the Listener stand-in searching beside the guard in emulated VR',
    ['ten','step-8039','Checking the tablet','133.75 s',false],
    ['ten','step-8340','The Listener at your feet','138.75 s',true],
    ['ten','step-8580','Still searching','142.75 s',false]],
  [1045,'The Listener stand-in catching the guard after a shorter wait in emulated VR',
    ['short','step-7767','Pipe fixed after a 7.5 s wait','129.25 s',false],
    ['short','step-7829','Lifting the tablet','130.25 s',false],
    ['short','interrupted','The Listener catches up','130.5 s',true]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  controls(v,plan);gesture(v,{...plan,late:false});rawGrips(v,plan);
  eq([v.errors,v.failed,v.blocked,v.summary.game,v.summary.tree],[[],[],[],fold.game,fold.tree]);
  visits[mode]={...x,dir};
}
eq(visits.ten.v.beats.filter(b=>b.step<3875),visits.short.v.beats.filter(b=>b.step<3875));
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
    assert(f,visit+' '+tag);
    const a=q.v.log[f.index],img=f.frames[0];
    if(/^\d+(?:\.\d+)? s$/.test(right))eq(a.t,parseFloat(right));
    eq([f.step,f.clock],[a.game.steps,a.clock]);
    assert(!a.caught?.black);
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
const record={game:fold.game,tree:fold.tree,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
