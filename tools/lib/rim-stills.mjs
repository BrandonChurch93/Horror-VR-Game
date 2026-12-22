// R597. Both complete emulated eyes as drawn. Captions in their own
// 60 px band. No crop, tone curve, scaling, overlays or frame substitution.
// node tools/lib/rim-stills.mjs write|read DIR OLD_LEFT OLD_RIGHT LEFT RIGHT CARRY_LEFT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {instance,frame} from './office-compare.mjs';
import {surface,measure} from './rim-surface.mjs';
import {hook} from './rim-live.mjs';
const eq=assert.deepEqual,width=1280,band=60,channels=3;
const [op,folder,oldLeft,oldRight,leftHand,rightHand,carried,...extras]=process.argv.slice(2);
eq(extras,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const records={oldLeft:load(oldLeft),oldRight:load(oldRight),left:load(leftHand),right:load(rightHand),carry:load(carried)};
const {game,tree}=records.left.v.summary,model=surface();
for(const [k,record] of Object.entries(records)){
  const {v}=record,prior=k.startsWith('old'),carry=k==='carry',side=k.toLowerCase().endsWith('right')?'right':'left';
  eq([v.config.hand,v.config.suite,v.config.eye,v.stop,v.hook,v.errors,v.failed,v.blocked],
     [side,carry?'carry':'outside',640,null,sha(hook),[],[],[]]);
  if(prior)eq([v.summary.game,v.summary.tree],['89c523203152dbb042401def3fbed9366f995a5b','6c39d5d62a7141969831899b7a6dfd99790c9d23']);
  else eq([v.summary.game,v.summary.tree],[game,tree]);
  if(!prior&&!carry){
    const control=(side==='left'?records.oldLeft:records.oldRight).v;
    eq(v.program,control.program);eq(v.events,control.events);assert.notEqual(v.summary.game,control.summary.game);
    for(const [i,f] of v.visits[0].log.entries()){
      const selected=v.config.photos.includes(v.visits[0].id+'-'+f.key);
      eq(frame(f,selected),frame(control.visits[0].log[i],selected));
    }
  }
}
const plates=[
 [1142,'Left glove at the rim before and after the grip change in emulated VR',
  ['oldLeft','outside-level','Before: left hand','Level wrist',true],
  ['left','outside-level','New grip','Same wrist position',false]],
 [1143,'Tilted right glove on the office mugs before and after in emulated VR',
  ['oldRight','outside-mix','Before: right hand','Tilted wrist',true],
  ['right','outside-mix','New grip','Same wrist tilt',false]],
 [1144,'Left hand letting the mugs fall in front of the office locker in emulated VR',
  ['left','outside-mix','Before the drop','Left grip held',false],
  ['left','outside-release','Letting go','First falling step',false],
  ['left','outside-fall-tick-6','Falling clear','Six steps later',false]],
 [1145,'Picking up the mugs and carrying them to the office locker in emulated VR',
  ['carry','ray-offer','At the shelf','Before pickup',false],
  ['carry','ray-take','Left grip','One step later',false],
  ['carry','ray-across','Crossing the office','On the way to the locker',false]]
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
  const h=640,rh=h+band,height=rh*rows.length,blocks=[],used=[];
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const capture=records[visit],{v,part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const row=v.visits.find(q=>tag.startsWith(q.id+'-')),a=row.log.find(q=>row.id+'-'+q.key===tag),img=f.frames[0];
    eq([a.frame,a.step,a.cut,img.rig,a.phase,a.hidden,a.lit,a.shell],[img.frame,f.step,0,a.rig,'free',-1,true,false]);
    instance(a);
    const drop=['outside-release','outside-fall-tick-6'].includes(tag),offer=tag==='ray-offer';
    eq([a.thing.holding,a.thing.air,a.thing.broken],[offer||drop?-1:30,drop,false]);
    if(!offer){
      const m=measure(model,a.pad.visual.glove);
      if(alarm)eq(m.status,'crosses');
      else if(!drop)eq(m.status,'close');
      else assert.notEqual(m.status,'crosses');
    }
    const target=img.image.webp,expected=img.image.rgb,original=img.image.raw,step=f.step,t=a.t,eyes=img.gl;
    const b=part(tag+'.webp');eq(sha(b),target);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,expected]);
    if(eyes)eq([gl(data,h,0),gl(data,h,1)],eyes);
    assert(!data.every(b=>b===0),key+' black');
    used.push({visit,tag,left,right,alarm,step,t,source:sha(b),rgb:sha(data),
      original,record:capture.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),data]));
  }
  eq(used.map(r=>r.step),[[478,478],[487,487],[487,501,507],[228,229,413]][n-1142]);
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
