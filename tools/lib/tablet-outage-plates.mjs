// R527: generate status pictures from two complete matched stereo captures.
// node tools/lib/tablet-outage-plates.mjs OLD NEW write|read DIR
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha,hash} from '../../tools/lib/listener-walk.mjs';
import {heading} from '../../tools/lib/second-xr-stills.mjs';
import {store} from '../../tools/lib/xr-board-plates.mjs';
import {evidence} from './tablet-outage-eyes.mjs';
const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const eye=640,width=eye*2,height=3*(eye+60),quality=cfg.status.jpgQuality;
const panels=[
  ['Camera 4 going dark and the last moment of the recorder repair in emulated VR',[
    ['now','down',1592,26.5,'Camera 4   /   Sculpture court',2,false],
    ['now','row-46',1652,27.5,'The recorder goes down',2,true],
    ['now','last-32',2970,49.25,'Holding the button with the tablet up',1,true]
  ]],
  ['The Statue stand-in on Camera 4 before and after the fix and a switch to Camera 5 in emulated VR',[
    ['old','tick-32',2971,49.5,'Before   /   an old view of the Statue',8,true],
    ['now','tick-32',2971,49.5,'Now   /   the empty plinth',8,false],
    ['now','switch',3078,51.25,'Camera 5   /   Antiquities',2,false]
  ]]
];
const crop=k=>k===1?[0,0,0]:k===2?[136,68,208]:[305,268,247];
async function eyes(px,k,rect){
  if(k===1)return px;
  const layers=[];
  for(const i of [0,1]){
    const size=eye/k,x=i*eye;
    const rgb=await sharp(px,{raw:{width,height:eye,channels:3}})
      .extract({left:x+rect[i],top:rect[2],width:size,height:size})
      .resize(eye,eye,{kernel:'nearest'}).raw().toBuffer();
    layers.push({input:rgb,raw:{width:eye,height:eye,channels:3},top:0,left:x});
  }
  return sharp({create:{width,height:eye,channels:3,background:'#000'}}).composite(layers).removeAlpha().raw().toBuffer();
}
export async function plates(oldDir,newDir){
  sharp.cache(false);sharp.concurrency(1);
  const pair=await evidence(oldDir,newDir),{game,tree,previous}=pair.record;
  const visits=[pair.record.before.digest,pair.record.after.digest],seal=hash(pair.record),pictures=[],files=[];
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,images]] of panels.entries()){
    const n=1005+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm]] of images.entries()){
      const {v,px}=pair[mode],r=v.log.find(s=>s.label===id),index=v.shots.findIndex(s=>s.label===id),s=v.shots[index];
      eq([s.step,r.step,r.t,r.tablet,r.camera,!!r.noPicture,r.held],[step,step,t,true,id==='switch'?5:4,['row-46','last-32'].includes(id),false]);
      if(id==='last-32')eq([r.pressed,r.fault.worked],[0,7.75]);
      if(id==='tick-32')eq([r.fault.fixedAt,r.lines[1]],[49.5,'Nothing broken right now.']);
      const rect=crop(scale),source=sha(px[id]),pixels=await eyes(px[id],scale,rect);
      const right=(scale===1?'Both eyes':'Detail '+scale+'x')+'   /   '+t.toFixed(2)+' s';
      eq(pixels.length,width*eye*3);eq(source,s.frames[0].image.rgb);
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,id,source,index,packet:s.index,t,step,frame:0,scale,rect,left,right,alarm,sha:sha(pixels),y:i*(eye+60)+60,height:eye});
    }
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const jpeg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpeg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpeg.length,sha:sha(jpeg),rgb,master:sha(master)});
    files.push([name,jpeg]);
  }
  return {record:{game,tree,previous,quality,visits,seal,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [a,b,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(a,b),op,dir);
}
