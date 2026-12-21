// R509. Full stereo views taken at displayed steps, not composite
// game states. The left/right labels occupy a strip outside each view.
// node tools/lib/amphora-plates.mjs R507_EARLY SLOW SOFT FAST FAST204 FAST205 write|read DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {modes} from './amphora-live.mjs';
import {prior} from './sarcophagus-check.mjs';
import {verify,inspect} from './amphora-check.mjs';
import {handPicture,crossing,lastPose} from './amphora-pair.mjs';
import {meter} from './amphora-sight.mjs';

const eq=assert.deepEqual,cfg=JSON.parse(read('config/showcase.json'));
export const layout=[
  ['The amphora breaking on a walk and staying intact in the same view while sneaking in emulated VR',[
    ['slow',11527,'One step before the pot','Walking',false],
    ['slow',11528,'The amphora breaks','Walking',true],
    ['soft',11536,'The pot stays intact','Same view, sneaking',false]
  ]],
  ['Pulling the sarcophagus open and looking out after the pot breaks in emulated VR',[
    ['slow',11891,'Taking the grip','Left hand',false],
    ['slow',11903,'The grip turns green','201 mm pull',false],
    ['slow',12065,'Looking out from cover','Flashlight off',false]
  ]],
  ['The Listener stand-in dropping out of sight and reappearing from the sarcophagus in emulated VR',[
    ['slow',12125,'202 s   /   Left of the case','Listener approaching',false],
    ['slow',12185,'203 s   /   Head out of sight','At the hiding spot',true],
    ['slow',12245,'204 s   /   Back on the left','Listener searching',false]
  ]],
  ['Sprinting to the sarcophagus and pulling 201, 204 and 205 mm in emulated VR',[
    ['fast',11754,'201 mm   /   Still outside','After the sprint',true],
    ['fast204',11754,'204 mm   /   Still outside','Same starting grip',true],
    ['fast205',11754,'205 mm   /   Entry accepted','Same starting grip',false]
  ]]
];

function confirm({p,v,proof,test,picture},s,i){
  const row=v.log[s.index],g=row.game,k=s.step;
  eq([k,s.clock,row.phase,row.views,row.player.room,row.faults[0].fixedAt,g.tablet,g.torch,row.torch.on],
    [g.steps,row.clock,'night',2,'antiq',122,false,false,false]);
  if(k<=11537){
    eq([g.phase,g.pace,row.pottery[0].drawn,row.pottery[1].drawn],
      ['free',p.mode==='soft'?'sneak':'walk',k===11528?'broken':'standing','standing']);
    return;
  }
  if(k<=p.request){
    const ok=k===p.request&&proof.cover.entered;
    eq([k,row.cur.code,row.cur.given,row.cur.held,row.cur.spent,g.phase,row.pulses],
      [k===p.request?p.request:p.grasp,'H17',true,true,ok,'free',ok?3:2]);
    if(k===p.request)eq([s.frames[0].image.rgb,picture.packet],[picture.rgb,s.index]);
    eq(proof.grip.mm,p.mm);
    assert(Math.abs(proof.grip.stroke-p.mm)<.001);
    return;
  }
  eq([p.mode,g.phase,g.hidden,row.player.hidden,row.hide.on,row.veil.cut,proof.cover.at],
    ['slow','hidden',16,'H17',true,0,199.75]);
  const t=test.rows[i];
  eq([t.k,t.t,t.who,t.signal,t.head,t.clears],[k,(k-5)/hz,k<12185?'hunt':'search',true,k!==12185,k===12125||k===12245]);
  if(k===12185)eq(t.eyes.map(e=>[e.raw,e.head]),[[284,0],[280,0]]);
}

export async function plates(before,dirs){
  sharp.concurrency(1);sharp.cache(false);
  eq([hz,dirs.length],[60,modes.length]);
  const source=prior(before),all={},visits=[],pictures=[],files=[],usedRgb=new Set();
  for(const [i,mode] of modes.entries()){
    const complete=i<2;
    const q=complete?await inspect(dirs[i],source):verify(dirs[i],source);
    eq([q.p.mode,q.v.eye],[mode,320]);
    const picture=await handPicture(q),test=complete?await meter(q):null;
    const {visit,observations,eyes,commands}=q.proof;
    visits.push({mode,visit,observations,commands,complete,eyes:eyes??null,
      analysis:complete?hash(test.summary):null,picture});
    all[mode]={...q,test,picture};
  }
  const pair=crossing(all.slow,all.soft),edge=lastPose(all.fast,all.fast204,all.fast205);
  const width=1280,height=2100,quality=cfg.status.jpgQuality;
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of layout.entries()){
    const n=978+j,used=[],stack=[];
    for(const [i,[mode,k,left,note,alarm]] of rows.entries()){
      const q=all[mode],{v,dir}=q,id='step-'+k;
      const index=v.shots.findIndex(s=>s.label===id);assert(index>=0,id);
      const s=v.shots[index],packet=s.index,row=v.log[packet],d=v.displays[packet];
      confirm(q,s,index);
      const [f,o,z]=s.frames;
      eq([f.mask,o.mask,z.mask,d.aligned,d.samePNG,d.eyes,f.frame],[false,true,false,true,true,f.gl,row.count+1]);
      const raw=read(join(dir,id+'.webp'));
      eq(sha(raw),f.image.webp);
      const rgb=await sharp(raw).removeAlpha().raw().toBuffer();
      if(q.test){
        const [normal,,restored]=await unpack(s,key=>read(join(dir,key)),320);
        assert(normal.equals(rgb)&&rgb.equals(restored));
      }else eq([k,sha(rgb)],[q.picture.k,q.picture.rgb]);
      const source=sha(rgb);
      eq([source,source],[f.image.rgb,z.image.rgb]);assert(!usedRgb.has(source));usedRgb.add(source);
      const pixels=await sharp(rgb,{raw:{width:640,height:320,channels:3}})
        .resize(width,640,{kernel:'nearest'}).raw().toBuffer();
      const right='Both eyes at 2x   /   '+note;
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,source,index,packet,t:row.t,step:s.step,id,phase:row.phase,body:row.game.phase,
        words:row.prompt??null,scale:2,frame:0,left,right,alarm,y:i*700+60,height:640,sha:sha(pixels)});
    }
    const master=Buffer.concat(stack);eq(master.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(master,{raw:{width,height,channels:3}})
      .jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)});
    files.push([name,jpg]);
  }
  eq(usedRgb.size,12);
  return {record:{quality,visits,pair,edge,pictures},files};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,8);
  const [before,...dirs]=args.slice(0,-2),[op,out]=args.slice(-2);
  store(await plates(before,dirs),op,out);
}
