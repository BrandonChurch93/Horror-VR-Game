// R633–634. Unscaled, normal live stereo pairs. The third plate uses only
// the installed game. Trial A on the first two is NOT a release.
// node tools/lib/tent-stills.mjs PREFIX PIN write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename,dirname} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {stock} from './tent-sight.mjs';
import {open} from './tent-eyes.mjs';
import {trial} from './tent-pair.mjs';
const eq=assert.deepStrictEqual,eye=640,width=eye*2,band=60,channels=3,rh=eye+band;
const [prefix,pinFile,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dest=resolve(folder),work=resolve('out/work');
for(const path of [dest,prefix,pinFile])eq(dirname(resolve(path)),work);
const get=(dir,name)=>{
  eq(basename(name),name);const path=join(dir,name);eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
};
const pin=JSON.parse(get(work,basename(pinFile)));
eq(pin,trial);sharp.cache(false);sharp.concurrency(1);
const plates=[
  [1236,'Leaning toward the Listener in the current tent and trial in emulated VR',
    ['stock-lean','step-40201','Current tent  /  leaning down','Listener searching'],
    ['trial-lean','step-40201','Trial  /  lower edge','Same lean and instant',true]],
  [1237,'Looking up three degrees at the tent exit instruction in emulated VR',
    ['stock-glance','step-40201','Current tent  /  looking up 3°','Both lines visible'],
    ['trial-glance','step-40201','Trial  /  same view','Last line cut off',true]],
  [1238,'Leaving the tent and getting caught by the Statue in emulated VR',
    ['stock-after','step-40351','Left grip on the tent','After the search'],
    ['stock-after','step-40426','Back in the Armour hall','Leaving cover'],
    ['stock-after','end-8','Statue stand-in  /  catch','After three repairs',true]]
];
const cache=new Map(),files=new Map(),pictures=[],unique=new Set();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(get(dest,name).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const height=rh*rows.length,blocks=[],used=[];
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  for(const [visit,tag,left,right,alarm=false] of rows){
    const [side,key]=visit.split('-'),dir=prefix+'-'+visit;
    const version=side==='stock'?stock:pin;
    if(!cache.has(visit))cache.set(visit,open(dir,key,version));
    const {v,visit:record}=cache.get(visit);
    const s=v.shots.find(t=>t.label===tag),r=v.log[s.index],f=s.frames[0],step=s.step;
    // The eight steps after contact play without any more input. s.index
    // still points at the displayed frame; it is not a command number.
    const free=step===40426||tag==='end-8',caught=tag==='end-8';
    eq([s.part??null,v.summary,v.first.seed,v.eye,r.views,r.i,r.count,r.clock,r.game.steps],
      [null,version,32,eye,2,caught?null:s.index,s.display.frame,s.clock,step]);
    eq([s.frames.length,f.frame,f.mask,f.gl,f.draws.omit,f.draws.error,r.gloves],
      [1,r.count,0,s.display.gl,false,0,'gloves']);
    assert(f.draws.canvas>0);
    eq([s.display.identical,r.phase,r.pulses,r.game.phase,r.player.hidden,r.torch.on,r.tabletState],
      [free?null:true,caught?'caught':'night',free?6:5,free?'free':'hidden',free?null:'H12',caught,false]);
    eq(v.interruption.result.jobs,['J1','J12','J6']);
    if(step===40201){
      const b=v.beats.find(q=>q.step===40200),look=key==='lean'?[48,-22]:[90,3];
      eq([b.track[2].id,b.track[2].mode,r.veil.cut,r.t,Math.round(r.head.yaw),Math.round(r.head.pitch)],
        ['listener','search',0,670,...look]);
      eq(v.interruption.phase,'dawn');
    }else{
      eq([side,key,v.interruption.t,v.interruption.result.caughtBy],['stock','after',689.25,'statue']);
      if(caught)eq([r.catch.who,r.catch.steps,r.t,step],[0,8,689.25,41356]);
      else if(!free)eq([r.edge.code,r.edge.held,r.edge.d,r.t],['H12',true,0,672.5]);
      else eq([r.t,r.game.steps],[673.75,40426]);
    }
    // Only the normal picture, not a redraw or an exposure test.
    const [data]=await unpack({...s,frames:[f]},name=>get(dir,name),eye);
    eq([data.length,sha(data),[0,1].map(e=>gl(data,eye,e))],[width*eye*channels,f.image.rgb,s.display.gl]);
    assert(data.some(x=>x!==0));
    assert(!unique.has(visit+':'+tag));unique.add(visit+':'+tag);
    used.push({visit,tag,left,right,alarm,record,index:s.index,step,clock:r.clock,original:f.image.raw,
      source:f.image.webp,rgb:f.image.rgb,live:true,y:blocks.length*rh+band});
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
eq(unique.size,7);
// A separate flat capture of the installed gauntlet. Never use the
// hardware readback as one half of a software-rendered headset pair.
{
  const dir=resolve(prefix+'-cloud'),receipt=get(dir,'receipt.json');
  const q=JSON.parse(receipt),png=get(dir,'armour.png');
  eq([q.game,q.manifest,q.file,q.ok,q.webgl2,q.glError,q.lost,q.losses,q.errors],
    [stock.game,stock.manifest,'/'+stock.game+'/armour.png',true,true,0,false,0,[]]);
  eq([q.copy.code,q.copy.kind,q.copy.shown,q.tier,q.query.take,q.size,q.draw.frame],
    ['N16','gauntlet',true,'quest','spot',[1280,720],0]);
  eq(q.card,q.test.name);assert(q.test.valid&&q.card.includes('Vulkan')&&q.card.includes('Tesla T4'));
  eq(sha(png),q.pngSha);
  eq(sha(await sharp(png).ensureAlpha().flip().raw().toBuffer()),q.raw);
  const n=1239,height=720,name='Horror VR Game - 1239 - Armour hall gauntlet under the flashlight on the cloud GPU - 1280x720.jpg';
  const master=await sharp(png).removeAlpha().raw().toBuffer();
  eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  add(name,b);pictures.push({n,name,width,height,used:[],master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),
    cloud:{png:q.pngSha,receipt:sha(receipt),raw:q.raw}});
  console.log(n,name,sha(b),b.length);
}
const record={game:stock.game,tree:stock.tree,manifest:stock.manifest,rejected:pin,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
