// R576. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/court-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {packets,drawing,lenses,crossing,ear,cloth,opening} from './court-xr-check.mjs';
import {examine} from './van-xr-pixels.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './court-xr-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './court-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1070,'The mop bucket and the same turn with and without a clatter in emulated VR',
    ['sneak','step-7756','At the mop bucket','129.25 s',false],
    ['sneak','step-7846','Quiet crossing','130.75 s',false],
    ['clatter','step-7846','After the clatter','130.75 s',true]],
  [1071,'The Listener stand-in closing in and lunging in both emulated eyes',
    ['clatter','step-7861','The last quarter second','131 s',false],
    ['clatter','interrupted','Caught beside the plinth','131.25 s',true],
    ['clatter','end-36','The lunge','0.60 s after contact',true]],
  [1072,'Sprint to the scaffold grip and a catch during entry in emulated VR',
    ['dash','step-7879','Running to the scaffold','131.25 s',false],
    ['dash','step-7906','Sliding the sheet','131.75 s',false],
    ['dash','interrupted','Caught on the way in','133 s',true]],
  [1073,'The earlier sprint and the view from inside the scaffold in emulated VR',
    ['early','step-7821','Starting 1.25 s earlier','Taking the left grip',false],
    ['early','step-8252','Search at the left gap','137.5 s',true],
    ['early','step-8732','Back on patrol','145.5 s',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  packets(v,plan);drawing(v,plan);lenses(v);rawGrips(v,plan);
  crossing(v,plan);ear(v,plan);cloth(v,plan);eq(v.summary.game,game);
  visits[mode]={...x,dir};
}
const {tree}=visits.clatter.v.summary;
opening(await examine(visits.early.v,visits.early.dir));
for(const {v} of Object.values(visits))eq(v.summary,visits.clatter.v.summary);
eq(visits.clatter.v.beats.slice(0,518),visits.sneak.v.beats.slice(0,518));
eq(visits.clatter.v.beats.slice(0,519),visits.dash.v.beats.slice(0,519));
eq(visits.dash.plan.slide-visits.early.plan.slide,75);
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
    if(tag==='end-36')eq(a.catch.steps,36);
    if(tag==='interrupted')eq(a.result.caughtBy,'listener');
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
