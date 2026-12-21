// QA 14: uncropped, unbrightened flat frames at the original size.
// node tools/lib/stride-plates.mjs GAME TREE MANIFEST ROOT write|read OUTPUT
// A header takes no pixels from the game. These are not headset pictures.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,active,meet,per,dt,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {review} from './stride-read.mjs';
import {width,height as frameHeight} from './stride-live.mjs';

const eq=assert.deepEqual,band=60;
const {status,export:pattern}=JSON.parse(read('config/showcase.json'));
const height=(band+frameHeight)*2,quality=status.jpgQuality;
// The matched half-second checkpoint stays in the test. For the sheet,
// show the ears on the return pass and in mid-lunge, with separate times.
const same=meet+per*2+1,search=meet+4*per+1,lunge=meet+per+1;
const panels=[
  ['Running backward in the Service corridor and stopping four metres farther back',[
    ['dry',active-per*3,'Running backward','4 m left in the sprint',false],
    ['dry',active+per,'Stopping in the corridor','The hunt starts out of sight',true]
  ]],
  ['The Listener stand-in closing in during the last half second before contact',[
    ['wet',meet-per*2,'The Listener closes in','Half a second to contact',false],
    ['wet',meet,'One step from the catch','Last view before contact',true]
  ]],
  ['Listener stand-in searching after the early stop and lunging after the late stop',[
    ['early',search,'Search after the 55.00 s stop','1 s after the contact check',false],
    ['wet',lunge,'Catch after the 55.25 s stop','0.25 s after the contact check',true]
  ]]
];

export async function plates(game,tree,pin,dir){
  const {summary,retained}=await review(game,tree,pin,dir);
  const {records:{dry,wet,pause,early}}=summary;
  eq([dry.wet,wet.wet,pause.wet,early.wet],[false,true,true,true]);
  eq([dry.heard,wet.heard,pause.heard,early.heard],[55.25,55.25,55.25,55]);
  eq([wet.age,early.age,wet.contact,early.contact],[2.5,2.5+dt,meet/hz,meet/hz]);
  eq([wet.node,early.node,wet.hide,early.hide],[early.node,wet.node,-1,-1]);
  eq([dry.end,wet.end,pause.end,early.end],['title','title','title','night']);
  eq([wet.catch,early.catch],['idle',null]);
  const at=(name,k)=>summary.records[name].frames.find(f=>f.k===k);
  eq([at('early',same).mode,at('early',same).phase,at('wet',same).phase,at('wet',same).lunge],
    ['search','night','caught',1]);
  const a=at('early',search),b=at('wet',lunge);
  eq([a.mode,a.phase,a.t-early.contact,b.phase,b.lunge,(b.k-meet-1)/hz],
    ['search','night',1,'caught',.5,.25]);
  eq(at('dry',active+per).mode,'hunt');
  for(const k of [meet-per*2,meet]){
    const f=at('wet',k);eq([f.phase,f.mode,f.heard],['night','hunt',wet.heard]);
  }
  eq([width,frameHeight,height],[1280,720,1560]);
  assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
  const pictures=[],files=[];
  for(const [index,[label,pair]] of panels.entries()){
    const n=934+index;
    const name=pattern.statusPicture.replace('NN',n).replace('<what it shows>',label)
      .replace('<width>',width).replace('<height>',height);
    const used=[],stack=[];
    for(const [i,[run,k,left,right,alarm]] of pair.entries()){
      const f=at(run,k),b=retained[run].get(k);
      eq([f.kept,f.room,sha(b),b.length],[true,'corridor',f.rgb,width*frameHeight*3]);
      stack.push(heading(left,right,alarm),b);
      used.push({run,k,t:f.t,mode:f.mode,phase:f.phase,left,right,alarm,
        y:i*(frameHeight+band)+band,height:frameHeight,source:f.rgb});
    }
    const pixels=Buffer.concat(stack);eq(pixels.length,3*width*height);
    const jpg=await sharp(pixels,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(pixels)});
    files.push([name,jpg]);
  }
  eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.source))).size,6);
  return {record:{quality,summary,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,tree,pin,root,op,out,...extra]=process.argv.slice(2);eq(extra,[]);
  store(await plates(game,tree,pin,root),op,out);
}
