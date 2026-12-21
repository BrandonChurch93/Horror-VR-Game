// Paired full-size player views for R550. No crop or change to exposure.
// node tools/lib/pipe-window-stills.mjs PREFIX write|read DIRECTORY
// Run the cross-check on all five visits first, including their raw hashes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {size,sha,digest} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {planFor,pin} from './pipe-window-live.mjs';

const eq=assert.deepEqual,{width,height:h}=size,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1030,'Burst pipe on the office tablet and turning the valve in Storage',
    ['alarm','pipe','Burst pipe in Storage','26 s  /  Office',true],
    ['quiet','held','Holding E at the valve','82 s  /  Storage',false]],
  [1031,'Clear tablet and the Listener stand-in approaching the repaired valve',
    ['quiet','clear','Pipe fixed','86.5 s  /  Storage',false],
    ['quiet','behind','Turning to face the Listener','88 s  /  Standing still',true]],
  [1032,'Hiding in the hollow tree and the Listener catch on the later run',
    ['flee','watch','Early run  /  In hiding','45.25 s  /  Great Hall',false],
    ['late','reach','Later run  /  Caught on entry','43.75 s  /  Great Hall',true]],
  [1033,'Sneaking back through the Service corridor and fixing the pipe after hiding',
    ['return','cross','Back out of hiding','129.75 s  /  Service corridor',false],
    ['return','fixed','Pipe fixed after the chase','160.5 s  /  Storage',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const name of ['alarm','quiet','flee','late','return']){
  const dir=prefix+'-'+name,b=fs.readFileSync(join(dir,'visit.json.gz'));
  const z=JSON.parse(gunzipSync(b));
  eq([z.errors,z.failed,z.plan,z.size,z.digest,z.info.tier],[[],[],planFor(name),size,digest(planFor(name)),'quest']);
  for(const [k,v] of Object.entries(pin))eq(z.summary[k],v);
  visits[name]={dir,hash:sha(b),z};
}
const frame=(name,tag)=>visits[name].z.frames.find(r=>r.tag===tag);
eq(frame('alarm','pipe').strip.lines.at(-1),'Broken: Burst pipe (Storage)');
eq(frame('quiet','held').prompt,'Keep E held, stand still, look anywhere: Turn the wheel valve shut (3.0 s)');
eq(frame('quiet','clear').strip.lines.at(-1),'Nothing broken right now.');
assert(frame('quiet','behind').test.delta.count>0);
eq(frame('flee','watch').bodyPhase,'hidden');eq(frame('late','reach').caught.who,'listener');
eq(frame('return','watch').bodyPhase,'hidden');
eq([frame('return','cross').player.room,frame('return','cross').t],['corridor',129.75]);
eq([frame('return','fixed').t,frame('return','fixed').water],[160.5,[]]);
eq(frame('return','clear').strip.lines.at(-1),'Nothing broken right now.');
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
    eq(f.picture.name,tag+'.jpg');assert(f.rgb&&f.black===0);
    const b=fs.readFileSync(join(q.dir,f.picture.name));
    eq([sha(b),b.length],[f.picture.sha,f.picture.length]);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[width,h,channels]);
    used.push({visit,tag,left,right,alarm,step:f.k,t:f.t,source:sha(b),rgb:sha(data),
      original:f.rgb,record:q.hash,y:blocks.length*rh+band});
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
