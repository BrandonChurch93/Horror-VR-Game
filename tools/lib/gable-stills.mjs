// R689. One whole, unmodified moving stereo image per row. All type
// sits in the 60 px margin outside the two 640 px square eye buffers.
// node tools/lib/gable-stills.mjs write|read [recording] [output] [original]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {current as before} from './sill-build.mjs';
import {current} from './gable-build.mjs';
import {folder as prior,readVisit as readOriginal} from './crossing-run.mjs';
import {folder,readVisit} from './gable-run.mjs';
import {compare} from './gable-pair.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1429,'Statue stand-in behind the oak and in front of it in the VR trial',[
    ['installed',12,'In the game  /  Facing the locked box','Flashlight off'],
    ['trial',12,'Trial  /  Same instant and head position','Flashlight off'],
    ['trial',15,'Trial  /  The next flash','Flashlight on']]],
  [1430,'Statue stand-in approaching the guard through the flicker in the VR trial',[
    ['trial',22,'Trial  /  Moving closer','Flashlight off'],
    ['trial',25,'Trial  /  Holding still in the beam','Flashlight on'],
    ['trial',32,'Trial  /  Head reaches the edge','Flashlight on']]],
  [1431,'Statue stand-in at the last turn and the unchanged close-up in emulated VR',[
    ['trial',38,'Trial  /  Turning back into view','Flashlight off'],
    ['trial',42,'Same as the game  /  Close-up','Flashlight on'],
    ['trial',84,'Same as the game  /  Before black','Flashlight on']]]
];
export async function selected(recording,baseline=prior){
  const installed=await readOriginal(baseline,'again');
  const trial=await readVisit(recording??folder,'again',installed);
  const pair=compare(trial.v,installed);
  eq([pair.shots,pair.poses,pair.at,pair.end,pair.black],[20,11,117.5,'caught',true]);
  const before=installed.observations.filter(o=>[12,22].includes(o.s.age));
  eq(before.length,2);
  assert(before.every(o=>o.b.live.equals(o.b.pursuer))&&before[0].b.live.equals(before[1].b.live));
  return {installed,trial};
}

export async function plates(op,recording,dest='out/work/proof446',baseline){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const result=await selected(recording,baseline);
  const {game,tree,manifest}=current,renderer=result.trial.v.card;
  const proof=hash([result.installed.store,result.trial.store]);
  const visits=Object.fromEntries(Object.entries(result).map(([k,o])=>[k,o.visit]));
  const pictures=[],files=new Map(),shown=new Set();
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [id,age,left,lamp] of list){
      const step=7051,old=id==='installed',build=old?before:current;
      const {v,observations,visit}=result[id];
      const items=observations.filter(({s})=>s.step===step&&s.age===age);
      eq(items.length,1);
      const [{s,r,b}]=items,f=s.frames[0],warm=!old;
      eq([v.card,v.summary,v.eye,r.views,r.i,r.game.steps,r.catch.steps,r.phase,r.t],
        [renderer,build,eye,2,s.index,step,age,'caught',117.5]);
      eq([r.game.tablet,s.draw.drawn,r.veil.dark,r.caught.black,r.torch.on,r.caught.beam],
        [false,false,0,false,lamp==='Flashlight on',lamp==='Flashlight on']);
      const right=lamp+'   /   '+(age/hz).toFixed(2)+' s';
      eq(b.live.equals(b.pursuer),old);
      if(age>=42)assert(b.live.equals(result.installed.observations.find(x=>x.s.age===age).b.live));
      eq([f.mode,s.draw.mode,f.copy,r.count,b.live.length,sha(b.live),f.gl],
        ['live','moving',null,f.frame,3*width*eye,f.rgb,[0,1].map(e=>gl(b.live,eye,e))]);
      assert(b.held.equals(b.live)&&b.again.equals(b.live));
      assert(!shown.has(f.rgb));shown.add(f.rgb);
      used.push({id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer:f.mode,live:f.rgb,removed:sha(b.pursuer),manifest:build.manifest,visit,scale:1,crop:'whole'});
      rows.push(Buffer.concat([heading(left,right,warm),b.live]));
    }
    const height=rh*rows.length;assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const buf=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(buf).removeAlpha().raw().toBuffer();
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(row.length*j,row.length*(j+1));
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    files.set(name,buf);
    pictures.push({n,name,width,height,used,bytes:buf.length,sha:sha(buf),master:sha(master),rgb:sha(rgb),metric});
    console.log(name,buf.length,sha(buf));
  }
  eq(files.size,spec.length);
  const doc={game,tree,manifest,renderer,proof,visits,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(doc,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    space([...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(read(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,recording,dest,baseline,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest,baseline);
}
