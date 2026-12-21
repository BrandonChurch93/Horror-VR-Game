// R529–530: one continuous Workshop visit, a control with the old
// instruction and a second visit with the flashlight on the left.
// node tools/lib/climate-plates.mjs BASELINE DEFAULT SWAP write|read DIR
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {sha,hash} from '../../tools/lib/listener-walk.mjs';
import {heading} from '../../tools/lib/second-xr-stills.mjs';
import {store} from '../../tools/lib/xr-board-plates.mjs';
import {evidence} from './climate-frames.mjs';
const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const eye=640,width=eye*2,height=3*(eye+60),quality=cfg.status.jpgQuality;
const panels=[
  ['Haze on Camera 4, the run past the mammoth and the Workshop reset in emulated VR',[
    ['default','alert',2041,34,'Camera 4   /   climate alarm',2,true],
    ['default','mammoth',2502,41.5,'Past the mammoth',1,false],
    ['default','reset-last',3375,56,'Left finger   /   holding Reset',1,false]
  ]],
  ['Old and new Workshop instructions and turning the dial with the left wrist in emulated VR',[
    ['baseline','away',3390,56.25,'Before   /   still says to hold Reset',2,true],
    ['default','away',3390,56.25,'Now   /   time to turn the dial',2,false],
    ['default','twist-12',3526,58.75,'Turning with the left wrist',2,false]
  ]],
  ['Right grip on the Workshop dial, green light and the return of Camera 4 in emulated VR',[
    ['swap','regrip',3450,57.25,'Right grip   /   no extra time earned',2,true],
    ['swap','release',3632,60.5,'Hand back   /   green light',1,false],
    ['swap','clear',3663,61,'Camera 4   /   haze cleared',2,false]
  ]]
];
// Per-eye crops, in original pixels: left x, right x, common y.
const crop=(k,id)=>k===1?[0,0,0]:id==='alert'?[136,68,208]:
  id==='clear'?[246,181,208]:[168,148,160];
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
    const n=1007+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm]] of images.entries()){
      const {v,px}=by[mode],r=v.log.find(s=>s.label===id),index=v.shots.findIndex(s=>s.label===id),s=v.shots[index];
      eq([s.step,r.game.steps,r.state.t,r.i,s.frames.length,v.query.xrlight],
        [step,step,t,s.index,1,mode==='swap'?'left':'right']);
      const dial=r.panel?.parts?.[1];
      if(id==='reset-last')eq([r.panel.pressed,r.state.faults[0].worked],[0,2.75]);
      if(id==='away')eq([r.panel.pressed,r.state.faults[0].worked,r.prompt.startsWith('Turn')],[-1,3,mode==='default']);
      if(id==='regrip')eq([dial.takes,dial.turned,r.panel.use,r.state.faults[0].worked],[2,0,false,3.25]);
      if(id==='twist-12')assert(dial.held&&Math.abs(dial.turned+45)<.0001);
      if(id==='alert'||id==='clear')eq([r.tabletWords.camera,!!r.tabletWords.noPicture],[4,id==='alert']);
      if(id==='release')eq(r.tell.tells.find(t=>t.code==='J3').set,'#30d060');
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
  const [a,b,c,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(a,b,c),op,dir);
}
