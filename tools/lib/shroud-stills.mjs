// R658. Use each unmodified, complete live eye pair, never a stopped
// layer. Keep the catch timer separate from the paused night clock.
// node tools/lib/shroud-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './shroud-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof415',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial505.package'));
const earlier=JSON.parse(rd(w+'/trial500.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1324,'Listener stand-in a tenth of a second into the Storage catch in emulated VR',[
   ['oldEarly',8611,6,'Before   /   0.10 s','The entry fade is still on'],
   ['early',8611,6,'Trial   /   0.10 s','Same turn, entry fade off']]],
 [1325,'Listener stand-in lunging through the Storage sheets in emulated VR',[
   ['oldEarly',8611,12,'Before   /   0.20 s','Last trace of the entry fade'],
   ['early',8611,12,'Trial   /   0.20 s','The head is in view'],
   ['early',8611,18,'Trial   /   0.30 s','Both builds now match']]],
 [1326,'Watching the Listener stand-in leave Storage from hiding in emulated VR',[
   ['hide',9166,0,'Hidden in the sheets','The Listener crosses the opening'],
   ['hide',9256,0,'Still hidden','Only part of the body shows'],
   ['hide',9436,0,'Looking into Storage','The Listener is out of sight']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/shroud505-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels505.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,14,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,mode.startsWith('old')?earlier:pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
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
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.actors[2].mode],
       [640,q.phase,false,q.cover,q.t,q.prompt,q.live,q.mode]);
    eq([row.water,row.wheel.work,q.phase,q.black],[[],6,([8086,8611].includes(k)?'caught':'night'),false]);
    const counts=q.eyes.map(a=>a.seen.strong);
    if(k===8611){
      const old=mode==='oldEarly';
      eq([q.cover,q.dark,row.result.caughtBy,q.hidden],['entering',old?+((13-age)/18).toFixed(6):0,'listener',false]);
      eq(row.caught.since,age/60);assert(counts.every(x=>x>0));
      assert(q.eyes.every(e=>age===6?e.seen.headStrong===0:e.seen.headStrong>0));
      const mate=proof.views.find(t=>t.m===(old?'early':'oldEarly')&&t.k===k&&t.age===age);
      eq([mate.pose,mate.lens,mate.actor,mate.live===q.live],[q.pose,q.lens,q.actor,age>=13]);
    }else{
      eq([q.cover,q.torch,q.dark,q.hidden,row.hide.i,q.mode],['hidden',false,0,true,3,'patrol']);
      assert(q.study&&s.audit);
      eq(q.eyes.map(e=>[e.seen.strong>0,e.seen.headStrong>0]),[0,1].map(()=>[k!==9436,k===9166]));
    }
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=b.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(out.equals(b.again)&&out.equals(b.held));
    used.push({dir,visit,game:v.summary.game,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,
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
const {game,tree,manifest}=pin,record={game,tree,manifest,before:earlier.game,render,band,quality,pictures};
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
