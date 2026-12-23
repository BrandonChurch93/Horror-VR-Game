// R620. The first framebuffer of the normal view, left and right, unaltered.
// A label is above the two eyes. Omitted layers and restored frames are tests.
// node tools/lib/staff-cover-stills.mjs PREFIX REPORT write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye as h} from './court-crate.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {game as installed,manifest} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,report,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1208,'Carrying the jar into the Staff locker and pushing back out in emulated VR',
    ['quiet','k2567','Taking the handle with the jar in hand','42.75 s'],
    ['slats','k2673','First clear view from the locker','44.5 s'],
    ['quiet','k3736','Pushing out   /   Words on the handle','62.25 s',true]],
  [1209,'Listener stand-in searching after the carry and catching the guard after the throw in emulated VR',
    ['quiet','k2791','Kept the jar   /   The Listener closes in','46.5 s'],
    ['throw','k2776','Threw it   /   At the right edge','46.25 s',true],
    ['throw','k2806','Threw it   /   Caught in the locker','46.75 s',true]],
  [1210,'Lamplighter stand-in entering head first and a separate locker catch in emulated VR',
    ['cross','k21559','Light off   /   Head at the left door','359.25 s'],
    ['cross','k21607','Light off   /   Stepping into the room','360 s'],
    ['lit','k18241','Light on at entry   /   Caught inside','304 s',true]]
];
eq([h,hz],[640,60]);
const dest=resolve(folder),visits={},work=resolve('out/work');
eq(dirname(dest),work);
function get(dir,file){
  const path=join(dir,file);
  eq(dirname(resolve(path)),resolve(dir));eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
}
eq(dirname(resolve(report)),work);
const audit=JSON.parse(get(work,basename(report)));
eq([audit.game,audit.manifest],[installed,manifest]);
for(const key of ['quiet','throw','slats','lit','cross']){
  const dir=prefix+'-'+key;
  eq(dirname(resolve(dir)),work);
  const raw=get(dir,'visit.json.gz'),v=JSON.parse(gunzipSync(raw,{maxOutputLength:48e6}));
  eq([v.errors,v.failed,v.blocked,v.stop,v.first.player.room,v.script],[[],[],[],null,'office',v.summary.js]);
  eq([v.config.mode,v.config.eye,v.first.seed,v.start.light,v.summary.game,v.summary.manifest,sha(raw)],
     [key,h,425,'right',installed,manifest,audit.stats[key].visit]);
  eq(v.shots.map(q=>q.step),audit.stats[key].eyes.map(q=>q.step));
  if(key!=='quiet')eq(v.summary,visits.quiet.v.summary);
  visits[key]={dir,v,visit:sha(raw)};
}
const {game,tree}=visits.quiet.v.summary;
sharp.concurrency(1);sharp.cache(false);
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
  for(const [visit,tag,left,right,alarm=false] of rows){
    const q=visits[visit],v=q.v;
    const matches=v.shots.filter(s=>s.label===tag);eq(matches.length,1);
    const f=matches[0],img=f.frames[0];
    const frames=await unpack(f,name=>get(q.dir,name),h),data=frames[0];
    const a=v.visits[0].log.find(r=>r.step===f.step);
    const r=audit.stats[visit].eyes.find(s=>s.step===f.step);
    eq([a.room,a.cut,a.frame,a.t,img.mask,img.draws.omit,img.draws.error,r.rgb,sha(data)],
       ['staff',0,img.frame,r.t,false,false,0,img.image.rgb,img.image.rgb]);
    assert(img.draws.canvas>0&&img.gl.length===2);
    if(frames.length>1){eq(frames.length,3);assert(frames[2].equals(data));}
    eq([a.phase,a.holding,a.spot],[['k2806','k18241'].includes(tag)&&visit!=='cross'?'caught':'night',
       visit==='throw'?-1:9,tag==='k2567'?null:'H6']);
    if(visit==='quiet'&&tag!=='k2791'){
      eq([a.pad,a.edge.code,a.edge.held,a.use],[[1,1,0],'H6',true,tag==='k3736']);
    }
    if(visit==='slats')eq([f.step,audit.control.matched[0].step],[2673,2673]);
    if(visit==='cross'){
      assert(r.details&&r.restored===r.rgb);
      eq([r.t,r.details.bulb.every(p=>p.strong>0),r.details.face.every(p=>p.strong>0),
        r.details.body.every(p=>p.strong>0)],[tag==='k21559'?359.25:360,true,true,tag==='k21607']);
    }
    if(a.phase==='caught')eq([a.catchStep,v.final.result.caughtBy],[0,visit==='lit'?'lamp':'listener']);
    const b=get(q.dir,tag+'.webp');
    eq([0,1].map(e=>gl(data,h,e)),img.gl);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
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
