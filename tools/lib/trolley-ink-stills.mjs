// R627. Read the original, unmodified eye buffers, including the miss.
// node tools/lib/trolley-ink-stills.mjs PREFIX PIN write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename,dirname} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {readVisit,stock} from './trolley-ink-live.mjs';
import {glyphs} from './trolley-ink-eyes.mjs';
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
const plates=[
  [1224,'Trolley instructions before and after looking down 38 degrees in emulated VR',
    ['stock-deep',16840,'Before  /  38° down','No words in either eye',true],
    ['low-deep',16840,'Now  /  38° down','Same left grip']],
  [1225,'Left grip at the trolley before and after looking down 30 degrees in emulated VR',
    ['stock-left',16840,'Before  /  30° down','Words at the top edge'],
    ['low-left',16840,'Now  /  30° down','Same left grip']],
  [1226,'An early squeeze and a fresh right grip followed by the view from hiding in emulated VR',
    ['low-miss',16840,'Left grip held too early','Still outside',true],
    ['low-right',16840,'Fresh right grip','Taking the edge'],
    ['low-right',16942,'Under the trolley','Right grip to leave']]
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
    const [version,key]=visit.split('-'),miss=key==='miss',hidden=step===16942;
    const before=version==='stock',dir=prefix+'-'+visit;
    if(!cache.has(visit))cache.set(visit,readVisit(dir,key,before?stock:pin));
    const {v,visit:record}=cache.get(visit),tag='step-'+step;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    const hand=key==='right'?'Right':'Left';
    eq([v.first.seed,v.eye,r.phase,r.torch.on,r.views,r.veil.cut,r.i,r.count,r.clock,r.game.steps],
      [425,eye,'night',false,2,0,s.index,s.display.frame,s.clock,step]);
    eq([s.step,s.display.identical,f.mask,f.gl,r.pulses,r.game.phase,r.player.hidden],
      [step,true,0,s.display.gl,miss?0:1,hidden?'hidden':'free',hidden?'H9':null]);
    eq(r.prompt,hand+' grip on the edge: '+(hidden?'get out':'hide in here (Trolley under a dust sheet)'));
    assert(!f.draws.omit&&!f.draws.error&&f.draws.canvas>0);
    eq(s.frames.map(q=>q.mask),[0,1,2,0]);
    if(!hidden){
      eq([r.edge.code,r.edge.mode,r.edge.held,r.near,Math.round(r.head.pitch)],['H9','in',!miss,true,key==='deep'?-38:-30]);
      const ink=await glyphs(s,r);
      const lost=before&&key==='deep';
      for(const e of ink.lenses)eq([e.panelCut,e.outlineCut,e.letterCut],[before,lost,lost]);
    }
    const [data,,,back]=await unpack(s,name=>get(dir,name),eye);
    eq([data.length,sha(data),[0,1].map(e=>gl(data,eye,e))],[width*eye*channels,f.image.rgb,s.display.gl]);
    assert(data.equals(back)&&data.some(x=>x!==0));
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
