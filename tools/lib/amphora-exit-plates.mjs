// R511. Keep real changes between the two tablet pictures. Every crop
// is a square inside one eye; never resample across the stereo seam.
// node tools/lib/amphora-exit-plates.mjs WALK SHORT PUSH OPEN write|read DIRECTORY
// node tools/lib/amphora-exit-plates.mjs --defence PUSH WARD DARK PREVIOUS write|read DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,lstatSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {saved,measure} from './amphora-exit.mjs';
import {heading} from './second-xr-stills.mjs';
import {store} from './xr-board-plates.mjs';

const cfg=JSON.parse(read('config/showcase.json')),eq=assert.deepEqual;
const width=1280,height=2100,quality=cfg.status.jpgQuality;
const full=[2,0,0,0],lens=[5,74,50,75],bar=[4,75,60,64];
export const order=[
  ['Lifting the tablet for the Storage pipe alert from the sarcophagus in emulated VR',[
    ['push',17056,'First lift   /   Alert hidden','Camera 1',true,full],
    ['push',17100,'Tablet raised','Lobby feed',false,full],
    ['push',17160,'Burst pipe in Storage','Tablet detail',false,lens]
  ]],
  ['Pushing the sarcophagus grip 149 and 151 mm and trying with an open hand in emulated VR',[
    ['short',17245,'149 mm   /   Still inside','Left grip',true,bar],
    ['push',17245,'151 mm   /   Exit accepted','Left grip',false,bar],
    ['open',17245,'151 mm   /   Still inside','Open hand',true,bar]
  ]],
  ['First view out of hiding and the stop at the mummy case in emulated VR',[
    ['push',17296,'First view outside','Room fading in',true,full],
    ['push',17314,'The room is back','Flashlight off',false,full],
    ['push',17416,'Stopped at the case','95 cm forward',false,full]
  ]]
];
async function view(pixels,[scale,l,r,top]){
  const side=640/scale;assert(Number.isInteger(side));
  const raw={width:640,height:320,channels:3},pair=Buffer.alloc(1280*640*3);
  for(const [j,x] of [l,r].entries()){
    assert(x>=0&&x+side<=320&&top>=0&&top+side<=320);
    const eye=await sharp(pixels,{raw}).extract({left:320*j+x,top,width:side,height:side})
      .resize(640,640,{kernel:'nearest'}).raw().toBuffer();
    eq(eye.length,640*640*3);
    if(scale===4){
      // The grey resting grip is further left than either closed grip.
      // Do not trim its outer edge for the sake of a centred headline.
      for(let v=0;v<320;v++)for(let u=0;u<320;u++){
        const value=pixels.readUIntBE(3*(640*v+j*320+u),3);
        if([0x8a8f96,0x58c070,0xe6a23c].includes(value))
          assert(u>x&&u<x+side-1&&v>top&&v<top+side-1);
      }
    }
    for(let y=0;y<640;y++)eye.copy(pair,3*(1280*y+640*j),3*640*y,3*640*(y+1));
  }
  return pair;
}
function confirm(q,k,row,data){
  const r=row,g=r.game;
  eq([r.phase,r.views,r.player.room,r.game.torch,r.torch.on,r.faults.map(t=>[t.code,t.fixedAt])],
    ['night',2,'antiq',false,false,[['J7',122],['J4',-1]]]);
  if(k<17245){
    eq([g.phase,g.tablet,r.words.camera,r.words.jobs[0].words],['hidden',true,1,'Burst pipe (Storage)']);
    const x=data.bands.find(a=>a.k===k).eyes;
    for(const e of x){
      const f=e.bands[2];
      eq(f.sites===f.opaque,k===17056);eq(f.green64>0,k!==17056);
    }
  }else if(k===17245){
    const f=data.finger.find(t=>t.k===k).tests.find(t=>t.mode===q.mode);
    const a=data.visits.find(t=>t.mode===q.mode).grip;
    const held=q.mode!=='open',accepted=q.mode==='push';
    eq([g.phase,a.held,a.accepted,Math.round(1000*a.depth),r.pulses],
      ['hidden',held,accepted,q.mode==='short'?149:151,accepted?4:3]);
    for(const eye of f.eyes)eq(eye.tint,accepted?'green':held?'amber':'grey');
  }else{
    eq([g.phase,g.hidden,g.tablet,r.player.hidden,r.veil.cut>0,!!r.prompt,g.pace],
      ['free',-1,false,null,k===17296,k!==17416,'still']);
    assert(Math.abs(g.z-(k===17416?27.35:28.3))<1e-6);
  }
}
export async function plates(walk,dirs){
  sharp.concurrency(1);sharp.cache(false);
  const all=await saved(walk,dirs),data=measure(all);
  const usedRgb=new Set(),pictures=[],files=[];
  const [lo,hi]=cfg.status.pictureWidth;
  assert(width>=lo&&width<=hi&&height<=cfg.status.pictureMaxHeight);
  for(const [j,[title,rows]] of order.entries()){
    const n=982+j,used=[],stack=[];
    for(const [i,[mode,k,left,note,alarm,crop]] of rows.entries()){
      const q=all.find(t=>t.mode===mode),{v}=q,id='step-'+k;
      const index=v.shots.findIndex(s=>s.label===id);assert(index>=0);
      const s=v.shots[index],packet=s.index,r=v.log[packet],d=v.displays[packet];
      const [f,o,z]=s.frames,b=q.pixels.get(k),source=sha(b);
      eq([s.step,r.game.steps,s.clock,d.clock,f.mask,o.mask,z.mask,d.aligned,d.samePNG,d.eyes,f.frame],
        [k,k,r.clock,r.clock,false,true,false,true,true,f.gl,r.count+1]);
      eq([source,source],[f.image.rgb,z.image.rgb]);assert(!usedRgb.has(source));usedRgb.add(source);
      confirm(q,k,r,data);
      const pixels=await view(b,crop);
      const right='Both eyes at '+crop[0]+'x   /   '+note;
      stack.push(heading(left,right,alarm),pixels);
      used.push({mode,source,index,packet,t:r.t,step:k,id,phase:r.phase,body:r.game.phase,
        words:r.prompt??null,scale:crop[0],crop,frame:0,left,right,alarm,y:i*700+60,height:640,sha:sha(pixels)});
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
  eq(usedRgb.size,9);
  const {game,tree,evidence,visits,seal}=data;
  return {record:{quality,game,tree,evidence,visits,seal,pictures},files};
}

// Show the *last common saved view* before the dark catch. Check both
// complete recordings against the accepted stop. Do not take pixels from
// the obstruction mask, the offline prediction or a reconstructed camera.
export async function defence(push,ward,dark,previous){
  sharp.cache(false);sharp.concurrency(1);
  const {starting,inspect,paired}=await import('./amphora-duel.mjs');
  const {unpack}=await import('./van-xr-pixels.mjs');
  const origin=starting(push),a=await inspect(ward,origin),b=await inspect(dark,origin);
  const link=paired(a,b),duel=hash([origin,[a.facts,b.facts],link]);
  const load=f=>{
    eq(basename(f),f);
    const file=join(previous,f);eq(realpathSync(file),resolve(file));
    assert(lstatSync(file).isFile());return read(file);
  };
  const before=load('record.json'),p=JSON.parse(before);
  eq(p.pictures.map(t=>t.n),[982,983,984]);
  eq([p.game,p.tree,p.visits[1].visit,p.quality],[a.v.summary.game,a.v.summary.tree,origin.visit,quality]);
  const files=p.pictures.map(t=>{
    const jpg=load(t.name);eq(sha(jpg),t.sha);return [t.name,jpg];
  });
  const [step,t,identical]=link.view.at(-1),label='step-'+step;
  eq([step,t,identical,link.control,link.heldUntil],[19654,327.5,false,327.75,342.25]);
  const same=q=>{
    const r=q.v.log[q.v.shots.find(s=>s.label===label).index];
    return [r.t,r.head,r.rig,r.game.x,r.game.z,r.controls];
  };
  eq(same(a),same(b));
  const rows=[
    [b,label,'Flashlight off   /   Closing in','327.50 s',true],
    [a,label,'Flashlight on   /   Held still','327.50 s',false],
    [a,'end-24','Caught after switching off','0.40 s into the catch',true]
  ];
  const stack=[],used=[];
  for(const [i,[q,id,left,note,alarm]] of rows.entries()){
    const {v,get,eyes}=q,index=v.shots.findIndex(s=>s.label===id);assert(index>=0);
    const s=v.shots[index],r=v.log[s.index],obs=eyes[index],d=v.displays[s.index];
    eq([v.eye,r.phase,r.t,r.views,r.game.torch,r.actors[0].lit,d.samePNG,d.aligned],
       [320,i<2?'night':'caught',i<2?t:link.heldUntil,2,i===1,i===1,true,true]);
    if(i===2)eq([r.catch.steps,r.caught.who,r.caught.black],[24,'statue',false]);
    eq(obs.key,id);assert(obs.detail&&obs.detail.length===2);
    const [rgb,,again]=await unpack(s,get,v.eye);
    const source=sha(rgb);eq(source,obs.rgb);assert(rgb.equals(again));
    const pixels=await view(rgb,full),right='Both eyes at 2x   /   '+note;
    stack.push(heading(left,right,alarm),pixels);
    used.push({mode:v.mode,source,index,packet:s.index,t:r.t,step:s.step,id,phase:r.phase,body:r.game.phase,
      words:r.prompt??null,scale:2,crop:full,frame:0,left,right,alarm,y:i*700+60,height:640,sha:sha(pixels)});
  }
  eq(new Set(used.map(u=>u.source)).size,3);
  const master=Buffer.concat(stack);eq(master.length,3*width*height);
  const title='The Statue stand-in at the same instant with the flashlight off and on and the later catch in emulated VR';
  const name=cfg.export.statusPicture.replace('NN',985).replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
  const rgb=sha(await sharp(jpg).removeAlpha().raw().toBuffer());
  const picture={n:985,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb,master:sha(master)};
  const extra={before:sha(before),duel,visits:[a,b].map(x=>x.facts.visit),link};
  return {record:{...p,pictures:[...p.pictures,picture],defence:extra},files:[...files,[name,jpg]]};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),fight=args[0]==='--defence';
  if(fight)args.shift();
  eq(args.length,6);
  const [walk,...dirs]=args.slice(0,-2),[op,out]=args.slice(-2);
  store(fight?await defence(walk,...dirs):await plates(walk,dirs),op,out);
}
