// R622. A live row is the first stereo frame, without diagnostic edits.
// A paused row is a restored, complete scene seen from another yaw on
// precisely that update. No layer omission, boost or crop in the pictures.
// node tools/lib/staff-turn-stills.mjs PREFIX REPORT write|read DIRECTORY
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
  [1211,'Listener search and empty right grip at the Staff locker in emulated VR',
    ['stock-right-empty','k2791','The Listener searches outside','46.5 s'],
    ['stock-right-empty','k3731','Right grip   /   First squeeze','62 s'],
    ['stock-right-empty','k3736','Pushing the edge   /   150 mm','62.25 s',true]],
  [1212,'Left trigger with the jar in the Staff locker facing forward and turned in emulated VR',
    ['stock-left-carry','k3736','Current   /   Words on the handle','Straight',true],
    ['aside-left-carry','k3736','Trial   /   Words clear the handle','Straight'],
    ['aside-left-carry','k3736-a23','Trial   /   Turn toward the handle','Paused at 23°',true]],
  [1213,'Right trigger with the jar at two paused head turns in emulated VR',
    ['stock-right-carry','k3736-a23','Current   /   Right trigger','Paused at 23°',true],
    ['aside-right-carry','k3736-a23','Trial   /   Same head turn','Paused at 23°',true],
    ['aside-right-carry','k3736-a35','Trial   /   Turning farther','Paused at 35°']]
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
eq([audit.game,audit.baseline.manifest,audit.proposal.manifest],[installed,manifest,
  'c7b707c3507ed11af346dc7bb359493550a7d0b0f6447fc5d3b2ed35ad6dcef3']);
const {game,tree}=audit.baseline;
for(const key of new Set(plates.flatMap(p=>p.slice(2).map(t=>t[0])))){
  const [kind,hand,loadout]=key.split('-'),mode=hand+'-'+loadout;
  const dir=prefix+'-'+key;
  eq(dirname(resolve(dir)),work);
  const raw=get(dir,'visit.json.gz'),v=JSON.parse(gunzipSync(raw,{maxOutputLength:48e6}));
  const summary=kind==='stock'?audit.baseline:audit.proposal,check=audit.visits[mode][kind];
  eq([v.errors,v.failed,v.blocked,v.stop,v.first.player.room,v.script],[[],[],[],null,'office',summary.js]);
  eq([v.config.mode,v.config.eye,v.first.seed,v.start.light,v.summary,sha(raw)],
     [mode,h,425,hand==='left'?'right':'left',summary,check.id]);
  eq([check.which,check.mode,check.manifest,check.whole,check.glove],[kind,mode,summary.manifest,true,true]);
  eq(v.shots.map(q=>q.step),check.seen.map(q=>q.step));
  eq(check.actions.actions[1].mm,150);
  visits[key]={dir,v,visit:sha(raw),check};
}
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
    const [,code,angle]=tag.match(/^(k[0-9]+)(?:-a([0-9]+))?$/),yaw=+(angle??0);
    const f=v.shots.find(s=>s.label===code);
    const a=v.visits[0].log.find(r=>r.step===f.step);
    const r=q.check.seen.find(s=>s.step===f.step),sample=r.samples.find(s=>s.angle===yaw);
    const saved=f.study.rows.find(s=>s.angle===yaw);
    const img=yaw?saved.first:f.frames[0];
    if(yaw){
      eq([f.step,img.key,img.angle,img.buffers,img.masks],[3736,'normal',yaw,[false,0],f.study.original.map(t=>t[2])]);
      assert(right.includes('Paused at '+yaw+'°'));
      eq([f.study.back.image.rgb,saved.tests.at(-1).image.rgb],[r.rgb,img.image.rgb]);
    }else{
      eq([img.mask,img.frame,img.image.rgb],[false,a.frame,r.rgb]);
      assert(!right.includes('Paused'));
    }
    const [data]=await unpack({label:tag,frames:[img]},name=>get(q.dir,name),h);
    eq([a.room,a.cut,a.phase,a.state,a.spot,a.t,img.draws.omit,img.draws.error,sample.rgb,sha(data)],
       ['staff',0,'night','hidden','H6',r.t,false,0,img.image.rgb,img.image.rgb]);
    assert(img.draws.canvas>0&&img.gl.length===2);
    eq([a.holding,a.t,a.use,a.shell],[v.config.carry?9:-1,
      ({2791:46.5,3731:62,3736:62.25})[f.step],f.step===3736,true]);
    if(f.step===2791)assert(sample.actor.every(e=>e.area>0&&e.overlap===0));
    else{
      eq([a.pad,a.edge.held,a.edge.mode,a.edge.code],[[1,+v.config.carry,0],true,'out','H6']);
      if(f.step===3736){
        eq(r.distance,.15);
        eq(sample.whole,[true,true]);
        if(yaw===35||(!yaw&&visit.startsWith('aside-')))assert(sample.handle.every(e=>!e.overlap));
        if(!yaw&&visit.startsWith('stock-'))assert(sample.handle.some(e=>e.overlap));
      }
    }
    const b=get(q.dir,tag+'.webp');
    eq([0,1].map(e=>gl(data,h,e)),img.gl);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:q.visit,yaw,live:!yaw,y:blocks.length*rh+band});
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
