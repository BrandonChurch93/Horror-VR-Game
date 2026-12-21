// R525–526. node tools/lib/recorder-plates.mjs [--samples] H L NEW_H NEW_L read|write DIR
// Each view keeps the two real eye buffers. Detail uses a 2x crop with
// nearest-neighbour sampling; the text bar is outside the game picture.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {audit} from './recorder-check.mjs';
import {wait,hold} from './recorder-replay.mjs';
import {original} from './alarm-pixels.mjs';
import {eye} from './recorder-route.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality;
const panels=[
  ['Camera 4 cutting out and the return past the mammoth in emulated VR',[
    ['new-hold','before',1530,25.25,'Camera 4   /   Sculpture court',2,false,null,false],
    ['new-hold','break',1531,25.5,'The cameras go dark',2,true,0,false],
    ['new-hold','hall',1808,30,'Back through the Great Hall',1,false,0,false]
  ]],
  ['Recorder button from a metre away and the old and new instructions up close in emulated VR',[
    ['new-hold','metre',2447,40.75,'One metre away   /   words over the ring',2,true,0,false],
    ['hold','short',2491,41.5,'Before   /   restart and wait',2,true,0,false],
    ['new-hold','short',2491,41.5,'Now   /   hold the button',2,false,0,false]
  ]],
  ['Taking the left finger off the recorder for one second and pressing again in emulated VR',[
    ['new-lift','tick-16',2731,45.5,'Halfway   /   4 seconds left',2,false,4,true],
    ['new-lift','tick-20',2791,46.5,'Finger off   /   still 4 seconds left',2,true,4,false],
    ['new-lift','tick-21',2806,46.75,'Pressing again   /   timer resumes',2,false,4.25,true]
  ]],
  ['Green recorder light, Camera 4 restored and a switch to Camera 5 in emulated VR',[
    ['new-lift','tick-36',3031,50.5,'Green light   /   recorder fixed',2,false,8,true],
    ['new-lift','clear',3077,51.25,'Camera 4   /   picture restored',2,false,8,false],
    ['new-hold','next',3108,51.75,'Camera 5   /   Antiquities',2,false,8,false]
  ]]
];
const tablet=['before','break','clear','next'];
function crop(id){
  if(id==='hall')return [0,0,0];
  // Left, right and top in native pixels within each separate eye.
  // The tablet is to the left, nearer to the face than the text.
  return tablet.includes(id)?[136,68,228]:[160,160,id==='metre'?160:120];
}
async function detail(b,scale,rect){
  if(scale===1)return b;
  eq(scale,2);
  const eyes=[];
  for(const i of [0,1]){
    eyes.push(await sharp(b,{raw:{width:eye*2,height:eye,channels:3}})
      .extract({left:i*eye+rect[i],top:rect[2],width:320,height:320})
      .resize(eye,eye,{kernel:'nearest'}).raw().toBuffer());
  }
  return sharp({create:{width:2*eye,height:eye,channels:3,background:'#000'}})
    .composite(eyes.map((input,i)=>({input,raw:{width:eye,height:eye,channels:3},top:0,left:i*eye})))
    .removeAlpha().raw().toBuffer();
}

export async function plates(dirs,part=false){
  sharp.cache(false);sharp.concurrency(1);
  const {records,summary,seal}=await audit(dirs,part);
  if(part)eq(seal,'fc5fc50c5490a821e029671b967b8054717edca1d86eb68f0c6eba35cfe21aba');
  const light=[],seen=new Set(),files=[],pictures=[];
  const width=2*eye,height=(eye+60)*3;
  const {game,tree,previous,results}=summary;
  const visits=['control','measured'].flatMap(side=>results.map(q=>q[side].visit));
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of panels.entries()){
    const n=1001+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm,worked,held]] of rows.entries()){
      const q=records[mode],{px,s,r}=await original(q,id);
      const source=sha(px),index=q.v.shots.indexOf(s);
      const at=id==='hall'?'hall':['before','break'].includes(id)?'corridor':'office';
      eq([s.step,r.state.t,r.phase,r.game.steps,r.views,r.label,r.state.player.room,r.state.faults[0]?.worked??null,r.panel.use],
        [step,t,'night',step,2,id,at,worked,held]);
      eq([r.light,q.v.summary.game],['right',mode.startsWith('new-')?game:previous]);
      const ring=r.panel.buttons[0].ring,lit=!!r.boot.lit;
      eq([ring,r.game.torch,!!r.tabletWords],[at==='office'&&worked<8,true,tablet.includes(id)]);
      if(tablet.includes(id)){
        eq([r.tabletWords.camera,!!r.tabletWords.noPicture],[id==='next'?5:4,id==='break']);
        if(worked===8)eq(r.tabletWords.lines.at(-1),'Nothing broken right now.');
        if(id==='next'){
          // The lift receipt has a digest for this draw. The two runs
          // finish on different steps but this view has identical bytes.
          const alt=records['new-lift'].v.shots.find(x=>x.label===id);
          eq(alt.frames[0].image.rgb,source);
          eq(alt.frames[0].gl,s.frames[0].gl);eq(alt.step,s.step);
        }
      }
      if(ring)eq(r.prompt,(mode.startsWith('new-')?hold:wait)+' ('+(8-worked).toFixed(1)+' s)');
      else eq(r.prompt,null);
      const rect=crop(id);
      light.push({mode,id,ring,lit,use:r.panel.use,worked});
      assert(!seen.has(source));seen.add(source);
      const right=(scale===1?'Both eyes':'Detail 2x')+'   /   '+t.toFixed(2)+' s';
      const pixels=await detail(px,scale,rect);
      eq(pixels.length,width*eye*3);
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,id,source,index,packet:s.index,t,step:s.step,frame:0,scale,rect,left,right,alarm,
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
  eq(seen.size,12);
  eq(light.map(q=>q.lit),[true,false,false,false,false,false,true,true,false,true,true,true]);
  return {record:{game,tree,previous,quality,visits,seal,light,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();eq(args.length,6);
  const [op,dir]=args.slice(4),result=await plates(args.slice(0,4),part);
  console.log('Eyes',JSON.stringify(result.record.light));
  store(result,op,dir);
}
