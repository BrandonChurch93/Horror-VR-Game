// R628. Original unscaled eye buffers, one shared caption above each pair.
// node tools/lib/breaker-clear-stills.mjs PREFIX PIN write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename,dirname} from 'node:path';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {load,stock} from './breaker-clear-build.mjs';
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
  [1228,'Left glove at the last breaker countdown before and after in emulated VR',
    ['stock-left',22275,'Before  /  left glove','0.3 s left',true],
    ['trial-left',22275,'Now  /  same grip','0.3 s left']],
  [1229,'Following the breaker lever from grip to full lift in emulated VR',
    ['trial-look',22068,'Taking the lever','Looking down 55°'],
    ['trial-look',22172,'Halfway up','Looking down 47°'],
    ['trial-look',22275,'Last count','Looking down 12°']],
  [1230,'Right glove lifting the breaker and the green signal in emulated VR',
    ['trial-right',22275,'Right glove  /  lifting','0.3 s left'],
    ['trial-right',22276,'Power restored','Next step']],
  [1231,'Letting go halfway and checking the tablet after both attempts in emulated VR',
    ['trial-release',22275,'Letting go halfway','1.5 s left',true],
    ['trial-release',22567,'After letting go','Two faults',true],
    ['trial-left',22567,'After the full lift','One fault left']]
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
    const [version,key]=visit.split('-'),released=key==='release',tablet=step===22567;
    const before=version==='stock',dir=prefix+'-'+visit;
    if(!cache.has(visit))cache.set(visit,load(dir,key,before?stock:pin));
    const {v,visit:record,p}=cache.get(visit),tag='step-'+step;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    eq([v.first.seed,v.eye,r.phase,r.torch.on,r.views,r.veil.cut,r.i,r.count,r.clock,r.game.steps],
      [425,eye,'night',false,2,0,s.index,s.display.frame,s.clock,step]);
    eq([s.step,s.display.identical,f.mask,f.gl,r.pulses,r.game.phase,r.player.hidden,r.tabletState],
      [step,tablet?null:true,0,s.display.gl,2,'free',null,tablet]);
    assert(!f.draws.omit&&!f.draws.error&&f.draws.canvas>0);
    eq(s.frames.map(q=>q.mask),tablet?[0]:[0,1,2,0]);
    eq(s.frames.at(-1).image.rgb,f.image.rgb);
    if(tablet){
      eq([s.display.liveTablet,r.page.onGlove,r.page.words.jobs.map(q=>q.code)],
        [true,true,released?['J6','J1']:['J6']]);
    }else{
      eq([r.breaker.panel.body,r.breaker.panel.broken,r.breaker.panel.held,r.breaker.dark],
        ['breaker_lever@J1',step<22276,!released,step<22276]);
      if(step===22276)eq([r.prompt,r.faults[1].worked],[null,3]);
      else{
        const time=step===22068?'3.0':(released||step===22172)?'1.5':'0.3';
        eq(r.prompt,'Lift the lever with your '+p.hand+' hand ('+time+' s)');
        const ink=await glyphs(s,r,['xr words prompt','hand: left','breaker_lever__lever__metal']);
        for(const e of ink.lenses)assert(!e.outlineCut&&!e.letterCut);
        if(key==='look')eq(Math.round(r.head.pitch),({22068:-55,22172:-47,22275:-12})[step]);
        else eq(Math.round(r.board.y*1000),before?1240:1820);
      }
    }
    // Only the first, normal view is used. All omitted-layer probes
    // and restored redraws are separately verified by breaker-clear-eyes.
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
eq(unique.size,10);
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
