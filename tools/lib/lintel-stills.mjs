// R602. One fixed height from the upper board. Keep both complete,
// native 640-square eyes; label only outside the actual drawing.
// node tools/lib/lintel-stills.mjs OLD_PREFIX TRIAL_PREFIX write|read OUT [EXIT_DIR]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {pair} from './lintel-check.mjs';
import {over} from './lintel-source.mjs';
import {examine} from './van-xr-pixels.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking,packets} from './passage-check.mjs';
import {eye as h} from './court-crate.mjs';
import {leave} from './lintel-exit.mjs';
import {loadCopy} from './slat-live.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,trial,op,folder,exit,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1162,'Statue stand-in at the closest pass with the original and taller openings in emulated VR',
    ['slat',10815,'Thin slat   /   Original opening','180 s',true],
    ['top',10815,'Thin slat   /   Taller opening','180 s'],
    ['top',10875,'Taller opening   /   One second later','181 s']],
  [1163,'Watching the Statue stand-in cross the court from the crate in emulated VR',
    ['top',10755,'Standing   /   Approach from the right','179 s'],
    ['top',10800,'Standing   /   Just before the closest pass','179.75 s'],
    ['top',10935,'Standing   /   Moving away to the left','182 s']],
  [1164,'Leaning inside the crate and the last one-eye view of the Statue stand-in in emulated VR',
    ['lean',10815,'Leaning   /   Original opening','180 s'],
    ['lower',10815,'Leaning   /   Taller opening','180 s'],
    ['top',11055,'Standing   /   Only the right eye meets the test','184 s',true]]
];
const dest=resolve(folder);
for(const d of [prefix,trial,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
async function include(mode,keys){
  const a=prefix+'-'+mode,b=trial+'-'+mode,{base,trial:copy,p}=pair(a,b,mode);
  for(const [key,x,dir] of [[keys[0],base,a],[keys[1],copy,b]]){
    const {v}=x;
    tracking(v,p);rawGrips(v,p);packets(v,p);
    await examine(v,dir,'statue');
    eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);visits[key]={...x,dir};
  }
}
await include('crate',['slat','top']);
await include('lean',['lean','lower']);
if(exit){
  eq(dirname(resolve(exit)),resolve('out/work'));
  const p=leave(),x=loadCopy(exit,p),{v}=x;
  tracking(v,p);rawGrips(v,p);packets(v,p);await examine(v,exit,'statue');
  eq(v.summary,visits.top.v.summary);
  const at=name=>v.log[p.timeline.find(t=>t.label===name).i];
  const short=at('short'),full=at('push'),back=at('settled'),end=at('away');
  eq([short.cur.held,short.pulses,Math.round(short.cur.d*1000),full.pulses,full.cur.spent],[true,1,149,2,true]);
  eq([back.game.x,back.game.z,back.pulses,end.pulses],[16.2,37.65,2,2]);
  assert(Math.abs(end.game.z-back.game.z+1)<1e-7&&Math.abs(end.game.x-back.game.x)<1e-7);
  visits.out={...x,dir:exit};
  plates.push([1165,'Left grip on the crate exit and the first metre back in the court in emulated VR',
    ['out',11095,'After waiting 4 s   /   Still in cover','149 mm push'],
    ['out',11165,'Back in the Sculpture court','After the fade'],
    ['out',11195,'Walking with the left stick','1 m forward']]);
}
const frame=(mode,tag)=>visits[mode].v.shots.find(s=>s.label===tag);
const unique=new Set();
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,step,left,right,alarm=false] of rows){
    const tag='step-'+step;
    const q=visits[visit],f=frame(visit,tag);
    assert(f,visit+' '+tag);
    const a=q.v.log[f.index],img=f.frames[0];
    if(/^\d+(?:\.\d+)? s$/.test(right))eq(a.t,parseFloat(right));
    eq([f.step,f.clock],[a.game.steps,a.clock]);
    eq([a.phase,a.catch,a.torch.on,a.tabletState,a.veil.dark,a.veil.cut],
       ['night',null,false,false,0,0]);
    if(visit==='out'&&step>=11146){
      eq([a.game.phase,a.player.hidden,a.hide.on,a.inner],['free',null,false,null]);
    }else{
      eq([a.game.phase,a.player.hidden,a.actors[0].mode,a.figures[0].shown],
         ['hidden','H14','patrol',true]);
    }
    eq(a.hide.over,['slat','lean'].includes(visit)?.2301980963936881:over);
    eq([a.controls.head[1],a.controls.head[2]],q.plan.lean?
      [Math.fround(Math.fround(1.62)-q.plan.lean.drop),Math.fround(-q.plan.lean.lean)]:[Math.fround(1.62),0]);
    eq(f.frames.map(x=>x.mask),[false,true,false]);
    eq(f.frames[2].image.rgb,img.image.rgb);
    assert(!img.mask&&img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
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
eq(unique.size,plates.reduce((n,plate)=>n+plate.length-2,0));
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
