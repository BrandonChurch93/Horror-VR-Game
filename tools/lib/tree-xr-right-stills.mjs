// R556 and R558. Only the normal, unmodified first view of each checkpoint.
// Both 640 x 640 eyes, unchanged brightness. No diagnostic masks.
// node tools/lib/tree-xr-right-stills.mjs PREFIX write|read DIRECTORY FOLD-VISIT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {pin} from './pipe-window-live.mjs';
import {saved,controls,gesture,wholePair} from './tree-xr-check.mjs';
import {fold,readFold} from './tree-xr-fold-live.mjs';
import {eye as h} from './tree-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,trial,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
assert(trial,'Supply the matched folded-cloth visit');
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1038,'Looking back at the doorway and turning for the hollow tree in emulated VR',
    ['right','step-2386','Running backward','39.75 s  /  Great Hall',true],
    ['right','step-2423','Looking through the doorway','40.25 s',true],
    ['right','step-2481','Turn for the hollow tree','41.25 s',false]],
  [1039,'The hollow tree cloth before and after the fold and the right glove sliding it in emulated VR',
    ['right','step-2504','Before','Right hand open',false],
    ['fold','step-2504','Folded back into the tree','Same view',false],
    ['fold','step-2535','Right hand at the stop','200 mm slide',false]],
  [1040,'Right-hand escape and the Listener stand-in catching the guard one step later in emulated VR',
    ['right','step-2611','Hidden at 43.5 s','Earlier slide',false],
    ['right-later','interrupted','Caught at 43.5 s','Later slide',true],
    ['right-later','end-18','Listener stand-in','0.3 s into the catch',true]],
  [1041,'The search outside and the fresh right grip to leave the tree in emulated VR',
    ['right','step-2701','The Listener searches outside','45 s',true],
    ['right','step-3761','Release, grip again and slide','150 mm',false],
    ['right','step-3860','Out in the Great Hall','Flashlight off',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={fold:readFold(trial)};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  if(mode==='fold')continue;
  const dir=prefix+'-'+mode,x=saved(dir,mode),{v,plan}=x;
  controls(v,plan);gesture(v,plan);eq([v.errors,v.failed,v.blocked],[[],[],[]]);
  for(const [k,m] of Object.entries(pin))eq(v.summary[k],m);
  visits[mode]={...x,dir};
}
wholePair(visits.right,visits['right-later']);
eq(visits.fold.v.beats,visits.right.v.beats.slice(0,175));
const frame=(mode,tag)=>visits[mode].v.shots.find(s=>s.label===tag);
for(const tag of ['step-2504','step-2535']){
  const a=frame('right',tag),b=frame('fold',tag);
  eq([a.step,a.index,a.head],[b.step,b.index,b.head]);
  assert.notEqual(a.frames[0].image.rgb,b.frames[0].image.rgb);
}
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
const record={game:pin.game,tree:pin.tree,fold,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
