// R516. node tools/lib/alarm-plates.mjs [--samples] HOLD RETAKE write|read OUT
// Both eyes from the same display. The panel details are integer 2x
// samples of a centred crop in each eye. Only the heading is new.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {audit} from './alarm-check.mjs';
import {options} from './alarm-samples.mjs';
import {original,targets} from './alarm-pixels.mjs';
import {eye} from './alarm-route.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality;
const panels=[
  ['Great Hall fire doors before the alarm, closing and shut in emulated VR',[
    ['before',26,'Before the alarm',1,false],
    ['closing',26.75,'Doors swinging shut',1,true],
    ['closed',27.25,'Doors shut',1,true]
  ]],
  ['Fire panel alert, letting go of Silence and the switch to Reset in emulated VR',[
    ['alert',27.75,'Lobby fire panel alert',1,true],
    ['silence-banked',43.75,'Let go   /   4.0 s left',2,false],
    ['silence-10',45.25,'Ring moves to Reset',2,false]
  ]],
  ['Holding Reset, pulling back and checking the clear tablet in emulated VR',[
    ['reset-4',47.5,'Holding Reset',2,true],
    ['reset-banked',48.5,'Let go   /   1.5 s left',2,false],
    ['clear',52,'Alarm cleared',1,false]
  ]]
];
async function detail(b,scale){
  if(scale===1)return b;
  eq(scale,2);
  const eyes=[];
  for(const i of [0,1]){
    eyes.push(await sharp(b,{raw:{width:eye*2,height:eye,channels:3}})
      .extract({left:i*eye+160,top:160,width:320,height:320})
      .resize(eye,eye,{kernel:'nearest'}).raw().toBuffer());
  }
  return sharp({create:{width:2*eye,height:eye,channels:3,background:'#000'}})
    .composite(eyes.map((input,i)=>({input,raw:{width:eye,height:eye,channels:3},top:0,left:i*eye})))
    .removeAlpha().raw().toBuffer();
}

export async function plates(hold,retake,part=false){
  sharp.cache(false);sharp.concurrency(1);
  const {records,summary,seal}=await audit(hold,retake,part,true);
  if(part)eq(seal,'f4555454bc30ebe530ef8854f36524faf9c974c6bbea8612b4d0e0a9bb35668d');
  const light=await targets(records[1]),seen=new Set(),files=[],pictures=[];
  const width=2*eye,height=(eye+60)*3;
  const {game,tree}=records[0].v.summary,visits=summary.runs.map(a=>a.evidence.visit);
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of panels.entries()){
    const n=989+j,stack=[],used=[];
    for(const [i,[id,t,left,scale,alarm]] of rows.entries()){
      const q=records[t<28?0:1],{px,s,r}=await original(q,id),mode=q.v.mode;
      const source=sha(px),index=q.v.shots.indexOf(s);
      eq([r.state.t,r.phase,r.game.steps,r.views,r.label,r.state.player.room],
        [t,'night',s.step,2,id,t<28?'hall':'lobby']);
      if(t<28){
        // Even though the first recorder supplied these bytes, the second
        // visit had the same whole stereo image at each of these steps.
        eq(records[1].v.shots[index],s);
      }
      assert(!seen.has(source));seen.add(source);
      const right=(scale===1?'Both eyes':'Detail 2x')+'   /   '+t.toFixed(2)+' s';
      const pixels=await detail(px,scale);
      eq(pixels.length,width*eye*3);
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,id,source,index,packet:s.index,t,step:s.step,frame:0,scale,left,right,alarm,
        sha:sha(pixels),y:i*(eye+60)+60,height:eye});
    }
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const master=Buffer.concat(stack);eq(master.length,width*height*3);
    const jpeg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpeg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpeg.length,sha:sha(jpeg),rgb,master:sha(master)});
    files.push([name,jpeg]);
  }
  eq(seen.size,9);
  return {record:{game,tree,quality,visits,seal,light,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [part,hold,retake,op,dir,...extra]=options(process.argv.slice(2));eq(extra,[]);
  const result=await plates(hold,retake,part);
  console.log('Eyes',JSON.stringify(result.record.light));
  store(result,op,dir);
}
