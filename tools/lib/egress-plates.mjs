// R498. Build the review from the moving frame in the recorded visit.
// Keep both eyes and the game's exposure. No omission frames as pictures.
// node tools/lib/egress-plates.mjs PRIOR STAY RUN SNEAK write|read DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {modes,push} from './egress-route.mjs';
import {origin,inspect} from './egress-read.mjs';
import {finding,join as same} from './egress-check.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const layout=[
  ['Case alert from hiding and a left-hand push out of the cupboard in emulated VR',[
    ['stay','step-2880','Open case in Antiquities','Alert from hiding',true],
    ['sneak','step-3145','Push with the left grip','Door edge at 150 mm',false],
    ['sneak','step-3436','Outside the cupboard','4 m at half tilt',false]
  ]],
  ['Looking back at the Listener stand-in on the sprint and getting caught in emulated VR',[
    ['run','step-3586','The Listener closes in','1.5 s before the catch',false],
    ['run','step-3675','Last playable view','Still sprinting',true],
    ['run','end-18','The lunge','Caught at 61.25 s',true]
  ]],
  ['Sneaking down the Service corridor to the open case in Antiquities in emulated VR',[
    ['sneak','step-4396','Service corridor','20 m from the exit',false],
    ['sneak','step-6079','Inside Antiquities','Flashlight off',false],
    ['sneak','step-6908','The open case','Flashlight on',true]
  ]],
  ['Swinging the case door shut, turning the key and checking the tablet in emulated VR',[
    ['sneak','step-6976','Swing the door shut','Left grip on the handle',true],
    ['sneak','step-7081','Turn the key','Left wrist turning',true],
    ['sneak','step-7203','Check the tablet','No faults left on the list',false]
  ]]
];

function verify(q,s,r,view){
  const {job,tablet,sight}=q.result;
  const k=s.step;
  eq([s.clock,s.step,view.cut,view.black],[r.clock,r.game.steps,0,false]);
  if(q.p.mode==='run'){
    assert(view.clears&&view.contrast&&view.head);
    eq([r.actors[2].mode,sight.stepsBeforeCatch],['hunt',90]);
    if(r.phase==='caught'){
      eq([r.catch.who,r.catch.steps,r.t,r.torch.on],[2,18,61.25,true]);return;
    }
    eq([r.phase,r.game.phase,r.game.pace,r.torch.on],['night','free','run',false]);
    eq(q.v.interruption.step-k,s.label==='step-3586'?90:1);return;
  }
  eq(r.phase,'night');
  if(k<=push){
    eq([r.game.phase,r.game.hidden,r.torch.on],['hidden',7,false]);
    if(k===push)eq([r.cur.held,r.cur.d,r.pulses],[true,.15,2]);
    else{
      eq([r.game.tablet,r.t],[true,47.75]);
      eq(tablet.pages.map(t=>[t.k,t.open,t.fits]),[[k,true,true]]);
    }
    return;
  }
  eq([r.game.phase,r.game.hidden],['free',-1]);
  if(k===3436||k===4396){
    eq([r.player.room,r.game.pace,r.torch.on],['corridor','sneak',false]);
    assert(Math.abs(r.game.x-q.result.travel.from[0]-(k===3436?4:20))<1e-5);
    return;
  }
  eq(r.player.room,'antiq');
  if(k===6079){eq([r.torch.on,r.game.pace],[false,'sneak']);return;}
  eq([r.job.real,r.job.adopted,r.game.pace],[true,true,'still']);
  const [door,key]=r.job.parts;
  if(k===7203){
    eq([door.value,key.value,r.torch.on,r.game.tablet],[0,90,false,true]);
    const page=tablet.pages.at(-1);
    eq([page.k,page.open,page.fits,job.fixed],[k,false,true,r.faults[0].fixedAt]);
    assert(job.fixed<page.t);return;
  }
  assert(r.torch.on&&!r.game.tablet&&r.job.broken);
  if(k===6908)eq([door.value,key.value],[-50,0]);
  else if(k===6976)assert(door.held&&door.value>-50&&door.value<0&&!key.held);
  else assert(k===7081&&!door.held&&key.held&&key.value>0&&key.value<90);
}
export async function plates(prior,...dirs){
  sharp.concurrency(1);sharp.cache(false);
  eq(dirs.length,modes.length);eq(hz,60);
  const base=origin(prior),loaded={},visits=[],pictures=[],files=[];
  for(const [i,mode] of modes.entries()){
    const q=loaded[mode]=await inspect(mode,dirs[i],base);
    q.result=finding(q);
    const {visit,observations,eyes,commands}=q.proof;
    eq(q.v.eye,320);visits.push({mode,visit,observations,eyes,commands});
  }
  const match=same(...modes.map(m=>loaded[m]));
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [index,[title,rows]] of layout.entries()){
    const n=943+index,used=[],stack=[];
    for(const [i,[folder,id,left,note,alarm]] of rows.entries()){
      const q=loaded[folder],{v,dir,view}=q;
      const s=v.shots.find(x=>x.label===id);assert(s,id);
      const r=v.log[s.index],d=v.displays[s.index];
      eq([d.aligned,d.samePNG,d.eyes,s.frames.length],[true,true,s.frames[0].gl,3]);
      verify(q,s,r,view.rows.find(x=>x.label===id));
      const [normal,omitted,restored]=await unpack(s,f=>read(join(dir,f)),v.eye);
      const source=sha(normal),drift=q.proof.screen.drift.find(x=>x.label===id);
      if(drift){
        eq([folder,id,source,sha(restored)],['sneak','step-7203',drift.original,drift.repeat]);
        assert(!normal.equals(restored)&&omitted.equals(restored));
        eq(q.photos.find(x=>x.label===id).eyes,null);
      }else assert(normal.equals(restored));
      eq([s.frames[0].mask,source,r.views],[false,s.frames[0].image.rgb,2]);
      const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+note;
      stack.push(heading(left,right,alarm),b);
      used.push({folder,id,frame:0,left,right,alarm,step:s.step,t:r.t,kind:'stereo',scale:2,region,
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
  return {record:{quality,summary:{visits,match},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prior,stay,run,sneak,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(prior,stay,run,sneak),op,out);
}
