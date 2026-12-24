// R668. Only unaltered moving frames. Check the actual grip, cover,
// rule state and clock for each caption, with both 640 px eyes intact.
// Recreate with node tools/lib/jamb-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof425',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial515.package')),prior=JSON.parse(rd(w+'/trial514.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1354,'Shrine grip instruction before and after the turn fix in both emulated eyes',[
    ['oldMiss',41925,0,'Before: the start is missing','Last step before contact'],
    ['miss',41925,0,'Now: the full instruction','Same head turn']]],
  [1355,'Turning with the left grip and finishing the shrine pull in emulated VR',[
    ['miss',41917,0,'Turning with the left grip','Before the text moves'],
    ['miss',41918,0,'The instruction moves once','One step later'],
    ['miss',41922,0,'The pull reaches 20 cm','The hunt is still on']]],
  [1356,'Two shrine entries a quarter second apart and the Statue stand-in lunging in emulated VR',[
    ['save',41910,0,'Hidden in the shrine','The guard stays unseen'],
    ['seen',41910,0,'Entry a quarter second later','Same time of night'],
    ['seen',41911,72,'Caught inside','The Statue lunges']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels515.json'),proof=JSON.parse(book),root=w+'/jamb515-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
   [true,pin.game,9,[],proof.receipt]);
eq([proof.pairs.path.delay,proof.pairs.path.firstGrip,proof.pairs.path.actor],[.25,41700,41791]);
eq([proof.findings.clean,proof.findings.gained,proof.findings.clear],[true,[],[null,null]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const stock=mode.startsWith('old'),build=stock?prior:pin;
    const caught=age>0,inside=n===1356,cover=inside?'hidden':'free';
    const action=mode==='save'?'patrol':mode==='seen'?'open':'chase';
    const dir=root+mode,layer='live',id=dir+' '+k+' '+age;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,build);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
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
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,row.night,row.seed],
       [caught?'caught':'night',false,cover,q.live,1,1180]);
    eq([row.water,row.wheel.work,row.outage,row.game.torch,row.player.room],[[],6,false,false,'antiq']);
    eq([row.actors[0].mode,row.figures[0].shown,q.action,q.cover,q.black,row.player.hidden],
       [action,true,action,cover,false,inside?'H18':null]);
    eq(row.alerts.map(r=>[r.code,r.fixedAt]),[['J4',125.25],['J11',358.25],['J7',683.75]]);
    eq(row.veil.dark,0);assert(q.range.every(e=>e.lit>0));
    if(caught)eq([row.catch.steps,row.caught.who,row.caught.black,q.prompt],[age,'statue',false,null]);
    if(inside){
      if(!caught)assert(q.prompt.endsWith('get out'));
      if(action==='open')assert(q.eyes.every(e=>e.body.strong>0),id);
      eq(proof.views.find(x=>x.m===(mode==='seen'?'oldSeen':'oldSave')&&x.k===k&&x.age===age).live,q.live);
    }else{
      eq([q.grip.held,q.grip.spent,q.grip.closed],[k<41925,k===41922,+(k<41925)]);
      if(k===41922)eq(q.pull,.2);
      const before=proof.views.find(v=>v.m==='oldMiss'&&v.k===k);
      eq([q.letters,q.turn,q.lens,q.type],[before.letters,before.turn,before.lens,before.type]);
      eq(q.live===before.live,stock||k<41918);
      assert(q.eyes.every(e=>e.words.all===18744&&e.ink.bright>0&&(e.words.out>0)===stock));
      if(stock)eq(q.eyes.map(e=>e.words.out),[3087,3966]);
    }
    const images=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=images.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(images.again.equals(images.held)&&images.held.equals(out));
    used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,game:build.game,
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
