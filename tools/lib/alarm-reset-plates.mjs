// R517. node tools/lib/alarm-reset-plates.mjs [--samples] OLD_H OLD_R H R M write|read OUT
// Align both eyes on the same game step. Measure directly on the raw
// stereo pair, before any cropping, headings or JPEG compression.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {audit} from './alarm-reset-check.mjs';
import {options} from './alarm-samples.mjs';
import {original} from './alarm-pixels.mjs';
import {eye} from './alarm-route.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality;
const panels=[
  ['Fire panel before and after the Reset instruction changed in emulated VR',[
    ['hold','silence-last',2655,44,'Holding Silence',2,true,0,true],
    ['old-hold','silence-10',2656,44.25,'Before   /   both buttons named',2,true,1,true],
    ['hold','silence-10',2656,44.25,'Now   /   hold Reset',2,false,1,true]
  ]],
  ['Lifting the left finger and pressing Reset again with time saved in emulated VR',[
    ['retake','reset-4',2851,47.5,'Left finger on Reset',2,true,1,true],
    ['retake','reset-banked',2911,48.5,'After a one-second pause',2,false,1,false],
    ['retake','reset-return',2912,48.5,'Press again   /   1.5 s left',2,false,1,true]
  ]],
  ['Flashlight in the left hand and the right finger finishing the repair in emulated VR',[
    ['mirror','silence-10',2716,45.25,'Flashlight in the left hand',1,true,1,true],
    ['mirror','reset-last',3000,49.75,'Right finger on Reset',2,true,1,true],
    ['mirror','reset-off',3016,50.25,'Green   /   repair complete',1,false,-1,false]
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

// Read the same regions and colours as R516, this time including the
// mirrored hand. Do not count the lettering or the flashlight as a ring.
function signals(px,turn){
  return [0,1].map(e=>{
    const mid=e?305:335;
    let amber=0,red=0,green=0;
    for(let y=280;y<=360;y++)for(let x=250;x<=390;x++){
      const i=3*((2*y+e)*eye+x),r=px[i],g=px[i+1],b=px[i+2];
      if(r>190&&g>125&&b<90){
        assert(turn===1?x>mid:x<mid,'amber on the wrong key');amber++;
      }else if(r>58&&g<75&&b<65&&r>2*g)red++;
      else if(g>160&&r<130&&b>80)green++;
    }
    eq([amber>0,red>0,green>0],[turn>=0,turn>=0,turn<0]);
    return {amber,red,green};
  });
}
export async function plates(dirs,part=false){
  sharp.cache(false);sharp.concurrency(1);
  const {records,summary,seal}=await audit(dirs,part,true);
  if(part)eq(seal,'2819d430835e8289b821da1fd1ce03da1034a314fc3e6f30ec90f267e67c2685');
  const light=[],seen=new Set(),files=[],pictures=[];
  const width=2*eye,height=(eye+60)*3;
  const {game,tree,previous}=summary,visits=summary.evidence.map(a=>a.visit);
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of panels.entries()){
    const n=992+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm,turn,contact]] of rows.entries()){
      const q=records[mode],{px,s,r}=await original(q,id);
      const source=sha(px),index=q.v.shots.indexOf(s);
      eq([s.step,r.state.t,r.phase,r.game.steps,r.views,r.label,r.state.player.room,r.panel.turn,r.panel.use],
        [step,t,'night',step,2,id,'lobby',turn,contact]);
      eq([r.light,q.v.summary.game],[mode==='mirror'?'left':'right',mode.startsWith('old-')?previous:game]);
      const mark=signals(px,turn);light.push({mode,id,mark});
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
  eq(light[1].mark,light[2].mark);
  for(const e of [0,1])for(const k of [3,5]){
    assert(light[4].mark[e].amber>light[k].mark[e].amber,'finger away from the ring');
  }
  return {record:{game,tree,previous,quality,visits,seal,light,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [part,...args]=options(process.argv.slice(2));eq(args.length,7);
  const [op,dir]=args.slice(5),result=await plates(args.slice(0,5),part);
  console.log('Eyes',JSON.stringify(result.record.light));
  store(result,op,dir);
}
