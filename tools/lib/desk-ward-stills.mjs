// R589. Nine unmasked game frames, no diagnostic redraw, exposure
// lift, crop or change of scale. Headings sit outside both eyes.
// node tools/lib/desk-ward-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,target} from './desk-ward-live.mjs';
import {stop,lamp,repair} from './desk-ward-trace.mjs';
import {eye as h} from './desk-ward-route.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {game,tree}=target;
const capture=load(prefix,'guard'),v=capture.v;
eq([v.interruption.t,v.interruption.step,v.interruption.result.caughtBy,v.interruption.result.jobsFixed],
  [...stop,'statue',3]);
eq([v.summary.game,v.summary.tree,v.eye,hz],[game,tree,h,60]);
const plates=[
  [1116,'Aiming the flashlight while pressing Restart with the left glove in emulated VR',
    ['guard','step-33408','Running to the recorder','Right flashlight on',false],
    ['guard','step-33460','Left hand near Restart','No repair credit yet',true],
    ['guard','step-33706','Holding Restart','4 seconds left',true]],
  [1117,'Green recorder signal and Cameras 4 and 5 back on the tablet in emulated VR',
    ['guard','step-33946','Recorder back online','3 of 3 faults fixed',false],
    ['guard','step-34062','Camera 4','Sculpture court',false],
    ['guard','step-34123','Camera 5','Live after the switch',false]],
  [1118,'The office doorway and the Statue stand-in closing in after lights out in emulated VR',
    ['guard','step-34196','Looking up at the doorway','Statue head hidden',false],
    ['guard','step-34276','Flashlight off','Statue closing in',true],
    ['guard','end-50','Caught in the office','0.83 s after contact',true]]
];
const dest=resolve(folder);
eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const pictures=[],files=new Map(),selected=new Set();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const {part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    const camera=step===34062?4:step===34123?5:null;
    eq([f.step,f.clock,a.game.tablet,a.veil.dark,a.game.phase,a.player.hidden,a.pulses],
       [step,a.clock,!!camera,0,'free',null,6],tag);
    eq(a.player.room,'office');
    if(tag.startsWith('step-')){
      const on=lamp(step),job=a.alerts[2],panel=a.recorder.panel;
      eq([a.phase,tag,a.torch.on,a.game.torch,a.game.pace],
        ['night','step-'+step,on,on,step===33408?'run':'still']);
      const remaining=v.interruption.step-step;
      eq(v.interruption.clock-f.clock,remaining);assert(remaining>0);
      eq([panel.broken,job.worked,panel.use,a.actors[0].lit],
        [step<repair,step<33706?0:step<repair?4:8,step===33706||step===repair,step<34197]);
      if(step>=repair)eq(a.recorder.signal.set,'#30d060');
      if(camera){
        eq([a.game.cam,a.climate.words.camera,a.climate.words.jobs,a.climate.words.noPicture],
          [camera-1,camera,[],null]);
        assert(img.feed.calls>0&&img.feed.triangles>0);
      }
    }else{
      const k=50;
      eq([tag,a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,a.torch.on,step,f.clock-v.interruption.clock],
        ['end-50','caught',0,'statue',false,k,true,stop[1],k]);
      eq(right,(k/hz).toFixed(2)+' s after contact');
    }
    assert(!img.mask&&img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:capture.visit,y:blocks.length*rh+band});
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
