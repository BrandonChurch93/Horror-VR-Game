// R580. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/sentry-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,packets} from './sentry-xr-trace.mjs';
import {drawing,patrol} from './sentry-xr-sight.mjs';
import {door,screen} from './sentry-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './sentry-xr-live.mjs';
import {eye as h} from './sentry-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1086,'Blocked by the armour and spotted while checking the tablet in emulated VR',
    ['wall','step-20923','Stopped at the first suit','348.5 s',true],
    ['wall','step-32462','Checking the tablet outside cover','541 s',true],
    ['wall','step-32613','Looking back at the Statue','543.5 s',false]],
  [1087,'The Statue stand-in closing in and lunging in the Armour hall in emulated VR',
    ['wall','step-32701','Closing in beside the case','60 steps before contact',false],
    ['wall','step-32760','On the left as the guard turns','1 step before contact',true],
    ['wall','end-36','Caught in the Armour hall','0.60 s after contact',true]],
  [1088,'Sprinting past the armour and pulling the sentry box open with the left glove in emulated VR',
    ['dash','step-20941','Running past the suits','349 s',false],
    ['dash','step-21087','First pull before letting go','100 mm',false],
    ['dash','step-21154','Second pull opens the door','200 mm',false]],
  [1089,'Camera 3 going dark and the Statue stand-in seen from the sentry box in emulated VR',
    ['dash','step-31894','Camera 3 in the Armour hall','531.5 s',false],
    ['dash','step-31936','The camera server fails','532.25 s',true],
    ['dash','step-32281','The Statue passes on the left','538 s',true]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
const visits={};
for(const mode of new Set(plates.flatMap(([, , ...rows])=>rows.map(r=>r[0])))){
  const dir=prefix+'-'+mode,x=load(dir,mode),{v,plan}=x;
  for(const check of [sameNight,packets,drawing,grips,lenses,patrol,door,screen])check(v,plan);
  eq(v.summary.game,game);visits[mode]={...x,dir};
}
const {tree}=visits.wall.v.summary;
eq(visits.dash.v.summary,visits.wall.v.summary);
const contact=visits.wall.v.interruption.step;eq(contact,32761);
eq(visits.dash.v.log.at(-1).game.steps,32521);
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
      eq([a.result.caughtBy,right,a.catch.steps],['statue',(a.catch.steps/60).toFixed(2)+' s after contact',36]);
    }else{
      eq([a.player.room,a.torch.on,a.veil.cut],['armour',false,0]);
    }
    if(tag==='step-20923'){
      eq([a.game.pace,a.cur,a.player.hidden],['still',null,null]);
      assert(Math.abs(a.game.z-21.55)<1e-6);
    }
    if(tag==='step-32462')eq([a.player.tablet,a.player.hidden,a.actors[0].mode,a.climate.words.camera],
      [true,null,'chase',1]);
    if(tag==='step-32613')eq([a.actors[0].mode,a.game.tablet,a.player.hidden],['goto',false,null]);
    if(tag==='step-32701'||tag==='step-32760'){
      const steps=contact-a.game.steps;
      eq([a.actors[0].mode,right],['chase',steps+' step'+(steps===1?'':'s')+' before contact']);
    }
    if(tag==='step-20941')eq([a.game.pace,a.controls.left.axes.slice(2)],['run',[0,-1]]);
    if(tag==='step-21087'||tag==='step-21154'){
      const end=tag==='step-21154';
      eq([a.cur.code,a.cur.held,a.cur.spent,a.pulses,a.controls.left.buttons[1]],['H11',true,end,end?5:4,1]);
      eq(Math.round(a.cur.d*1000)+' mm',right);
    }
    if(visit==='dash'&&f.step>=21260){
      eq([a.game.phase,a.player.hidden,a.cur.mode,a.pulses],['hidden','H11','out',5]);
      if(tag==='step-32281'){
        eq([a.game.tablet,a.hide.on,a.actors[0].mode,a.actors[0].sees],[false,true,'patrol',false]);
        assert(f.head.every(runs=>runs.length>0));
      }else{
        const down=tag==='step-31936',s=a.climate.words;
        eq([a.game.tablet,s.camera,!!s.noPicture,s.jobs.map(j=>j.code)],[true,3,down,down?['J11']:[]]);
      }
    }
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
