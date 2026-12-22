// R586. Only the ordinary player views, both eyes intact and at normal
// exposure. Compare the same simulation instants on either side of the change.
// node tools/lib/statue-stride-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load} from './statue-stride-live.mjs';
import {baseline} from './statue-return-live.mjs';
import {before,tail} from './statue-stride-check.mjs';
import {hz} from './listener-walk.mjs';
import {eye as h} from './return-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const game='faadefd76f702defd7490e94d78a4597e0e08298',tree='1cc49ae25b6097446038d932c7a670598897c3b9';
const current=load(prefix+'-rush','rush',{game,tree}),old=current.old;
const original=old.v,{v,plan}=current;
const state=before(v,plan,original,['rush','wait'].map(k=>baseline(k).v.log[0]));
const poses=tail(v,original,state);
eq([poses.equal,poses.impact,poses.cue],[[0,3,6,12,15,18,24,32,36,42,50,72,84,85,120,180,240],50,.82]);
assert(state.changes.includes(32730));
eq([v.interruption.step,v.interruption.t,v.interruption.result.caughtBy],[32731,545.5,'statue']);
const visits={before:{...old,v:original,part:old.get},now:current};
const plates=[
  [1107,'Statue stand-in on the final running step before and now in emulated VR',
    ['before','step-32730','Before: the last stride','Flashlight off',true],
    ['now','step-32730','Now: the same stride','Flashlight off',false],
    ['now','interrupted','Caught on the next step','Flashlight on',false]],
  [1108,'Running toward the Statue stand-in in the dark in the Armour hall in emulated VR',
    ['now','step-32701','Running past the armour','0.50 s before contact',false],
    ['now','step-32716','Looking up','0.25 s before contact',false],
    ['now','step-32726','Closing the gap','0.08 s before contact',false]],
  [1109,'Statue stand-in in the first flash, the dark and at full reach in emulated VR',
    ['now','end-3','The first flash','0.05 s after contact',false],
    ['now','end-12','The light cuts out','0.20 s after contact',false],
    ['now','end-50','Full reach','0.83 s after contact',false]]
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
    const {v,part}=visits[visit],key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    eq([f.step,f.clock,a.game.torch,a.game.tablet,a.veil.dark,a.game.phase,a.player.room,a.player.hidden,a.pulses],
       [step,a.clock,false,false,0,'free','armour',null,6],tag);
    if(tag.startsWith('step-')){
      eq([a.phase,a.game.pace,tag,a.actors[0].mode,a.torch.on],['night','run','step-'+step,'chase',false]);
      const remaining=v.interruption.step-step;
      eq(v.interruption.clock-f.clock,remaining);assert(remaining>0);
      eq(right,remaining===1?'Flashlight off':(remaining/hz).toFixed(2)+' s before contact');
    }else{
      const k=tag==='interrupted'?0:Number(tag.slice(4));
      eq([a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,a.torch.on,step,f.clock-v.interruption.clock],
        ['caught',0,'statue',false,k,k!==12,32731,k]);
      eq(right,k?(k/hz).toFixed(2)+' s after contact':'Flashlight on');
    }
    assert(!img.mask&&img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    used.push({visit,tag,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
      original:img.image.raw,record:visits[visit].visit,y:blocks.length*rh+band});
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
