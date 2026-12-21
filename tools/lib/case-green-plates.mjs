// R505. Show both eyes at 2x. Every row is a whole moving frame.
// Numbered before rows are from the unchanged R504 recording. The
// standalone captions use separate bands; the game pictures are not edited.
// node tools/lib/case-green-plates.mjs SNEAK OLD_E OLD_F NEW_E NEW_F write|read DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {compareGame} from './case-green-read.mjs';
import {keyWords} from './case-finish-check.mjs';
import {samples} from './case-finish-signal.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
export const layout=[
 ['The Antiquities key instruction before and now as the left glove turns it in emulated VR',[
  ['old',7081,'Before','Door already shut'],
  ['early',7081,'New instruction','Same wrist position'],
  ['early',7111,'Still turning','0.3 s of work left']
 ]],
 ['The red signal after letting go and two ways to finish the key turn in emulated VR',[
  ['early',7141,'Let go early','90° but still red'],
  ['full',7141,'Held through the turn','90° and locked'],
  ['early',7321,'Grip and turn again','Locked after 14° more']
 ]],
 ['Camera 1 under the old and new repair text and after the case locks in emulated VR',[
  ['old',7203,'Before','Over the tablet'],
  ['early',7203,'New instruction','Still over the tablet'],
  ['full',7203,'Case locked','Camera 1 clear']
 ]]
];
export async function plates(...paths){
  sharp.concurrency(1);sharp.cache(false);
  const {a,b,proof}=await compareGame(...paths);
  const runs={old:a.runs[0],early:b.runs[0],full:b.runs[1]};
  const visits=Object.entries(runs).map(([id,{info:r}])=>({id,game:r.summary.game,mode:r.mode,
    visit:r.visit,observations:r.observations,motion:r.motion,commands:r.commands}));
  const lenses=Object.fromEntries(Object.entries(runs).map(([id,x])=>[id,samples(x)]));
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const pictures=[],files=[],region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=964+index,used=[],stack=[];
    for(const [i,[mode,step,left,note]] of rows.entries()){
      const {v,pixels}=runs[mode];
      const idx=v.shots.findIndex(s=>s.step===step);assert(idx>=0);
      const s=v.shots[idx],r=v.log[s.index],d=v.displays[s.index],id=s.label;
      const {colour}=lenses[mode].rows[idx];
      eq([v.eye,id,d.aligned,d.eyes,s.frames.length,d.samePNG],
        [320,'step-'+step,true,s.frames[0].gl,1,true]);
      const [door,key]=r.job.parts,{worked,fixedAt}=r.faults[0],alarm=colour!=='green';
      eq([r.game.phase,r.player.room,r.game.pace,door.value,door.held,r.views,r.veil.cut],
        ['free','antiq','still',0,false,2,0]);
      const charge=step===7081?2.25:alarm?2.75:3;
      eq([worked,fixedAt,colour],[charge,alarm?-1:mode==='full'?118.75:122,alarm?'red':'green']);
      const words=mode==='old'?'Swing the case door shut and turn the key':keyWords;
      eq(r.prompt,alarm?words+' ('+(3-worked).toFixed(1)+' s)':null);
      eq([key.value,key.held],[step===7081?36:step===7111?72:90,index===0]);
      if(step===7321){eq(key.takes,2);assert(Math.abs(key.turned+14)<1e-5);}
      eq([r.torch.on,r.game.tablet],[true,index===2]);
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
  return {record:{quality,summary:{visits,proof},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,7);
  store(await plates(...paths.slice(0,5)),paths[5],paths[6]);
}
