// R515. Current build only. Reuse the untouched R514 full-eye captures:
// node tools/lib/amphora-turn-plates.mjs PUSH WARD DARK write|read OUT
// The ward scene and the dark control are two runs, not an edited chase.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {starting,inspect,paired} from './amphora-duel.mjs';
import {hash,sha,hz} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const quality=cfg.status.jpgQuality,width=1280,height=2100;
const panels=[
  ['Walking past the Statue stand-in held by the flashlight in emulated VR','ward',[
    [19816,330.25,'At the arch','walk',true,true],
    [19954,332.5,'Passing the Statue','walk',true,true],
    [20134,335.5,'Looking back','walk',true,true]
  ]],
  ['Switching off the flashlight and turning away from the Statue stand-in in emulated VR','ward',[
    [20266,337.75,'Still in the beam','walk',true,true],
    [20284,338,'Light off   /   Faint outline','still',false,false],
    [20344,339,'Turning toward the door','walk',false,false]
  ]],
  ['Statue stand-in closing in and lunging at the guard without the flashlight in emulated VR','dark',[
    [19594,326.5,'Light off   /   Antiquities','still',false,true],
    [19636,327.25,'Closing in','still',false,true],
    ['end-24',327.75,'Caught   /   Top clipped','still',false,true]
  ]]
];

export async function turnPlates(push,ward,dark){
  sharp.cache(false);sharp.concurrency(1);
  const origin=starting(push),a=await inspect(ward,origin),b=await inspect(dark,origin);
  const link=paired(a,b),duel=hash([origin,[a.facts,b.facts],link]);
  eq(duel,'6e117c0a010b7708e022e047b61cedd2ed3aa6df064e7666fdd97066cecc3e8d');
  const {game,tree}=a.v.summary;
  eq([game,tree],[b.v.summary.game,b.v.summary.tree]);
  eq([link.control,link.heldUntil],[327.75,342.25]);
  const visits=[a,b].map(q=>q.facts.visit),pictures=[],files=[],seen=new Set();
  // Picture 985 used these exact images. No re-use, including a new
  // label for an old pose with identical pixels.
  for(const [q,key] of [[b,'step-19654'],[a,'step-19654'],[a,'end-24']])
    seen.add(q.eyes.find(e=>e.key===key).rgb);
  eq(seen.size,3);
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,mode,rows]] of panels.entries()){
    const n=986+j,q=mode==='ward'?a:b,{v,get,eyes}=q,stack=[],used=[];
    for(const [i,[k,t,left,pace,lit,pass]] of rows.entries()){
      const end=typeof k==='string',id=end?k:'step-'+k;
      const index=v.shots.findIndex(s=>s.label===id);assert(index>=0);
      const s=v.shots[index],packet=s.index,r=v.log[packet],d=v.displays[packet],obs=eyes[index];
      const [f,o,z]=s.frames;
      eq([obs.key,r.t,obs.t,obs.step,r.game.steps,r.game.pace,r.phase,r.views,v.eye],
         [id,t,t,s.step,s.step,pace,end?'caught':'night',2,320]);
      eq([r.game.torch,r.actors[0].lit,r.game.tablet,r.player.room],
         [lit,lit,false,j===2||!j&&!i?'antiq':'hall']);
      eq([f.mask,o.mask,z.mask,r.clock,d.clock,d.body,d.aligned,d.samePNG,d.eyes],
         [false,true,false,s.clock,s.clock,s.step,true,true,f.gl]);
      const checks=obs.detail.map(e=>[e.body,e.head,e.squares,e.pass,e.variants,e.rim]);
      eq(checks.map(e=>e[3]),[pass,pass]);
      if(lit)eq(obs.f,[41.21,0,19.58]);
      if(k===20284)eq(checks.map(e=>[e[0],e[1],e[2],e[4]]),[[392,22,6,0],[397,24,8,0]]);
      if(k===20344)eq(checks.map(e=>e[0]),[0,0]);
      if(end){
        eq([r.catch.steps,r.caught.who,r.caught.black,link.control],[24,'statue',false,t]);
        eq(checks.map(e=>e[5][1]),[61,61]);
      }
      const [image,,repeat]=await unpack(s,get,v.eye),source=sha(image);
      eq([image.length,obs.rgb,f.image.rgb,z.image.rgb],[640*320*3,source,source,source]);
      assert(image.equals(repeat)&&!seen.has(source));seen.add(source);
      const pixels=await sharp(image,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const when=end?(r.catch.steps/hz).toFixed(2)+' s into catch':t.toFixed(2)+' s';
      const right='Both eyes at 2x   /   '+when,alarm=!pass||end;
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,id,source,index,packet,t,step:s.step,phase:r.phase,pace,lit,checks,frame:0,
        left,right,alarm,scale:2,y:i*700+60,height:640,sha:sha(pixels)});
    }
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpeg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpeg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpeg.length,sha:sha(jpeg),rgb,master:sha(master)});
    files.push([name,jpeg]);
  }
  eq(seen.size,12);
  return {record:{game,tree,quality,duel,visits,link,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [push,ward,dark,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await turnPlates(push,ward,dark),op,out);
}
