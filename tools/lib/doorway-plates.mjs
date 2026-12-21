// R497: use the actual moving view in both eyes. Captions outside the
// framebuffer. No selection by brightness or substitution of an omission.
// node tools/lib/doorway-plates.mjs EARLY LATE CONTROL CLEAR write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,hz} from './listener-walk.mjs';
import {get,original} from './van-entry-read.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {plan} from './doorway-route.mjs';
import {displays,transition,transport} from './doorway-observe.mjs';
import {clearPlan} from './doorway-peek.mjs';
import {brake,pull} from './doorway-escape.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
const pins={
  early:'28b9cc34bc5ff21697a088f76764ec03af83de539e4d714cd7ebe74d149870c9',
  late:'7852a83fb445307ea8770633da2f295429f20717798a8bd2db523d230842d29c',
  control:'3046c5c50864fdc8d93a1c0bdb9a45c7794e90b45c0ad6180907c4e4b0b2ca16',
  clear:'71c2a2afd67bec1c9dc955a466f7281d2c7fc0edb31fbc692db181aac3227f61'
};
// Each row fixes both a step and the kind of game state that is allowed
// there. A sight claim also requires a change at the head and contrast.
const layout=[
  ['Listener stand-in rounding the corner before the cupboard pull in emulated VR',[
    ['clear','step-2179','At the right doorway','free','hunt',true,false],
    ['clear','step-2205','The Listener closes in','free','hunt',true,true],
    ['clear','step-2221','Searching nearby','free','search',true,true]
  ]],
  ['Hiding prompt over the Listener stand-in, left-hand pull and view from cover in emulated VR',[
    ['clear','step-2255','Words over the Listener','free','search',true,true],
    ['clear','step-2280','Left hand pulls the door','free','search',false,false],
    ['clear','step-2640','From inside the cupboard','hidden','search',true,false]
  ]],
  ['Two escapes and a catch at the first clear view from the cupboard in emulated VR',[
    ['control','step-2208','Hidden at 36.50 s','hidden','hunt',true,false],
    ['early','step-2223','Hidden at 36.75 s','hidden','hunt',false,false],
    ['late','end-17','Caught at 37.00 s','caught','hunt',true,true]
  ]]
];
export async function plates(early,late,control,clear){
  const visits=[],loaded={},pictures=[],files=[];
  const quality=cfg.status.jpgQuality,width=1280,height=2100;
  const region={left:0,top:0,width:640,height:320};
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);eq(hz,60);
  for(const [mode,dir] of Object.entries({early,late,control,clear})){
    const {record:visit,data:v}=get(dir,'visit'),obs=get(dir,'observations');
    eq([v.mode,visit,v.eye],[mode,pins[mode],320]);eq(original(v),obs.data);
    const p=mode==='clear'?clearPlan(brake,pull):plan(mode);
    transport(v);packets(v,p);displays(v,p);
    const {begin,close,black,zero}=transition(v,p);
    visits.push({mode,visit,observations:obs.record,begin,close,black});loaded[mode]={v,dir,p,close,zero};
  }
  for(const [index,[title,rows]] of layout.entries()){
    const n=940+index,used=[],stack=[];
    for(const [i,[folder,id,left,phase,actor,seen,alarm]] of rows.entries()){
      const {v,dir,p,close,zero}=loaded[folder],s=v.shots.find(q=>q.label===id);assert(s,id);
      const r=v.log[s.index],t=r.t,d=v.displays[s.index];
      eq([r.phase==='night'?r.game.phase:r.phase,r.actors[2].mode,r.views,r.veil.cut],[phase,actor,2,0]);
      eq([d.samePNG,d.eyes,s.frames.length],[true,s.frames[0].gl,3]);
      assert(d.eyes.every(e=>e.mean>0));eq([s.clock,s.step],[r.clock,r.game.steps]);
      const [normal,removed,restored]=await unpack(s,f=>read(join(dir,f)),v.eye);
      const eyes=score(normal,removed,restored,v.eye,s.head,r.rays);
      const passes=eyes.every(e=>e.changed>0&&e.inside>0&&e.grid.clears);
      eq(passes,seen,id);
      if(n===942){
        eq([r.clock-v.log[2].clock,zero],[close+zero,17]);
        eq(left,(phase==='caught'?'Caught':'Hidden')+' at '+((close-1)/hz).toFixed(2)+' s');
        assert(v.log[s.index-1].veil.cut>0);
      }
      if(phase==='caught')eq([r.phase,r.catch.steps,r.t],[phase,Number(id.slice(4)),37]);
      else if(phase==='hidden')eq([r.game.hidden,r.hide.on,r.torch.on],[7,true,false]);
      else if(s.step===p.pull)eq([r.cur.code,r.cur.held,r.pulses],['H8',true,1]);
      else if(folder==='clear')assert(s.step<p.pull-24&&!r.pulses);
      else eq(s.step,p.begin-1);
      const subtitle=phase==='caught'?'Catch +'+r.catch.steps:'Step '+s.step;
      const source=sha(normal);eq(source,s.frames[0].image.rgb);
      const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+subtitle;
      stack.push(heading(left,right,alarm),b);
      used.push({folder,id,frame:0,left,right,alarm,step:s.step,t,kind:'stereo',scale:2,region,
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
  return {record:{quality,summary:{visits},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [early,late,control,clear,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(early,late,control,clear),op,out);
}
