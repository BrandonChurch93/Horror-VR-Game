// R650. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/rail-stride-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './rail-stride-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof407',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial497.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// See the lobby chase replay in FLOWS.md. Every row is an unscaled live
// stereo pair. No hidden geometry, stopped frames or lifted shadows.
const spec=[
 [1296,'Empty cloakroom rail before and after a running turn in emulated VR',[
   ['oldWarn',2641,'Before  /  left trigger','The first letters fall off the left edge'],
   ['warn',2641,'Same turn and press','The full warning stays in view']]],
 [1297,'Running straight, turning in place and approaching the rail in reverse in emulated VR',[
   ['slide',2641,'Moving only','Head held at the first angle'],
   ['pivot',2641,'Turning only','Feet still, same turn'],
   ['mirror',2653,'Running back','Approaching from the far side']]],
 [1298,'Turning away from the empty rail and looking back at the Listener stand-in in emulated VR',[
   ['warn',2666,'Leaving the rail','The Listener in the flashlight beam'],
   ['warn',2741,'Looking back','The Listener closes in'],
   ['warn',2760,'Office doorway','Last step before the catch']]],
 [1299,'Quiet approach to the empty rail and the left-hand locker pull in emulated VR',[
   ['quiet',3304,'Quiet approach','Empty rail, hand out of reach'],
   ['quiet',4282,'Office locker','199 mm of travel, still outside'],
   ['quiet',4413,'Inside the locker','The Listener stayed on patrol']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/stride497-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels497.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,19,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,mode.startsWith('old')?JSON.parse(rd(w+'/trial495.package')):pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=file+':'+k;assert(!seen.has(id));seen.add(id);
    const item=proof.views.filter(x=>x.m===mode&&x.k===k);
    eq(item.length,1);const q=item[0];
    if(n===1298){
      // Full views, in order, in the same pursuit. At 2711 the head
      // only just re-enters one eye. Show the full approach at 2741.
      eq([q.mode,q.cover,q.lunge],['hunt','free',null]);
      // At 2741 the unchanged timed line tints a few body pixels. It
      // must not remove them. The other two pictures have no overlap.
      eq(q.eyes.map(e=>e.words.both),k===2741?[10,41]:[0,0]);
      for(const e of q.eyes){
        const [x0,y0,x1,y1]=e.seen.box;
        assert(x0>0&&y0>0&&x1<639&&y1<639&&e.seen.headStrong>0);
        eq([e.words.head,e.words.lost],[0,0]);
      }
    }
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.catch?.steps??null,row.lines,f.rgb],
      [640,q.phase,false,q.cover,q.t,q.lunge,q.lines,q.live]);
    const b=rd(dir+'/'+f.image.file),{data:out,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([info.width,info.height,info.channels,f.image.file,f.rgb,f.image.webp,f.image.delta],
      [width,640,3,'step-'+k+'-live.webp',sha(out),sha(b),false]);
    eq(f.gl,[0,1].map(i=>gl(out,v.eye,i)));
    used.push({dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:sha(out),frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale:1,x0:[0,0],y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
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
