// R653. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/impact-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './impact-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof410',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial500.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// See the cloakroom grip replay in FLOWS.md. Every row is an unscaled live
// stereo pair. No hidden geometry, stopped frames or lifted shadows.
const spec=[
 [1308,'First contact with the Listener stand-in before and after the cloakroom fade fix in emulated VR',[
   ['oldFlight',2716,0,'Before  /  first contact','The hiding fade still covers the view'],
   ['flight',2716,0,'Now  /  first contact','Same turn and flashlight position']]],
 [1309,'The Listener stand-in lunging after the left glove slides the coat in emulated VR',[
   ['flight',2679,null,'Left glove  /  full slide','The guard tries to hide in the coats'],
   ['flight',2716,6,'Caught  /  0.1 s later','Looking back at the Listener'],
   ['flight',2716,84,'Last pose  /  1.4 s','The next step cuts to black']]],
 [1310,'Looking away at contact and the Listener stand-in entering view on the retry in emulated VR',[
   ['again',2716,0,'Right grip  /  retry','At contact the guard faces the rail'],
   ['again',2716,6,'Same catch  /  0.1 s','The player has not turned'],
   ['again',2716,22,'Same catch  /  lunge','The Listener reaches both eyes']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/impact500-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels500.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,15,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,mode.startsWith('old')?JSON.parse(rd(w+'/trial499.package')):pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k&&(t.age??null)===(age||null)),row=v.log[s.index],f=s.frames[0];
    const id=file+':'+k+':'+age;assert(!seen.has(id));seen.add(id);
    const item=proof.views.filter(x=>x.m===mode&&x.k===k&&x.lunge===age);
    eq(item.length,1);const q=item[0];
    eq([row.catch?.steps??null,s.age??0,q.lunge],[age,age??0,age]);
    if(age===null)eq([q.held,q.used,q.cover,q.coats[0][2]],[true,true,'free',35.72]);
    else{
      eq([q.phase,q.cover,q.shown,q.black,row.result.caughtBy],['caught','entering',true,false,'listener']);
      if(n===1308)eq(q.cut,mode==='flight'?0:+(17/18).toFixed(6));
      if(n===1310&&age===0)eq(q.eyes.map(e=>e.state),['outside','outside']);
      if(n===1310)assert(Math.abs(q.head[0]+90)<1e-5);
      if(n===1309&&age===84){
        const end=proof.views.find(x=>x.m===mode&&x.k===k&&x.lunge===85);
        eq([end.black,end.range.map(e=>e.peak)],[true,[0,0]]);
      }
      if(n!==1310||age===22)assert(q.eyes.every(e=>e.seen.strong>0));
    }
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.catch?.steps??null,row.lines,f.rgb],
      [640,q.phase,false,q.cover,q.t,q.lunge,q.lines,q.live]);
    const b=rd(dir+'/'+f.image.file),{data:out,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([info.width,info.height,info.channels,f.image.file,f.rgb,f.image.webp,f.image.delta],
      [width,640,3,'step-'+(k+(age??0))+'-live.webp',sha(out),sha(b),false]);
    eq(f.gl,[0,1].map(i=>gl(out,v.eye,i)));
    used.push({dir,visit,mode,step:k,age,eye:v.eye,source:sha(b),rgb:sha(out),frame:f.frame,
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
