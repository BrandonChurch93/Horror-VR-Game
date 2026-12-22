// R564–565. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/tree-xr-dawn-stills.mjs PRESS CENTER FIXED write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {shared} from './tree-xr-turn-check.mjs';
import {fold} from './tree-xr-fold-live.mjs';
import {load} from './tree-xr-dawn-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './tree-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [press,center,fixed,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1046,'Motion sensor alert, the final keypad press and the camera outage in emulated VR',
    ['press','read-tablet','Motion sensor alert','Armour hall',false],
    ['press','hold-reset-key-enter-2','After 1, 5 and 9, press Enter','0.5 s left',true],
    ['press','read-pad2','The recorder goes offline','Next repair',true]],
  [1047,'Statue stand-in by the Lobby doors before and after the flashlight comes on in emulated VR',
    ['press','approach','Right of the front doors','Flashlight off',true],
    ['press','beam-on','The beam catches the Statue','7 steps later',false],
    ['press','crossing','Passing the Statue','611.75 s',false]],
  [1048,'Recorder instruction at the edge, left hand on Restart and the restored Lobby camera in emulated VR',
    ['center','edge','Turning to the recorder','616 s',true],
    ['press','restart-16','Hold Restart with the left hand','4 s left',true],
    ['press','read-recorder','Camera 1 is back','626.25 s',false]],
  [1049,'Statue catch with a fixed wrist and the turn that reaches dawn in emulated VR',
    ['fixed','reach','Wrist held sideways','Caught at 627 s',true],
    ['center','at-target','Wrist back to centre','Statue held in the beam',false],
    ['center','dawn-words','All three faults fixed','6 AM',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir={press,center,fixed}[mode],x=load(dir,mode),{v,plan}=x;
  rawGrips(v,plan);
  eq([v.final.night,v.final.result.jobsFixed,v.final.result.win,v.final.phase],[1,3,mode!=='fixed','title']);
  if(plan.turn)shared(visits.press.v,v,plan);
  eq([v.errors,v.failed,v.blocked,v.summary.game,v.summary.tree],[[],[],[],fold.game,fold.tree]);
  visits[mode]={...x,dir};
}
const base=visits.press.v.log;
eq(base.find(a=>a.label==='beam-on').game.steps-base.find(a=>a.label==='approach').game.steps,7);
eq(visits.fixed.v.final.result.caughtBy,'statue');
eq(visits.center.v.log[1016].actors[0].lit,true);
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
    if(tag==='reach')eq([a.t,a.catch.steps,a.caught.who],[627,36,'statue']);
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
