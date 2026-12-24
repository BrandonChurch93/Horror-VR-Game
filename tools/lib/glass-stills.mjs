// R660. Use each unmodified, complete live eye pair, never a stopped
// layer. Keep the catch timer separate from the paused night clock.
// node tools/lib/glass-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './glass-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof417',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial507.package')),old=JSON.parse(rd(w+'/trial505.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1330,'Tablet clock and repair location inside the Storage sheets before and after in emulated VR',[
   ['oldRestart',17821,0,'Before  /  Storage','The sheet hides the clock and location'],
   ['restart',17821,0,'After  /  Same view','2:28 AM and the Security office'],
   ['restart',17913,0,'Tablet down','The left grip takes the edge']]],
 [1331,'View at the locker after a short pull and a Statue catch in emulated VR',[
   ['short',22279,0,'199 mm pull','The guard stays outside'],
   ['short',26656,6,'Statue catch  /  0.1 s','Facing the locker door'],
   ['short',26656,42,'Statue catch  /  0.7 s','The same view during the lunge']]],
 [1332,'Longer locker pull, patrol and Antiquities alert from hiding in emulated VR',[
   ['locker',22279,0,'201 mm pull','The grip crosses the threshold'],
   ['locker',26835,0,'Inside the locker','The Statue is on patrol'],
   ['locker',32221,0,'Checking the tablet','The next fault is in Antiquities']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/glass507-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels507.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,13,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,mode==='oldRestart'?old:pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),shots=v.shots.filter(t=>t.step===k&&(t.age??0)===age);
    const id=file+':'+k+':'+age;assert(!seen.has(id));seen.add(id);
    const found=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
    eq([shots.length,found.length],[1,1],id);
    const [s]=shots,[q]=found,row=v.log[s.index],f=s.frames[0],layer='live';
    eq([row.game.steps,row.catch?.steps??0,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,age,row.count,2,'moving',layer,null]);
    const face=k===17821||k===32221,caught=k===26656;
    const inStorage=k<21722,inLocker=mode==='locker'&&k>22279;
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.actors[0].mode],
       [640,q.phase,face,q.cover,q.t,q.prompt,q.live,q.statue]);
    eq([row.water,row.wheel.work,q.phase,q.black,q.outage,q.torch,q.dark,q.cover],
       [[],6,caught?'caught':'night',false,inStorage,false,0,inStorage||inLocker?'hidden':'free']);
    if(caught)eq([row.result.win,row.result.caughtBy,row.result.jobsFixed,row.result.faultsAtEnd,row.caught.since],
      [false,'statue',2,[],age/60]);
    if(k===17913)eq([row.cur.code,row.cur.held,row.intent.use],['H4',true,true]);
    if(k===22279)eq([row.edge.code,row.edge.held,row.pulses],['H22',true,mode==='locker'?5:4]);
    if(inLocker)eq([row.hide.on,row.hide.i],[true,21]);
    if(k===26835)eq(q.statue,'patrol');
    if(face){
      eq([q.cam,q.face,q.strip[1]],[+inLocker,inStorage?'card':'picture',
        inStorage?'Broken: Cameras (Security office)':'Broken: Open case (Antiquities)']);
      if(inStorage){
        eq(q.nightClock,'2:28 AM');
        for(const e of q.eyes){
          eq(e.strip.parts[1].bright>0,mode==='restart');
          eq([e.prompt.lost,e.edge.lost],[0,0]);
        }
      }else eq([row.alerts[2].code,row.alerts[2].fixedAt],['J7',-1]);
    }
    const counts=q.eyes.map(a=>a.statue?.strong??a.strip?.parts[1].bright??null);
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=b.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(b.again.equals(b.held));
    eq(out.equals(b.held),q.same);
    if(!q.same)eq(k,32221);
    used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,
      live:f.rgb,rgb:f.rgb,frame:f.frame,draw:f.frame,counts,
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
