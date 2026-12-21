// R441: the two routes that share a personal pursuit. The stills show
// what the earlier compiled game drew, not audio or a new recording.
// node tools/lib/dock-handoff-plates.mjs RIGHT_NEW SIDE_35 write|read DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {get,original} from './van-entry-read.mjs';
import {at,images} from './van-right-read.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,width=1280;
const {status,export:{statusPicture:pattern}}=JSON.parse(read('config/showcase.json'));
const quality=status.jpgQuality;
const visits=[
  {mode:'right-new',visit:'aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c'},
  {mode:'side-35',visit:'cb1b96cbea67008ca239eddb4d063b5cb5db8fc7f0b6002a8ebba8e4a75c1ea1'},
];
function open(dir,i){
  const {record,data:v}=get(dir,'visit'),early=get(dir,'observations');
  eq({mode:v.mode,visit:record},visits[i]);
  eq(hash(original(v)),hash(early.data));
  eq([v.stop,v.errors,v.blocked,v.failed,v.device,v.eye,v.query.tier],
    [null,[],[],[],'Meta Quest 3',320,'quest']);
  return {v,dir,mode:v.mode};
}
async function sheet(n,text,rows){
  const height=700*rows.length,stack=[],used=[];
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  for(const [i,[item,step,left,detail,alarm=false]] of rows.entries()){
    const r=at(item,step),id='step-'+step;
    const s=item.v.shots.find(q=>q.label===id);
    eq([s.step,s.index,r.phase,r.hide.on,r.views],[step,r.i,'night',[3552,3702].includes(step),2]);
    const [rgb,,back]=await images(item,step),source=sha(rgb);
    eq(source,s.frames[0].image.rgb);eq(source,s.frames[2].image.rgb);assert(rgb.equals(back));
    const region={left:0,top:0,width:640,height:320},scale=2;
    const b=Buffer.alloc(640*width*3);
    for(let y=0;y<320;y++){
      const row=y*2*width*3;
      for(let x=0;x<640;x++){
        const pixel=rgb.readUIntBE(3*(y*640+x),3);
        for(const j of [0,3])b.writeUIntBE(pixel,row+6*x+j,3);
      }
      b.copy(b,row+3*width,row,row+3*width);
    }
    const right='Both eyes at 2x   /   '+detail;
    stack.push(heading(left,right,alarm),b);
    used.push({folder:item.mode,id,frame:0,left,right,alarm,step,t:r.t,kind:'stereo',scale,region,
      y:i*700+60,height:640,source,sha:sha(b)});
  }
  const raw=Buffer.concat(stack);eq(raw.length,width*height*3);
  const name=pattern.replace('NN',n).replace('<what it shows>',text)
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(raw,{raw:{width,height,channels:3}})
    .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
  return {item:{n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(raw)},file:[name,jpg]};
}

function beats(r,s){
  const on=(item,t)=>item.v.beats.find(b=>b.witness.t===t);
  for(const item of [r,s]){
    const jar=on(item,54.5),glass=on(item,55.25),foot=on(item,55.5);
    eq([jar.witness.air,jar.broken,glass.witness.air,glass.broken],[true,false,false,true]);
    eq([glass.witness.player,foot.witness.player,foot.witness.heard],[false,true,55.5]);
    eq([glass,foot].map(b=>b.witness.sound.map(q=>q.what)),[['thrown'],['run']]);
    eq(foot.events.map(e=>e.type),['aware']); // The old visit lacked the hunt notification.
    eq(foot.sounds.filter(s=>s.who==='listener').map(s=>s.what),['creature']);
  }
  eq([at(r,3460).pulses,at(r,3460).controls.left.buttons[1]],[1,1]);
  eq(on(r,59).witness.hidden,1);eq(on(s,59).witness.hidden,-1);
  eq(on(r,61.5).witness.mode,'search');
  eq(on(r,69.5).events.map(e=>e.type),['giveup']);
  eq([s.v.interruption.step,s.v.interruption.t,s.v.interruption.result.caughtBy],[3556,59.25,'listener']);
  const labels=[[r,3272,54.5],[r,3333,55.5],[r,3460,57.5],[r,3552,59],[s,3555,59],[r,3702,61.5]];
  for(const [item,k,t] of labels)eq(at(item,k).t,t);
}
export async function make(run,side){
  const a=open(run,0),b=open(side,1);
  beats(a,b);
  const list=[
    await sheet(931,'Throwing the jar and sprinting to the van grip in emulated VR',[
      [a,3272,'Jar in flight over the pallets','54.50 s'],
      [a,3333,'The Listener picks up the sprint','55.50 s',true],
      [a,3460,'Left grip at the van','57.50 s']
    ]),
    await sheet(932,'Two runs at 59 seconds and the Listener stand-in searching beside the van in emulated VR',[
      [a,3552,'Run A   /   Under the van','59.00 s'],
      [b,3555,'Run B   /   Stopped outside','59.00 s',true],
      [a,3702,'Run A   /   The Listener searches','61.50 s']
    ])
  ];
  return {record:{quality,summary:{visits},pictures:list.map(p=>p.item)},files:list.map(p=>p.file)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [run,side,op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await make(run,side),op,dir);
}
