// R591. Nine unmasked game frames, no diagnostic redraw, exposure
// lift, crop or change of scale. Headings sit outside both eyes.
// node tools/lib/locker-pair-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,target} from './locker-pair-live.mjs';
import {eye as h} from './locker-dash-route.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {game,tree}=target;
const runs=Object.fromEntries(['wait','take'].map(name=>[name,load(prefix,name)]));
for(const [key,{v}] of Object.entries(runs)){
  const a=v.interruption;
  eq([a.t,a.step,a.result.caughtBy,a.result.jobsFixed],key==='wait'?[719.75,43186,null,3]:[575.75,34546,'statue',3]);
  eq([v.summary.game,v.summary.tree,v.eye,hz],[game,tree,h,60]);
}
const plates=[
  [1122,'The Statue in the doorway and dawn after a short locker pull in emulated VR',
    ['wait','step-34388','The Statue at the doorway','Sneaking to the locker',false],
    ['wait','step-34506','The pull stops short','199 mm  /  Still outside',false],
    ['wait','end-90','The guard survives','6 AM  /  All three repairs',false]],
  [1123,'Left glove opening the office locker and the view going black in emulated VR',
    ['take','step-34493','Gripping the locker door','Left hand',false],
    ['take','step-34506','The door reaches its stop','201 mm pull  /  200 mm travel',true],
    ['take','step-34544','Both eyes black during entry','0.03 s before contact',true]],
  [1124,'The Statue stand-in lunging during the locker entry in emulated VR',
    ['take','interrupted','First recorded catch frame','0.03 s after contact',true],
    ['take','end-18','The Statue lunges','0.30 s after contact',true],
    ['take','end-36','The Statue at arm’s length','0.60 s after contact',true]]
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
    const capture=runs[visit],{v,part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    eq([visit,f.step,f.clock,a.game.tablet,a.player.hidden,a.actors[0].id],[v.mode,step,a.clock,false,null,'statue']);
    const take=visit==='take',entry=take&&step>34515;
    eq([a.game.phase,a.pulses],[entry?'entering':'free',take&&step>=34506?7:6]);
    if(tag.startsWith('step-')){
      eq([a.phase,tag,a.game.torch,a.torch.on,a.game.pace,a.player.room],
        ['night','step-'+step,true,true,step<34484?'sneak':'still','office']);
      eq([a.actors[0].lit,a.veil.dark],[!entry,entry?1:0],key);
      if(step===34506||step===34493){
        eq([a.cur.code,a.cur.held,a.controls.left.buttons[1],a.near,a.cur.spent,Math.round(a.cur.d*1000)],
          ['H22',true,1,true,take&&step===34506,step===34493?0:take?200:199]);
        assert(a.prompt&&a.inside.length===2&&a.inside.every(q=>q.whole));
      }
      if(entry)eq(right,((v.interruption.step-step)/hz).toFixed(2)+' s before contact');
    }else if(take){
      const k=a.clock-v.log[2].clock-v.interruption.step;
      eq([tag,a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,step],
        [k===2?'interrupted':'end-'+k,'caught',0,'statue',false,k,34546]);
      eq(right,(k/hz).toFixed(2)+' s after contact');
    }else{
      eq([tag,a.phase,a.clockText,a.result.win,a.result.jobsFixed,a.closing],
        ['end-90','dawn','6:00 AM',true,3,'6 AM. The chain drops from the front doors.']);
    }
    assert(!img.mask&&img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
    eq(data.every(b=>b===0),a.veil.dark===1,key+' black');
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
