// R690. One whole, unmodified moving stereo image per row. All type
// sits in the 60 px margin outside the two 640 px square eye buffers.
// node tools/lib/awning-stills.mjs write|read [recording] [output]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './sill-build.mjs';
import {open} from './awning-run.mjs';
import {windows} from './awning-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1432,'Sprint past the cases and a left hand slide at the campaign tent in emulated VR',[
    ['run',7533,0,'Armour hall  /  Sprint past the cases','125.5 s'],
    ['run',7715,0,'Left grip on the tent flap','128.5 s'],
    ['run',7726,0,'Hand slides 201 mm','128.75 s']]],
  [1433,'Sneaking to the tent, the phone alert and the Statue passing in emulated VR',[
    ['sneak',8794,0,'Quiet approach to the same tent','146.5 s'],
    ['sneak',16275,0,'Staff room phone alert','271 s'],
    ['sneak',18211,0,'Inside  /  Statue on patrol','303.5 s']]],
  [1434,'Short slide at the tent and the Statue stand-in catching the guard outside in emulated VR',[
    ['short',7726,0,'Hand stops at 199 mm','128.75 s'],
    ['short',18211,0,'Still outside  /  Statue hunting','303.5 s'],
    ['short',18226,42,'Statue stand-in  /  Caught','303.75 s']]]
];

export async function plates(op,recording,dest='out/work/proof447'){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const {store,result}=await open(recording);
  const {game,tree,manifest}=current,renderer=result.run.v.card;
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
      const lcd=windows.some(([start,end])=>step>=start&&step<end);
      eq([r.game.tablet,s.draw.drawn,r.veil.dark,!!r.caught?.black],[lcd,lcd,0,false]);
      if(lcd)eq(s.draw.strip[1],'Broken: Phone (Staff room)');
      eq(right,r.t+' s');
      if(step===7726)eq([r.cur.held,r.cur.spent,r.cur.code,r.pulses,Math.round(1000*r.cur.d)],
        [true,id==='run','H12',id==='run'?3:2,id==='run'?200:199]);
      if(id==='sneak'&&step>8794)eq([r.game.hidden,r.game.phase,r.hide.on],[11,'hidden',true]);
      if(id==='short')eq([r.game.hidden,r.game.phase],[-1,'free']);
      if(step===18211)eq([r.actors[0].mode,r.game.torch,r.actors[0].sees],
        [id==='sneak'?'patrol':'chase',false,id==='short']);
      if(warm)eq([r.catch.who,r.result.caughtBy,r.t],[0,'statue',303.75]);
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
  const doc={game,tree,manifest,renderer,proof:hash(store),visits:Object.fromEntries(Object.entries(result).map(([k,v])=>[k,v.visit])),band,quality,pictures};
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
