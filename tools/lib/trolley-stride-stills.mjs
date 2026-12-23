// R605. Each row is an entire native stereo display at the player's
// actual exposure and orientation. The labels occupy a separate strip.
// node tools/lib/trolley-stride-stills.mjs ONE TWO write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking,packets,sight,leave} from './trolley-stride-check.mjs';
import {saved,schedules} from './trolley-stride-live.mjs';
import {pictures as inspect} from './trolley-stride-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [one,two,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1174,'Left grip under the trolley and stepping back into the Service corridor in emulated VR',
    ['one',5896,'Under the trolley   /   Left grip','98.25 s'],
    ['one',5985,'Out from under the sheet   /   Rising','99.5 s'],
    ['one',6030,'One metre down the corridor','100.25 s']],
  [1175,'Lamplighter stand-in disappearing and returning on the sprint to the Plant room in emulated VR',
    ['one',6460,'Service corridor   /   Figure ahead','107.5 s'],
    ['one',6473,'At the turn   /   No figure in either eye','107.75 s',true],
    ['one',6575,'Plant room   /   Bulb on the right','109.5 s']],
  [1176,'Lifting the Plant room breaker with the left glove and restoring power in emulated VR',
    ['one',6775,'One step right   /   Gripping the lever','112.75 s'],
    ['one',6880,'Half the repair time left','114.5 s'],
    ['one',6995,'Power back on   /   Instruction gone','116.5 s']],
  [1177,'One extra step right and the Lamplighter stand-in interrupting the repair in emulated VR',
    ['two',6795,'Two steps right   /   Still lifting','113 s',true],
    ['two','end-18','Lamplighter catch   /   Lunge','0.30 s in',true],
    ['two','end-36','Full reach   /   Power still out','0.60 s in',true]]
];
const dest=resolve(folder);
for(const d of [one,two,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={},plans=await schedules();
for(const [mode,dir] of Object.entries({one,two})){
  const p=plans[mode],item=saved(dir,p),{v}=item;
  tracking(v);rawGrips(v,p);packets(v,p);sight(v);leave(v,p);
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  eq([v.mode,v.query.seed,v.stop,!!v.interruption],[mode,20,null,mode==='two']);
  visits[mode]={...item,dir,views};
  console.log('Images checked',mode,summary.records,summary.count);
}
eq(visits.one.v.summary,visits.two.v.summary);
const same=x=>x.views.filter(r=>r.phase==='night'&&r.step<=6712).map(r=>[r.step,r.liveRGB]);
eq(same(visits.one),same(visits.two));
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
    if(a.phase==='night'){
      eq([a.t,a.torch.on,a.veil.cut,a.veil.dark],[parseFloat(right),false,0,0]);
      eq([a.game.phase,a.pulses],step===5896?['hidden',2]:['free',2]);
      if(n===1174){
        eq(a.player.room,'corridor');
        if(step===5896)eq([a.cur.held,a.player.hidden],[true,'H9']);
        if(step===5985)eq(+a.head.y.toFixed(2),1.31);
        if(step===6030)eq(a.game.pace,'walk');
      }else if(n===1175){
        eq([a.game.pace,a.player.room],['run',step===6575?'plant':'corridor']);
        for(const e of shown.eyes){
          if(step===6473){eq(e.changed,0);assert(e.projected>0);}
          else assert(e.changed>0&&e.headStrong>0);
        }
      }else{
        eq([a.player.room,a.breaker.panel.held,a.breaker.dark,a.actors[1].mode],
          ['plant',step!==6995,step!==6995,visit==='two'?'chase':'patrol']);
        eq(a.prompt===null,step===6995);
        if(step===6880)assert(a.prompt.includes('1.5 s'));
      }
    }else{
      eq([visit,a.phase,a.caught.who,a.t,a.game.steps,a.catch.steps,a.caught.black,a.result.jobsFixed],
        ['two','caught','lamp',113.25,6796,Math.round(parseFloat(right)*60),false,0]);
      eq([a.caught.k,a.breaker.dark,a.game.torch,a.torch.on],[step==='end-18'?.667:1,true,false,true]);
      assert(shown.eyes.every(e=>e.changed>0));
    }
    assert(img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,requested:name,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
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
