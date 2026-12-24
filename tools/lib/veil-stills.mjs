// R655. Blue headers are game frames, amber headers are held tests.
// Sheet 1315 magnifies the same patch in each eye. The other two use
// complete eyes. No brightening or compositing inside either image.
// node tools/lib/veil-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hz} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {layers} from './veil-check.mjs';
import {managed} from './veil-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof412',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial500.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1315,'First glimpse of the Listener stand-in past the coats at 4x in emulated VR',[
   ['sweep',2784,'live','Hiding  /  4x detail','A sliver in the left eye only'],
   ['sweep',2784,'loose','Test  /  4x detail','Coats and other loose props removed'],
   ['sweep',2787,'live','0.05 s later  /  4x detail','A trace in both eyes now']]],
 [1316,'Lowering the view by eight centimetres inside the cloakroom in emulated VR',[
   ['sweep',2820,'live','Standing  /  1.62 m','A faint trace at the lower edge'],
   ['lower',2820,'live','Same instant  /  1.54 m','No trace of the Listener in either eye'],
   ['lower',2820,'shell','Test  /  still at 1.54 m','Dark border removed, coats still in place']]],
 [1317,'Turning toward the end of the rail with the Listener stand-in outside in emulated VR',[
   ['escape',3210,'live','Facing the end of the rail','The Listener is out of sight'],
   ['escape',3210,'shell','Test  /  border removed','Still no trace in either eye'],
   ['escape',3210,'both','Test  /  same instant','Border and scenery removed']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/veil502-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels502.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,9,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,layer,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    eq(v.shots.filter(t=>t.step===k).length,1);
    const id=file+':'+k+':'+layer;assert(!seen.has(id));seen.add(id);
    const found=proof.views.filter(x=>x.m===mode&&x.k===k);
    eq(found.length,1);const q=found[0];
    eq(q.study.audit,layers(s,row,managed(mode)));
    eq([q.phase,q.cover,q.torch,q.cut,q.both,q.shown],['night','hidden',false,0,true,true]);
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.catch?.steps??null,row.lines,f.rgb],
      [640,q.phase,false,q.cover,q.t,q.lunge,q.lines,q.live]);
    eq([q.head[2],q.mode],[mode==='lower'?1.54:1.62,n===1315?'hunt':'search']);
    const counts=q.study.sides.map(x=>x.pairs[layer].strong);
    const expected=[
      [[462,0],[2144,1694],[1834,630]],
      [[148,305],[0,0],[27886,26455]],
      [[0,0],[0,0],[8939,9177]]
    ];
    eq(counts,expected[n-1315][blocks.length],id);
    if(k===2787){
      // The night ticks in quarter seconds, so the two rule timestamps
      // agree. Use the recorded simulation steps for the 50 ms caption.
      const first=v.shots.find(t=>t.step===2784);
      eq([s.clock-first.clock,k-first.step,(s.clock-first.clock)/hz],[3,3,.05]);
    }
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const supplied=s.frames.find(t=>t.mode===layer),out=b[layer];
    eq([supplied.copy,supplied.rgb,b.live.equals(b.again)],[null,sha(out),true]);
    const test=layer!=='live';eq(test,left.startsWith('Test  /'));
    eq(out.equals(b.live),!test);
    const scale=n===1315?4:1,x0=scale>1?[416,416]:[0,0],y0=scale>1?206:0;
    const crop=scale>1?'detail':'whole',size=v.eye/scale;
    let display=out;
    if(scale>1){
      for(const [e,{pairs}] of q.study.sides.entries()){
        const box=pairs[layer].box;
        if(box)assert(box[0]>=x0[e]&&box[1]>=y0&&box[2]<x0[e]+size&&box[3]<y0+size);
      }
      const halves=await Promise.all(x0.map((x,e)=>sharp(out,{raw:{width,height:v.eye,channels}})
        .extract({left:x+e*v.eye,top:y0,width:size,height:size})
        .resize(v.eye,v.eye,{kernel:'nearest'}).raw().toBuffer()));
      const strips=[];
      for(let y=0;y<v.eye;y++)for(const eye of halves)
        strips.push(eye.subarray(y*v.eye*channels,(y+1)*v.eye*channels));
      display=Buffer.concat(strips);
    }
    used.push({dir,visit,mode,step:k,layer,eye:v.eye,source:supplied.image.webp,
      live:f.rgb,rgb:supplied.rgb,frame:f.frame,draw:supplied.frame,counts,
      display:sha(display),left,right,crop,scale,x0,y0,onGPU:true,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(left,right,test),display]));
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
