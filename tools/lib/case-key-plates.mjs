// R499. Both eyes, current exposure, exact moving frames, 2x nearest.
// node tools/lib/case-key-plates.mjs SNEAK BEFORE AFTER write|read DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {review} from './case-key-read.mjs';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
export const layout=[
 ['Antiquities key after one squeeze and after six with no wrist turn in emulated VR',[
  ['after',7065,'First squeeze','No wrist turn',false],
  ['before',7245,'Before: six squeezes','Case fixed at 90°',true],
  ['after',7245,'Now: six squeezes','Still at 18°',false]
 ]],
 ['Turning the key with the left wrist, green signal and clear tablet in emulated VR',[
  ['after',7321,'Turn the left wrist','Repair in progress',true],
  ['after',7426,'Case locked','Green signal',false],
  ['after',7473,'Check the tablet','No repairs listed',false]
 ]]
];

export async function plates(prior,first,second){
  sharp.concurrency(1);sharp.cache(false);
  const {runs,pair}=await review(prior,first,second);
  const visits=runs.map(({info:{mode,visit,observations,eyes,commands}})=>({mode,visit,observations,eyes,commands}));
  eq(visits.map(v=>v.mode),['before','after']);
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const pictures=[],files=[],region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=947+index,used=[],stack=[];
    for(const [i,[folder,step,left,note,alarm]] of rows.entries()){
      const q=runs.find(r=>r.info.mode===folder),{v,info,pixels}=q;
      const idx=v.shots.findIndex(s=>s.step===step);assert(idx>=0);
      const s=v.shots[idx],r=v.log[s.index],d=v.displays[s.index],id=s.label;
      eq([v.eye,id,d.aligned,d.samePNG,d.eyes,s.frames.length],[320,'step-'+step,true,true,s.frames[0].gl,3]);
      const [door,key]=r.job.parts,{worked,fixedAt}=r.faults[0];
      eq([r.game.phase,r.player.room,r.game.pace,door.value,door.held,r.views],
        ['free','antiq','still',0,false,2]);
      if(step===7065){
        eq([key.held,key.takes,key.lets,key.turned,worked,fixedAt],[false,1,1,0,1.75,-1]);
        assert(key.value>0&&key.value<=18&&r.prompt);
      }else if(step===7245){
        eq([key.held,key.takes,key.lets,key.turned],[false,6,6,0]);
        eq([key.value,worked,fixedAt,!!r.prompt],folder==='before'?[90,3,120,false]:[18,1.75,-1,true]);
      }else if(step===7321){
        eq([key.held,key.takes,key.lets,fixedAt],[true,7,6,-1]);
        assert(key.turned<0&&key.value>18&&key.value<90&&r.prompt);
      }else{
        eq([key.held,key.value,worked,r.prompt,fixedAt],[false,90,3,null,q.result.finished]);
        assert(fixedAt>120&&fixedAt<r.t);
        if(step===7473)eq([r.attached,r.words.jobs,r.words.sheet],[true,[],'Nothing broken right now.']);
        else eq(step,7426);
      }
      eq([r.torch.on,r.game.tablet],[step!==7473,step===7473]);
      const normal=pixels[idx],source=sha(normal);
      eq([s.frames[0].mask,source],[false,s.frames[0].image.rgb]);
      if(step===7473){
        // The miniature feed can advance on the zero-time redraw. Keep
        // the very first pair. That redraw is not the frame the player saw.
        const drift=info.drift.find(x=>x.step===step);
        if(drift)eq([source,s.frames[2].image.rgb],[drift.latest,drift.repeat]);
      }else eq(source,s.frames[2].image.rgb);
      const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+note;
      stack.push(heading(left,right,alarm),b);
      used.push({folder,id,frame:0,left,right,alarm,step,t:r.t,kind:'stereo',scale:2,region,
        y:i*700+60,height:640,source,sha:sha(b)});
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
  return {record:{quality,summary:{visits,pair},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prior,first,second,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(prior,first,second),op,out);
}
