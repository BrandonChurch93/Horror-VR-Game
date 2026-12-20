// R493. Controller evidence from actual, unaltered stereo pictures.
// node tools/lib/van-xr-plates.mjs GAME SPRINT WALK PAIR_LOG write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {pair} from './van-xr-pair.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepEqual,conf=JSON.parse(read('config/showcase.json'));
const width=1280,height=2100,quality=conf.status.jpgQuality;
// Integer replication preserves both eye fields, including their dark
// corners. Do not substitute the actor-free or restoration frames.
function twice(raw){
  eq(raw.length,640*320*3);
  const out=Buffer.alloc(width*640*3);
  for(let y=0;y<320;y++){
    const row=y*2*width*3;
    for(let x=0;x<640;x++){
      const rgb=raw.readUIntBE((y*640+x)*3,3);
      out.writeUIntBE(rgb,row+x*6,3);
      out.writeUIntBE(rgb,row+x*6+3,3);
    }
    out.copy(out,row+width*3,row,row+width*3);
  }
  return out;
}

async function sheet(n,text,source,dir,folder,rows){
  const {v,report}=source,stack=[],used=[];
  eq([v.eye,v.query.tier,rows.length],[320,'quest',3]);
  let last=-1;
  for(const [i,[id,left,right,alarm]] of rows.entries()){
    const photo=report.photos.find(p=>p.label===id),take=v.shots.find(s=>s.label===id);
    assert(photo&&take&&!photo.black&&take.index>last);
    last=take.index;
    const frame=take.frames[0],webp=read(join(dir,id+'.webp'));
    eq([frame.mask,frame.image.webp,frame.image.rgb],[false,sha(webp),photo.rgb]);
    const raw=await sharp(webp).removeAlpha().raw().toBuffer();
    eq(sha(raw),photo.rgb);
    const b=twice(raw);
    stack.push(heading(left,right,alarm),b);
    used.push({folder,id,left,right,alarm,step:photo.step,t:photo.t,catchStep:photo.catchStep,
      kind:'stereo',scale:2,y:i*700+60,height:640,source:photo.rgb,sha:sha(b)});
  }
  const raw=Buffer.concat(stack);
  eq(raw.length,width*height*3);
  const name=conf.export.statusPicture.replace('NN',n).replace('<what it shows>',text)
    .replace('<width>',width).replace('<height>',height);
  eq(name,basename(name));
  assert(width>=conf.status.pictureWidth[0]&&width<=conf.status.pictureWidth[1]&&height<=conf.status.pictureMaxHeight);
  const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
  return {item:{n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(raw)},file:[name,jpg]};
}

export async function make(game,sprint,walk,file){
  sharp.cache(false);sharp.concurrency(1);
  const {a,b,result}=await pair(game,sprint,walk,file);
  const [fast,slow]=result.visits;
  // These are captions for this pair only. Never silently reuse them if
  // a different outcome, a different eye view or another time is found.
  eq([fast.mode,slow.mode,result.split.last,result.split.sameRGB],['sprint','run-walk',3375,true]);
  eq([fast.landed.t,fast.cover.first.t,fast.cover.search.t,fast.cover.after.t,fast.cover.last.t],
    [55.25,59,59.5,69.5,72]);
  eq([fast.grip.step,slow.grip.step,result.gripGap,result.ruleGap],[3460,3506,46,.75]);
  eq([slow.atCatch.by,slow.atCatch.when,slow.atCatch.t,slow.atCatch.firstShown],
    ['listener','getting in',59.25,12]);
  const eye=(r,label)=>r.eyes.find(p=>p.label===label);
  const under=eye(fast,'step-3582'),hit=eye(slow,'interrupted'),closer=eye(slow,'end-18');
  eq([under.body,under.who,under.t,under.changed],['hidden','search',59.5,[0,0]]);
  eq(eye(fast,'step-3441').words,fast.grip.words);
  eq(eye(slow,'step-3506').words,slow.grip.words);
  eq([hit.phase,hit.body,hit.t,hit.catchStep,closer.phase,closer.catchStep],
    ['caught','entering',59.25,12,'caught',18]);
  for(const p of [hit,closer])assert(p.changed.length===2&&p.changed.every(n=>n>0));
  const escape=await sheet(923,'Sprinting to the van and hiding as the Listener searches in emulated VR',
    a,sprint,'van-sprint',[
      ['step-3375','Running for the van','Both runs start the same way',false],
      ['step-3441','At the van after the sprint','Left grip to hide',false],
      ['step-3582','Under the van','59.5 s   /   Listener out of view',true]
    ]);
  const caught=await sheet(924,'Slowing to a walk and getting caught by the Listener stand-in in emulated VR',
    b,walk,'van-walk',[
      ['step-3506','After slowing to a walk','Left grip at the same edge',false],
      ['interrupted','Caught on the way in','59.25 s   /   Catch step 12',true],
      ['end-18','The Listener stand-in','Catch step 18',true]
    ]);
  const summary={game:result.game,comparison:hash(result),scope:result.scope,
    visits:result.visits.map(({mode,record,observations,grip})=>({mode,record,observations,grip}))};
  return {record:{quality,summary,pictures:[escape.item,caught.item]},files:[escape.file,caught.file]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [game,sprint,walk,file,op,dir,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(game&&sprint&&walk&&file&&dir);
  store(await make(game,sprint,walk,file),op,dir);
}
