// R604. Label complete, native eye pairs outside the picture. Select
// the actual display, not a test with a foreground object switched off.
// node tools/lib/trolley-turn-stills.mjs STRAIGHT TURNED TRIAL write|read OUTPUT
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {joined as game,tree} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking,packets} from './trolley-pass-check.mjs';
import {saved} from './trolley-turn-live.mjs';
import {angle} from './trolley-look.mjs';
import {load} from './trolley-pass-live.mjs';
import {pictures as inspect} from './trolley-pass-eyes.mjs';
import {eye as h} from './court-crate.mjs';

const eq=assert.deepStrictEqual,width=2*h,band=60,channels=3,rh=h+band;
const [front,look,slot,op,folder,...extra]=process.argv.slice(2);
eq(extra,[]);assert(['write','read'].includes(op));
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
// Each comparison uses three player views on the same rule tick.
// No crops, exposure change, layers switched off or substitute poses.
const at=(n,title,k,t)=>[n,title,
  ['front',k,'Game   /   Looking forward',t],
  ['look',k,'Game   /   Looking 90 degrees left',t],
  ['slot',k,'Side opening trial   /   Same left turn',t]];
const plates=[
  at(1170,'Closest pass under the trolley looking ahead then left in the game and trial in emulated VR',5131,'85.5 s'),
  at(1171,'Lamplighter stand-in beside the trolley in the game and side opening trial in emulated VR',5146,'85.75 s'),
  at(1172,'Lamplighter stand-in moving toward the front of the trolley in emulated VR',5178,'86.25 s'),
  [1173,'Turning back to the front grip under the trolley in the side opening trial in emulated VR',
    ['slot',5223,'Side opening trial   /   45 degrees left','87 s'],
    ['slot',5238,'Turning back   /   23.3 degrees left','87.25 s'],
    ['slot',5298,'Facing forward   /   Exit grip','88.25 s']]
];
const dest=resolve(folder);
for(const d of [front,look,slot,dest]){
  eq(dirname(resolve(d)),resolve('out/work'));
  eq(fs.realpathSync(dirname(resolve(d))),resolve('out/work'));
}
if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
sharp.cache(false);sharp.concurrency(1);
const visits={};
for(const [mode,dir] of Object.entries({front,look,slot})){
  const item=mode==='front'?load(dir,'pass'):saved(dir),{v,plan:p}=item;
  tracking(v,p);rawGrips(v,p);packets(v,p);
  const {views,summary}=await inspect(v,p,dir);
  eq([v.summary.game,v.summary.tree,v.eye],[game,tree,h]);
  assert(!v.interruption&&v.final.player.hidden==='H9');
  eq([v.mode,v.beats.length,v.log.length,v.query.seed,v.stop],
    [mode==='front'?'pass':'turn',401,mode==='front'?150:326,20,null]);
  if(mode==='slot'){
    eq([v.summary.control,v.commands,v.beats,v.final],[visits.look.v.summary.manifest,
      visits.look.v.commands,visits.look.v.beats,visits.look.v.final]);
    assert(v.summary.manifest!==v.summary.control);
  }else if(mode==='look')eq([v.summary,v.beats,v.final],[visits.front.v.summary,visits.front.v.beats,visits.front.v.final]);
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
    eq([a.t,a.phase,a.game.phase,a.torch.on,a.player.hidden,a.actors[1].mode,a.veil.cut,a.pulses],
      [parseFloat(right),'night','hidden',false,'H9','patrol',0,1]);
    eq([shown.matches,shown.black,tag,f.part,a.prompt,a.cur.held],
      [true,false,name,undefined,'Left grip on the edge: get out',false]);
    const front=visits.front.v.log.find(r=>r.game.steps===step);
    if(front)eq([front.player,front.raw,front.cur,front.edge,front.figures,front.actors],
      [a.player,a.raw,a.cur,a.edge,a.figures,a.actors]);
    const yaw=(a.head.yaw-a.hide.look)*Math.PI/180;
    const degrees=visit==='front'?0:angle(step);
    assert(Math.abs(Math.atan2(Math.sin(yaw),Math.cos(yaw))*180/Math.PI-degrees)<2e-5);
    eq(degrees,n===1173?[45,70/3,0][blocks.length]:visit==='front'?0:90);
    eq(a.hide.side?.wall??null,visit==='slot'?'left':null);
    if(visit==='slot'){
      const match=visits.look.v.log[f.index];
      eq([a.head,a.controls,a.board,a.game,a.cur,a.lines],[match.head,match.controls,match.board,match.game,match.cur,match.lines]);
      if(!degrees)eq(img.image.rgb,visits.look.views.find(v=>v.label===name).liveRGB);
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
