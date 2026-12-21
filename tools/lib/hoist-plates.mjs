// R521–523. node tools/lib/hoist-plates.mjs [--samples] H L S NEW_H NEW_L NEW_S read|write DIR
// Each view keeps the two real eye buffers. Detail uses a 2x crop with
// nearest-neighbour sampling; the text bar is outside the game picture.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {audit} from './hoist-check.mjs';
import {door,alarm as stop} from './hoist-replay.mjs';
import {original} from './alarm-pixels.mjs';
import {eye} from './hoist-route.mjs';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {store} from './xr-board-plates.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality;
const panels=[
  ['Entering the Loading dock and reading the old and new hoist instructions in emulated VR',[
    ['new-hold','lane',2921,48.5,'Inside the Loading dock',1,false,0,false],
    ['hold','panel',3226,53.75,'Before   /   the door never moves',2,true,0,false],
    ['new-hold','panel',3226,53.75,'Now   /   hold until the alarm stops',2,false,0,false]
  ]],
  ['Lifting the left finger for one second halfway through the hoist repair in emulated VR',[
    ['new-lift','tick-12',3436,57.25,'Halfway   /   3 seconds saved',2,false,3,true],
    ['new-lift','tick-16',3496,58.25,'Finger off   /   still 3 seconds',2,true,3,false],
    ['new-lift','tick-17',3511,58.5,'Pressing again   /   time counts',2,false,3.25,true]
  ]],
  ['The same 8 mm press before and after the fix and the clear tablet in emulated VR',[
    ['shallow','tick-24',3616,60.25,'Before   /   only 4.25 seconds counted',2,true,4.25,false],
    ['new-shallow','tick-24',3616,60.25,'Now   /   all 6 seconds counted',2,false,6,true],
    ['new-shallow','clear',3902,65,'Roller door alarm cleared',1,false,6,false]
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

export async function plates(dirs,part=false){
  sharp.cache(false);sharp.concurrency(1);
  const {records,summary,seal}=await audit(dirs,part);
  if(part)eq(seal,'791f6ba1a1a78e1400d6adff84513705d338c70ef59ce7eb92b33b062dd17b40');
  const light=[],seen=new Set(),files=[],pictures=[];
  const width=2*eye,height=(eye+60)*3;
  const {game,tree,previous,results}=summary;
  const visits=['control','measured'].flatMap(side=>results.map(q=>q[side].visit));
  assert(width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of panels.entries()){
    const n=998+j,stack=[],used=[];
    for(const [i,[mode,id,step,t,left,scale,alarm,worked,held]] of rows.entries()){
      const q=records[mode],{px,s,r}=await original(q,id);
      const source=sha(px),index=q.v.shots.indexOf(s);
      eq([s.step,r.state.t,r.phase,r.game.steps,r.views,r.label,r.state.player.room,r.state.faults[0].worked,r.panel.use],
        [step,t,'night',step,2,id,'dock',worked,held]);
      eq([r.light,q.v.summary.game],['right',mode.startsWith('new-')?game:previous]);
      const ring=r.panel.buttons[0].ring,lit=r.dome.light>0;
      eq([ring,lit,r.game.torch],[worked<6,worked<6,id!=='lane']);
      if(id==='clear'){
        eq(r.tabletWords.lines.at(-1),'Nothing broken right now.');eq(r.prompt,null);
      }else if(id==='lane'||!lit)eq(r.prompt,null);
      else eq(r.prompt,(mode.startsWith('new-')?stop:door)+' ('+(6-worked).toFixed(1)+' s)');
      light.push({mode,id,ring,lit,use:r.panel.use,worked});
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
  eq(light.map(q=>q.lit),[true,true,true,true,true,true,true,false,false]);
  return {record:{game,tree,previous,quality,visits,seal,light,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();eq(args.length,8);
  const [op,dir]=args.slice(6),result=await plates(args.slice(0,6),part);
  console.log('Eyes',JSON.stringify(result.record.light));
  store(result,op,dir);
}
