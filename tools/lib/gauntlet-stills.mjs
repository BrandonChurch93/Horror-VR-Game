// R630–632. Original unscaled eye buffers, one shared caption above each pair.
// node tools/lib/gauntlet-stills.mjs PREFIX PIN write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename,dirname} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {load,original} from './gauntlet-lure.mjs';
import {load as turn,turns} from './gauntlet-turn.mjs';
import {trial} from './gauntlet-stage.mjs';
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
  [1232,'Pail and steel gauntlet at the same left grip in emulated VR',
    ['stock-watch',39327,'Before  /  a pail','Left grip',true],
    ['trial-watch',39327,'Now  /  a gauntlet','Same left grip']],
  [1233,'Swinging the gauntlet and letting go beside the campaign tent in emulated VR',
    ['trial-watch',39337,'Before release','Left grip closed'],
    ['trial-watch',39346,'Gauntlet in flight','Left of the open hand']],
  [1234,'Dropping the gauntlet on the Armour hall floor in emulated VR',
    ['trial-fall',39338,'Letting go without a swing','At the tent'],
    ['trial-fall',39362,'Gauntlet on the floor','Both hands clear']],
  [1235,'Looking right inside the tent after two different throws in emulated VR',
    ['trial-quiet',40201,'Shorter throw','Listener on patrol'],
    ['trial-right',40201,'Longer throw','Listener searching',true]]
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
  for(const [visit,step,left,right,alarm=false] of rows){
    const [version,key]=visit.split('-'),hidden=turns.includes(key);
    const before=version==='stock',dir=prefix+'-'+visit;
    if(!cache.has(visit))cache.set(visit,hidden?turn(dir,key):load(dir,key,before?original:pin));
    const {v,visit:record}=cache.get(visit),tag='step-'+step;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    eq([v.first.seed,v.eye,r.phase,r.torch.on,r.views,r.veil.cut,r.i,r.count,r.clock,r.game.steps],
      [32,eye,'night',false,2,0,s.index,s.display.frame,s.clock,step]);
    eq([s.step,s.display.identical,f.mask,f.gl,r.pulses,r.game.phase,r.player.hidden,r.tabletState],
      [step,null,0,s.display.gl,hidden?5:4,hidden?'hidden':'free',hidden?'H12':null,false]);
    eq([r.pickup.code,r.copy.kind,r.game.holding,r.pickup.air,r.light,r.gloves],
      ['N16',before?'clang':'gauntlet',step<=39337?15:-1,[39338,39346].includes(step),'right','gloves']);
    eq([s.frames.length,f.draws.omit,f.draws.error,f.frame],[1,false,0,r.count]);
    assert(f.draws.canvas>0);
    if(hidden){
      const b=v.beats.find(q=>q.step===40200);
      eq([r.t,Math.round(r.head.yaw),Math.round(r.head.pitch),b.track[2].id,b.track[2].mode],
        [670,48,-12,'listener',key==='quiet'?'patrol':'search']);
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
eq(unique.size,8);
const record={game:pin.game,tree:pin.tree,manifest:pin.manifest,band,quality,pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
