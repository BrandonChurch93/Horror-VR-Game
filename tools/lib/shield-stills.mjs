// R636. Three unaltered views of the route and one independent hardware
// sample. Names and annotations are outside both eyes, never on the 3D scene.
// node tools/lib/shield-stills.mjs WORK write|read DEST
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {stock,readXR} from './shield-live.mjs';
import {trial} from './shield-build.mjs';
import {eyes} from './shield-pair.mjs';
import {verify as hardware} from './shield-cloud.mjs';

const [w,op,dest,...args]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(args,[]);assert(['write','read'].includes(op));assert(w&&dest);
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status;
const width=1280,eye=640,band=60,rh=eye+band,channels=3,quality=cfg.jpgQuality;
assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
eq(fs.realpathSync(w),resolve(w));
if(op==='write')assert(!fs.existsSync(dest));
const spec=[
  [1244,'Pail and leaning shield at the Armour hall door in emulated VR',[
    ['stock-knock',2395,'Before  /  shared pail','Armour hall'],
    ['trial-knock',2395,'Now  /  leaning shield','Same approach']]],
  [1245,'Running past the shield and knocking it down in emulated VR',[
    ['trial-knock',2458,'Closing in  /  40 cm','Before the clang'],
    ['trial-miss',2494,'Miss  /  still standing','Listener on patrol'],
    ['trial-knock',2494,'Hit  /  wood side up','Listener hunting',true]]],
  [1246,'Left grip at the sentry box and the Listener searching outside in emulated VR',[
    ['trial-knock',2585,'Sentry box  /  left grip','201 mm pull'],
    ['trial-knock',2805,'Listener at the lower edge','Search begins',true],
    ['trial-knock',2910,'Listener stand-in passing','From cover']]],
];
const files=new Map(),pictures=[],visits=new Map(),unique=new Set();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(b.equals(fs.readFileSync(join(dest,name))));
}
async function plate(n,title,blocks,used,cloud){
  const height=rh*blocks.length;assert(height<=cfg.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const out=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const shown=out.subarray(i*row.length,(i+1)*row.length);
    let sum=0;for(let k=0;k<row.length;k++)sum+=Math.abs(row[k]-shown[k]);
    const mean=+(sum/row.length).toFixed(5);assert(mean<8);
    return {y:i*rh,height:rh,rgb:sha(shown),mean};
  });
  add(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(out),metric,cloud});
  console.log(n,name,sha(b),b.length);
}
for(const [n,title,items] of spec){
  const blocks=[],used=[];
  for(const [visit,k,left,right,alarm=false] of items){
    const [side,mode]=visit.split('-'),tag='step-'+k;
    if(!visits.has(visit))visits.set(visit,readXR(join(w,'shield483-'+visit),mode,side==='stock'?stock:trial));
    const {v,dir,visit:record}=visits.get(visit);
    const s=v.shots.find(x=>x.step===k),row=v.log[s.index],r=row.now;
    eq([s.label,row.views,row.k,r.k,r.item.code,r.copy.kind],[tag,2,k,k,'N17',side==='stock'?'clang':'shield']);
    eq([r.item.drawn,r.mode],k<2461||mode==='miss'?['standing','patrol']:['fallen',k<2791?'hunt':'search']);
    if(k===2585)eq([row.grip.code,row.grip.spent,row.pulses],['H11',true,1]);
    if(k>2790)eq([r.phase,r.inside,r.torch],['hidden',10,false]);
    const visible=await eyes(dir,s);assert(visible.some(x=>x));
    const {image}=s.frames[0];assert(!unique.has(visit+tag));unique.add(visit+tag);
    used.push({visit,tag,left,right,alarm,record,index:s.index,step:k,clock:row.clock,
      source:image.webp,rgb:sha(visible),live:true,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),visible]));
  }
  await plate(n,title,blocks,used);
}
eq(unique.size,8);
// Repeat the hardware readback only as a pixel copy, never by submitting
// the job a second time. Two source squares become nearest-neighbour 2x crops.
eq(resolve(w),resolve('out/work'));
const {r,rgb,receipt}=await hardware(),crop=[[180,160],[168,160]],detail=Buffer.alloc(rgb.length);
const labels=[['Shield at the wall  /  cloud T4','Emulated VR'],['Iron face  /  2× detail','Same frame, no added light']];
for(const [e,[x,y]] of crop.entries()){
  assert(x>=0&&x+320<=eye&&y>=0&&y+320<=eye);
  for(let j=0;j<eye;j++)for(let i=0;i<eye;i++){
    const a=channels*((y+(j>>1))*width+e*eye+x+(i>>1)),b=channels*(j*width+e*eye+i);
    for(let c=0;c<channels;c++)detail[b+c]=rgb[a+c];
  }
}
await plate(1247,'Armour hall shield on the cloud GPU in emulated VR with a doubled detail',
  [Buffer.concat([heading(...labels[0]),rgb]),Buffer.concat([heading(...labels[1]),detail])],
  [],{png:r.pngSha,receipt,rgb:r.rgb,labels,crop,detail:sha(detail)});
const record={game:trial.game,tree:trial.tree,manifest:trial.manifest,stock,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
