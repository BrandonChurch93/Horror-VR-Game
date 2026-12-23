// R624. Only the moving player's original, unmasked stereo pairs. The
// captions sit in a separate 60-pixel strip; no gain, rescale or crop.
// node tools/lib/between-stills.mjs PREFIX REPORT.json write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {game,manifest} from './trolley-right-live.mjs';
import {load} from './between-live.mjs';
import {compare,join as recap} from './between-report.mjs';

const eq=assert.deepStrictEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,report,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dest=resolve(folder),work=resolve('out/work');
eq([dirname(dest),dirname(resolve(report)),dirname(resolve(prefix))],[work,work,work]);
const get=(dir,name)=>{
  const path=join(dir,name);eq(basename(name),name);eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
};
const file=get(work,basename(report)),result=JSON.parse(file);
eq([result.game,result.manifest,result.hz],[game,manifest,hz]);
eq(recap(result.records),result);
const cache={},all=Object.entries(result.records);
for(const [name,{audit,eyes,read}] of all){
  const q=load(prefix+'-'+name,name),{v,p,visit,observations}=q;
  eq([visit,observations,hash(eyes.views),p.commands],[audit.visit,audit.observations,eyes.summary.records,audit.commands]);
  eq([v.eye,v.first.seed,v.first.player.room,v.script],[h,425,'office',v.summary.js]);
  eq(compare(audit,eyes,p),read);
  cache[name]=q;
}
const {tree}=cache.west.v.summary;
for(const q of Object.values(cache))eq(q.v.summary,cache.west.v.summary);

// Night rows address body steps. Lunge rows address the elapsed steps
// of the catch. 'interrupted' has age zero, never the last free step.
const plates=[
  [1214,'Running west toward the Lamplighter stand-in in emulated VR',
    ['west','step-17071','Lamplighter in the beam','0.25 s before contact'],
    ['west','step-17085','The face drops below view','Last running step',true],
    ['west','end-18','Lamplighter catch','0.30 s after contact',true]],
  [1215,'Waiting two seconds and getting caught by the Listener stand-in in emulated VR',
    ['late','step-17115','The Lamplighter is still ahead','Last running step'],
    ['late','end-9','The Listener enters at lower left','0.15 s after contact',true],
    ['late','end-12','Both creatures in view','0.20 s after contact',true]]
];
sharp.concurrency(1);sharp.cache(false);
const unique=new Set(),pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(get(dest,name).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,label,left,right,alarm=false] of rows){
    const {v,p,dir,visit:record}=cache[visit],e=result.records[visit].eyes;
    const row=e.views.find(s=>s.label===label),tag=row.shown;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    const base=v.shots.find(s=>s.label===label);
    eq([r.i??null,r.count,r.clock,r.t,r.game.steps,f.image.rgb],[row.age>0?null:s.index,base.display.frame,
      row.clock,row.t,row.step,row.liveRGB]);
    assert(row.matches&&row.cut===0&&!row.black&&!f.draws.omit&&!f.draws.error&&f.draws.canvas>0);
    eq([s.index,r.views,f.gl],[row.index,2,base.display.gl]);
    if(tag===label)eq([base.display.identical,f.mask,f.frame],[true,0,r.count+1]);
    else eq([base.display.identical,tag,s.part,f.mask,f.frame],[false,'live-'+label,'live',false,r.count]);
    if(row.age===null){
      eq([r.phase,label,r.game.phase,r.torch.on],['night','step-'+r.game.steps,'free',p.opts.lit&&r.game.steps>=p.labels.sprint]);
    }else{
      eq([r.phase,r.result.caughtBy,r.catch.steps,r.game.steps],['caught',p.who,row.age,p.contact]);
      eq(label,row.age?'end-'+row.age:'interrupted');
    }
    const [data]=await unpack({label:tag,frames:[f]},name=>get(dir,name),h);
    eq([sha(data),[0,1].map(e=>gl(data,h,e))],[row.liveRGB,base.display.gl]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,left,right,alarm,step:s.step,t:r.t,age:row.age,clock:r.clock,index:s.index,
      source:f.image.webp,rgb:sha(data),original:f.image.raw,record,live:true,y:blocks.length*rh+band});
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
eq(unique.size,plates.reduce((n,plate)=>n+plate.length-2,0));
const record={game,tree,band,quality,report:sha(file),pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
