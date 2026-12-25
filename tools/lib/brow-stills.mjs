// R677. Rows flagged as tests are diagnostic draws of the same two eyes.
// Never brighten, crop, outline or edit the recorded frame. Captions sit above it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {reopen} from './brow-run.mjs';
import {lamps} from './brow-lamp-run.mjs';
import {game,manifest,delivery} from './casket-id.mjs';
import {views} from './brow-live.mjs';
import {fitting} from './brow-light.mjs';
import {drum} from './brow-plinth.mjs';
import {validate,verifyRejection} from './brow-meter.mjs';

const eq=assert.deepStrictEqual,w='out/work/',rd=fs.readFileSync;
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1388,'First glimpse of the Statue at the right edge and two lighting tests in emulated VR',[
    ['lid',38085,'live','At the right edge','In game'],
    ['spot',38085,'low','Display light on the aisle','Test only  /  9 cd'],
    ['stone',38085,'high','Light on the pedestal only','Test only  /  high']]],
  [1389,'Statue crossing the case with two pedestal light levels in emulated VR',[
    ['lid',38116,'live','The search begins','In game'],
    ['stone',38116,'low','Light on the pedestal only','Test only  /  low'],
    ['stone',38116,'high','Light on the pedestal only','Test only  /  high']]],
  [1390,'Sarcophagus opening with two extra slots and with the lining removed in emulated VR',[
    ['lid',38146,'live','Through the sarcophagus','In game'],
    ['lid',38146,'brow','Two extra slots above','Test only'],
    ['lid',38146,'room','Lining removed','Test only']]],
  [1391,'Statue stand-in searching outside the sarcophagus and returning to patrol in emulated VR',[
    ['lid',38131,'live','The Statue passes close','In game'],
    ['lid',38191,'live','Still searching','In game'],
    ['lid',38836,'live','Back on patrol','In game']]]
];
async function run(){
  const dest=w+'proof434';
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const files=new Map(),pictures=[],seen=new Set();
  sharp.cache(false);sharp.concurrency(1);
  const readAudit=kind=>JSON.parse(rd(w+kind+'524.json'));
  const audit={lid:readAudit('pixels'),spot:readAudit('display'),stone:readAudit('stone')};
  const {lid,spot,stone}=audit;
  validate(spot,false);verifyRejection(stone);
  eq([spot.fitting,stone.fitting],[fitting,drum]);
  eq(spot.control,sha(rd(w+'pixels524.json')));eq(stone.control,spot.control);
  const cache={lid:reopen(lid.visit),spot:lamps(spot.light),stone:lamps(stone.light,true)};
  const basis=cache.lid.v;
  eq([basis.summary.game,basis.summary.tree,basis.summary.manifest],[game,delivery.expectedTree,manifest]);
  assert(basis.card.includes('SwiftShader'));
  for(const [n,title,items] of spec){
    const used=[],blocks=[];
    for(const [side,k,layer,left,right] of items){
      const {v,layers,digest,get}=cache[side];
      eq([v.device,v.eye,v.first.night,v.first.seed,v.mode],['Meta Quest 3',640,1,12,'veil']);
      eq([v.version,v.card,v.commands,v.beats],[basis.version,basis.card,basis.commands,basis.beats]);
      const shots=v.shots.filter(s=>s.step===k&&!(s.age??0));
      const evidence=(side==='lid'?lid.results:audit[side].result).filter(t=>t.step===k);
      eq([shots.length,evidence.length],[1,1]);assert(views.includes(k));
      const [s]=shots,[q]=evidence,r=v.log[s.index],f=s.frames.find(t=>t.mode===layer);
      const current=layer==='live';
      eq([r.game.steps,r.clock,r.views,s.frames[0].frame,s.draw.mode,s.draw.drawn],
        [k,s.clock,2,r.count,'moving',false]);
      eq([r.phase,r.player.room,r.player.hidden,r.game.torch,r.game.tablet,r.tablet,r.game.phase,r.veil.dark],
        ['night','antiq','H17',false,false,false,'hidden',0]);
      eq([r.actors[0].mode,r.actors[0].lit],[q.mode,false]);
      eq(r.prompt,'Left grip on the edge, pushed open: get out');
      eq([f.rgb,f.copy,!!f.image.delta],[q.images[layer],null,!current]);
      eq([q.images.live,q.images.held,q.images.again],Array(3).fill(lid.results.find(t=>t.step===k).images.live));
      const b=await layers(s),out=b[layer];
      eq([sha(out),out.length],[f.rgb,width*640*channels]);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
      assert(!seen.has(f.rgb),layer+' '+k);seen.add(f.rgb);
      used.push({side,record:digest,visit:sha(get('visit.json.gz')),mode:v.mode,step:k,age:0,layer,
        eye:v.eye,source:f.image.webp,game,live:q.images.live,rgb:f.rgb,frame:f.frame,
        display:sha(out),left,right,crop:'whole',scale:1,onGPU:false,y:band+blocks.length*heightPerRow});
      blocks.push(Buffer.concat([heading(left,right,!current),out]));
    }
    const height=blocks.length*heightPerRow;assert(height<=config.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(blocks);eq(master.length,width*height*channels);
    const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    const metric=blocks.map((v,i)=>{
      const a=rgb.subarray(v.length*i,v.length*(i+1));let sum=0;
      for(let j=0;j<a.length;j++)sum+=Math.abs(v[j]-a[j]);
      const mean=+(sum/v.length).toFixed(5);assert(mean<8);
      return {y:i*heightPerRow,rgb:sha(a),mean};
    });
    files.set(name,b);pictures.push({name,n,width,height,used,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
    console.log(name,b.length,sha(b));
  }
  eq(seen.size,12);
  const record={game,tree:basis.summary.tree,manifest,render:'software',software:true,
    commands:basis.commands,renderer:basis.card,band,quality,pictures};
  const serial=Buffer.from(JSON.stringify(record,null,2)+'\n');files.set('record.json',serial);
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+[...files.values()].reduce((t,b)=>t+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [name,b] of files)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  for(const [name,b] of files)assert(rd(join(dest,name)).equals(b),name);
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  console.log('record.json',op,sha(serial));
}
await run();
