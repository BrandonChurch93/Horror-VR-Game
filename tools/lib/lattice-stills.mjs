// R669. Only unaltered moving frames. Check the actual grip, cover,
// rule state and clock for each caption, with both 640 px eyes intact.
// Recreate with node tools/lib/lattice-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof426',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial515.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1357,'Sprint to the confessional and left grip on the door in emulated VR',[
    ['dark',4264,0,'Running into Paintings','The hunt is on'],
    ['dark',4428,0,'Left grip on the door','199 mm pulled'],
    ['dark',4546,0,'Inside with the light off','75.75 s']]],
  [1358,'The Lamplighter stand-in passing the confessional and doubling back in emulated VR',[
    ['dark',4576,0,'First pass','76.25 s'],
    ['dark',4756,0,'The opening looks empty','79.25 s'],
    ['dark',4936,0,'It comes back','82.25 s']]],
  [1359,'Early tablet check and catch, then the later check from hiding in emulated VR',[
    ['read',4876,0,'Tablet up since 80 s','Found at 81.25 s'],
    ['read',4891,22,'Caught inside','The Lamplighter lunges'],
    ['wait',5176,0,'Waited until 84.25 s','Patrol resumes at 86.25 s']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels516.json'),proof=JSON.parse(book),root=w+'/lattice516-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
   [true,pin.game,4,[],proof.receipt]);
eq([proof.totals.shots,proof.totals.packets,proof.totals.drift],[107,629,0]);
eq(proof.stats.map(x=>x.mode),['probe','dark','read','wait']);
eq(proof.stats.map(x=>x.sight.lit),[null,null,[80,81.5],[84.25,87]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const build=pin,caught=age>0,inside=k>=4516,cover=inside?'hidden':'free';
    const action=mode==='read'?'open':mode==='wait'?'patrol':k<=4428?'chase':k===4546?'goto':'search';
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
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,v.first.night,v.first.seed],
       [caught?'caught':'night',mode!=='dark',cover,q.live,1,12]);
    eq([row.game.torch,row.player.room,row.actors[1].mode,row.figures[1].shown,
        q.mode,q.cover,q.black,row.player.hidden],
       [!inside,'paintings',action,true,action,cover,false,inside?'H20':null]);
    // This recording carries the active faults and the tablet content,
    // not the separate outage flag used by the recorder visit.
    eq(row.alerts.map(r=>[r.code,r.room,r.fixedAt]),[['J1','plant',-1]]);
    const up=mode!=='dark'&&!caught;
    eq([s.draw.drawn,q.face],[up,up?'picture':null]);
    if(up)eq([row.game.cam,row.tabletWords.noPicture,s.draw.strip[1]],
      [0,null,'Broken: Breaker (Plant room)']);
    else eq([row.tabletWords,s.draw.strip],[null,[]]);
    eq(row.veil.dark,0);assert(q.range.every(e=>e.lit>0));
    if(caught)eq([row.catch.steps,row.caught.who,row.caught.black,q.prompt],[age,'lamp',false,null]);
    if(inside){
      if(!caught)assert(q.prompt.endsWith('get out'));
      eq(row.t,caught?81.5:(k-1)/60);
      if([4576,4936].includes(k)||caught)assert(q.eyes.every(e=>e.body.strong>0),id);
      if(k===4756)assert(q.eyes.every(e=>e.all.changed===0),id);
      if(!caught&&mode!=='dark')assert(q.tablet&&q.eyes.every(e=>e.face.parts[0].visible>0));
      if(mode==='wait')eq(v.beats.at(-1).witness.knows,-1);
      if(mode==='read')eq(v.beats.at(-1).witness.knows,19);
    }else if(k===4428){
      eq([q.grip,q.hand,q.spent,row.cur.code,Math.round(row.cur.d*1000)],[true,1,false,'H20',199]);
    }else eq([row.game.pace,row.actors[1].sees],['run',true]);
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
