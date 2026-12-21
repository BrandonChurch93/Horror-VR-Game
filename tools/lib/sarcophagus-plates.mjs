// R508. Two complete plays, four sheets, twelve original displays.
// The paused copies below only identify the bytes of a moving picture.
// node tools/lib/sarcophagus-plates.mjs R507_EARLY DASH HUSH write|read NEW_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {modes,base} from './sarcophagus-route.mjs';
import {prior,inspect} from './sarcophagus-check.mjs';
import {meter,duo} from './sarcophagus-sight.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const layout=[
  ['The Listener stand-in closing in after a sprint from the case in emulated VR','dash',[
    ['step-7476','The Listener ahead','Sprint in the dark',false],
    ['step-7500','Last step before contact','Flashlight off',true],
    ['end-18','The lunge','Caught at 125 s',true]
  ]],
  ['Sneaking across Antiquities toward the upright sarcophagus in emulated VR','hush',[
    ['step-7476','Without the sprint click','Same turn',false],
    ['step-7684','The Listener on patrol','Still sneaking',false],
    ['step-8210','At the sarcophagus','Flashlight off',false]
  ]],
  ['Taking the left grip and hiding in the upright sarcophagus in emulated VR','hush',[
    ['step-8247','Left glove on the grip','Start of the pull',false],
    ['step-8259','Door pulled open','201 mm by hand',true],
    ['step-8401','Inside the sarcophagus','Looking out',false]
  ]],
  ['Where the Listener stand-in reaches the edges of both eyes during the catch in emulated VR','dash',[
    ['end-3','Head at the bottom','Catch +3 steps',true],
    ['end-33','Head at the top and sides','Catch +33 steps',true],
    ['end-84','Last view before black','Catch +84 steps',true]
  ]]
];

function confirm({p,v,proof},s,row,view){
  const k=s.step,g=row.game;
  eq([k,s.clock,view.label,view.step,view.black],[g.steps,row.clock,s.label,k,false]);
  eq(view.phase,row.phase==='night'?g.phase:row.phase);
  eq([row.views,row.faults[0].fixedAt,g.tablet,g.torch],[2,122,false,false]);
  if(p.mode==='dash'){
    eq([view.actor,row.actors[2].mode,view.stable],['hunt','hunt',true]);
    if(s.label.startsWith('end-')){
      const k=Number(s.label.slice(4));
      const edges={3:[[3],[3]],18:[[],[]],33:[[1,2],[0,1]],84:[[1],[1]]};
      eq(view.eyes.map(e=>e.rim.changed.flatMap((a,j)=>a?[j]:[])),edges[k]);
      eq([row.phase,row.catch.who,row.t,row.catch.steps,row.caught.black,row.torch.on],
        ['caught',2,125,k,false,true]);return;
    }
    assert(view.eyes.every(e=>!e.rim.changed.some(Boolean)));
    eq([row.phase,g.phase,g.pace,row.torch.on],['night','free','run',false]);
    eq(v.interruption.step-k,k===base+32?25:1);return;
  }
  eq([row.phase,row.player.room,row.actors[2].mode,row.torch.on],['night','antiq','patrol',false]);
  if(k<=p.arrive){
    eq([g.phase,g.pace,g.hidden,row.pulses],['free','sneak',-1,2]);
    if(k===7684)eq([view.stable,...view.eyes.map(e=>e.squares)],[true,19,21]);
    if(k===p.arrive)eq(k,proof.path.stop);
  }else if(k<=p.request){
    eq([row.cur.code,row.cur.given,row.cur.held,row.cur.spent,g.phase],['H17',true,true,k===p.request,'free']);
    eq([row.controls.left.buttons[1],row.pulses],[1,k===p.grasp?2:3]);
    assert(Math.abs(row.cur.d-(k===p.grasp?0:.2))<1e-6);
    assert(Math.abs(proof.outcome.travel-.201)<1e-6);
  }else{
    eq([g.phase,g.hidden,row.player.hidden,row.hide.on,row.veil.cut],['hidden',16,'H17',true,0]);
    assert(k>=p.hidden+hz);
  }
}

export async function plates(before,dash,hush){
  sharp.concurrency(1);sharp.cache(false);
  eq(hz,60);
  const source=prior(before),all={},visits=[],pictures=[],files=[],usedRgb=new Set();
  for(const [i,mode] of modes.entries()){
    const q=await inspect(mode,[dash,hush][i],source),test=await meter(q);
    eq(q.v.eye,320);
    const {visit,observations,eyes,commands}=q.proof;
    visits.push({mode,visit,observations,eyes,commands,analysis:hash(test.summary)});
    all[mode]={...q,test};
  }
  const pair=duo(all.dash,all.hush);
  const width=1280,height=2100,quality=cfg.status.jpgQuality;
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,mode,rows]] of layout.entries()){
    const n=974+j,used=[],stack=[],q=all[mode],{v,dir,test}=q;
    for(const [i,[id,left,note,alarm]] of rows.entries()){
      const index=v.shots.findIndex(s=>s.label===id);assert(index>=0,id);
      const s=v.shots[index],packet=s.index,row=v.log[packet],d=v.displays[packet];
      confirm(q,s,row,test.rows[index]);
      const [f,o,z]=s.frames;
      eq([f.mask,o.mask,z.mask,d.aligned,d.samePNG,d.eyes,f.frame],[false,true,false,true,true,f.gl,row.count+1]);
      const [normal,,restored]=await unpack(s,k=>read(join(dir,k)),320);
      const raw=read(join(dir,id+'.webp'));
      eq(sha(raw),f.image.webp);
      const rgb=await sharp(raw).removeAlpha().raw().toBuffer();
      assert(normal.equals(rgb)&&rgb.equals(restored));
      const source=sha(rgb);
      eq([source,source],[f.image.rgb,z.image.rgb]);assert(!usedRgb.has(source));usedRgb.add(source);
      const pixels=await sharp(rgb,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+note;
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,source,index,packet,t:row.t,step:s.step,id,phase:row.phase,body:row.game.phase,
        words:row.prompt??null,scale:2,frame:0,left,right,alarm,y:i*700+60,height:640,sha:sha(pixels)});
    }
    const master=Buffer.concat(stack);eq(master.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  eq(usedRgb.size,12);
  return {record:{quality,visits,pair,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [before,dash,hush,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(before,dash,hush),op,out);
}
