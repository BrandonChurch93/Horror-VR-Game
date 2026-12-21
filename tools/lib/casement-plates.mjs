// R531–532: one night played with the same start in three ways.
// node tools/lib/casement-plates.mjs BASELINE DEFAULT SWAP DASH write|read DIR
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha,hash} from '../../tools/lib/listener-walk.mjs';
import {heading} from '../../tools/lib/second-xr-stills.mjs';
import {store} from '../../tools/lib/xr-board-plates.mjs';
import {evidence} from './casement-frames.mjs';
const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const eye=640,width=eye*2,height=3*(eye+60),quality=cfg.status.jpgQuality;
const panels=[
  ['Window alert on Camera 6 and the Listener stand-in catching a sprint in emulated VR',[
    ['dash','alert',3286,54.75,'Camera 6   /   window alert',2,true],
    ['dash','partition',3838,63.75,'Running into Paintings',1,false],
    ['dash','face',3856,64.25,'Listener stand-in   /   0.45 s into catch',1,true]
  ]],
  ['Walking to the window and the old and new latch instructions in emulated VR',[
    ['default','pull-12',4695,78,'After the walk   /   pulling it shut',1,false],
    ['baseline','level',4770,79.25,'Before   /   still says to pull',2,true],
    ['default','level',4770,79.25,'Now   /   turn the latch',2,false]
  ]],
  ['Looking up at the gallery latch and turning it with the left glove in emulated VR',[
    ['default','up',4763,79.25,'Looking up 25 degrees   /   words cut off',1,true],
    ['default','regrip',4830,80.25,'Level   /   no credit for a still regrip',1,false],
    ['default','twist-6',4876,81.25,'Left wrist   /   halfway round',1,false]
  ]],
  ['Right glove on the latch, green light and a clear Camera 6 in emulated VR',[
    ['swap','twist-6',4876,81.25,'Right wrist   /   halfway round',1,false],
    ['swap','off',4967,82.75,'Hand back   /   window fixed',1,false],
    ['swap','clear',4998,83.25,'Camera 6   /   no repairs left',2,false]
  ]]
];
// Per-eye crops, in original pixels: left x, right x, common y.
const crop=(k,id)=>k===1?[0,0,0]:id==='alert'?[136,68,208]:
  id==='clear'?[246,181,208]:[12,0,216];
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
export async function plates(...paths){
  sharp.cache(false);sharp.concurrency(1);
  const {by,report}=await evidence(...paths),{game,tree,previous}=report;
  const visits=report.visits.map(r=>r.digest),seal=hash(report),pictures=[],files=[];
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,images]] of panels.entries()){
    const n=1010+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm]] of images.entries()){
      const {v,px}=by[mode],r=v.log.find(s=>s.label===id),index=v.shots.findIndex(s=>s.label===id),s=v.shots[index];
      eq([s.step,r.game.steps,r.state.t,r.i,s.frames.length,v.query.xrlight],
        [step,step,t,s.index,1,mode==='swap'?'left':'right']);
      const latch=r.panel?.parts?.[1];
      if(id==='pull-12')assert(r.panel.parts[0].held&&r.panel.use);
      if(id==='level')eq([r.panel.turn,r.state.faults[0].worked,r.prompt.startsWith('Turn')],[1,2,mode==='default']);
      if(id==='up')eq(r.inside.map(b=>b.whole),[false,false]);
      if(id==='regrip')eq([latch.takes,latch.turned,r.panel.use,r.state.faults[0].worked],[2,0,false,2.25]);
      if(id==='twist-6')assert(latch.held&&Math.abs(latch.turned+37.5)<.0001);
      if(id==='alert'||id==='clear')eq([r.tabletWords.camera,r.tabletWords.jobs.length],[6,Number(id==='alert')]);
      if(id==='off')eq(r.tell.tells.find(t=>t.code==='J8').set,'#30d060');
      if(id==='face')eq([r.catch.steps,r.state.caught.who,r.state.caught.since],[27,'listener',.45]);
      if(id==='partition')eq(r.game.pace,'run');
      const rect=crop(scale,id),source=sha(px[id]),pixels=await eyes(px[id],scale,rect);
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
  const [a,b,c,d,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(a,b,c,d),op,dir);
}
