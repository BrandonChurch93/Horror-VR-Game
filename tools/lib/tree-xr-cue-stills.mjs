// R566–567. No edits to either eye. The previous sample and the single
// redraw with the beam removed are labelled as such, outside the images.
// node tools/lib/tree-xr-cue-stills.mjs PRIOR_CENTER CENTER FIXED write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {baseline,schedule} from './tree-xr-cue-check.mjs';
import {load,cue} from './tree-xr-cue-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {eye as h} from './tree-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prior,center,fixed,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1050,'Recorder instruction before and after the same stick turn in emulated VR',
    ['prior','edge','Before: the timer runs off the edge','616 s',true],
    ['center','edge','Now: the full instruction fits','616 s',false]],
  [1051,'Holding Restart, the green light and Camera 1 back in emulated VR',
    ['center','halfway','Left hand holding Restart','4 s left',true],
    ['center','restarted','The recorder is working again','625 s',false],
    ['center','restored','Camera 1 is back','626.25 s',false]],
  [1052,'Statue stand-in in the Lobby with the beam removed and restored at one pose in emulated VR',
    ['center','dark-lobby','Test only: flashlight beam removed','Same pose',true],
    ['center','beam-on','In play: flashlight on','609 s',false]],
  [1053,'The Statue stand-in lunging or held in the beam after the last repair in emulated VR',
    ['fixed','impact','Wrist held sideways: caught','Statue stand-in',true],
    ['center','straight','Wrist turned back: hold the beam','Same night',false],
    ['center','report','Back at the title after dawn','3 faults fixed',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const [key,dir] of Object.entries({prior,center,fixed})){
  const x=key==='prior'?baseline(dir,'center'):load(dir,key),{v,plan}=x;
  rawGrips(v,plan);
  if(key!=='prior'){
    eq([v.summary.game,v.summary.tree],[cue.game,cue.tree]);schedule(v,plan);
  }
  eq([v.final.night,v.final.result.jobsFixed,v.final.result.win,v.final.phase],[1,3,key!=='fixed','title']);
  eq([v.errors,v.failed,v.blocked],[[],[],[]]);
  visits[key]={...x,dir};
}
const {v:a}=visits.prior,{v:b}=visits.center;
eq([a.log[953].controls,a.log[953].head,a.log[953].game],[b.log[953].controls,b.log[953].head,b.log[953].game]);
eq(a.log[953].inside.map(q=>q.whole),[false,false]);eq(b.log[953].inside.map(q=>q.whole),[true,true]);
eq([b.log[979].alerts.find(q=>q.code==='J11').worked,b.log[995].prompt,b.log[1004].tabletWords.camera],[4,null,1]);
eq(visits.fixed.v.final.result.caughtBy,'statue');
eq(b.log[1017].actors[0].lit,true);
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
    if(tag==='dark-lobby')eq([img.omit.dim,img.torch.on,a.game.torch,f.index],[true,false,true,880]);
    else eq(img.omit,undefined);
    if(tag==='impact')eq([a.t,a.catch.steps,a.caught.who],[627,18,'statue']);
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
const record={game:cue.game,tree:cue.tree,prior:{game:a.summary.game,tree:a.summary.tree},band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
