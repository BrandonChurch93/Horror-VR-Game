// R635. Never mix renderers in a comparison. The fourth sheet shows one
// normal cloud frame twice: complete first, then an exact 4x detail.
// node tools/lib/tent-lower-stills.mjs PREFIX PIN write|read FOLDER REJECTED_PREFIX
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
import {trial as rejected} from './tent-pair.mjs';
import {trial} from './tent-lower-pair.mjs';
import {verify as hardware} from './tent-lower-cloud.mjs';
const eq=assert.deepStrictEqual,eye=640,width=eye*2,band=60,channels=3,rh=eye+band;
const [prefix,pinFile,op,folder,previous,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dest=resolve(folder),work=resolve('out/work');
for(const path of [dest,prefix,pinFile,previous])eq(dirname(resolve(path)),work);
const get=(dir,name)=>{
  eq(basename(name),name);const path=join(dir,name);eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
};
const pin=JSON.parse(get(work,basename(pinFile)));
eq(pin,trial);sharp.cache(false);sharp.concurrency(1);
const plates=[
  [1240,'Listener at the lower edge of the tent before and after in emulated VR',
    ['stock-lean','step-40201','Original tent  /  leaning down','Listener searching'],
    ['trial-lean','step-40201','Revised opening','Same lean and instant']],
  [1241,'Tent exit instruction at three degrees up in the rejected and revised VR views',
    ['rejected-glance','step-40201','Rejected opening  /  3° up','Second line cut off',true],
    ['trial-glance','step-40201','Revised opening  /  3° up','Both lines in view']],
  [1242,'Left grip at the tent and two endings after different throws in emulated VR',
    ['trial-after','step-40351','Taking the edge  /  left grip','After the longer throw'],
    ['trial-after','end-8','Longer throw  /  Statue catch','Three repairs',true],
    ['trial-late','end-120','Shorter throw  /  dawn','Same exit timing']]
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
    const [side,key]=visit.split('-');
    const old=side==='rejected',dir=(old?previous+'-trial-':prefix+'-'+side+'-')+key;
    const version=old?rejected:side==='stock'?stock:pin;
    if(!cache.has(visit))cache.set(visit,open(dir,key,version));
    const {v,visit:record}=cache.get(visit);
    const s=v.shots.find(t=>t.label===tag),r=v.log[s.index],f=s.frames[0],step=s.step;
    const caught=tag==='end-8',dawn=tag==='end-120',free=caught||dawn;
    eq([s.part??null,v.summary,v.first.seed,v.eye,r.views,r.i,r.count,r.clock,r.game.steps],
      [null,version,32,eye,2,free?null:s.index,s.display.frame,s.clock,step]);
    eq([s.frames.length,f.frame,f.mask,f.gl,f.draws.omit,f.draws.error,r.gloves],
      [1,r.count,0,s.display.gl,false,0,'gloves']);
    assert(f.draws.canvas>0);
    eq([s.display.identical,r.phase,r.pulses,r.game.phase,r.player.hidden,r.torch.on,r.tabletState],
      [free?null:true,caught?'caught':dawn?'dawn':'night',free?6:5,free?'free':'hidden',free?null:'H12',free,false]);
    eq(v.interruption.result.jobs,['J1','J12','J6']);
    if(step===40201){
      const b=v.beats.find(q=>q.step===40200),look=key==='lean'?[48,-22]:[90,3];
      eq([b.track[2].id,b.track[2].mode,r.veil.cut,r.t,Math.round(r.head.yaw),Math.round(r.head.pitch)],
        ['listener','search',0,670,...look]);
      eq(v.interruption.phase,'dawn');
      if(side==='trial'){
        const {v:base}=cache.get((key==='lean'?'stock-':'rejected-')+key);
        const a=base.shots.find(x=>x.label===tag);
        eq([v.commands,v.beats,r.head,r.rig],[base.commands,base.beats,base.log[a.index].head,base.log[a.index].rig]);
      }
    }else{
      eq([side,key,v.interruption.t,v.interruption.result.caughtBy],
        ['trial',dawn?'late':'after',dawn?719.75:689.25,dawn?null:'statue']);
      const beat=event=>v.beats.filter(b=>b.step>39200&&b.events.some(e=>e.type===event));
      eq(beat('unhide').map(b=>b.step),[40425]);
      eq(beat('thrown').flatMap(b=>b.events.filter(e=>e.type==='thrown').map(e=>e.what)),['N16']);
      if(caught)eq([r.catch.who,r.catch.steps,r.t,step],[0,8,689.25,41356]);
      else if(!free)eq([r.edge.code,r.edge.held,r.edge.d,r.t],['H12',true,0,672.5]);
      else eq([v.interruption.result.win,r.t,r.game.steps,r.clock-step],[true,719.75,43186,239]);
    }
    // Only a normal display, not an omission test, crop or exposure change.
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
// Check the original cloud readback against its own receipt. No omission
// or re-render is used for the detail. Integer copy prevents smoothing.
{
  eq(resolve(prefix+'-cloud'),resolve('out/work/tent482-cloud'));
  const {rgb:pixels,r:q,receipt}=await hardware(),n=1243,height=2*rh;
  const name='Horror VR Game - 1243 - Listener and exit words from the cloud GPU in emulated VR with a fourfold detail - 1280x1400.jpg';
  const detail=Buffer.alloc(pixels.length),crop=[[237,206],[201,206]];
  for(let e=0;e<2;e++){
    const [x,y]=crop[e];assert(x>=0&&x+160<=eye&&y>=0&&y+160<=eye);
    for(let j=0;j<eye;j++)for(let i=0;i<eye;i++){
      const a=channels*((y+(j>>2))*width+e*eye+x+(i>>2)),b=channels*(j*width+e*eye+i);
      for(let c=0;c<channels;c++)detail[b+c]=pixels[a+c];
    }
  }
  const labels=[['Inside the tent  /  cloud T4','Emulated VR'],['Listener stand-in  /  4× detail','Same frame, no added light']];
  const master=Buffer.concat([heading(...labels[0]),pixels,heading(...labels[1]),detail]);
  eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  add(name,b);pictures.push({n,name,width,height,used:[],master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),
    cloud:{png:q.pngSha,receipt,rgb:q.rgb,labels,crop,detail:sha(detail)}});
  console.log(n,name,sha(b),b.length);
}
const record={game:trial.game,tree:trial.tree,manifest:trial.manifest,stock,rejected,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
