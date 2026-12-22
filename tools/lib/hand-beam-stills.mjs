// R587. Nine unmasked game frames, no diagnostic redraw, exposure
// lift, crop or change of scale. Headings sit outside both eyes.
// node tools/lib/hand-beam-stills.mjs PREFIX write|read FOLDER
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,target} from './hand-beam-live.mjs';
import {eye as h,stop} from './hand-beam-route.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,width=2*h,band=60,channels=3,rh=h+band;
const [prefix,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const {game,tree}=target;
const visits={away:load(prefix,'away'),follow:load(prefix,'follow')};
for(const [key,{v}] of Object.entries(visits)){
  const q=v.interruption;
  eq([q.t,q.step,q.result.caughtBy,q.result.jobsFixed],[...stop[key],'statue',2]);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
}
const at=(key,k)=>visits[key].v.log.find(s=>s.game.steps===k);
const A=at('away',32790),B=at('follow',32790);
for(const key of ['game','head','figures','actors','rig','player'])eq(A[key],B[key]);
eq(A.torch.pos,B.torch.pos);assert.notDeepEqual(A.torch.aim,B.torch.aim);
eq([A.torch.on,B.torch.on],[true,true]);
eq(['away','follow'].map(k=>visits[k].v.beats[32790/15].recorder.lit),[false,true]);
eq(hz,60);
const plates=[
  [1110,'Running toward the Statue stand-in with the flashlight on in emulated VR',
    ['follow','step-32671','Armour hall','Flashlight on',false],
    ['away','step-32730','Looking up at the Statue','Still in the beam',false],
    ['follow','step-32760','Running closer','Wrist turns right',false]],
  [1111,'Two flashlight angles on the same stride and the Armour hall catch in emulated VR',
    ['away','step-32790','A   Light ahead','Beam misses',true],
    ['follow','step-32790','B   Light aimed back','Same stride',false],
    ['away','end-50','A   Caught in the hall','0.83 s after contact',true]],
  [1112,'Running into the Sculpture court and the later Statue catch in emulated VR',
    ['follow','step-32992','B   Into the Sculpture court','Flashlight off',false],
    ['follow','step-33105','B   Turning toward the office','Last step before contact',false],
    ['follow','end-50','B   Caught in the court','0.83 s after contact',true]]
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
    const court=step>=32992;
    eq([f.step,f.clock,a.game.tablet,a.veil.dark,a.game.phase,a.player.room,a.player.hidden,a.pulses],
       [step,a.clock,false,0,'free',court?'sculpture':'armour',null,6],tag);
    if(tag.startsWith('step-')){
      eq([a.phase,tag,a.torch.on,a.game.torch,a.game.pace],
         ['night','step-'+step,!court,!court,step===33105?'still':'run']);
      const remaining=v.interruption.step-step;
      eq(v.interruption.clock-f.clock,remaining);assert(remaining>0);
      if(step===33105)eq(remaining,1);
      if(!court)eq(a.actors[0].lit,true);
    }else{
      const k=50;
      eq([tag,a.phase,a.catch.who,a.caught.who,a.caught.black,a.catch.steps,a.torch.on,step,f.clock-v.interruption.clock],
        ['end-50','caught',0,'statue',false,k,true,stop[visit][1],k]);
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
