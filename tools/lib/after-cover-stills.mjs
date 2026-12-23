// R626. Only the moving player's original, unmasked stereo pairs. The
// captions sit in a separate 60-pixel strip; no gain, rescale or crop.
// node tools/lib/after-cover-stills.mjs PREFIX REPORT.json write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {load,game,manifest,visits} from './after-cover-live.mjs';
import {visibility,joinReports as recap} from './after-cover-report.mjs';
import {readMorning} from './after-cover-morning.mjs';
import {clocks,fingers,report as ending} from './after-cover-daycheck.mjs';

const eq=assert.deepStrictEqual,h=640,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,report,op,folder,...extra]=process.argv.slice(2);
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
const cache={},full=result.ending!==undefined;
if(full){
  const q=readMorning(prefix+'-morning'),{v,p,visit,observations}=q;
  eq([visit,observations,p.commands,result.program],[result.visit,result.observations,result.commands,sha(p.code)]);
  eq([v.eye,v.first.seed,v.first.player.room,v.script],[h,425,'office',v.summary.js]);
  eq([clocks(v,p),fingers(v,p),ending(v,p)],[result.timing,result.work,result.ending]);
  eq(hash(v.shots.map(s=>[s.index,s.label,s.frames[0].image.webp,s.frames[0].image.rgb])),result.eyes.digest);
  cache.morning=q;
}else{
  eq(recap(result.records),result);
  eq(Object.keys(result.records),visits);
  for(const [name,{audit,eyes,view}] of Object.entries(result.records)){
    const q=load(prefix+'-'+name,name),{v,p,visit,observations}=q;
    eq([visit,observations,hash(eyes.views),p.commands],[audit.visit,audit.observations,eyes.summary.records,audit.commands]);
    eq([v.eye,v.first.seed,v.first.player.room,v.script],[h,425,'office',v.summary.js]);
    eq(visibility(audit,eyes,p),view);
    cache[name]=q;
  }
  for(const q of Object.values(cache))eq(q.v.summary,cache.glare.v.summary);
}
const {tree}=Object.values(cache)[0].v.summary;

// Night rows address body steps. Lunge rows address the elapsed steps
// of the catch. 'interrupted' has age zero, never the last free step.
const plates=full?[
  [1223,'Last keypad press, recorder restart and the front doors at dawn in emulated VR',
    ['morning','step-25437','Armour hall','Holding the fourth key'],
    ['morning','step-32018','Back in the Security office','Holding Restart'],
    ['morning','end-120','The front doors at 6 AM','All three faults fixed']]
]:[
  [1220,'Early tablet check and the Lamplighter catch at the trolley in emulated VR',
    ['glare','step-18720','Checking the tablet too soon','Two alarms from cover'],
    ['glare','step-18884','Stepping out of hiding','The Lamplighter is there',true],
    ['glare','end-36','Lamplighter stand-in','0.60 s after contact',true]],
  [1221,'The Listener catching the sprint to the Plant room in emulated VR',
    ['sprint','step-20250','Running for the breaker','Last step before contact'],
    ['sprint','end-9','The Listener comes from behind','0.15 s after contact',true],
    ['sprint','end-18','Listener stand-in','0.30 s after contact',true]],
  [1222,'Restoring power after the quiet exit and checking the remaining alarm in emulated VR',
    ['sneak','step-22275','After sneaking to the breaker','Left grip on the lever'],
    ['sneak','step-22276','Power restored','One step later'],
    ['sneak','step-22567','Checking the tablet again','Motion sensor still broken']]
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
    const {v,p,dir,visit:record}=cache[visit],tag=label;
    const s=v.shots.find(s=>s.label===tag),r=v.log[s.index],f=s.frames[0];
    const age=r.phase==='night'?null:r.clock-v.interruption.clock;
    assert(!f.draws.omit&&!f.draws.error&&f.draws.canvas>0);
    eq([r.i??null,r.count,r.game.steps,r.clock,r.views,f.gl,f.mask],[age>0?null:s.index,s.display.frame,s.step,s.clock,2,s.display.gl,0]);
    if(full){
      eq([s.display.identical,s.frames.length,f.frame,f.draws,r.veil.dark],[null,1,r.count,r.draws,0]);
      if(age!==null)eq([age,r.phase,r.result.jobsFixed,r.screen],[120,'dawn',3,'words']);
      else{
        const panel=label==='step-25437',part=panel?'sensor':'recorder';
        eq([r.player.room,r.switches[part].use,r.strobe,r.out],[panel?'armour':'office',true,panel,!panel]);
      }
    }else{
      const row=result.records[visit].eyes.views.find(s=>s.label===label);
      eq([row.shown,row.age,row.index,row.clock,row.t,row.step,row.liveRGB],[tag,age,s.index,r.clock,r.t,r.game.steps,f.image.rgb]);
      eq([row.matches,row.liveTablet===true],[r.tabletState?null:true,r.tabletState]);
      assert(row.cut===0&&!row.black);
      eq([s.display.identical,f.frame],[row.matches,r.count+Number(!r.tabletState)]);
      if(r.tabletState)eq([s.frames.length,f.draws],[1,r.draws]);
      else eq(s.frames.map(x=>x.mask),[0,1,2,0]);
    }
    if(age===null){
      eq([r.phase,label,r.game.phase,r.torch.on],['night','step-'+r.game.steps,r.game.steps===18720?'hidden':'free',false]);
    }else if(!full){
      eq([r.phase,r.result.caughtBy,r.catch.steps,r.game.steps],['caught',p.who,age,p.contact]);
    }
    if(age!==null)eq(label,age?'end-'+age:'interrupted');
    const [data]=await unpack({label:tag,frames:[f]},name=>get(dir,name),h);
    eq([sha(data),[0,1].map(e=>gl(data,h,e))],[f.image.rgb,s.display.gl]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,left,right,alarm,step:s.step,t:r.t,age,clock:r.clock,index:s.index,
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
const record={game,tree,band,quality,report:sha(file),pictures};
const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');
add('record.json',serial);console.log('record.json',op,sha(serial));
if(op==='write'){
  const s=fs.statfsSync('.');
  assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((n,b)=>n+b.length+4096,4096));
  fs.mkdirSync(dest);
  for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
}
eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
