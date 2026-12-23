// R607. Each row is an entire native stereo display at the player's
// actual exposure and orientation. The labels occupy a separate strip.
// node tools/lib/trolley-outage-stills.mjs NOW LATER write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {packets,recorder,danger} from './trolley-outage-check.mjs';
import {saved,schedules} from './trolley-outage-live.mjs';
import {pictures as inspect} from './trolley-outage-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [now,later,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1178,'Lamplighter stand-in passing the gap between the boilers before the camera outage in emulated VR',
    ['now',11789,'Between the boilers   /   First pass','196.25 s'],
    ['now',12149,'The patrol comes back','202.25 s'],
    ['now',15960,'Cameras fail   /   Bulb at the edge','265.75 s',true]],
  [1179,'Early tablet press and the Lamplighter catch between the boilers in emulated VR',
    ['now',15961,'Early X   /   No readable warning yet','266 s',true],
    ['now','interrupted','First recorded view of the catch','0.75 s in',true],
    ['now','end-180','Night report   /   One repair finished','3.00 s in']],
  [1180,'Waiting for the patrol and reading the camera failure from hiding in emulated VR',
    ['later',15989,'Wait   /   Leave the tablet down','266.25 s'],
    ['later',18989,'Still hidden   /   Patrol on the left','316.25 s'],
    ['later',19831,'Later X   /   Camera server down','330.5 s',true]],
  [1181,'Taking the left grip and leaving the boiler gap in emulated VR',
    ['later',19955,'Left grip   /   Take the edge','332.5 s'],
    ['later',19980,'Draw it aside   /   Exit requested','332.75 s'],
    ['later',20170,'Back in the Plant room','336 s']]
];
const dest=resolve(folder);
for(const d of [now,later,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={},plans=await schedules();
for(const [mode,dir] of Object.entries({now,later})){
  const p=plans[mode],item=saved(dir,p),{v}=item;
  tracking(v);rawGrips(v,p);packets(v,p);recorder(v);danger(v);
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  eq([v.mode,v.query.seed,v.stop,!!v.interruption],[mode,20,null,mode==='now']);
  visits[mode]={...item,dir,views};
  console.log('Images checked',mode,summary.records,summary.count);
}
eq(visits.now.v.summary,visits.later.v.summary);
const same=x=>x.views.filter(r=>[8369,15929].includes(r.step)).map(r=>[r.step,r.liveRGB]);
eq(same(visits.now).length,2);eq(same(visits.now),same(visits.later));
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
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[shown.liveRGB,false,false,[15961,19831].includes(step),2]);
    eq([shown.matches,shown.black,tag,f.part],[true,false,name,undefined]);
    eq([a.player.room,a.breaker.dark,a.camerasOut],['plant',false,![11789,12149].includes(step)]);
    if(a.phase==='night'){
      eq([a.t,a.torch.on,a.veil.cut,a.veil.dark],[parseFloat(right),false,0,0]);
      eq([a.game.phase,a.player.hidden,a.pulses],step===20170?['free',null,4]:['hidden','H7',step===19980?4:3]);
      if(n===1178||n===1179||n===1180&&step!==19831){
        eq(a.actors[1].mode,'patrol');
        eq(shown.eyes.map(e=>e.headStrong>0),[true,![15960,15961].includes(step)]);
        if(n===1180)eq(shown.bearing>0,step===18989);
      }
      if(step===15961||step===19831){
        eq([a.game.tablet,a.boardState.shown,a.page.words.noPicture],[true,-1,['No picture.','The camera server is down.']]);
        eq(a.page.words.lines[1],'Broken: Cameras (Security office)');
        eq(shown.whole,[step===19831,step===19831]);
      }
      if(n===1181&&step!==20170){
        eq([a.cur.mode,a.cur.held,a.cur.spent,a.edgeShown],['out',true,step===19980,true]);
        eq(a.cur.d===a.cur.need,step===19980);
      }
    }else{
      eq([visit,a.game.steps,a.t,a.player.hidden,a.result.jobsFixed,a.result.caughtBy],
        ['now',15976,266.25,'H7',1,'lamp']);
      if(step==='interrupted'){
        eq([a.phase,a.catch.steps,a.caught.black,a.caught.k,a.torch.on],['caught',45,false,1,true]);
        eq(shown.age/60,parseFloat(right));assert(shown.both&&shown.heads);
      }else{
        eq([step,a.phase,a.veil.cut,a.veil.dark,a.reports[0].line],['end-180','title',1,1,
          'Night 1: The Lamplighter caught you at 2:13 AM, with 1 of 3 faults fixed.']);
        eq((a.clock-q.v.interruption.clock+q.v.interruption.catch.steps)/60,parseFloat(right));
      }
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
