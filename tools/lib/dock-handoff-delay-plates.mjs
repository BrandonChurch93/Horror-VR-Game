// R441. Supplement the two earlier plates with the delayed stick start
// on the accepted game. No re-creation or simulated view in the pictures.
// node tools/lib/dock-handoff-delay-plates.mjs RIGHT SIDE DELAY HASH write|read OUTPUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {get,original} from './van-entry-read.mjs';
import {sha,hash} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {events,packets} from './van-xr-read.mjs';
import {kind,delay,game,tree} from './dock-handoff-delay-live.mjs';
import {make} from './dock-handoff-plates.mjs';
import {store} from './xr-board-plates.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepEqual,config=JSON.parse(read('config/showcase.json'));
export async function delayed(run,side,dir,pin){
  const {record,files}=await make(run,side),{data:v,record:visit}=get(dir,'visit');
  eq([visit,v.mode,v.summary.game,v.summary.tree,v.eye],[pin,kind,game,tree,320]);
  eq(hash(original(v)),hash(get(dir,'observations').data));
  eq([v.errors,v.blocked,v.failed],[[],[],[]]);
  const route=delay();eq(v.commands,route.commands);packets(v,route);
  eq(events(v).consequence,['caught','listener','travel']);
  const alarms=v.beats.flatMap(b=>b.sounds.filter(s=>s.who==='listener'&&['hunt starts','sting'].includes(s.what))
    .map(s=>[b.witness.t,s.what]));
  eq(alarms,[[59.5,'sting'],[59.5,'hunt starts']]);
  const n=933,width=1280,height=2100,stack=[],used=[],region={left:0,top:0,width:640,height:320};
  const list=[
    ['step-3555',59,'Waiting after the throw','Search at 59.00 s'],
    ['step-3573',59.5,'The first sprint warning','Game log at 59.50 s'],
    ['end-18',59.75,'The Listener catches up','0.30 s into the catch']
  ];
  for(const [i,[id,t,left,detail]] of list.entries()){
    const shot=v.shots.find(q=>q.label===id),r=v.log[shot.index];
    eq([r.t,r.phase,r.views,r.actors[2].mode,r.caught?.black??false],
      [t,i===2?'caught':'night',2,i===0?'search':'hunt',false]);
    if(i===2)eq([r.catch.steps,v.interruption.t],[18,t]);
    const [normal,,repeat]=await unpack(shot,file=>read(join(dir,file)),v.eye);
    assert(normal.equals(repeat));
    const source=sha(normal);eq(source,shot.frames[0].image.rgb);
    const b=await sharp(normal,{raw:{width:640,height:320,channels:3}})
      .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
    const right='Both eyes at 2x   /   '+detail,alarm=i===1;
    stack.push(heading(left,right,alarm),b);
    used.push({folder:kind,id,frame:0,left,right,alarm,step:shot.step,t,kind:'stereo',scale:2,region,
      y:i*700+60,height:640,source,sha:sha(b)});
  }
  const quality=config.status.jpgQuality,master=Buffer.concat(stack);
  eq([master.length,record.quality],[width*height*3,quality]);
  const name=config.export.statusPicture.replace('NN',n)
    .replace('<what it shows>','Waiting four seconds before sprinting and getting caught by the Listener stand-in in emulated VR')
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(master,{raw:{width,height,channels:3}})
    .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
  const item={n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)};
  return {record:{quality,summary:{visits:[...record.summary.visits,{mode:kind,visit}]},
    pictures:[...record.pictures,item]},files:[...files,[name,jpg]]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [run,side,dir,pin,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await delayed(run,side,dir,pin),op,out);
}
