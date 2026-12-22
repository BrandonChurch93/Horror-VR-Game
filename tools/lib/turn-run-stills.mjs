// R588. Nine unmasked game frames, no diagnostic redraw, exposure
// lift, crop or change of scale. Headings sit outside both eyes.
// node tools/lib/turn-run-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,target} from './turn-run-live.mjs';
import {eye as h,stop,plans} from './turn-run-route.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {game,tree}=target;
const visits={short:load(prefix,'short'),long:load(prefix,'long')};
for(const [key,{v}] of Object.entries(visits)){
  const q=v.interruption;
  eq([q.t,q.step,q.result.caughtBy,q.result.jobsFixed],[...stop[key],'statue',2]);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
}
const at=(key,k)=>visits[key].v.log.find(s=>s.game.steps===k);
const A=at('short',32845),B=at('long',32845);
for(const key of ['head','rig'])eq(A[key],B[key]);
eq(A.torch.pos,B.torch.pos);eq(A.torch.aim,B.torch.aim);
eq([A.torch.on,B.torch.on],[false,true]);
eq([A.actors[0].lit,B.actors[0].lit],[false,true]);
eq(['short','long'].map(k=>visits[k].v.beats[32835/15].recorder.lit),[false,true]);
eq(hz,60);
const plates=[
  [1113,'Turning past the Statue stand-in without stopping the sprint in emulated VR',
    ['short','step-32730','Armour hall','Starting the turn',false],
    ['short','step-32760','Still running','Flashlight on',false],
    ['short','step-32783','Level with the Statue','Looking up',false]],
  [1114,'Flashlight off and on at the same turn and the early catch in emulated VR',
    ['short','step-32845','A   Light switched off','End of the turn',true],
    ['long','step-32845','B   Light still on','Same position and view',false],
    ['short','end-50','A   Caught in the court','0.83 s after contact',true]],
  [1115,'Crossing the office doorway and pressing Restart before the Statue catch in emulated VR',
    ['long','step-33324','B   Office doorway','Running toward the desk',false],
    ['long','step-33510','B   Finger on Restart','Last step before contact',true],
    ['long','end-50','B   Caught at the recorder','0.83 s after contact',true]]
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
    const {v,part}=visits[visit],key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    eq([f.step,f.clock,a.game.tablet,a.veil.dark,a.game.phase,a.player.hidden,a.pulses],
       [step,a.clock,false,0,'free',null,6],tag);
    if(tag.startsWith('step-')){
      const on=step<plans[visit];
      eq([a.phase,tag,a.torch.on,a.game.torch,a.game.pace],
         ['night','step-'+step,on,on,step===33510?'still':'run']);
      const remaining=v.interruption.step-step;
      eq(v.interruption.clock-f.clock,remaining);assert(remaining>0);
      if(step<=32845)eq([a.player.room,a.actors[0].lit],['armour',on]);
      if(step===33324){
        const before=at(visit,step-1),x=JSON.parse(fs.readFileSync('data/map.json')).doors.find(o=>o.code==='D20').x;
        assert(before.game.x<x&&a.game.x>=x);
      }
      if(step===33510){
        const panel=a.recorder.panel;
        eq([remaining,a.player.room,panel.use,panel.pressed,a.alerts[2].worked],[1,'office',true,0,0]);
        eq(v.log[v.interruption.i].alerts[2].worked,.25);
      }
    }else{
      eq([a.player.room,a.result.jobsFixed],[visit==='short'?'sculpture':'office',2]);
      const k=50;
      eq([tag,a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,a.torch.on,step,f.clock-v.interruption.clock],
        ['end-50','caught',0,'statue',false,k,true,stop[visit][1],k]);
      eq(right,(k/hz).toFixed(2)+' s after contact');
    }
    assert(!img.mask&&img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:visits[visit].visit,y:blocks.length*rh+band});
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
