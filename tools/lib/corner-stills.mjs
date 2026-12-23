// R638. Normal stereo player pictures only. Do not expose a test redraw
// or a mask subtraction as a new game picture. No change of exposure.
// node tools/lib/corner-stills.mjs out/work write|read out/work/proof395
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {decode} from './box-pixels.mjs';
import {sha} from './listener-walk.mjs';
import {open} from './corner-pair.mjs';
import {verify as oldGPU} from './box-cloud.mjs';
import {verify as newGPU} from './corner-cloud.mjs';
const [w,op,dest,...extra]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq(extra,[]);eq(fs.realpathSync(w),resolve('out/work'));eq(resolve(w),fs.realpathSync(w));
assert(['write','read'].includes(op));eq(resolve(dest),resolve(w,'proof395'));
if(op==='write')assert(!fs.existsSync(dest));
else eq(fs.realpathSync(dest),resolve(dest));
sharp.cache(false);sharp.concurrency(1);
const config=JSON.parse(fs.readFileSync('config/showcase.json')).status;
const trial=JSON.parse(fs.readFileSync(join(w,'trial485.package')));
const width=1280,eye=640,band=60,h=eye+band,channels=3,quality=config.jpgQuality;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1252,'Listener stand-in at the sentry box corner before and during the VR trial',[
   ['search',0,2836,'Upright  /  before','47.25 s'],
   ['search',1,2836,'Upright  /  corner trial','Same instant'],
   ['search',1,2836,'Trial  /  lower right at 2x','Glove across the head',true]]],
 [1253,'Leaning down as the Listener stand-in passes the new corner in emulated VR',[
   ['patrol',1,2806,'Sentry box  /  leaning','46.75 s'],
   ['patrol',1,2836,'Closest pose','47.25 s'],
   ['patrol',1,2851,'Moving away','47.50 s']]],
 [1254,'Sentry box before and during the corner trial on a cloud GPU in emulated VR',[
   ['cloud',0,2821,'Cloud T4  /  before','47 s, leaning'],
   ['cloud',1,2821,'Cloud T4  /  corner trial','Same controls and light']]],
 [1255,'Right glove at the sentry box and five metres back into the hall in emulated VR',[
   ['right',1,3031,'Turning down and right','Inside the box'],
   ['right',1,3498,'Right grip  /  149 mm','Still hidden'],
   ['right',1,3856,'Five metres out','Sneaking past the armour']]]
];
const visits=new Map(['search','patrol','right'].map(k=>[k,open(w,k)]));
const cloud=[await oldGPU(),await newGPU()];
const files=new Map(),pictures=[],unique=new Set();
function put(name,b){
  assert(!name.includes('/')&&!files.has(name));
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
  files.set(name,b);
}
function detail(b){
  // Both eyes, same 320-square crop repeated at two samples per pixel.
  const out=Buffer.alloc(b.length);
  for(let y=0;y<eye;y++)for(let e=0;e<2;e++)for(let x=0;x<eye;x++){
    const i=3*((280+(y>>1))*width+e*eye+320+(x>>1)),j=3*(y*width+e*eye+x);
    out[j]=b[i];out[j+1]=b[i+1];out[j+2]=b[i+2];
  }
  return out;
}
for(const [n,title,items] of spec){
  const blocks=[],used=[];
  for(const [visit,version,k,left,right,enlarged=false] of items){
    const id=[visit,version,k,enlarged].join(':');assert(!unique.has(id));unique.add(id);
    const hw=visit==='cloud'?cloud[version]:null;
    const q=visits.get(hw?'patrol':visit)[version],tag='step-'+k;
    const s=q.v.shots.find(a=>a.label===tag),row=q.v.log[s.index],f=s.frames[0];
    eq([row.k,s.step,row.views,s.clock,f.mask,f.draws.omit,f.draws.error],[k,k,2,row.clock,0,false,0]);
    assert(f.draws.canvas>0&&!f.draws.skipped);
    eq([row.phase,row.now.k,row.game.torch,row.now.copy.code],['night',k,false,'N17']);
    if(k!==3856)eq([row.game.phase,row.grip.code],['hidden','H11']);
    if(k===2836)eq(row.figure.at,[.45,0,14.85]);
    if(k===3498)eq([row.controls.right.buttons[1],Math.round(row.grip.d*1000),row.pulses,row.grip.held],[1,149,1,true]);
    if(k===3856){
      eq([row.game.phase,row.game.pace,row.pulses],['free','sneak',2]);
      assert(Math.abs(row.game.x-5.9)<1e-6);
    }
    if(hw)eq([k,hw.r.frame.k,hw.r.frame.mask,hw.r.game,hw.r.frame.at],[2821,k,0,q.v.summary.game,47]);
    const original=hw?hw.rgb:(await decode(q.dir,s))[0];
    eq(sha(original),hw?hw.r.rgb:f.image.rgb);assert(original.some(x=>x));
    const visible=enlarged?detail(original):original;
    used.push({visit,version,game:q.v.summary.game,tag,step:k,clock:s.clock,t:row.now.t,
      left,right,record:hw?hw.receipt:q.visit,source:hw?hw.r.pngSha:f.image.webp,
      rgb:sha(original),display:sha(visible),enlarged,y:blocks.length*h+band});
    blocks.push(Buffer.concat([heading(left,right,enlarged),visible]));
  }
  const height=h*blocks.length;assert(height<=config.pictureMaxHeight);
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
  const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=await sharp(b).removeAlpha().raw().toBuffer();
  const metric=blocks.map((row,i)=>{
    const out=rgb.subarray(i*row.length,(i+1)*row.length);
    let delta=0;for(let j=0;j<row.length;j++)delta+=Math.abs(row[j]-out[j]);
    const mean=+(delta/row.length).toFixed(5);assert(mean<8);
    return {y:i*h,rgb:sha(out),mean};
  });
  put(name,b);pictures.push({n,name,width,height,used,master:sha(master),bytes:b.length,sha:sha(b),rgb:sha(rgb),metric});
  console.log(n,name,sha(b),b.length);
}
eq(unique.size,11);
const record={game:trial.game,tree:trial.tree,manifest:trial.manifest,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
put('record.json',serial);
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
console.log('record.json',op,sha(serial));
