// R598. Actual stereo images from the browser. 1148 shows the same
// 80 x 80 crop in each eye at 8x, nearest pixel, for both versions.
// Headings occupy their own band. No color or in-game camera edits.
// node tools/lib/shard-stills.mjs write|read DIR FLIGHT TOSS EARLIER_FLIGHT NEAR_LEFT NEAR_RIGHT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {instance} from './office-compare.mjs';
import {drawn} from './shard-check.mjs';
import {hook} from './shard-live.mjs';
const eq=assert.deepEqual,width=1280,band=60,channels=3;
const [op,folder,through,hide,prior,nearLeft,nearRight,...extras]=process.argv.slice(2);
eq(extras,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const records={flight:load(through),toss:load(hide),old:load(prior),left:load(nearLeft),right:load(nearRight)};
const game='b5a5e928f063b2daa6e6589fae36414254b95c16',tree='cfe559186edae013f736064551095ed2a9834d31';
for(const [k,record] of Object.entries(records)){
  const {v}=record;
  const cfg={flight:'flight-right',toss:'toss-left',old:'flight-right',left:'closer-left',right:'closer-right'};
  eq([v.config.name,v.config.suite,v.config.hand,v.config.eye,v.stop,v.errors,v.failed,v.blocked],
     [cfg[k],k==='toss'?'toss':'outside',cfg[k].split('-')[1],640,null,[],[],[]]);
  if(k==='old'){
    eq(record.visit,'bcad06705469962e07bd47bda3f5190b6e9def97f6aeb727d61ad717045641a7');
    eq([v.summary.game,v.summary.tree],['89c523203152dbb042401def3fbed9366f995a5b','6c39d5d62a7141969831899b7a6dfd99790c9d23']);
    eq(v.program,records.flight.v.program);eq(v.events,records.flight.v.events);
  }else{
    eq([v.summary.game,v.summary.tree,v.hook],[game,tree,sha(hook)]);
    eq(v.summary,records.flight.v.summary);
  }
}
const plates=[
 [1146,'Right-hand throw and the first broken mug pieces in emulated VR',
  ['flight','outside-lane-30','Across the office','Right-hand throw',false],
  ['flight','outside-lane-48','Just above the floor','Last intact view',false],
  ['flight','outside-lane-49','First impact','One step later',false]],
 [1147,'Taking cover after a left-hand throw and stepping back out in emulated VR',
  ['toss','toss-flight','Reaching for the locker','After a left-hand throw',false],
  ['toss','toss-in-clear','Inside the locker','Flashlight off',false],
  ['toss','toss-floor','Back outside','Broken mugs by the desk',false]],
 [1148,'Old jar pieces and new mug fragments at the same impact in both emulated eyes at 8x',
  ['old','outside-lane-49','Before: jar pieces','8× detail in each eye',true],
  ['flight','outside-lane-49','Now: broken mugs','Same impact at 8×',false]],
 [1149,'Crouching beside the office locker after dropping the mugs in emulated VR',
  ['left','outside-direct','Left-hand drop','Flashlight on',false],
  ['right','outside-dim','Right-hand drop','Flashlight off',false],
  ['right','outside-edge','Same right-hand drop','Edge of the beam',false]]
];
// Center one fixed window in each eye, not a separately re-centered crop
// for each version. Preserve every changed pixel at first impact.
function enlarged(src){
  const dst=Buffer.alloc(src.length);
  for(let y=0;y<640;y++)for(let x=0;x<1280;x++){
    const i=3*((286+(y>>3))*1280+280+((x%640)>>3)+(x>=640?640:0));
    dst.writeUIntBE(src.readUIntBE(i,3),3*(1280*y+x),3);
  }
  return dst;
}
let reference;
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
    const capture=records[visit],{v,part}=capture,key=n+':'+visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const row=v.visits.find(q=>tag.startsWith(q.id+'-')),a=row.log.find(q=>row.id+'-'+q.key===tag),img=f.frames[0];
    const inCover=tag==='toss-in-clear',light=!inCover&&tag!=='outside-dim';
    eq([a.frame,a.step,a.cut,img.rig,a.phase,a.hidden,a.lit,a.shell],
       [img.frame,f.step,0,a.rig,inCover?'hidden':'free',inCover?21:-1,light,inCover]);
    if(visit==='old')instance(a);else drawn(a);
    const airborne=['outside-lane-30','outside-lane-48','toss-flight'].includes(tag);
    eq([a.thing.holding,a.thing.air,a.thing.broken],[-1,airborne,!airborne]);
    if(n===1149)assert(Math.abs(a.head.y-.58)<1e-5);
    const target=img.image.webp,expected=img.image.rgb,original=img.image.raw,step=f.step,t=a.t,eyes=img.gl;
    const b=part(tag+'.webp');eq(sha(b),target);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,expected]);
    if(eyes)eq([gl(data,h,0),gl(data,h,1)],eyes);
    assert(!data.every(b=>b===0),key+' black');
    const zoom=n===1148,display=zoom?enlarged(data):data;
    if(zoom){
      if(visit==='old')reference={data,img};
      else{
        eq(reference.img.rig,img.rig);
        const count=[0,0];
        for(let j=0;j<1280*h;j++){
          if(reference.data.readUIntBE(3*j,3)===data.readUIntBE(3*j,3))continue;
          const x=j%640,y=Math.floor(j/1280);
          assert(x>=280&&x<360&&y>=286&&y<366);
          count[+(j%1280>=640)]++;
        }
        eq(count,[414,417]);
      }
    }
    used.push({visit,tag,left,right,alarm,step,t,zoom:zoom?8:1,shown:sha(display),source:sha(b),rgb:sha(data),
      original,record:capture.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),display]));
  }
  eq(used.map(r=>r.step),[[585,603,604],[496,605,728],[604,604],[585,586,588]][n-1146]);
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
