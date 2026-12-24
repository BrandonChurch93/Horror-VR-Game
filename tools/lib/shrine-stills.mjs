// R666. Only unaltered moving frames. Check the actual grip, cover,
// rule state and clock for each caption, with both 640 px eyes intact.
// Recreate with node tools/lib/shrine-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof423',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial512.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1348,'Tomb approach and the Statue catch during the shrine entry in emulated VR',[
    ['early',41653,0,'At the tomb entrance','Three repairs finished','free','patrol'],
    ['early',41907,0,'Pulling the shrine door','The hunt has started','free','chase'],
    ['early',41911,22,'Caught on the way in','22 steps after contact','entering','chase']]],
  [1349,'Missing the left grip and getting inside the gilded shrine in emulated VR',[
    ['save',41659,0,'The first squeeze misses','Out of reach','free','patrol'],
    ['save',41700,0,'After a fresh squeeze','20 cm pull','free','patrol'],
    ['save',41793,0,'First clear view from inside','Unseen by the Statue','hidden','patrol']]],
  [1350,'Statue stand-in passing and catching the guard inside the shrine in emulated VR',[
    ['save',42105,0,'On patrol outside','Hidden until dawn','hidden','patrol'],
    ['seen',41910,0,'Entering a quarter second later','The Statue saw the entry','hidden','open'],
    ['seen',41911,22,'Caught inside','The Statue lunges','hidden','open']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels513.json'),proof=JSON.parse(book),root=w+'/shrine513-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
   [true,pin.game,5,[],proof.receipt]);
eq([proof.pairs.delay,proof.pairs.firstGrip,proof.pairs.actor],[.25,41700,41791]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right,cover,action] of items){
    const dir=root+mode,layer='live',id=dir+' '+k+' '+age;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq([v.mode,v.eye,v.device,v.card],[mode,640,'Meta Quest 3',receipt.test.name]);
      assert(/NVIDIA.*T4/.test(v.card));
      cache.set(dir,{visit,v});
    }
    const {visit,v}=cache.get(dir);
    const shots=v.shots.filter(t=>t.step===k&&(t.age??0)===age);
    assert(!seen.has(id));seen.add(id);
    const audit=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
    eq([shots.length,audit.length],[1,1],id);
    const [q]=audit,[s]=shots,row=v.log[s.index],f=s.frames[0];
    eq([row.game.steps,s.clock,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,row.clock,row.count,2,'moving',layer,null]);
    const caught=cover==='entering'||age>0;
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,row.night,row.seed],
       [caught?'caught':'night',false,cover,q.live,1,1180]);
    eq([row.water,row.wheel.work,row.veil.dark,row.outage,row.game.torch,row.player.room],
       [[],6,0,false,false,'antiq']);
    eq([row.actors[0].mode,row.figures[0].shown,q.action,q.cover,q.black],
       [action,true,action,cover,false]);
    eq(row.alerts.map(r=>[r.code,r.fixedAt]),[['J4',125.25],['J11',358.25],['J7',683.75]]);
    if(k===41659)eq([row.near,row.controls.left.buttons[1],row.cur.held,row.cur.d],[false,1,false,0]);
    if(k===41907||k===41700)eq([q.grip.held,q.grip.spent,q.pull],[true,true,.2]);
    if(cover==='hidden')eq(row.player.hidden,'H18');
    if(k===41793)eq(q.k,proof.stats.find(r=>r.mode==='save').clear);
    if(n===1350)assert(q.eyes.every(e=>e.body.strong>0),id);
    const images=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=images.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(images.again.equals(images.held)&&images.held.equals(out));
    used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,game:pin.game,
      live:f.rgb,rgb:f.rgb,frame:f.frame,draw:f.frame,display:sha(out),left,right,crop:'whole',
      scale:1,x0:[0,0],y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(left,right,false),out]));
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
const {game,tree,manifest}=pin,record={game,tree,manifest,render,band,quality,pictures};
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
