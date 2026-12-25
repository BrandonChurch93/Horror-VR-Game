// R691. One whole, unmodified moving stereo image per row. All type
// sits in the 60 px margin outside the two 640 px square eye buffers.
// node tools/lib/bellwire-stills.mjs write|read [recording] [output]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash} from './listener-walk.mjs';
import {current} from './sill-build.mjs';
import {open} from './bellwire-run.mjs';
import {windows} from './bellwire-route.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=2*eye,band=60,rh=eye+band,quality=cfg.jpgQuality;
export const spec=[
  [1435,'Phone alert, left grip exit from the tent and a run past the mammoth in emulated VR',[
    ['now',16275,0,'Inside the tent  /  Staff room phone alert','271 s'],
    ['now',16356,0,'Left hand slides the flap aside','272.5 s'],
    ['now',17033,0,'Great Hall  /  Running past the mammoth','283.75 s']]],
  [1436,'Handset in the left glove and the Lamplighter interrupting the repair in emulated VR',[
    ['now',17807,0,'Staff room  /  Taking the handset','296.75 s'],
    ['now',17940,0,'Last live view  /  Halfway through the repair','298.75 s'],
    ['now',17941,42,'Lamplighter stand-in  /  Caught at the phone','299 s']]],
  [1437,'Two longer waits and the Statue catching the guard at the tent and in the Great Hall in emulated VR',[
    ['later',18541,42,'Wait to 307 s  /  Statue catch at the tent','309 s'],
    ['clear',20888,0,'Wait to 337 s  /  Run into the Great Hall','348 s'],
    ['clear',20926,42,'Second run  /  Statue catch by the mammoth','348.75 s']]]
];

export async function plates(op,recording,dest='out/work/proof448'){
  return compose(op,recording,dest,open,spec,windows,verify);
}
function verify({id,step,age,lcd,warm,s,r}){
  if(lcd)eq(s.draw.strip[1],'Broken: Phone (Staff room)');
  if(step===16356)eq([r.cur.held,r.cur.spent,r.cur.code,r.pulses,r.intent.use],
    [true,true,'H12',4,true]);
  if(step===17033||step===20888)eq([r.player.room,r.game.phase,r.game.pace],['hall','free','run']);
  if(step===17807||step===17940){
    eq([r.phone.held,r.phone.real,r.phone.body,r.alerts[1].worked,r.alerts[1].fixedAt],
      [true,true,'phone_handset@J2',step===17807?0:2,-1]);
  }
  if(warm)eq([r.catch.who,r.result.caughtBy,r.result.faultsAtEnd,age],
    [id==='now'?1:0,id==='now'?'lamp':'statue',['J2'],42]);
}
// Keep image production and byte checks identical across related
// recordings, but let each route validate its own captions and actions.
export async function compose(op,recording,dest,load,spec,windows,verify,{ending=false}={}){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const {store,result}=await load(recording);
  const {game,tree,manifest}=current,renderer=Object.values(result)[0].v.card;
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
      // The daybreak observer keeps recording on the same frozen game
      // step after a win. Only those shots have a separate display age.
      const home=ending&&(r.phase==='dawn'||r.phase==='title');
      eq([v.card,v.summary,v.eye,r.views,r.i,r.game.steps,home?r.clock-v.interruption.clock:r.catch?.steps??0],
        [renderer,current,eye,2,s.index,step,age]);
      // The same rule step can be a raised tablet in one visit and a
      // grip on a locker in another. Use that visit's own button edges.
      const periods=Array.isArray(windows)?windows:windows[id];
      const lcd=periods.some(([start,end])=>step>=start&&step<end);
      eq([r.game.tablet,s.draw.drawn,r.veil.dark,!!r.caught?.black],[lcd,lcd,0,false]);
      eq(right,home?r.nightClock:r.t+' s');
      verify({id,step,age,lcd,warm,s,r,b});
      eq([f.mode,s.draw.mode,f.copy,r.count,b.live.length,sha(b.live),f.gl],
        ['live','moving',null,f.frame,3*width*eye,f.rgb,[0,1].map(e=>gl(b.live,eye,e))]);
      if(home){
        eq([s.age,r.night,r.result.win,r.result.endT,Object.keys(b)],[age,1,true,r.t,['live']]);
      }else assert(b.held.equals(b.live)&&b.again.equals(b.live));
      // In this observer a fully raised LCD is compared to its own
      // blanked strip, never to an unrelated actor in the room.
      const omit=home||ending&&lcd;
      if(ending)eq([!!b.pursuer,!!b.clear],[!omit,lcd]);
      assert(!shown.has(f.rgb));shown.add(f.rgb);
      used.push({id,step,age,t:r.t,eye,beam:r.torch.on,left,right,warm,y:band+rows.length*rh,
        frame:f.frame,layer:f.mode,live:f.rgb,removed:omit?null:sha(b.pursuer),manifest,visit,scale:1,crop:'whole'});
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
