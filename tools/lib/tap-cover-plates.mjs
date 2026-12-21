// R502. Original VR eyes, with captions on separate bands.
// node tools/lib/tap-cover-plates.mjs write|read DIR FIRST OLD NEW TURN RETAKE
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {paired} from './tap-cover-pair.mjs';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const width=1280,height=2100,quality=cfg.status.jpgQuality;
const layout=[
  ['Eight still grips at the tap before and after the fix and a real turn in emulated VR',[
    ['before','step-22720','Eight still grips  /  Before','Tap off',true],
    ['after','step-22720','Eight still grips  /  Now','Still running',false],
    ['after','step-22932','After turning the wrist','Tap off',false]
  ]],
  ['Taking the tap again then turning toward the middle stall and pulling the door in emulated VR',[
    ['retake','step-22526','Taking the tap again','Wrist at 45°',false],
    ['retake','step-22739','Turning toward cover','Middle stall prompt',true],
    ['retake','step-22842','Pulling the door','Not yet inside',true]
  ]],
  ['The Statue stand-in passing the stall and catching the guard after a later entry in emulated VR',[
    ['turn','step-23376','One grip  /  Inside unseen','Statue passing',false],
    ['retake','step-22951','Two grips  /  Seen getting in','Inside the stall',true],
    ['retake','end-54','Caught in the stall','Statue stand-in',true]
  ]]
];

function caption(mode,id,r){
  const f=r.faults[1],handle=r.job.parts[0];
  eq(f.code,'J12');
  eq([r.light,r.views,r.veil.cut],['right',2,0]);
  switch(id){
    case 'step-22720':
      eq([handle.held,handle.turned,handle.takes,handle.lets,f.worked,f.fixedAt],
        [false,0,8,8,...(mode==='before'?[2,377.75]:[.25,-1])]);break;
    case 'step-22932':
      eq([mode,handle.held,handle.takes,handle.value,f.fixedAt],['after',false,9,-90,381]);break;
    case 'step-22526':
      eq([handle.takes,handle.lets,handle.held,f.worked],[2,1,true,1]);
      assert(Number.isFinite(handle.turned)&&Math.abs(handle.turned)<1e-12);
      assert(Math.abs(r.controls.left.rot[1]+Math.sin(Math.PI/8))<1e-7);break;
    case 'step-22739':
      assert(r.prompt.includes('Middle stall'));eq(r.torch.on,false);break;
    case 'step-22842':
      eq([r.cur.code,r.cur.held,r.cur.d,r.pulses,r.game.phase,r.player.hidden],['H23',true,.2,3,'free',null]);break;
    case 'step-23376': case 'step-22951':
      eq([r.phase,r.player.hidden,r.game.phase,r.t],['night','H23','hidden',mode==='turn'?389.5:382.5]);break;
    case 'end-54':
      eq([r.phase,r.t,r.catch.steps,r.caught.who,r.caught.black],['caught',384,54,'statue',false]);break;
    default: assert.fail(id);
  }
}

export async function plates(first,dirs){
  eq(dirs.length,4);assert(Number.isSafeInteger(first)&&first>0);
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  sharp.cache(false);sharp.concurrency(1);
  const {before,after,a,b,report}=await paired(...dirs);
  eq(report.comparison.routes.map(q=>q.atEntry.seen),[false,true]);
  const all={before,after,turn:a,retake:b},pictures=[],files=[];
  for(const [j,[desc,rows]] of layout.entries()){
    const used=[],stack=[],n=first+j;
    for(const [row,[mode,id,left,text,alarm]] of rows.entries()){
      const {v,pixels}=all[mode],index=v.shots.findIndex(s=>s.label===id);
      assert(index>=0,id);
      const s=v.shots[index],frame=s.frames[0],r=v.log[s.index],step=r.game.steps;
      const src=Array.isArray(pixels)?pixels[index]:pixels.get(s.index),source=sha(src);
      eq([v.mode,v.eye,s.frames.length,frame.mask,frame.image.rgb,s.step],[mode,320,1,false,source,step]);
      caption(mode,id,r);
      const right='Both eyes at 2x   /   '+text;
      const buf=await sharp(src,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      stack.push(heading(left,right,alarm),buf);
      used.push({mode,id,index,packet:s.index,kind:'xr',left,right,alarm,step,t:r.t,
        phase:r.phase,scale:2,y:700*row+60,height:640,source,sha:sha(buf)});
    }
    const raw={width,height,channels:3},master=Buffer.concat(stack);
    eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',desc)
      .replace('<width>',width).replace('<height>',height);
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,summary:report,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,start,...args]=process.argv.slice(2);
  store(await plates(Number(start),args),op,dir);
}
