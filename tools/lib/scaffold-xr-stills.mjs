// R577. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/scaffold-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,packets,drawing,grips,exit,hearing,payments,tablet,repair,parallels} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './scaffold-xr-live.mjs';
import {eye as h} from './scaffold-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1074,'Workshop alarm and the left grip exit from the scaffold in emulated VR',
    ['quiet','step-8777','Workshop alarm from cover','146.25 s',true],
    ['quiet','step-8819','Sliding the sheet aside','151 mm pull',false],
    ['quiet','step-8881','Back in the Sculpture court','148 s',false]],
  [1075,'Sprinting out of cover and the Listener stand-in lunging from the left in emulated VR',
    ['rush','step-8972','On the run','149.5 s',false],
    ['rush','interrupted','Caught on the sprint','0.05 s after contact',true],
    ['rush','end-18','The lunge','0.30 s after contact',true]],
  [1076,'Sneaking down the corridor and the Listener stand-in catching the guard in emulated VR',
    ['quiet','step-11408','Sneaking down the corridor','190 s',false],
    ['quiet','step-11468','Last sample before contact','191 s',false],
    ['quiet','interrupted','Caught while sneaking','0.62 s after contact',true]],
  [1077,'Left glove on the Workshop reset and dial and the Lobby camera restored in emulated VR',
    ['mixed','step-13215','Holding the reset','220 s',false],
    ['mixed','step-13306','Turning the dial','Halfway',false],
    ['mixed','step-13457','The Lobby camera is back','224.25 s',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  for(const check of [sameNight,packets,drawing,grips,lenses,exit,hearing,payments,tablet,repair])check(v,plan);
  eq(v.summary.game,game);visits[mode]={...x,dir};
}
const {tree}=visits.mixed.v.summary;
eq(parallels(visits).earlier,6.6);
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
    assert(!a.caught?.black&&a.phase!=='title');
    if(a.phase==='caught'){
      eq([a.result.caughtBy,right],['listener',(a.catch.steps/60).toFixed(2)+' s after contact']);
      eq(a.catch.steps,tag==='end-18'?18:visit==='rush'?3:37);
    }
    if(tag==='step-8819')eq([a.cur.spent,a.pulses],[true,2]);
    if(tag==='step-13306')assert(Math.abs(a.climate.panel.parts[1].turned+45)<1e-4);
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
