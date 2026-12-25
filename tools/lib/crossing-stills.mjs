// R688. One whole, unmodified moving stereo image per row. All type
// sits in the 60 px margin outside the two 640 px square eye buffers.
// node tools/lib/crossing-stills.mjs write|read [recording] [output]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './sill-build.mjs';
import {open} from './crossing-run.mjs';
import {windows} from './crossing-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1426,'Motion sensor alert and the Statue catch in the Great Hall in emulated VR',[
    ['quiet',5536,0,'Great Hall  /  Motion sensor alert','92.25 s'],
    ['quiet',5639,0,'Sneaking past the cases','93.75 s'],
    ['quiet',5656,42,'Statue stand-in  /  Caught','94.25 s']]],
  [1427,'Sprint into the Armour hall and the last keypad press with the left glove in emulated VR',[
    ['dash',6113,0,'Sprinting through the arch','101.75 s'],
    ['dash',6691,0,'Left finger holding Enter','111.5 s'],
    ['dash',6706,0,'Motion sensor fixed','111.75 s']]],
  [1428,'Checking the repair and getting caught or leaving the tablet down at the sentry box in emulated VR',[
    ['again',6800,0,'Checking the repair','Tablet up'],
    ['again',7051,42,'Caught at the sentry box','117.5 s'],
    ['clear',7261,0,'Same run without the last check','Free at 121 s']]]
];

export async function plates(op,recording,dest='out/work/proof445'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const {store,result}=await open(recording);
  const {game,tree,manifest}=current,renderer=result.quiet.v.card;
  const pictures=[],files=new Map(),shown=new Set();
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const used=[],rows=[];
    for(const [id,step,age,left,right] of list){
      const {v,observations,visit}=result[id];
      const selected=observations.filter(({s})=>s.step===step&&(s.age??0)===age);
      eq(selected.length,1);
      const [{s,r,b}]=selected,f=s.frames[0],warm=r.phase==='caught';
      eq([v.card,v.summary,v.eye,r.views,r.i,r.game.steps,r.catch?.steps??0],
        [renderer,current,eye,2,s.index,step,age]);
      const lcd=windows(id).some(([start,end])=>step>=start&&step<end);
      eq([r.game.tablet,s.draw.drawn,r.veil.dark,!!r.caught?.black],[lcd,lcd,0,false]);
      if(lcd)eq(s.draw.strip[1],id==='again'?'Nothing broken right now.':'Broken: Motion sensor (Armour hall)');
      if(right.endsWith(' s'))eq(right.replace('Free at ',''),r.t+' s');
      if(step===6691)eq([r.keys.pressed,r.keys.turn,r.prompt],[3,3,'Hold the ringed key: 4 of 4 (0.3 s)']);
      if(step===6706)eq([r.keys.pressed,r.keys.turn,r.tell.colour],[3,-1,'#30d060']);
      if(step===7261)eq([r.game.hidden,r.actors[0].mode,r.game.focus],[-1,'patrol',{kind:'hide',i:10}]);
      eq([f.mode,s.draw.mode,f.copy,r.count,b.live.length,sha(b.live),f.gl],
        ['live','moving',null,f.frame,3*width*eye,f.rgb,[0,1].map(e=>gl(b.live,eye,e))]);
      assert(b.held.equals(b.live)&&b.again.equals(b.live));
      assert(!shown.has(f.rgb));shown.add(f.rgb);
      used.push({id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer:f.mode,live:f.rgb,removed:sha(b.pursuer),manifest,visit,scale:1,crop:'whole'});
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
  const doc={game,tree,manifest,renderer,proof:hash(store),visits:store.records,band,quality,pictures};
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
  const [op,recording,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,recording,dest);
}
