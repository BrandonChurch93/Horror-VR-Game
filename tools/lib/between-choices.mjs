// R624. Only the moving player's original, unmasked stereo pairs. The
// captions sit in a separate 60-pixel strip; no gain, rescale or crop.
// node tools/lib/between-choices.mjs SPRINT_PREFIX REPORT.json COVER_PREFIX H9.json write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {game,manifest} from './trolley-right-live.mjs';
import {load} from './between-live.mjs';
import {compare,join as recap} from './between-report.mjs';
import {readCover} from './between-cover.mjs';

const eq=assert.deepStrictEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,report,under,sheet,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const dest=resolve(folder),work=resolve('out/work');
eq([dirname(dest),dirname(resolve(report)),dirname(resolve(prefix))],[work,work,work]);
const get=(dir,name)=>{
  const path=join(dir,name);eq(basename(name),name);eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
};
const file=get(work,basename(report)),result=JSON.parse(file);
eq([result.game,result.manifest,result.hz],[game,manifest,hz]);
eq(recap(result.records),result);
eq([dirname(resolve(under)),dirname(resolve(sheet))],[work,work]);
const cover=get(work,basename(sheet)),h9=JSON.parse(cover);
eq([h9.game,h9.manifest,h9.hz],[game,manifest,hz]);
const entries={...result.records,early:h9.records.early,edge:h9.records.edge};
const cache={},all=Object.entries(entries);
for(const [name,{audit,eyes,read}] of all){
  const hide=!!h9.records[name];
  const q=load((hide?under:prefix)+'-'+name,name),{v,p,visit,observations}=q;
  eq([visit,observations,hash(eyes.views),p.commands],[audit.visit,audit.observations,eyes.summary.records,audit.commands]);
  eq([v.eye,v.first.seed,v.first.player.room,v.script],[h,425,'office',v.summary.js]);
  eq(hide?readCover(q,audit,eyes):compare(audit,eyes,p),read);
  cache[name]=q;
}
const {tree}=cache.west.v.summary;
for(const q of Object.values(cache))eq(q.v.summary,cache.west.v.summary);

// Night rows address body steps. Lunge rows address the elapsed steps
// of the catch. 'interrupted' has age zero, never the last free step.
const plates=[
  [1216,'The Lamplighter passing out of view on the unlit sprint in emulated VR',
    ['dark','step-17131','Lamplighter at the edge','Flashlight off'],
    ['dark','step-17145','The last stride','Out of sight in both eyes',true],
    ['dark','end-10','Back in view','10 steps into the catch',true]],
  [1217,'Looking back at the Listener and turning toward the Lamplighter in emulated VR',
    ['shoulder','step-16959','Looking back at the Listener','Still sprinting'],
    ['shoulder','step-17095','Facing forward again','Lamplighter ahead'],
    ['shoulder','step-17100','The head drops out of view','One step before contact',true]],
  [1218,'A quiet trolley escape and the Listener catch on a later entry in emulated VR',
    ['early','step-16840','Left grip on the sheet','Earlier run'],
    ['early','step-17236','The Listener searches outside','No sign in either eye'],
    ['edge','end-12','Caught under the trolley','Later run, still fading in',true]]
];
sharp.concurrency(1);sharp.cache(false);
const unique=new Set(),pictures=[],files=new Map();
function add(name,b){
  eq(basename(name),name);assert(!files.has(name));files.set(name,b);
  if(op==='read')assert(get(dest,name).equals(b),name);
}
for(const [n,title,...rows] of plates){
  const blocks=[],used=[],height=rh*rows.length;
  const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  for(const [visit,label,left,right,alarm=false] of rows){
    const {v,p,dir,visit:record}=cache[visit],e=entries[visit].eyes;
    const row=e.views.find(s=>s.label===label),tag=row.shown;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    const base=v.shots.find(s=>s.label===label);
    eq([r.i??null,r.count,r.clock,r.t,r.game.steps,f.image.rgb],[row.age>0?null:s.index,base.display.frame,
      row.clock,row.t,row.step,row.liveRGB]);
    eq([row.cut===0,row.cut],[visit!=='edge',r.veil.cut]);
    if(visit==='edge')assert(Math.abs(row.cut-5/18)<1e-8&&r.game.phase==='hidden');
    assert(row.matches&&!row.black&&!f.draws.omit&&!f.draws.error&&f.draws.canvas>0);
    eq([s.index,r.views,f.gl],[row.index,2,base.display.gl]);
    if(tag===label)eq([base.display.identical,f.mask,f.frame],[true,0,r.count+1]);
    else eq([base.display.identical,tag,s.part,f.mask,f.frame],[false,'live-'+label,'live',false,r.count]);
    if(row.age===null){
      eq([r.phase,label,r.game.phase,r.torch.on],['night','step-'+r.game.steps,label==='step-17236'?'hidden':'free',visit==='shoulder']);
    }else{
      eq([r.phase,r.result.caughtBy,r.catch.steps,r.game.steps],['caught',p.who,row.age,p.contact]);
      eq(label,row.age?'end-'+row.age:'interrupted');
    }
    const [data]=await unpack({label:tag,frames:[f]},name=>get(dir,name),h);
    eq([sha(data),[0,1].map(e=>gl(data,h,e))],[row.liveRGB,base.display.gl]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,left,right,alarm,step:s.step,t:r.t,age:row.age,clock:r.clock,index:s.index,
      source:f.image.webp,rgb:sha(data),original:f.image.raw,record,live:true,y:blocks.length*rh+band});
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
const record={game,tree,band,quality,report:sha(file),cover:sha(cover),pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
