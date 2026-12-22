// R579. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/armour-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,patrol,exit} from './armour-xr-trace.mjs';
import {drawing} from './armour-xr-sight.mjs';
import {sensor} from './armour-xr-check.mjs';
import {packets,grips} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './armour-xr-live.mjs';
import {eye as h} from './armour-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1082,'Looking back at the Listener stand-in before the Service corridor catch in emulated VR',
    ['glance','step-17711','Looking back after the sprint','5 steps before contact',false],
    ['glance','step-17715','Listener in the corridor','1 step before contact',true],
    ['glance','end-18','Caught in the corridor','0.30 s after contact',true]],
  [1083,'Missed exit grip and return to the Service corridor from under the trolley in emulated VR',
    ['pass','step-18291','First squeeze misses the edge','160 mm from the grip',true],
    ['pass','step-18302','Opening and squeezing again','305 s',false],
    ['pass','step-18394','Back in the Service corridor','306.5 s',false]],
  [1084,'Waiting for the Lamplighter stand-in and sprinting past the cannon in emulated VR',
    ['pass','step-19234','Inside the Armour hall','320.5 s',false],
    ['pass','step-19801','Waiting for the patrol','330 s',true],
    ['pass','step-20119','Sprinting past the cannon','335.25 s',false]],
  [1085,'Pressing Enter on the Armour hall keypad and checking the tablet in emulated VR',
    ['pass','step-20581','Holding Enter with the left finger','343 s',true],
    ['pass','step-20615','Motion sensor reset','343.5 s',false],
    ['pass','step-20766','Checking Camera 1','346 s',false]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  for(const check of [sameNight,packets,drawing,grips,lenses,patrol,exit,sensor])check(v,plan);
  eq(v.summary.game,game);visits[mode]={...x,dir};
}
const {tree}=visits.glance.v.summary;
eq(visits.pass.v.summary,visits.glance.v.summary);
const contact=visits.glance.v.interruption.step;eq(contact,17716);
eq(visits.pass.v.log.at(-1).game.steps,20827);
const frame=(mode,tag)=>visits[mode].v.shots.find(s=>s.label===tag);
const labels=plates.flatMap(([, , ...rows])=>rows.map(([m,t])=>m+':'+t));
eq(new Set(labels).size,labels.length);
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const q=visits[visit],f=frame(visit,tag);
    assert(f,visit+' '+tag);
    const a=q.v.log[f.index],img=f.frames[0];
    if(/^\d+(?:\.\d+)? s$/.test(right))eq(a.t,parseFloat(right));
    eq([f.step,f.clock],[a.game.steps,a.clock]);
    assert(!a.caught?.black&&a.phase!=='title');
    if(a.phase==='caught'){
      eq([a.result.caughtBy,right],['listener',(a.catch.steps/60).toFixed(2)+' s after contact']);
      eq(a.catch.steps,18);
    }
    if(tag==='step-17711'||tag==='step-17715'){
      eq([a.phase,a.player.room,contact-a.game.steps],['night','corridor',tag==='step-17711'?5:1]);
    }
    if(tag==='step-18291'||tag==='step-18302'){
      const miss=tag==='step-18291';
      const d=Math.hypot(...a.cur.handle.map((x,i)=>x-a.hand[i]));
      eq([a.player.hidden,a.cur.held,a.near,a.pulses,Math.round(1000*d)],['H9',!miss,!miss,miss?3:4,miss?160:0]);
    }
    if(tag==='step-18394')eq([a.cur.mode,a.player.hidden,a.game.phase,a.veil.cut],['in',null,'free',0]);
    if(visit==='pass'&&f.step>=19234){
      eq([a.player.room,a.game.torch],['armour',false]);
      eq(a.game.pace,tag==='step-19234'?'walk':tag==='step-20119'?'run':'still');
    }
    if(tag==='step-19801')eq(a.actors[1].mode,'patrol');
    if(tag==='step-20581')eq([a.sensor.panel.pressed,a.alerts[1].worked],[3,3.5]);
    if(tag==='step-20615')eq([a.sensor.panel.pressed,a.alerts[1].fixedAt,a.sensor.strobe],[-1,343.5,false]);
    if(tag==='step-20766')eq([a.game.tablet,a.climate.words.sheet,a.climate.words.jobs],[true,'Nothing broken right now.',[]]);
    assert(!img.mask&&img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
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
