// R609–611. Each row is an entire native stereo display at the player's
// actual exposure and orientation. The labels occupy a separate strip.
// node tools/lib/trolley-armour-stills.mjs WALK RUN SNEAK write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {packets,alarm,sentry,dawn,matched} from './trolley-armour-proof.mjs';
import {saved,schedules} from './trolley-armour-live.mjs';
import {pictures as inspect} from './trolley-armour-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [walk,run,sneak,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dirs={walk,run,sneak};
const plates=[
  [1186,'Holding the first and last keys and clearing the Armour hall alarm in emulated VR',
    ['walk',32131,'Hold 1   /   First key of four','535.5 s'],
    ['walk',32386,'Hold Enter   /   One tick left','539.75 s'],
    ['walk',32435,'All four keys   /   Signal green','540.5 s']],
  [1187,'Opening the sentry box and the front doors at dawn in emulated VR',
    ['walk',33003,'Sentry box   /   Pull just short','550 s'],
    ['walk',33217,'Inside the sentry box','553.5 s'],
    ['walk','end-180','Front doors   /   Three repairs','6 AM']],
  [1188,'Sprinting across the Sculpture court and the Listener stand-in catch in emulated VR',
    ['run',31036,'Sprint   /   Across the court','517.25 s'],
    ['run',31095,'Last sample before the catch','518 s',true],
    ['run','end-18','Listener   /   First clear sample','0.30 s in',true]],
  [1189,'Sneaking through the arch and the Statue stand-in catch in emulated VR',
    ['sneak',32048,'Sneak   /   At the arch','534 s'],
    ['sneak',32147,'Last sample before the catch','535.75 s',true],
    ['sneak','end-48','Statue   /   Lunge','0.80 s in',true]]
];
const dest=resolve(folder);
for(const d of [...Object.values(dirs),dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={},plans=await schedules();
for(const [mode,dir] of Object.entries(dirs)){
  const p=plans[mode],item=saved(dir,p),{v}=item;
  tracking(v);rawGrips(v,p);packets(v,p);alarm(v);
  if(mode==='walk'){sentry(v);dawn(v);}
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  eq([v.mode,v.query.seed,v.stop,!!v.interruption],[mode,20,null,true]);
  visits[mode]={...item,dir,views};
  console.log('Images checked',mode,summary.records,summary.count);
}
const first=visits.walk;
for(const {views,v} of Object.values(visits)){
  eq(v.summary,first.v.summary);
  eq(views[0].step,24921);eq(views[0].liveRGB,first.views[0].liveRGB);
}
for(const mode of ['run','sneak'])matched(first.v,visits[mode].v);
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
    if(a.phase==='night'){
      eq([a.t,a.torch.on,a.veil.dark],[parseFloat(right),false,0]);
      const hidden=step===33217;
      eq([a.game.phase,a.pulses,a.player.hidden],hidden?['hidden',5,'H11']:['free',4,null]);
      eq([a.alerts[2].code,a.alerts[2].fixedAt,a.keys.strobe],['J6',step>=32401?540:-1,step<32401]);
      if(visit==='walk'){
        eq(a.player.room,'armour');
        if(step<32555){
          const key=step===32131?0:step===32386?3:-1;
          eq([a.keys.panel.real,a.keys.panel.pressed,a.keys.panel.use,a.fit.leftShown],[true,key,key>=0,true]);
          eq(a.alerts[2].worked,[.25,3.75,4][[32131,32386,32435].indexOf(step)]);
          if(key<0)eq([a.keys.signal.set,a.prompt],['#30d060',null]);
        }else if(hidden)assert(a.hide.on&&a.cur.mode==='out');
        else eq([a.cur.code,a.cur.held,a.cur.spent,Math.round(1000*a.cur.d)],['H11',true,false,199]);
      }else if(visit==='run'){
        eq([a.player.room,a.actors[2].mode],['sculpture','hunt']);
      }else{
        eq(a.target,0);
        if(step===32147)eq(a.actors[0].mode,'chase');
      }
    }else if(a.phase==='caught'){
      const run=visit==='run';
      eq([a.game.steps,a.result.jobsFixed,a.result.caughtBy,a.caught.black],
        [run?31111:32191,2,run?'listener':'statue',false]);
      eq(shown.age/60,parseFloat(right));eq(name,'end-'+shown.age);
      assert(shown.both&&shown.heads);
    }else{
      eq([visit,a.phase,a.clockText,shown.age,a.result.jobsFixed,a.result.win,a.screen,a.veil.dark],
        ['walk','dawn','6:00 AM',180,3,true,'words',0]);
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
