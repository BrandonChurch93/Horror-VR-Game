// R596. Flat graphics probes and live stereo controls, clearly separated.
// Preserve the full frames and original brightness. Captions use a new band.
// node tools/lib/office-stills.mjs write|read OUT OLD_SHELF SHELF LEFT RIGHT FLIGHT OLD_THROW
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './cover-audit.mjs';
import {gunzipSync} from 'node:zlib';
import {light,instance,requests} from './office-compare.mjs';
import {lane} from './office-flight.mjs';
const eq=assert.deepEqual,width=1280,band=60,channels=3;
const [op,folder,before,after,leftHand,rightHand,flight,control,...extras]=process.argv.slice(2);
eq(extras,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
sharp.cache(false);sharp.concurrency(1);
const check=await light(before,after,'quest'),pass=await lane(flight,control);
const records={left:load(leftHand),right:load(rightHand),outside:load(flight)};
const {game,tree}=records.outside.v.summary;
for(const [i,d] of [before,after].entries()){
  const b=fs.readFileSync(join(d,'report.json.gz')),v=JSON.parse(gunzipSync(b));
  eq(sha(b),i?check.after:check.before);
  records[i?'new':'old']={v,visit:sha(b),part:k=>fs.readFileSync(join(d,k))};
}
for(const side of ['left','right']){
  const {v}=records[side];requests(v,false);
  eq([v.config.hand,v.config.suite,v.config.eye,v.stop,v.final.player.holding],[side,'carry',640,null,'N31']);
}
const plates=[
  [1138,'Office shelf before and after replacing the jar with four mugs on Quest graphics',
    ['old','shelf','Before: one jar','Security office',false],
    ['new','shelf','Now: four mugs','Same view and flashlight',false]],
  [1139,'Office mugs from above and a raised underside test on Quest graphics',
    ['new','top','Looking into the stack','On the shelf',false],
    ['new','under','Underside test','Raised for inspection',true]],
  [1140,'Holding the mugs with either glove in emulated VR',
    ['left','ray-take','Left grip at the shelf','Flashlight in the right hand',false],
    ['right','ray-at-door','Right grip at the locker','Flashlight in the left hand',false]],
  [1141,'Right-hand throw across the Security office and the break on the floor in emulated VR',
    ['outside','outside-lane-15','After release','Right hand, outside the locker',false],
    ['outside','outside-lane-48','Last step in the air','Just above the floor',false],
    ['outside','outside-lane-49','First contact','Pieces on the floor',true]]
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
  const h=n<1140?720:640,rh=h+band,height=rh*rows.length,blocks=[],used=[];
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,tag,left,right,alarm] of rows){
    const capture=records[visit],{v,part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const still=h===720,f=v.shots.find(s=>(still?s.id:s.label)===tag);assert(f,key);
    let target,expected,original=null,step=null,t=null,eyes=null;
    if(still){
      const on=f.result[0],raised=tag==='under',pt=v.points.find(p=>p.id===tag);
      eq([pt.raised,on.copy.kind,on.shown,pt.v.torch.on],[raised,visit==='old'?'shatter':'mugs',true,true]);
      eq(on.copy.at,raised?[24.35,1.4,38.7]:[25.1,.9,39.5]);
      target=f.webp;expected=on.rgb;
    }else{
      const row=v.visits.find(q=>tag.startsWith(q.id+'-'));
      const a=row.log.find(q=>row.id+'-'+q.key===tag),img=f.frames[0];
      eq([a.frame,a.step,a.cut,img.rig,a.phase,a.hidden],[img.frame,f.step,0,a.rig,'free',-1]);
      instance(a);
      if(visit==='outside'){
        const report=pass.pictures.find(p=>p.label===tag),air=a.step<pass.break;
        eq([a.step,a.thing.air,a.thing.broken,a.thing.holding,img.image.rgb],[report.step,air,!air,-1,report.rgb]);
        eq(a.step-pass.launch,Number(tag.split('-').at(-1)));
      }else{
        eq([a.thing.holding,a.squeeze,a.thing.broken,a.model.carries],[30,1,false,'N31']);
        eq([row.hand,f.step],[visit,visit==='left'?229:477]);
      }
      target=img.image.webp;expected=img.image.rgb;original=img.image.raw;step=f.step;t=a.t;eyes=img.gl;
    }
    const b=part(tag+'.webp');eq(sha(b),target);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,expected]);
    if(eyes)eq([gl(data,h,0),gl(data,h,1)],eyes);
    assert(!data.every(b=>b===0),key+' black');
    used.push({visit,tag,left,right,alarm,step,t,source:sha(b),rgb:sha(data),
      original,record:capture.visit,y:blocks.length*rh+band});
    blocks.push(Buffer.concat([heading(left,right,alarm),data]));
  }
  if(n===1141)eq(used.map(r=>r.step),[pass.launch+15,pass.break-1,pass.break]);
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
