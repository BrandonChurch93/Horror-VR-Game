// R612. Same pose before and after, the three handoffs and the end of
// the repair. Middle plate: two nearest-neighbour samples per native
// pixel in each direction, no extra exposure, no words on the scene.
// node tools/lib/ringed-stills.mjs BEFORE AFTER write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {eye as h} from './court-crate.mjs';
import {build} from './ringed-proof.mjs';
import {verify} from './ringed-eyes.mjs';

const {game,tree}=build;
const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [before,after,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dirs={before,after};
const plates=[
  [1190,'Armour hall keypad instructions before and after in emulated VR',
    ['before',32079,'Before   /   At the keypad','534.5 s'],
    ['after',32079,'Now   /   First of four holds','534.5 s']],
  [1191,'The ring moving to 5 then 9 then Enter in both emulated eyes at 2x',
    ['after',32176,'2x   /   From 1 to 5','536.25 s'],
    ['after',32251,'2x   /   From 5 to 9','537.5 s'],
    ['after',32326,'2x   /   From 9 to Enter','538.75 s']],
  [1192,'Holding Enter through the flash and releasing after green in emulated VR',
    ['after',32356,'Enter   /   Hold through the flash','539.25 s'],
    ['after',32386,'Enter   /   One tick left','539.75 s'],
    ['after',32435,'After green   /   Finger lifted','540.5 s']]
];
const dest=resolve(folder);
for(const d of [...Object.values(dirs),dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const {old,now}=await verify(before,after);
const visits={before:old,after:now};
const closeUp=async raw=>{
  eq(h,640);
  const eyes=[];
  for(const [e,offset] of [196,176].entries()){
    const input=await sharp(raw,{raw:{width,height:h,channels}})
      .extract({left:e*h+offset,top:320,width:h/2,height:h/2})
      .resize(h,h,{kernel:sharp.kernel.nearest}).raw().toBuffer();
    eyes.push({input,raw:{width:h,height:h,channels},left:e*h,top:0});
  }
  return sharp({create:{width,height:h,channels,background:'#000'}}).composite(eyes).removeAlpha().raw().toBuffer();
};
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
    const name=typeof step==='number'?'step-'+step:step;
    const q=visits[visit],shown=q.views.find(s=>s.label===name);
    assert(shown,visit+' '+name);
    const tag=shown.shown,f=q.v.shots.find(s=>s.label===tag);
    const a=q.v.log[f.index],img=f.frames[0];
    eq([f.step,f.clock,shown.clock,img.frame],[a.game.steps,a.clock,a.clock,a.count+Number(name===tag)]);
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[shown.liveRGB,false,false,false,2]);
    eq([shown.matches,shown.black,tag,f.part],[true,false,name,undefined]);
    eq([a.breaker.dark,a.camerasOut,a.page,a.veil.cut],[false,false,null,0]);
    const {panel,signal,light}=a.keys;
    const stepInfo=new Map([
      [32079,[-1,0,0,90]],[32176,[0,1,1,0]],[32251,[1,2,2,0]],[32326,[2,3,3,0]],
      [32356,[3,3,3.25,90]],[32386,[3,3,3.75,0]],[32435,[-1,-1,4,0]]
    ]);
    eq([panel.pressed,panel.turn,a.alerts[2].worked,light.intensity],stepInfo.get(step));
    eq([a.phase,a.t,a.torch.on,a.veil.dark,a.player.room,a.pulses,a.fit.leftShown,a.game.phase],
      ['night',parseFloat(right),false,0,'armour',4,true,'free']);
    eq([panel.real,panel.use,a.alerts[2].code,a.keys.strobe],[true,panel.pressed>=0,'J6',step<32401]);
    if(step===32435)eq([signal.set,a.prompt,a.lines],['#30d060',null,[]]);
    else{
      eq(a.inside.map(z=>z.whole),[true,true]);
      assert(a.prompt.startsWith(visit==='before'?'Key in the reset on the wall panel':'Hold the ringed key: '));
    }
    assert(img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,zoom:n===1191?2:1,tag,requested:name,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:q.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),n===1191?await closeUp(data):data]));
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
