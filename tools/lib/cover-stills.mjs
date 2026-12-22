// R593. Two full 640px eyes per row at native scale. The captions are
// outside both pictures. No change to exposure, depth or game pixels.
// node tools/lib/cover-stills.mjs write|read OUT OLD_LEFT OLD_RIGHT NEW_LEFT NEW_RIGHT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {compare} from './cover-audit.mjs';

const eq=assert.deepEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [op,folder,...args]=process.argv.slice(2);
eq(args.length,4);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {records}=await compare(args),{game,tree}=records[2].v.summary;
const names=['old-left','old-right','new-left','new-right'];
const plates=[
  [1128,'Lost left grip at the wolf diorama before and after the fix in emulated VR',
    ['old-left','h16-grip-in-lost','Before   /   Lost tracking','The grip still opened the way',true],
    ['new-left','h16-grip-in-lost','Now   /   Same lost grip','No entry',false],
    ['new-left','h16-grip-in-clear','A fresh squeeze','Looking out into the Great Hall',false]],
  [1129,'Right grip tracking returning during a locker pull in emulated VR',
    ['old-right','h22-grip-in-returned','Before   /   Tracking returns','The door opens',true],
    ['new-right','h22-grip-in-returned','Now   /   Same closed hand','The door swings back',false],
    ['new-right','h22-grip-in-clear','After a new pull','Inside the office locker',false]],
  [1130,'Interrupted push and a fresh right grip to leave the locker in emulated VR',
    ['old-right','h22-grip-out-returned','Before   /   Still squeezing','Exit requested',true],
    ['new-right','h22-grip-out-returned','Now   /   Still squeezing','Staying inside',false],
    ['new-right','h22-grip-out-clear','After a new push','Back in the Security office',false]]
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
    const a=event.log.find(s=>event.id+'-'+s.key===tag),img=f.frames[0];
    eq([a.frame,a.step,a.cut,img.rig],[img.frame,f.step,0,a.rig]);
    const early=visit.startsWith('old-'),enter=tag.includes('-in-');
    const test=enter?event.entry:event.exit;
    eq([alarm,test.falsePress],[early,early]);
    if(tag.endsWith('-clear')){
      eq([early,a.spot,a.phase,a.shell,a.torch],[false,enter?event.code:null,enter?'hidden':'free',enter,false]);
      assert(event.log.some(q=>q.key===(enter?'in-fresh':'out-fresh')&&q.edge.held));
    }else{
      eq([a.phase,a.edge.held,a.edge.spent,a.use,a.squeeze],[enter?'free':'hidden',early,early,early,1]);
      if(tag.endsWith('-lost'))eq([a.missing,a.trace.grip[0]],['grip',null]);
      else {
        eq(a.missing,null);assert(a.trace.grip[0]);
        if(early)eq(a.edge.d,a.edge.need);else assert(a.edge.d<a.edge.need/2);
      }
    }
    assert(img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    eq(data.every(b=>b===0),false,key+' black');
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
