// R495. Draw only intact, normal two-eye captures from the four closed
// recordings. All text is in a strip above the image. No brightening,
// retiming, fake intermediate pose or simulated third-person camera.
// node tools/lib/van-entry-plates.mjs CONTROL TRIAL SIDE_35 SIDE_12 write|read OUTPUT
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
  {mode:'entry-12',visit:'c4b6555473442eb804c7ea37a0e31fc32c08a8d6e7c992804b232f3f11eac92a'},
  {mode:'side-35',visit:'cb1b96cbea67008ca239eddb4d063b5cb5db8fc7f0b6002a8ebba8e4a75c1ea1'},
  {mode:'side-12',visit:'275410a0dce618b538edc51faaf68c03ea2a0b8a98d9a03a4276707abd0e9f44'}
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
    eq([s.step,s.index,r.phase,r.hide.on,r.views],[step,r.i,'night',false,2]);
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
const whole=(item,k)=>at(item,k).inside.map(e=>e.whole);
const time=(item,k)=>at(item,k).t+' s';
export function reach(current,trial){
  eq([current.v.commands,current.v.tape],[trial.v.commands,trial.v.tape]);
  eq([whole(current,3450),whole(trial,3450)],[[false,false],[true,true]]);
  for(const item of [current,trial]){
    const r=at(item,3460);
    eq([r.near,r.controls.left.buttons[1],r.edge.code,whole(item,3460)],[true,1,'H2',[true,true]]);
  }
  return sheet(928,'Looking down at the van grip in the game and the trial in emulated VR',[
    [current,3450,'Game  /  Left edge cuts the words',time(current,3450),true],
    [trial,3450,'Trial  /  Same turn toward the grip',time(trial,3450)],
    [trial,3460,'Trial  /  Squeezing the left grip',time(trial,3460)]
  ]);
}
async function turn(game,trial){
  eq([game.v.commands,game.v.tape,game.v.beats],[trial.v.commands,trial.v.tape,trial.v.beats]);
  for(const a of [game,trial]){
    const {step,t,result}=a.v.interruption;
    eq([step,t,result.caughtBy,result.hides],[3556,59.25,'listener',0]);
    for(const k of [3415,3425,3535,3555]){
      const r=at(a,k),s=at(game,k);
      eq([r.pulses,r.edge.code,r.controls,r.head,r.t,r.prompt],[0,'H2',s.controls,s.head,s.t,s.prompt]);
      eq(whole(a,k),Array(2).fill(a===trial&&k>3415));
    }
  }
  // The first sidestep example precedes either reset. Even the proposed
  // threshold leaves the first letter at the left boundary of the right eye.
  const [before]=await images(game,3415),[after]=await images(trial,3415);
  assert(before.equals(after));eq(after.length,640*320*3);
  const nearEdge=await sheet(929,'Hiding instruction at the edge of the right eye and after a sidestep in emulated VR',[
    [trial,3415,'Both versions  /  Edge of right eye',time(trial,3415),true],
    [game,3425,'Game  /  Turning farther right',time(game,3425),true],
    [trial,3425,'Trial  /  Same turn, line in view',time(trial,3425)]
  ]);
  // Compare the normal and omitted frames in both eyes, not just the
  // captions. The omitted frames are for measurement and are not shown.
  for(const k of [3535,3555]){
    const [a,b]=await images(game,k),[x,y]=await images(trial,k);
    const shot=game.v.shots.find(q=>q.step===k);
    eq(shot.head,trial.v.shots.find(q=>q.step===k).head);
    const reduced=shot.head.map((runs,eye)=>{
      let n=0;
      for(const [start,count] of runs)for(let j=start;j<start+count;j++){
        const p=3*((2*Math.floor(j/320)+eye)*320+j%320);
        const signal=(l,r)=>Math.abs(l[p]-r[p])+Math.abs(l[p+1]-r[p+1])+Math.abs(l[p+2]-r[p+2]);
        if(signal(a,b)>signal(x,y))n++;
      }
      return n;
    });
    eq(reduced,k===3535?[90,87]:[0,0]);
  }
  const chase=await sheet(930,'Words crossing the approaching Listener stand-in in the emulated VR trial',[
    [game,3535,'Game  /  The Listener closes in',time(game,3535)],
    [trial,3535,'Trial  /  Words across its head',time(trial,3535),true],
    [trial,3555,'Trial  /  Just before the catch',time(trial,3555)]
  ]);
  return [nearEdge,chase];
}
export async function make(...paths){
  eq(paths.length,visits.length);
  const [game,trial,side,other]=paths.map(open);
  const list=[await reach(game,trial),...await turn(side,other)];
  return {record:{quality,summary:{visits},pictures:list.map(p=>p.item)},files:list.map(p=>p.file)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,6);
  store(await make(...args.slice(0,4)),args[4],args[5]);
}
