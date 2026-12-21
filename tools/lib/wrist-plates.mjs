// R501. Make review pictures from completed browser visits only. Labels
// outside the image; no omission, relighting, colour change or crop.
// node tools/lib/wrist-plates.mjs write|read DIR FIRST J8_OLD J8_NEW|- J3_OLD J3_NEW|- J12_OLD J12_NEW|-
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {review} from './wrist-read.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(readFileSync('config/showcase.json'));
const order=['J8','J3','J12'];
const labels={
  J8:['Gallery latch','Swing the window shut','Four','the window latch'],
  J3:['Workshop dial','Press the reset','Eight','the Workshop dial'],
  J12:['Restroom tap','Crouch at the tap','Eight','the tap handle']
};
export async function plates(dirs,first){
  eq(dirs.length,6);assert(Number.isSafeInteger(first)&&first>0);
  sharp.cache(false);sharp.concurrency(1);
  const pictures=[],files=[],visits=[],pairs=[];
  const quality=cfg.status.jpgQuality,width=1280;
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]);
  for(const [i,code] of order.entries()){
    const [old,next]=dirs.slice(2*i,2*i+2),paired=next!=='-';
    const {runs,pair}=await review(code,old,paired?next:undefined);
    const [a,b]=runs,[what,begin,number,noun]=labels[code];
    for(const u of runs)visits.push({...u.info,finished:u.result.finished,stationary:u.result.stationary});
    if(paired)pairs.push(pair);
    const n=first+i,stack=[],used=[],item=a.result.stationary;
    eq(item.grips,code==='J8'?4:8);
    eq(item.counts,item.grips);
    const prior=code==='J12'?0:code==='J8'?2:3;
    const desc=paired?number+' still squeezes on '+noun+' before and after the fix then a wrist turn in emulated VR'
      :number+' still squeezes finishing '+noun+' in the original game without a wrist turn in emulated VR';
    const rows=paired?[
      [a,3,what+'  /  Before','Cleared with no turn',true],
      [b,3,number+' still grips','Still broken',false],
      [b,7,'Turn the wrist','Cleared at '+b.result.finished+' s',false]
    ]:[
      [a,0,what+'  /  Before',begin,false],
      [a,1,'First grip','Wrist held still',false],
      [a,3,number+' still grips','Cleared at '+a.result.finished+' s',true]
    ];
    let height=0;
    for(const [u,index,left,label,alarm] of rows){
      const {v,pixels,result:r}=u,s=v.shots[index],q=v.log[s.index],k=q.job.parts.at(-1);
      const fault=q.faults.find(z=>z.code===code),step=s.step,source=s.frames[0].image.rgb;
      const value=fault.worked,t=q.t,mode=v.mode,complete=fault.fixedAt>=0;
      eq([s.frames.length,v.eye,s.label,q.phase,q.torch.on,q.light,q.veil.cut,sha(pixels[index])],
        [1,320,'step-'+step,'night',true,'right',0,source]);
      eq([step,t,value,fault.fixedAt,k.value,k.turned,k.held,q.prompt],r.points[index].slice(0,8));
      eq(complete,index===7||index===3&&u===a);
      if(index===0)assert(value<=prior&&!k.held);
      if(index===1)eq([k.held,k.takes,k.turned],[true,1,0]);
      if(index===3){
        eq([k.held,k.turned,k.takes,k.lets],[false,0,item.grips,item.grips]);
        eq(value,prior+r.stationary.work);
        if(!complete)assert(q.prompt&&value<fault.secs);
      }
      if(index===7)assert(r.strokes.some(([,angle])=>Math.abs(angle)>0));
      if(complete)eq([q.prompt,value,fault.fixedAt],[null,fault.secs,r.finished]);
      const image=await sharp(pixels[index],{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+label;
      stack.push(heading(left,right,alarm),image);
      used.push({name:code,mode,id:s.label,kind:'xr',index,left,right,alarm,step,t,value,
        scale:2,y:height+60,height:640,source,sha:sha(image)});
      height+=700;
    }
    assert(height<=cfg.status.pictureMaxHeight);
    const raw={width,height,channels:3},master=Buffer.concat(stack);
    eq(master.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',desc)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  return {record:{quality,summary:{visits,pairs},pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,first,...dirs]=process.argv.slice(2);
  store(await plates(dirs,Number(first)),op,dir);
}
