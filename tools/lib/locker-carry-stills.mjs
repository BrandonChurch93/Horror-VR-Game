// R595. Both views are as drawn, not brightened or enlarged. Each pair of
// eyes is a single stereo frame. Headings live outside the image.
// node tools/lib/locker-carry-stills.mjs write|read OUT LEFT RIGHT OLD THROW OUTSIDE LOW HIGH
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {compare} from './locker-carry-check.mjs';
import {run as pursuits} from './locker-arc-check.mjs';

const eq=assert.deepEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [op,folder,...args]=process.argv.slice(2);
eq(args.length,7);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {runs}=await compare(args.slice(0,5));
const chase=await pursuits('.',args[3],args[5],args[6]);
const records=args.map(load),{game,tree}=records[3].v.summary;
eq(records.map(a=>a.visit),[...runs,...chase.runs].map(a=>a.visit));
const names=['left','right','before','now','outside','low','high'];
const plates=[
  [1134,'Picking up the office mugs and carrying them to the locker in emulated VR',
    ['left','ray-offer','At the shelf','Left grip open',false],
    ['left','ray-take','Taking the mugs','One jar stands in for the set',false],
    ['left','ray-across','Across the office','Flashlight in the right hand',false]],
  [1135,'Right hand holding the mugs through a controller gap and a fresh push in emulated VR',
    ['right','ray-at-door','First visit','Right hand at the locker',false],
    ['right','source-out-returned','Next visit, controller back','Still inside',true],
    ['right','source-out-clear','After a fresh push','Back in the office',false]],
  [1136,'Office floor after the same throw and locker exit before and after the fix in emulated VR',
    ['now','toss-wind','Before the throw','Left grip closed',false],
    ['before','toss-peek','Before the fix, step 681','Jar still in the air',true],
    ['now','toss-peek','After the fix, step 681','Pieces on the floor',false]],
  [1137,'Listener stand-in catching the low throw and searching after the high throw in emulated VR',
    ['low','toss-slat','Low throw','At the locker opening',false],
    ['low','toss-lunge','Caught inside','Listener stand-in lunging',true],
    ['high','toss-lane','High throw, same landing spot','Searching by the desk',false]]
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
    const capture=records[names.indexOf(visit)],{v,part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const event=v.visits.find(r=>tag.startsWith(r.id+'-'));
    const a=(n===1137?event.watch:event.log).find(s=>event.id+'-'+s.key===tag),img=f.frames[0];
    eq([a.frame,a.step??a.elapsed,a.cut,img.rig],[img.frame,f.step,0,a.rig]);
    const q=event.log.find(s=>s.key==='out-gap');
    if(n===1137){
      eq([v.config.arc,a.actor.id,a.spot,a.views],[visit,'listener','H22',2]);
      const result=chase.runs.find(r=>r.arc===visit);
      const view=result.pictures.find(s=>s.label===tag);
      eq([view.rgb,view.step,view.phase],[img.image.rgb,f.step,a.phase]);
      if(a.key==='slat')eq([a.elapsed,a.phase,a.shell,a.actor.mode],[4230,'night',true,'hunt']);
      if(a.key==='lunge')eq([a.elapsed,a.phase,a.catchView.steps,a.catchView.who],[4243,'caught',12,2]);
      if(a.key==='lane')eq([a.elapsed,a.phase,a.shell,a.actor.mode],[4276,'night',true,'search']);
    }else if(visit==='right'){
      eq([a.thing.holding,a.squeeze,a.model.carries,a.thing.broken],[30,1,'N31',false]);
      if(tag==='ray-at-door')eq([a.phase,a.shell,a.trigger],['free',false,0]);
      if(tag==='source-out-returned'){
        eq([q.missing,q.n,q.pad.connected,a.pad.connected],['source',0,false,true]);
        eq([a.phase,a.trigger,a.use,a.pulses],['hidden',1,false,event.exit.base]);
      }
      if(tag==='source-out-clear')eq([a.phase,a.pulses,a.shell],['free',event.exit.base+1,false]);
    }else if(visit==='left'){
      if(a.key==='offer')eq([a.thing.offer,a.canTake,a.thing.holding],[30,true,-1]);
      else eq([a.thing.holding,a.squeeze,a.model.carries],[30,1,'N31']);
    }else{
      if(a.key==='wind')eq([visit,a.thing.holding,a.squeeze,a.model.carries],['now',30,1,'N31']);
      else {
        const before=visit==='before';
        eq([a.key,a.phase,a.shell,a.step],['peek','free',false,681]);
        eq([a.thing.holding,a.thing.air,a.thing.broken],[-1,before,!before]);
        eq(a.thing.at[1]>0,before);
        eq(a.rig,records[2].v.visits[0].log.find(f=>f.key==='peek').rig);
      }
    }
    assert(img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    eq(data.every(b=>b===0),false,key+' black');
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t??a.time,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:capture.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),data]));
  }
  assert(used.every((u,i)=>!i||u.step>used[i-1].step||
    (n===1136&&i===2&&u.step===used[i-1].step&&u.visit!==used[i-1].visit)),'frames out of order');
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
