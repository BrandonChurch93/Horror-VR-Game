// R583. Each row is the actual first picture, both unscaled eyes.
// The controls without words, a glove or a creature never go on a sheet.
// node tools/lib/locker-cue-stills.mjs R582_PREFIX R583_PREFIX write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {readFrame} from './locker-cue-pixels.mjs';
import {baseline,load,target} from './locker-cue-live.mjs';
import {schedule,unchanged} from './locker-cue-check.mjs';
import {door,ending} from './vigil-xr-locker.mjs';
import {watch} from './vigil-xr-check.mjs';
import {packets,sameNight} from './vigil-xr-trace.mjs';
import {eye as h} from './vigil-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [before,after,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const prior=before+'-locker',dir=after+'-locker';
const base=baseline(prior,'locker'),next=load(dir,'locker');
const {v}=schedule(next.v,next.plan);
const report=unchanged(v,next.plan,base);
eq(report.moved,[36782,36792,36802,36812]);
const visits={before:base,now:{...next,v}};
const {game,tree}=target;
for(const {v,plan} of Object.values(visits)){
  for(const check of [packets,sameNight,door,watch,ending])check(v,plan);
}
const plates=[
  [1098,'Office locker instruction halfway through the turn before and now in emulated VR',
    ['before',1083,'Before: halfway through the turn','At the right edge',true],
    ['now',1083,'Now: the same view','Both eyes',false],
    ['now',1084,'Turning another 15 degrees','Both eyes',false]],
  [1099,'Office locker instruction at the end of the turn and a step closer in emulated VR',
    ['before',1086,'Before: facing the lockers','At the right edge',true],
    ['now',1086,'Now: facing the lockers','Both eyes',false],
    ['now',1087,'Moving closer','Half a metre forward',false]],
  [1100,'Missing the grip, opening the locker and looking out in emulated VR',
    ['now',1096,'First squeeze misses the handle','141 mm away',true],
    ['now',1104,'Left hand pulling the door','100 mm pull',false],
    ['now',1122,'Looking out through the slat','Inside the locker',false]]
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
  for(const [visit,i,left,right,alarm] of rows){
    const q=visits[visit],old=visit==='before',{v,plan}=q;
    const tag='step-'+plan.timeline[i].k,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag),a=v.log[i],img=f.frames[0];
    eq([f.index,f.step,f.clock],[i,a.game.steps,a.clock]);
    eq([a.phase,a.game.torch,a.game.tablet,a.veil.dark,a.player.room,a.cur.code,a.alerts.map(j=>j.fixedAt)],
      ['night',false,false,0,'office','H22',[222.75,343.5,602.5]],tag);
    if(n<1100){
      eq([a.game.phase,a.cur.mode,a.inside.map(e=>e.whole)],['free','in',[!old,!old]]);
      if(i===1084)eq(Math.round(a.fit.body.look-v.log[i-1].fit.body.look),15);
      if(i===1087)eq(Math.round(1000*(a.fit.body.hz-v.log[i-1].fit.body.hz)),500);
    }else if(i===1122){
      eq([a.game.phase,a.player.hidden,a.cur.mode,a.hide.on,a.pulses],['hidden','H22','out',true,7]);
    }else{
      eq([a.cur.mode,a.cur.held,a.cur.spent,a.pulses,a.controls.left.buttons[1]],['in',i===1104,false,6,1]);
      const distance=i===1096?Math.hypot(...a.hand.map((x,j)=>x-a.cur.rest[j])):a.cur.rest[2]-a.hand[2];
      eq(Math.round(1000*distance),parseInt(right));
    }
    assert(!img.mask&&img.image.webp);
    const b=readFrame(old?prior:dir,prior,v,tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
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
