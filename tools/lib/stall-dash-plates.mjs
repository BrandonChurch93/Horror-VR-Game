// R503. Use only the unmodified, normal stereo views that matched the
// moving display. Do not show the diagnostic render in place of play.
// node tools/lib/stall-dash-plates.mjs write|read DIR FIRST SPRINT BEAM
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {paired} from './stall-dash-pair.mjs';
import {sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const width=1280,quality=cfg.status.jpgQuality;
const layout=[
  ['Sprinting from the tap and pulling the middle stall door in emulated VR',[
    ['sprint','step-22576','Tap off after two grips','376.25 s',false],
    ['sprint','step-22649','One metre at a run','377.25 s',false],
    ['sprint','step-22827','Pulling the stall door','Not hidden yet',false]
  ]],
  ['The Statue stand-in on the same turn with the flashlight off and on in emulated VR',[
    ['sprint','step-22709','Light off  /  On patrol','378.25 s',false],
    ['beam','step-22709','Light on  /  Hunt begins','378.25 s',true],
    ['beam','step-22724','Turning toward the stall','378.50 s',true]
  ]],
  ['Hiding unseen and getting caught by the Statue stand-in after the flashlight sweep in emulated VR',[
    ['sprint','step-23376','No sweep  /  Inside unseen','389.50 s',false],
    ['beam','end-18','After the sweep  /  Caught','In the stall',true],
    ['beam','end-54','The Statue reaches in','Stand-in',true]
  ]]
];

function caption(mode,id,r){
  const beam=mode==='beam',a=r.actors[0];
  eq([r.light,r.views,r.veil.cut,r.faults[1].code,r.faults[1].fixedAt],['right',2,0,'J12',376.25]);
  switch(id){
    case 'step-22576':
      eq([r.t,r.job.parts[0].takes,r.faults[1].worked,r.prompt],[376.25,2,2,null]);break;
    case 'step-22649':
      eq([r.t,r.game.pace,r.controls.left.buttons[3],r.controls.n],[377.25,'run',1,15]);break;
    case 'step-22827':
      eq([r.cur.code,r.cur.held,r.cur.d,r.pulses,r.game.phase,r.player.hidden],['H23',true,.2,3,'free',null]);break;
    case 'step-22709':
      eq([r.t,r.torch.on,a.sees,a.mode],[378.25,beam,beam,beam?'chase':'patrol']);break;
    case 'step-22724':
      eq([r.t,r.torch.on,r.cur.code,r.prompt.includes('Middle stall')],[378.5,true,'H23',true]);break;
    case 'step-23376':
      eq([r.phase,r.player.hidden,r.game.phase,r.t,a.mode],['night','H23','hidden',389.5,'patrol']);break;
    case 'end-18':case 'end-54':
      eq([r.phase,r.t,r.catch.steps,r.caught.who,r.caught.black,r.player.hidden],
        ['caught',382,Number(id.slice(4)),'statue',false,'H23']);break;
    default:assert.fail(id);
  }
}

export async function plates(first,dirs){
  eq(dirs.length,2);assert(Number.isSafeInteger(first)&&first>0);
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]);
  sharp.cache(false);sharp.concurrency(1);
  const {a,b,report}=await paired(...dirs);
  eq(report.approach.map(q=>q.witness.seen),[false,true]);
  const all={sprint:a,beam:b},pictures=[],files=[];
  for(const [j,[desc,rows]] of layout.entries()){
    const height=700*rows.length;assert(height<=cfg.status.pictureMaxHeight);
    const used=[],stack=[],n=first+j;
    for(const [row,[mode,id,left,text,alarm]] of rows.entries()){
      const {v,pixels}=all[mode],index=v.shots.findIndex(s=>s.label===id);
      assert(index>=0,id);
      const s=v.shots[index],frame=s.frames[0],r=v.log[s.index],step=r.game.steps;
      const src=pixels.get(s.index),source=sha(src);
      eq([v.mode,v.eye,s.frames.length,frame.mask,frame.image.rgb,s.step],[mode,320,3,false,source,step]);
      eq([v.displays[s.index].samePNG,s.frames[2].image.rgb],[true,source]);
      assert(!src.every(x=>x===0));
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
