// R581. Keep the unmodified first frame. No pixel from a diagnostic
// redraw is displayed. The labels are outside the two 640 x 640 eyes.
// node tools/lib/return-xr-stills.mjs PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {sameNight,packets} from './return-xr-trace.mjs';
import {drawing,patrol} from './return-xr-sight.mjs';
import {door,screen} from './return-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {lenses} from './court-xr-check.mjs';
import {joined as game} from './carry-shared-live.mjs';
import {load} from './return-xr-live.mjs';
import {eye as h} from './return-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1090,'The Statue stand-in before the catch and the dark last stride in emulated VR',
    ['rush','step-32701','The Statue ahead in the Armour hall','30 steps before contact',false],
    ['rush','step-32726','Looking up at the Statue','5 steps before contact',false],
    ['rush','step-32730','Last stride: 8 and 7 contrast cells','1 step before contact',true]],
  [1091,'Pushing out of the sentry box and running past the cannon after waiting in emulated VR',
    ['wait','step-34706','Taking the inside grip','After a 36 s wait',false],
    ['wait','step-34728','Still inside the sentry box','149 mm push',true],
    ['wait','step-34918','Clear of the sentry box','581.75 s',false]],
  [1092,'Crossing the Sculpture court and pressing the office recorder button in emulated VR',
    ['wait','step-35296','Turning across the Sculpture court','588.25 s',false],
    ['wait','step-35635','The recorder in the Security office','593.75 s',true],
    ['wait','step-35920','Holding the button halfway through','4.0 s left',true]],
  [1093,'Green recorder light and the restored views from Cameras 4 and 5 in emulated VR',
    ['wait','step-36175','Taking the finger off the button','602.75 s',false],
    ['wait','step-36266','Camera 4 returns','Sculpture court',false],
    ['wait','step-36327','Switching to Camera 5','Antiquities',false]]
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
const {tree}=visits.rush.v.summary;
eq(visits.wait.v.summary,visits.rush.v.summary);
const contact=visits.rush.v.interruption.step;eq(contact,32731);
eq(visits.wait.v.log.at(-1).game.steps,36388);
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
    eq([a.phase,a.torch.on,a.veil.cut],['night',false,0]);
    if(visit==='rush'){
      eq(a.actors[0].mode,'chase');eq(a.player.room,'armour');
      const steps=contact-a.game.steps;
      eq(right,steps+' step'+(steps===1?'':'s')+' before contact');
      eq(a.game.pace,'run');assert(f.head.every(runs=>runs.length>0));
    }else if(f.step<=34728){
      eq([a.cur.code,a.cur.held,a.cur.spent,a.cur.mode,a.pulses,a.controls.left.buttons[1]],
         ['H11',true,false,'out',5,1]);
      eq(Math.round(a.cur.d*1000),f.step===34706?0:149);
      eq(a.game.phase,'hidden');
    }else{
      eq([a.game.phase,a.player.hidden,a.pulses,a.actors[0].mode],['free',null,6,'patrol']);
      if(f.step===34918)eq([a.player.room,a.game.pace],['armour','run']);
      if(f.step===35296)eq(a.player.room,'sculpture');
      if(f.step>35296)eq(a.player.room,'office');
      if([35635,35920,36175].includes(f.step)){
        const stage=[35635,35920,36175].indexOf(f.step),r=a.recorder;
        eq([r.panel.real,r.panel.use,a.alerts[2].worked,r.signal.set==='#30d060'],
           [true,stage===1,4*stage,stage===2]);
        if(stage===1)assert(a.prompt.includes('4.0 s'));
      }
      if(f.step>=36266){
        const s=a.climate.words;
        eq([a.game.tablet,a.player.tablet,s.name,s.camera,s.jobs,s.noPicture],
           [true,true,right,f.step===36266?4:5,[],null]);
        assert(a.recorder.feed.triangles>0&&a.climate.eyes.every(e=>e.front&&e.worst<1));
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
