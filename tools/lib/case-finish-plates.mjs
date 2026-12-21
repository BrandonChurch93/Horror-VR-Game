// R504. Left and right eye in order at 2x. Captions outside the views.
// node tools/lib/case-finish-plates.mjs SNEAK EARLY FULL write|read DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {review} from './case-finish-pair.mjs';
import {signal} from './case-finish-signal.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
// Each row gives the visit, body step, caption and the expected lens in
// both eyes. Only the first pair of pixels belongs to the moving game.
export const layout=[
 ['Antiquities key at the same angle after an early release and a full turn in emulated VR',[
  ['early',7111,'Before release','Key at 72°  /  0.3 s left','red'],
  ['early',7141,'Let go early','Key at 90°  /  still red','red'],
  ['full',7141,'Held through the turn','Key at 90°  /  green','green']
 ]],
 ['Taking the key again, holding still and turning the wrist to finish in emulated VR',[
  ['early',7261,'Grip the key again','0.3 s left','red'],
  ['early',7306,'Hold still for 0.75 s','Still 0.3 s left','dim'],
  ['early',7321,'Turn the wrist 14°','Repair complete','green']
 ]],
 ['Repair words across the camera tablet and the clear view after locking the case in emulated VR',[
  ['early',7203,'Early release','Prompt over tablet','red'],
  ['full',7203,'Full turn','No repairs listed','green'],
  ['early',7398,'After the extra turn','No repairs listed','green']
 ]]
];

export async function plates(prior,first,second){
  sharp.concurrency(1);sharp.cache(false);
  const {runs,pair}=await review(prior,first,second),evidence=signal(runs);
  const visits=runs.map(({info:{mode,visit,observations,motion,commands}})=>({mode,visit,observations,motion,commands}));
  eq(visits.map(v=>v.mode),['early','full']);
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const pictures=[],files=[],region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=961+index,used=[],stack=[];
    for(const [i,[mode,step,left,note,colour]] of rows.entries()){
      const j=visits.findIndex(v=>v.mode===mode),{v,pixels}=runs[j];
      const idx=v.shots.findIndex(s=>s.step===step);assert(idx>=0);
      const s=v.shots[idx],r=v.log[s.index],d=v.displays[s.index],id=s.label;
      const {k,colour:seen}=evidence.lenses[j].rows[idx];
      eq([v.eye,id,d.aligned,d.eyes,s.frames.length,k,seen],
        [320,'step-'+step,true,s.frames[0].gl,d.samePNG?1:2,step,colour]);
      const [door,key]=r.job.parts,{worked,fixedAt}=r.faults[0],alarm=colour!=='green';
      eq([r.game.phase,r.player.room,r.game.pace,door.value,door.held,r.views,r.veil.cut],
        ['free','antiq','still',0,false,2,0]);
      eq([worked,fixedAt,!!r.prompt],[alarm?2.75:3,alarm?-1:mode==='early'?122:118.75,alarm]);
      if(alarm)assert(r.prompt.endsWith('(0.3 s)'));
      eq([key.value,key.held],[step===7111?72:90,[7111,7261,7306].includes(step)]);
      if(step===7321)assert(Math.abs(key.turned+14)<1e-5);
      if(step===7261||step===7306)eq([key.turned,key.takes,r.job.use],[0,2,false]);
      eq([r.torch.on,r.game.tablet],[step!==7398,index===2]);
      if(index===2)eq([r.words.camera,r.words.jobs.length,r.attached],[1,Number(alarm),true]);
      const normal=pixels[idx],source=sha(normal);
      eq([s.frames[0].mask,source],[false,s.frames[0].image.rgb]);
      const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+note;
      stack.push(heading(left,right,alarm),b);
      used.push({mode,id,index:idx,packet:s.index,frame:0,left,right,alarm,step,t:r.t,
        kind:'xr',scale:2,region,y:i*700+60,height:640,source,sha:sha(b)});
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,summary:{visits,pair,evidence},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prior,first,second,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(prior,first,second),op,out);
}
