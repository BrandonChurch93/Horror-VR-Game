// R617 and R618. Full, unmodified first render of each eye. The actor-
// omitted and restored pairs are controls, never substituted into the sheet.
// node tools/lib/staff-stills.mjs CATCH STAFF_PREFIX write|read DIRECTORY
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
import {plan,code,hook} from './staff-walk.mjs';
const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [catchDir,prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1205,'Lamplighter stand-in entering both eyes after the trolley catch in emulated VR',
    ['trolley','interrupted','Caught from behind','At contact',true],
    ['trolley','end-8','First glimpse at the edge','+133 ms',true],
    ['trolley','end-12','Looking the same way','+200 ms',true]],
  [1206,'Staff room jar and trial mugs held in either glove in emulated VR',
    ['old-left','held','In game   /   One jar','Left grip'],
    ['new-left','held','Trial   /   Four mugs','Left grip'],
    ['new-right','held','Trial   /   Four mugs','Right grip']],
  [1207,'Throwing the trial mugs at the Staff room vending machine in emulated VR',
    ['new-right','early','Trial   /   Right-hand throw','In flight'],
    ['new-right','blocked','Mugs cut into the cabinet','First stop',true],
    ['new-right','floor','Some pieces land inside it','Floor impact',true]]
];
eq([h,hz],[640,60]);
const dest=resolve(folder),visits={},work=resolve('out/work');
eq(dirname(dest),work);
function get(dir,file){
  const path=join(dir,file);
  eq(dirname(resolve(path)),resolve(dir));eq(fs.realpathSync(path),resolve(path));
  assert(fs.lstatSync(path).isFile());return fs.readFileSync(path);
}
for(const key of ['trolley','old-left','new-left','new-right']){
  const dir=key==='trolley'?catchDir:prefix+'-'+key;
  eq(dirname(resolve(dir)),work);
  const raw=get(dir,'visit.json.gz'),v=JSON.parse(gunzipSync(raw,{maxOutputLength:32e6}));
  eq([v.errors,v.failed,v.blocked,v.stop,v.first.player.room,v.script],[[],[],[],null,'office',v.summary.js]);
  if(!key.startsWith('new-'))eq([v.summary.game,v.summary.manifest],[installed,manifest]);
  if(key==='trolley'){
    eq([v.mode,v.eye,v.first.seed,v.beats.length,v.program],
      ['late-retry',640,20,336,'06f3ed8befe3b984b5541d63aed07986705a81cbbbb8000760430ec55b1671f3']);
  }else{
    const hand=key.split('-')[1];
    eq([v.config,v.first.seed,v.program,v.hook,v.ticks.length],[plan(hand,basename(dir)),425,sha(code),sha(hook),81]);
    eq(v.events.map(q=>[q.step,q.rule.what,q.loud.r]),[[1171,'N10',12]]);
    if(key.startsWith('new-'))assert(v.summary.game!==installed);
  }
  visits[key]={dir,v,visit:sha(raw)};
}
eq(visits['new-left'].v.summary,visits['new-right'].v.summary);
const {game,tree}=visits['new-left'].v.summary;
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
    const a=visit==='trolley'?v.log[f.index]:v.visits[0].log.find(r=>r.label===tag);
    eq([a.draws.omit,a.views,img.mask,sha(data)],[false,2,false,img.image.rgb]);
    if(visit==='trolley'){
      const age=tag==='interrupted'?0:Number(tag.slice(4));
      eq([a.t,a.phase,a.game.phase,a.catch.steps,a.result.caughtBy,a.veil.cut,a.clock-v.interruption.clock],
         [83.75,'caught','hidden',age,'lamp',0,age]);
      eq([a.game.steps,f.display.identical,f.display.gl,f.frames.map(k=>k.mask),a.count+1],
         [5026,true,img.gl,[false,true,false],img.frame]);
      eq(f.head.map(runs=>runs.reduce((k,[,n])=>k+n,0)),age===8?[7435,2824]:age===12?[16091,16064]:[0,0]);
      eq(data.equals(frames[1]),age===0);assert(data.equals(frames[2]));
      if(age)eq(right,'+'+Math.round(age*1000/hz)+' ms');
    }else{
      const [step,holding,air]=({held:[1127,9,false],early:[1132,-1,true],blocked:[1147,-1,true],floor:[1166,-1,false]})[tag];
      eq([a.room,a.frame,a.step,a.holding,a.air,a.drawn,frames.length],['staff',img.frame,step,holding,air,
        tag==='floor'?'broken':tag==='held'?'in the hand':'where it landed',1]);
      const obj=a.pad.visual[tag==='floor'?'broken':'whole'];
      eq([obj.shown,obj.kind],[true,(visit.startsWith('new-')?'mugs':'shatter')+(tag==='floor'?'_broken':'')]);
    }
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
