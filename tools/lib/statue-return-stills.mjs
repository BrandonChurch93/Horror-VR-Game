// R585. Only the ordinary player views, both eyes intact and at normal
// exposure. Compare the same simulation instants on either side of the change.
// node tools/lib/statue-return-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,baseline} from './statue-return-live.mjs';
import {before,tail} from './statue-return-check.mjs';
import {schedule} from './sentry-exit-check.mjs';
import {hz} from './listener-walk.mjs';
import {eye as h} from './return-xr-route.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const game='56f06c8e38633a698564ca41e527f3b6e8b6d6dc',tree='6ca0c8e9e959bb674f1bdc925e681e35252c1800';
const current=load(prefix+'-rush','rush',{game,tree}),old=current.old;
const {v:original}=schedule(old.v,old.plan),{v,plan}=current;
const state=before(v,plan,original,['rush','wait'].map(k=>baseline(k).v.log[0]));
const poses=tail(v,original,state);
eq([poses.changed,poses.impact,poses.cue],[[6,18,36],50,.82]);
eq([v.interruption.step,v.interruption.t,v.interruption.result.caughtBy],[32731,545.5,'statue']);
const visits={before:{...old,v:original,part:old.get},now:current};
const plates=[
  [1104,'Last stride and the Statue stand-in at the first flash before and now in emulated VR',
    ['now','step-32730','Last running step','Before contact',false],
    ['before','end-6','Before: the first flash','0.10 s after contact',true],
    ['now','end-6','Now: the same flash','0.10 s after contact',false]],
  [1105,'Statue stand-in during the flicker and as the light comes back in emulated VR',
    ['before','end-18','Before: flashlight off','0.30 s after contact',true],
    ['now','end-18','Now: flashlight off','0.30 s after contact',false],
    ['now','end-24','The light comes back','0.40 s after contact',false]],
  [1106,'Statue stand-in closing in through the dark and reaching the guard in emulated VR',
    ['before','end-36','Before: in the dark','0.60 s after contact',true],
    ['now','end-36','Now: in the dark','0.60 s after contact',false],
    ['now','end-50','The Statue reaches the guard','0.83 s after contact',false]]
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
    if(tag==='step-32730'){
      eq([a.phase,a.game.pace,v.interruption.step-step,a.actors[0].mode,a.torch.on],['night','run',1,'chase',false]);
    }else{
      const k=Number(tag.slice(4));
      eq([a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,a.torch.on,step,f.clock-v.interruption.clock],
        ['caught',0,'statue',false,k,[6,24,50].includes(k),32731,k]);
      eq(right,(k/hz).toFixed(2)+' s after contact');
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
