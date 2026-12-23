// R608. Each row is an entire native stereo display at the player's
// actual exposure and orientation. The labels occupy a separate strip.
// node tools/lib/trolley-return-stills.mjs PRESS SHORT RUN WALK write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {packets,board,matched} from './trolley-return-proof.mjs';
import {saved,schedules} from './trolley-return-live.mjs';
import {pictures as inspect} from './trolley-return-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [press,short,run,walk,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dirs={press,short,run,walk};
const plates=[
  [1182,'Returning to the recorder and pressing Restart with the left glove in emulated VR',
    ['press',23671,'Sneak through the Lobby','394.5 s'],
    ['press',24121,'Security office   /   Find Restart','402 s'],
    ['press',24386,'Hold 8 mm   /   Timer counting down','406.25 s']],
  [1183,'A shallow press and the restored Lobby camera after a full press in emulated VR',
    ['short',24641,'5 mm   /   Restart has not begun','410.5 s',true],
    ['short',24982,'5 mm   /   Camera server down','416.25 s',true],
    ['press',24982,'8 mm   /   Lobby camera restored','416.25 s']],
  [1184,'Sprint through Antiquities and the Listener stand-in catch in emulated VR',
    ['run',20629,'Turn toward the cases','343.75 s'],
    ['run',20715,'Last sample before the catch','345 s',true],
    ['run','end-30','Listener   /   Lunge','0.50 s in',true]],
  [1185,'The Listener stand-in approaching on the walk across the Great Hall in emulated VR',
    ['walk',21525,'Great Hall   /   Turn toward the Lobby','358.5 s'],
    ['walk',21585,'Last sample before the catch','359.5 s',true],
    ['walk','end-36','Listener   /   Lunge','0.60 s in',true]]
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
  tracking(v);rawGrips(v,p);packets(v,p);board(v);
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  eq([v.mode,v.query.seed,v.stop,!!v.interruption],[mode,20,null,['run','walk'].includes(mode)]);
  visits[mode]={...item,dir,views};
  console.log('Images checked',mode,summary.records,summary.count);
}
const first=visits.press;
for(const {views,v} of Object.values(visits)){
  eq(v.summary,first.v.summary);
  eq(views[0].step,20170);eq(views[0].liveRGB,first.views[0].liveRGB);
}
matched(first.v,visits.short.v);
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
    const up=[24982,25042].includes(step),success=visit==='press'&&f.step>24630;
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[shown.liveRGB,false,false,up,2]);
    eq([shown.matches,shown.black,tag,f.part],[true,false,name,undefined]);
    eq([a.player.hidden,a.breaker.dark,a.camerasOut],[null,false,!success]);
    if(a.phase==='night'){
      eq([a.t,a.torch.on,a.veil.cut,a.veil.dark],[parseFloat(right),false,0,0]);
      eq([a.game.phase,a.pulses],['free',4]);
      if(visit==='press'||visit==='short'){
        eq(a.actors[2].mode,'patrol');
        eq(a.player.room,step===23671?'lobby':'office');
        if(step>=24121&&!up){
          eq([a.desk.panel.real,a.fit.leftShown],[true,true]);
          eq(a.alerts[1].worked,success?8:step===24386?3.75:0);
          eq(a.desk.panel.use,step===24386);
        }
        if(up){
          eq([a.game.tablet,a.boardState.shown,a.page.words.camera,a.page.words.name],[true,success?0:-1,1,'Lobby']);
          eq(a.page.words.noPicture,success?null:['No picture.','The camera server is down.']);
          eq(shown.whole,[true,true]);
        }
      }else{
        eq(a.player.room,visit==='run'?'antiq':'hall');
        eq(a.actors[2].mode,visit==='walk'&&step<21541?'patrol':'hunt');
      }
    }else{
      eq([a.phase,a.player.room,a.game.steps,a.result.jobsFixed,a.result.caughtBy,a.caught.black],
        ['caught',visit==='run'?'antiq':'hall',visit==='run'?20716:21631,1,'listener',false]);
      eq(shown.age/60,parseFloat(right));eq(name,'end-'+shown.age);
      assert(shown.both&&shown.heads);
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
