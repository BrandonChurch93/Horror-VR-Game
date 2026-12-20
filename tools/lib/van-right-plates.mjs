// R494. Reopen both visits before drawing captions. Only a row explicitly
// labelled as omitted may show the measurement without the Listener.
// node tools/lib/van-right-plates.mjs GAME TRIAL SPRINT OLD NEW write|read OUTPUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {pair} from './van-right-pair.mjs';
import {images,view,at} from './van-right-read.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,{status,export:pattern}=JSON.parse(read('config/showcase.json'));
const width=1280,quality=status.jpgQuality;
// No smoothing, exposure lift, colour transform, redraw or annotation over
// gameplay. Nearest-neighbour integer scaling of the recorded eye pixels.
function expand(data,region,scale){
  eq(data.length,640*320*3);
  const {left,top,width:w,height:h}=region;
  eq([w*scale,h*scale],[width,640]);
  assert(Number.isInteger(scale)&&scale>=2&&top>=0&&left>=0&&
    top+h<=320&&left+w<=(scale===2?640:320));
  const dst=Buffer.alloc(width*640*3),stride=3*width;
  for(let j=0;j<h;j++){
    const row=j*scale*stride;
    for(let i=0;i<w;i++){
      const pixel=data.readUIntBE(3*((j+top)*640+i+left),3);
      for(let k=0;k<scale;k++)dst.writeUIntBE(pixel,row+(i*scale+k)*3,3);
    }
    for(let k=1;k<scale;k++)dst.copy(dst,row+k*stride,row,row+stride);
  }
  return dst;
}
async function sheet(n,text,rows){
  const used=[],stack=[],height=rows.length*700;
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  for(const [i,[u,step,left,right,alarm=false,frame=0,crop]] of rows.entries()){
    const photo=view(u,step),s=u.v.shots.find(s=>s.step===step);
    eq([u.v.eye,u.v.query.tier,photo.black,photo.phase],[320,'quest',false,'night']);
    eq(photo.t,at(u,step).t);eq(s.label,'step-'+step);
    assert([0,1].includes(frame));
    eq(s.frames[frame].mask,frame===1);
    eq(/omitted/i.test(left+' '+right),frame===1);
    const raw=(await images(u,step))[frame],source=sha(raw);
    eq(source,s.frames[frame].image.rgb);
    if(frame===1)assert.notEqual(source,photo.rgb);
    else eq(source,photo.rgb);
    const region=crop?.region??{left:0,top:0,width:640,height:320},scale=crop?.scale??2;
    if(crop)assert((left+' '+right).includes('Left eye at '+scale+'x'));
    const b=expand(raw,region,scale);
    stack.push(heading(left,right,alarm),b);
    used.push({folder:u.mode,id:s.label,frame,left,right,alarm,step,t:photo.t,kind:crop?'left':'stereo',
      scale,region,y:i*700+60,height:640,source,sha:sha(b)});
  }
  const raw=Buffer.concat(stack);eq(raw.length,width*height*3);
  const name=pattern.statusPicture.replace('NN',n).replace('<what it shows>',text)
    .replace('<width>',width).replace('<height>',height);
  eq(basename(name),name);
  const jpg=await sharp(raw,{raw:{width,height,channels:3}})
    .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
  return {item:{n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(raw)},file:[name,jpg]};
}
async function layout(result,a,b){
  eq([a.mode,b.mode],['right-old','right-new']);
  const sample=(visit,step)=>visit.snapshots.find(r=>r.step===step);
  const crop={region:{left:46,top:100,width:256,height:128},scale:5};
  const moment=(u,step)=>at(u,step).t+' s';
  eq(sample(result.old,3582).diff,[0,0]);
  for(const [step,pass] of [[3582,true],[3627,false],[3732,true],[3882,true]]){
    const r=sample(result.trial,step);
    eq([r.actor,r.clears,r.diff.every(x=>x>0)],['search',[pass,pass],true]);
  }
  eq([3435,4501,4590].map(step=>at(b,step).game.phase),['free','hidden','free']);
  eq(at(b,3435).inside.map(e=>e.whole),[false,false]);
  eq([at(b,4501).near,at(b,4501).controls.left.buttons[1]],[true,1]);
  eq(result.trial.end,[4590,at(b,4590).t,'dock','free']);
  const stereo='Both eyes at 2x   /   '+moment(b,3582);
  return [
    await sheet(925,'Looking right under the van before and after the opening in emulated VR',[
      [a,3582,'Before  /  The view is blocked',stereo,true],
      [b,3582,'Now  /  The Listener passes by',stereo],
      [b,3582,'Test  /  Listener omitted',stereo,false,1]
    ]),
    await sheet(926,'Listener stand-in moving past the wheels in the emulated left eye',[
      [b,3627,moment(b,3627)+'  /  Low contrast','Left eye at 5x',true,0,crop],
      [b,3732,moment(b,3732)+'  /  Legs across the opening','Left eye at 5x',false,0,crop],
      [b,3882,moment(b,3882)+'  /  Farther along the lane','Left eye at 5x',false,0,crop]
    ]),
    await sheet(927,'Clipped entry words and the left grip exit to the Loading dock in emulated VR',[
      [b,3435,'Approach  /  Words cut off','Both eyes at 2x   /   '+moment(b,3435),true],
      [b,4501,'Exit  /  Left grip squeezed','Both eyes at 2x   /   '+moment(b,4501)],
      [b,4590,'Back on the Loading dock','Both eyes at 2x   /   '+moment(b,4590)]
    ])
  ];
}
export async function make(...args){
  const {result,a,b}=await pair(...args);
  const list=await layout(result,a,b);
  const summary={visits:result.evidence,comparison:hash(result),old:result.old.search,trial:result.trial.search};
  return {record:{quality,summary,pictures:list.map(p=>p.item)},files:list.map(p=>p.file)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,7);
  store(await make(...args.slice(0,5)),args[5],args[6]);
}
