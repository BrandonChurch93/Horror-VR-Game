// R662. Three sheets from complete moving stereo frames. Presentation
// ages continue after the night stops; the fresh night resets the body
// step, not the display clock. Never use a hidden-actor comparison as art.
// node tools/lib/daybreak-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './daybreak-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof419',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial507.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1336,'The Listener stand-in closing in on the sprint from the case in emulated VR',[
   ['run',41356,0,'5:44 AM  /  Sprint','The Listener is hunting'],
   ['run',41446,0,'5:45 AM  /  Antiquities','Half a second to contact'],
   ['run',41476,22,'Caught on the run','The Listener lunges']]],
 [1337,'The Statue catch and the same aisle 2.4 metres farther on in emulated VR',[
   ['near',42841,0,'5:57 AM  /  Short route','The Statue gives chase'],
   ['near',42961,22,'5:58 AM  /  Short route','Caught by the Statue'],
   ['bull',42961,0,'5:58 AM  /  2.4 m farther','Still clear of the Statue']]],
 [1338,'The chain drops at dawn, the night report and a new start in emulated VR',[
   ['bull',43186,180,'6:00 AM  /  Front doors','The chain has fallen'],
   ['bull',43186,450,'Night 1  /  Report','All three repairs complete'],
   ['bull',15,465,'Night 2  /  Midnight','Back in the office']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/daybreak509-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels509.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,8,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b)),p=managed(mode);
      eq(v.summary,pin);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),shots=v.shots.filter(t=>t.step===k&&(t.age??0)===age);
    const id=file+':'+k+':'+age;assert(!seen.has(id));seen.add(id);
    const found=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
    eq([shots.length,found.length],[1,1],id);
    const [s]=shots,[q]=found,row=v.log[s.index],f=s.frames[0],layer='live';
    const next=k===15,phase=next?'night':age===450?'title':age===180?'dawn':age?'caught':'night';
    eq([row.game.steps,Math.max(0,row.clock-v.interruption.clock),f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,age,row.count,2,'moving',layer,null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.night],
       [640,phase,false,'free',q.t,q.prompt,q.live,next?2:1]);
    eq([row.water,row.wheel.work,q.phase,q.black,q.outage,q.torch,q.tablet,q.cover,q.room],
       [[],next?null:6,phase,false,false,next,false,'free',next?'office':'antiq']);
    eq([row.game.torch,row.nightClock,row.seed],[next,q.nightClock,next?1181:1180]);
    eq(row.alerts.map(a=>[a.code,a.fixedAt]),next?[]:[['J4',125.25],['J11',358.25],['J7',683.75]]);
    if(phase==='caught'){
      eq([row.result.win,row.result.caughtBy,row.result.jobsFixed,row.result.faultsAtEnd,row.catch.steps],
         [false,mode==='run'?'listener':'statue',3,[],age]);
    }
    if(mode==='run')eq([q.actor,q.action,q.nightClock],['listener',age?'search':'hunt',k===41356?'5:44 AM':'5:45 AM']);
    if(mode==='near')eq([q.actor,q.action,q.nightClock],['statue','chase',age?'5:58 AM':'5:57 AM']);
    if(mode==='bull'&&!age)eq([q.action,q.nightClock,q.position],['patrol','5:58 AM',[44.2,28.4]]);
    if(n===1338){
      const saved=row.reports[0];
      eq([saved.win,saved.clock,saved.jobsFixed,saved.seed],[true,'6:00 AM',3,1180]);
      if(phase==='dawn')eq([q.screen,q.closing,Math.round(row.links[13]*100)],['words','6 AM. The chain drops from the front doors.',5]);
      if(phase==='title')eq([q.screen,q.summaryLine,row.titleSteps],['title',saved.line,61]);
      if(next)eq([row.result,row.nightClock,row.controls.left.buttons[0]],[null,'12:00 AM',0]);
    }
    const counts=q.eyes.map((a,i)=>a.body?.strong??q.range[i].bright);
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=b.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    if(b.held){
      assert(b.again.equals(b.held)&&b.held.equals(out));eq(q.same,true);
    }else eq([Object.keys(b),q.same],[['live'],null]);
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
