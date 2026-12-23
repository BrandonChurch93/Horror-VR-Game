// R613. Two unchanged controller paths, two head orientations per path.
// Inspect the actual player views. The omission and restoration serve only
// as checks; they must never appear in a plate or alter its exposure.
// node tools/lib/glance-stills.mjs A_DIR A_LOG B_DIR B_LOG C_DIR C_LOG D_DIR D_LOG write|read OUT
// A/B: sprint forward/turned. C/D: sneak forward/turned. One log per visit.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {eye as h} from './court-crate.mjs';
import {build} from './ringed-proof.mjs';
import {pair} from './glance-pair.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {gl} from './xr-edge-pair.mjs';
import {hz} from './listener-walk.mjs';

const {game,tree}=build;
const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const args=process.argv.slice(2);eq(args.length,10);
const [op,folder]=args.splice(8,2);
assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dest=resolve(folder),safe=(dir,name)=>{
  eq(basename(name),name);
  const path=resolve(dir,name);eq(fs.realpathSync(path),path);
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
};
const root=resolve('out/work');eq(dirname(dest),root);eq(fs.realpathSync(root),root);
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={},pairs=[];
for(const [i,mode] of ['run','sneak'].entries()){
  const {rows,results,seal}=await pair(mode,...args.slice(i*4,i*4+4));
  pairs.push(seal);
  for(const [j,t] of rows.entries()){
    const key=mode+'-'+t.plan.direction;
    assert(!visits[key]);visits[key]={...t,test:results[j]};
  }
}
const chosen=(visit,step,caption)=>{
  const {test,v}=visits[visit],q=test.records.find(x=>x.step===step);
  assert(q&&q.live&&q.gap>0&&q.gap===v.interruption.step-step,visit+' '+step);
  const time=(q.gap/hz).toFixed(2);
  return [visit,step,caption,time+' s before contact',false];
};
// Flight times here are distances in body steps at 60 Hz, not a
// subtraction of the coarser quarter-second patrol clock.
const plates=[
  [1193,'Looking ahead and back on the sprint to the Armour hall in emulated VR',
    chosen('run-straight',31051,'Sprint   /   Looking ahead'),
    chosen('run-turned',31051,'Sprint   /   Looking back')],
  [1194,'Looking ahead and back on the sneak to the Armour hall in emulated VR',
    chosen('sneak-straight',32131,'Sneak   /   Looking ahead'),
    chosen('sneak-turned',32131,'Sneak   /   Looking back')],
  [1195,'Last steps before the two catches in both emulated eyes',
    chosen('run-turned',31110,'Sprint   /   Last step'),
    chosen('sneak-turned',32190,'Sneak   /   Last step')]
];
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
    const name='step-'+step,item=visits[visit],{v,test,dir}=item;
    const q=test.records.find(x=>x.step===step),f=v.shots.find(x=>x.label===name);
    const a=v.log[f.index],img=f.frames[0],tag=q.label;
    eq([name,tag,f.part,f.display.identical],[tag,name,undefined,true]);
    eq([f.step,f.clock,img.frame,f.display.frame],[a.game.steps,a.clock,a.count+1,a.count]);
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[q.rgb,false,false,false,2]);
    eq([a.phase,a.page,a.torch.on,a.game.phase,a.veil.cut,a.veil.dark],['night',null,false,'free',0,0]);
    eq([a.figures[a.target].name,a.figures[a.target].shown],[v.interruption.result.caughtBy,true]);
    eq(f.frames.map(x=>x.mask),[false,true,false]);
    const get=n=>safe(dir,n);
    const [data,without,back]=await unpack(f,get,h);
    eq([0,1].map(e=>gl(data,h,e)),f.display.gl);
    const eyes=score(data,without,back,h,f.head,a.targetRays);
    eq(eyes.map(e=>[e.changed,e.strong,e.headStrong,e.grid.changed,e.grid.meanDifference,e.box]),
      [0,1].map(e=>[q.changed[e],q.strong[e],q.head[e],q.blocks[e],q.delta[e],q.bounds[e]]));
    if(q.changed.some(Boolean)){
      const counters=sensitivity(data,without,h,eyes.map(e=>e.grid));
      eq(counters.map(e=>e.originsClearing),q.origins);
    }else{eq(q.origins,[0,0]);assert(data.equals(without));}
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,zoom:1,tag,requested:name,left,right,alarm,step:f.step,t:a.t,gap:q.gap,result:q.result,
      source:img.image.webp,rgb:sha(data),original:img.image.raw,record:item.visit,y:blocks.length*rh+band});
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
const record={game,tree,band,quality,pairs,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
