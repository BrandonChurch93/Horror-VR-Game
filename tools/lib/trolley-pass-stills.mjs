// R603. Label complete, native eye pairs outside the picture. Select
// the actual display, not a test with a foreground object switched off.
// node tools/lib/trolley-pass-stills.mjs PASS_DIR CAUGHT_DIR write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking,packets} from './trolley-pass-check.mjs';
import {load} from './trolley-pass-live.mjs';
import {pictures as inspect} from './trolley-pass-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [patrol,caught,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const plates=[
  [1166,'Walking to the trolley and taking the edge with the left glove in emulated VR',
    ['pass',4544,'Service corridor   /   Flashlight off','75.5 s'],
    ['pass',4718,'At the trolley   /   Still standing','78.5 s'],
    ['pass',4792,'Kneel and squeeze the left grip','79.75 s']],
  [1167,'Lamplighter stand-in passing the trolley after the earlier walk in emulated VR',
    ['pass',5131,'Closest pass   /   0.913 m from cover','85.5 s'],
    ['pass',5178,'Looking out from under the trolley','86.25 s'],
    ['pass',5238,'The patrol moves down the corridor','87.25 s']],
  [1168,'The late entry and the Lamplighter catch under the trolley in emulated VR',
    ['caught',4838,'Late walk   /   Patrol ahead','80.5 s'],
    ['caught',4966,'Spotted during the cut to black','82.75 s',true],
    ['caught','interrupted','Caught under the trolley','83.75 s',true]],
  [1169,'Lamplighter stand-in lunging and the night report in emulated VR',
    ['caught','end-12','Lamplighter   /   First clear sample','0.20 s later',true],
    ['caught','end-36','Lamplighter   /   Lunge','0.60 s later',true],
    ['caught','end-240','Back on the title screen','4 s later']]
];
const dest=resolve(folder);
for(const d of [patrol,caught,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
for(const [mode,dir] of [['pass',patrol],['caught',caught]]){
  const item=load(dir,mode),{v,plan:p}=item;
  tracking(v,p);rawGrips(v,p);packets(v,p);
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  visits[mode]={...item,dir,views};
  console.log('Images checked',mode,summary.records,summary.surfaces);
}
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
  for(const [visit,step,left,right,alarm=false] of rows){
    const name=typeof step==='number'?'step-'+step:step;
    const q=visits[visit],shown=q.views.find(s=>s.label===name);
    assert(shown,visit+' '+name);
    const tag=shown.shown,f=q.v.shots.find(s=>s.label===tag);
    const a=q.v.log[f.index],img=f.frames[0];
    eq([f.step,f.clock,shown.clock,img.frame],[a.game.steps,a.clock,a.clock,a.count+Number(name===tag)]);
    eq([img.image.rgb,img.mask,a.draws.omit,a.tabletState,a.views],[shown.liveRGB,false,false,false,2]);
    if(name.startsWith('end-')){
      const k=Number(name.slice(4));
      eq(k,Math.round(parseFloat(right)*60));eq(a.clock,q.v.interruption.clock+k);
      eq([a.phase,a.catch?.steps],[k<180?'caught':'title',k<180?k:undefined]);
      if(k===12){
        const approach=q.views.filter(s=>s.phase==='caught'&&s.age<=12);
        eq(approach.map(s=>[s.age,s.matches,s.both,s.heads]),
          [0,1,3,6,12].map(age=>[age,true,age===12,age===12]));
      }
    }else{
      eq(a.t,parseFloat(right));
      eq(a.phase,name==='interrupted'?'caught':'night');
      if(a.phase==='night')eq(a.torch.on,false);
    }
    if(visit==='pass'&&step===4792)eq([a.cur.code,a.cur.held,a.pulses,a.player.room],['H9',true,1,'corridor']);
    if(visit==='pass'&&step>=5131)eq([a.player.hidden,a.actors[1].mode,a.veil.cut],['H9','patrol',0]);
    if(step===4966)eq([shown.black,a.actors[1].mode,a.game.phase],[true,'chase','entering']);
    if(step===4838)eq([a.veil.cut,a.game.phase,shown.both,shown.heads],[0,'free',true,true]);
    if(name==='interrupted'){
      // The public report names the creature. The original rule callback
      // also records what the guard was doing when it made contact.
      const hit=q.v.beats.at(-1);
      eq([a.catch.steps,a.result.caughtBy,hit.caught,hit.witness.t,hit.witness.hidden],
         [0,'lamp','hidden',a.t,8]);
    }
    assert(img.image.webp);
    const b=fs.readFileSync(join(q.dir,tag+'.webp'));
    eq(sha(b),img.image.webp);
    const {data,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[width,h,channels,img.image.rgb]);
    const key=visit+':'+tag;assert(!unique.has(key));unique.add(key);
    used.push({visit,tag,requested:name,left,right,alarm,step:f.step,t:a.t,source:sha(b),rgb:sha(data),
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
