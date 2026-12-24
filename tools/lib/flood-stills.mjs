// R656. 1318 and 1319 contain complete, native eye pairs. For 1320 only,
// show the full tablet faces at 2x in each eye. Never use the isolated
// test layers or draw labels over play.
// node tools/lib/flood-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {managed} from './flood-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof413',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial500.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1318,'Looking back at the Listener stand-in on the sprint to the valve in emulated VR',[
   ['run',6761,'live','Sprint  /  facing the valve','Six seconds of work still to do'],
   ['back',6761,'live','Same instant  /  looking back','The Listener is behind the guard'],
   ['back',6766,'live','At contact','Caught before taking the wheel']]],
 [1319,'Left glove turning the Storage wheel as the hunt starts in emulated VR',[
   ['walk',7156,'live','Walking approach','Left grip on the wheel'],
   ['walk',7336,'live','Three seconds of work','The Listener is hunting now'],
   ['walk',7516,'live','Six seconds of work','Pipe shut, green light on']]],
 [1320,'Burst pipe alert with an open hand and after the repair in emulated VR at 2x',[
   ['walk',4729,'live','12:39 AM  /  2x detail','Burst pipe in Storage'],
   ['palm',7637,'live','1:03 AM  /  2x detail','Hand open, alert still on the tablet'],
   ['walk',7637,'live','1:03 AM  /  2x detail','Wheel shut, no faults listed']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/flood503-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels503.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,5,[]]);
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
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.actors[2].mode],
      [640,q.phase,n===1320,'free',q.t,q.prompt,q.live,q.mode]);
    eq(q.phase,k===6766?'caught':'night');
    eq(q.mode,n===1318||mode==='walk'&&k>7156?'hunt':'patrol');
    eq(q.work,n===1319?(k-7156)/60:n===1320&&k===7637&&mode==='walk'?6:0);
    eq(q.grip,n===1319&&k!==7516);
    eq(q.torch,k!==4729);
    eq(layer,'live');
    if(n===1320)eq(q.strip,[(k===4729?'12:39':'1:03')+' AM    Camera 1 of 9: Lobby',
      q.work?'Nothing broken right now.':'Broken: Burst pipe (Storage)']);
    const counts=q.eyes.map(a=>n===1318?a.enemy?.strong??null:n===1319?a.rim.strong:a.tablet.strip.samples[1]);
    if(n===1319)assert(counts.every(a=>a>0));
    if(n===1318&&k===6761)eq(counts,mode==='back'?[12113,11900]:[0,0]);
    if(k===6766)eq(counts,[null,null]);
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const supplied=s.frames.find(t=>t.mode===layer),out=b[layer];
    eq([supplied.copy,supplied.rgb,b.live===out],[null,sha(out),true]);
    if(k===6766)eq(Object.keys(b),['live']);else assert(b.live.equals(b.again));
    const test=false;
    // Keep the close-up below the separate, floating repair prompt.
    const scale=n===1320?2:1,x0=scale>1?[140,70]:[0,0],y0=scale>1?244:0;
    const crop=scale>1?'detail':'whole',size=v.eye/scale;
    let display=out;
    if(scale>1){
      if(q.prompt){
        assert(b.bare);
        for(let e=0;e<2;e++)for(let y=y0;y<y0+size;y++){
          const i=channels*(width*y+v.eye*e+x0[e]),j=i+channels*size;
          assert(out.subarray(i,j).equals(b.bare.subarray(i,j)),'instruction inside tablet crop');
        }
      }
      for(const [e,eye] of s.draw.eyes.entries())for(const key of ['picture','tiles','strip']){
        const box=plane(eye,s.draw.faces[key],v.eye).box;
        assert(box[0]>=x0[e]&&box[1]>=y0&&box[2]<x0[e]+size&&box[3]<y0+size);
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
