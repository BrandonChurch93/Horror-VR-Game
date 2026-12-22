// R578. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/trolley-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,drawing,hearing,grip,tablet} from './trolley-xr-check.mjs';
import {packets,grips} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './trolley-xr-live.mjs';
import {eye as h} from './trolley-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1078,'Listener stand-in closing in on the sprint to the trolley in emulated VR',
    ['rush','step-13921','Running for the trolley','0.25 s before contact',false],
    ['rush','step-13935','First recorded hide prompt on return','1 step before contact',true],
    ['rush','end-18','Caught on the sprint','0.30 s after contact',true]],
  [1079,'Sneaking past the Listener stand-in at the Workshop doorway in emulated VR',
    ['quiet','step-14352','Approaching the Workshop door','239 s',false],
    ['quiet','step-14386','The patrol passes outside','239.75 s',false],
    ['quiet','step-14401','Crossing the threshold','240 s',false]],
  [1080,'Missing the trolley grip and squeezing again with the left glove in emulated VR',
    ['quiet','step-14764','Reaching the trolley','246 s',false],
    ['quiet','step-14850','Closing the left hand too soon','160 mm from the grip',true],
    ['quiet','step-14861','Squeezing again on the edge','One hide request',false]],
  [1081,'View from under the trolley and the Armour hall motion sensor alert in emulated VR',
    ['quiet','step-16456','Under the dust sheet','274.25 s',false],
    ['quiet','step-17101','Camera 1 from hiding','285 s',false],
    ['quiet','step-17161','Motion sensor in the Armour hall','286 s',true]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  for(const check of [sameNight,packets,drawing,grips,lenses,hearing,grip,tablet])check(v,plan);
  eq(v.summary.game,game);visits[mode]={...x,dir};
}
const {tree}=visits.rush.v.summary;
eq(visits.quiet.v.summary,visits.rush.v.summary);
const contact=visits.rush.v.interruption.step;eq(contact,13936);
eq(visits.quiet.v.log.at(-1).player.hidden,'H9');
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
      eq(a.catch.steps,18);
    }
    if(tag==='step-13921')eq(contact-a.game.steps,15);
    if(tag==='step-13935')eq([contact-a.game.steps,a.cur.code,a.pulses],[1,'H9',2]);
    if(tag==='step-14850')eq([a.cur.held,a.near,a.pulses],[false,false,2]);
    if(tag==='step-14861')eq([a.cur.spent,a.near,a.pulses],[true,true,3]);
    if(tag==='step-17101')eq(a.climate.words.jobs,[]);
    if(tag==='step-17161')eq(a.climate.words.jobs.map(j=>j.code),['J6']);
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
