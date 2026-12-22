// R590. Nine unmasked game frames, no diagnostic redraw, exposure
// lift, crop or change of scale. Headings sit outside both eyes.
// node tools/lib/locker-dash-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,target} from './locker-dash-live.mjs';
import {eye as h} from './locker-dash-route.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const stop=[571.25,34276];
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {game,tree}=target;
const capture=load(prefix,'dash'),v=capture.v;
eq([v.interruption.t,v.interruption.step,v.interruption.result.caughtBy,v.interruption.result.jobsFixed],
  [...stop,'listener',3]);
eq([v.summary.game,v.summary.tree,v.eye,hz],[game,tree,h,60]);
const plates=[
  [1119,'Turning toward the office locker as the Listener starts hunting in emulated VR',
    ['dash','step-34201','The Listener starts hunting','1.25 s before contact',false],
    ['dash','step-34232','Halfway across the office','0.73 s before contact',false],
    ['dash','step-34251','Locker prompt, still too far','0.42 s before contact',false]],
  [1120,'The office locker prompt and left glove just before the catch in emulated VR',
    ['dash','step-34261','Looking down at the locker','0.25 s before contact',false],
    ['dash','step-34268','Last running step','0.13 s before contact',false],
    ['dash','step-34275','Left hand at the grip','0.02 s before contact',false]],
  [1121,'The Listener stand-in coming into view after contact in emulated VR',
    ['dash','end-6','The Listener in both eyes','0.10 s after contact',true],
    ['dash','end-18','The lunge','0.30 s after contact',true],
    ['dash','end-36','Head cut by the frame','0.60 s after contact',true]]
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
    const {part}=capture,key=visit+':'+tag;
    assert(!selected.has(key));selected.add(key);
    const f=v.shots.find(s=>s.label===tag);assert(f,key);
    const a=v.log[f.index],img=f.frames[0],step=a.game.steps;
    eq([visit,f.step,f.clock,a.game.tablet,a.veil.dark,a.game.phase,a.player.hidden,a.pulses],
       [v.mode,step,a.clock,false,0,'free',null,6],tag);
    eq([a.player.room,a.torch.on,a.actors[2].id,a.actors[2].mode],['office',true,'listener','hunt']);
    if(tag.startsWith('step-')){
      eq([a.phase,tag,a.game.torch,a.game.pace,a.actors[0].lit],
        ['night','step-'+step,true,step<=34268?'run':'still',true]);
      const remaining=v.interruption.step-step;
      eq(v.interruption.clock-f.clock,remaining);assert(remaining>0);
      eq(right,(remaining/hz).toFixed(2)+' s before contact');
      eq([a.near,!!a.prompt,a.controls.left.buttons[1],a.cur?.code],
        [step>=34267,step>=34250,0,step>=34251?'H22':undefined]);
      if(a.prompt)assert(a.inside.length===2&&a.inside.every(q=>q.whole));
    }else{
      const k=Number(tag.slice(4));
      eq([tag,a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,step,f.clock-v.interruption.clock],
        ['end-'+k,'caught',2,'listener',false,k,stop[1],k]);
      eq(right,(k/hz).toFixed(2)+' s after contact');
    }
    assert(!img.mask&&img.image.webp);
    const b=part(tag+'.webp');
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    eq([gl(data,h,0),gl(data,h,1)],img.gl);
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
