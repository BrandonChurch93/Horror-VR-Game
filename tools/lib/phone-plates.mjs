// R519. node tools/lib/phone-plates.mjs [--samples] R P A NEW_R NEW_P NEW_A read|write DIR
// Each view keeps the two real eye buffers. Detail uses a 2x crop with
// nearest-neighbour sampling; the text bar is outside the game picture.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {audit} from './phone-check.mjs';
import {ear,tilt} from './phone-replay.mjs';
import {original} from './alarm-pixels.mjs';
import {eye} from './phone-route.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality;
const panels=[
  ['Past the mammoth to the Staff phone with the old and new instructions in emulated VR',[
    ['new-release','mammoth',2078,34.5,'Through the Great Hall',1,false,0,false],
    ['release','phone',3061,51,'Before   /   the wrong gesture',2,true,0,false],
    ['new-release','phone',3061,51,'Now   /   tilt the handset',2,false,0,false]
  ]],
  ['Left hand losing tracking halfway through the phone repair in emulated VR',[
    ['new-pose','lift-8',3226,53.75,'Halfway through the tilt',2,false,2,true],
    ['new-pose','drop',3227,53.75,'Next step   /   tracking lost',2,true,2,false],
    ['new-pose','waiting',3286,54.75,'Grip still closed   /   repair paused',2,true,2,false]
  ]],
  ['Squeezing again after reconnecting the controller and clearing the phone alert in emulated VR',[
    ['new-absent','squeeze',3302,55,'New squeeze after reconnecting',2,true,2,true],
    ['new-absent','lift-12',3406,56.75,'Tilting again   /   1 second left',2,false,3,true],
    ['new-absent','clear',3527,58.75,'Green light   /   tablet clear',1,false,4,false]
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

// With the tablet up the lamp is lower. Check it in both complete
// views, not in the heading or the green camera overlay.
function tabletLight(px){
  return [0,1].map(e=>{
    const mid=e?305:333;let count=0;
    for(let y=532;y<=544;y++)for(let x=mid-14;x<=mid+14;x++){
      const i=3*((2*y+e)*eye+x),r=px[i],g=px[i+1],b=px[i+2];
      if(g>215&&g>2*r&&b>120)count++;
    }
    eq(count,377);return [0,count];
  });
}
export async function plates(dirs,part=false){
  sharp.cache(false);sharp.concurrency(1);
  const {records,summary,seal}=await audit(dirs,part);
  if(part)eq(seal,'5c4f8f9f7df4976eb3d1bbc9fed2173846ab0f3670eb185ec8f271765fd4f5af');
  const light=[],seen=new Set(),files=[],pictures=[];
  const width=2*eye,height=(eye+60)*3;
  const {game,tree,previous,results}=summary;
  const visits=['before','after'].flatMap(side=>results.map(q=>q[side].evidence.visit));
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of panels.entries()){
    const n=995+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm,worked,held]] of rows.entries()){
      const q=records[mode],{px,s,r}=await original(q,id);
      const source=sha(px),index=q.v.shots.indexOf(s);
      eq([s.step,r.state.t,r.phase,r.game.steps,r.views,r.label,r.state.player.room,r.state.faults[0].worked,r.panel.held],
        [step,t,'night',step,2,id,id==='mammoth'?'hall':'staff',worked,held]);
      eq([r.light,q.v.summary.game],['right',mode.startsWith('new-')?game:previous]);
      const signal=q.evidence.indicators.find(b=>b.k===id);
      const eyes=id==='clear'?tabletLight(px):signal?.eyes??null;
      if(id==='clear'){
        eq(r.tabletWords.lines.at(-1),'Nothing broken right now.');eq(r.prompt,null);
      }else if(id==='mammoth'){
        eq([eyes,r.game.torch,r.prompt],[null,false,null]);
      }else{
        eq(eyes,[[377,0],[377,0]]);
        eq(r.prompt,(mode.startsWith('new-')?tilt:ear)+' ('+(4-worked).toFixed(1)+' s)');
      }
      if(id==='drop')eq([r.pads.loss,r.pads.reported,r.hand],['pose',1,null]);
      if(id==='waiting'||id==='squeeze')eq([r.pads.loss,r.pads.reported,r.panel.use],[null,1,false]);
      light.push({mode,id,eyes});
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
  eq(light[1].eyes,light[2].eyes);
  eq(light.at(-1).eyes,[[0,377],[0,377]]);
  return {record:{game,tree,previous,quality,visits,seal,light,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();eq(args.length,8);
  const [op,dir]=args.slice(6),result=await plates(args.slice(0,6),part);
  console.log('Eyes',JSON.stringify(result.record.light));
  store(result,op,dir);
}
