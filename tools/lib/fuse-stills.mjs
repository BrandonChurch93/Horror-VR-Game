// R670. Only unaltered moving frames. Check the actual grip, cover,
// rule state and clock for each caption, with both 640 px eyes intact.
// Recreate with node tools/lib/fuse-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof427',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial515.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1360,'Pushing out of the Paintings confessional and running for the arch in emulated VR',[
    ['rush',5221,0,'Breaker alert from hiding','87 s'],
    ['rush',5248,0,'Left glove on the exit','149 of 150 mm'],
    ['rush',5501,0,'Running through the arch','Flashlight off']]],
  [1361,'The Lamplighter stand-in closing in and catching the early sprint in emulated VR',[
    ['rush',5566,0,'Spotted in Antiquities','92.75 s'],
    ['rush',5581,0,'Around the pedestal','93 s'],
    ['rush',5626,22,'Caught at 93.75 s','The Lamplighter lunges']]],
  [1362,'Left glove lifting the Plant room breaker after ten more seconds in hiding in emulated VR',[
    ['hold',6898,0,'Waited 10 s before leaving','1.5 s of work left'],
    ['hold',6991,0,'Lever up, power still out','116.5 s'],
    ['hold',7006,0,'Power back on','The hunt starts at 116.75 s']]],
  [1363,'Open glove at the breaker and the two tablet results in emulated VR',[
    ['open',6991,0,'Same lift, no squeeze','Lever stays down'],
    ['open',7119,0,'Open glove','Breaker still on the list'],
    ['hold',7119,0,'With a grip','Nothing broken']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels517.json'),proof=JSON.parse(book),root=w+'/fuse517-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
   [true,pin.game,4,[],proof.receipt]);
eq([proof.totals.shots,proof.totals.packets,proof.totals.drift],[53,965,0]);
eq(proof.stats.map(x=>x.mode),['probe','rush','hold','open']);
eq(proof.pairs.grip,{packets:48,steps:255});
eq(proof.pairs.timing.second-proof.pairs.timing.first,10);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const build=pin,caught=age>0,inside=k<=5249,cover=inside?'hidden':'free';
    const action=(mode==='rush'?k>=5566:k>=7006)?'chase':'patrol';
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
    const up=k===5221||k===7119,lit=k>=6788&&k<=7043;
    const room=k<5566?'paintings':k<6000?'antiq':'plant';
    const done=mode==='hold'&&k>=7006;
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,v.first.night,v.first.seed],
       [caught?'caught':'night',up,cover,q.live,1,12]);
    eq([row.game.torch,row.player.room,row.actors[1].mode,row.figures[1].shown,
        q.mode,q.cover,q.black,row.player.hidden,row.t],
       [lit,room,action,true,action,cover,false,inside?'H20':null,Math.floor((k-1)/15)/4]);
    eq(row.alerts.map(r=>[r.code,r.room,r.fixedAt]),[['J1','plant',done?116.75:-1]]);
    eq([s.draw.drawn,q.face],[up,up?'picture':null]);
    if(up)eq([row.game.cam,row.tabletWords.noPicture,s.draw.strip[1]],
      [0,null,done?'Nothing broken right now.':'Broken: Breaker (Plant room)']);
    else eq([row.tabletWords,s.draw.strip],[null,[]]);
    eq(row.veil.dark,0);assert(q.range.every(e=>e.lit>0));
    if(caught)eq([row.catch.steps,row.caught.who,row.caught.black,q.prompt],[age,'lamp',false,null]);
    if(inside)assert(q.prompt.endsWith('get out'));
    if(k===5248)eq(q.edge,[149,true,false,1]);
    if(k>=5501&&k<5626)eq(q.pace,'run');
    if(room==='antiq'){
      eq(row.actors[1].sees,true);
      assert(q.eyes.every(e=>e.body.grid.clears),id+' body not seen in both eyes');
      if(k===5581)assert(q.eyes.every(e=>e.body.headStrong>0&&e.bulb.strong>0));
    }
    if(room==='plant'){
      const holding=mode==='hold'&&k<7043,l=row.lever;
      eq([l.held,row.controls.left.buttons[1],l.body,l.broken],
        [holding,+holding,'breaker_lever@J1',!done]);
      eq(row.alerts[0].worked,done?3:!holding?0:k===6898?1.5:2.75);
      if(k===6991)eq([l.share,l.use],[+holding,false]);
      if(k===7006)eq([l.share,l.use,q.prompt],[1,true,null]);
      if(mode==='open')eq([l.value,l.share],[100,0]);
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
