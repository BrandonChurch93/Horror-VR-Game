// R659. Use each unmodified, complete live eye pair, never a stopped
// layer. Keep the catch timer separate from the paused night clock.
// node tools/lib/relay-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './relay-office-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof416',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial505.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1327,'Camera outage and a left grip exit from the Storage sheets in emulated VR',[
   ['restart',17821,0,'2:28 AM  /  In hiding','The repair location is hidden'],
   ['restart',17913,0,'Left grip','Taking the edge of the sheet'],
   ['restart',17986,0,'Back in Storage','First quiet step away from the sheets']]],
 [1328,'Listener stand-in catching the guard after the trolley noise in emulated VR',[
   ['trolley',20326,0,'Trolley noise','The Listener starts hunting'],
   ['trolley',20596,6,'Caught','A tenth of a second into the lunge'],
   ['trolley',20596,22,'At full reach','The Listener stand-in']]],
 [1329,'Holding Restart and checking the Lobby and Great Hall cameras in emulated VR',[
   ['restart',21256,0,'Security office','Four seconds on Restart'],
   ['restart',21601,0,'Camera 1  /  Lobby','The picture is back'],
   ['restart',21661,0,'Camera 2  /  Great Hall','One press to switch views']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/relay506-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels506.json'));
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
    eq([row.game.steps,row.catch?.steps??0,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,age,row.count,2,'moving',layer,null]);
    const face=k===17821||k===21601||k===21661;
    const caught=k===20596,completed=k>21496;
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.actors[2].mode],
       [640,q.phase,face,q.cover,q.t,q.prompt,q.live,q.mode]);
    eq([row.water,row.wheel.work,q.phase,q.black,q.outage,q.torch,q.dark],
       [[],6,caught?'caught':'night',false,!completed,false,k===17986?.111111:0]);
    eq(q.cover,k<17926?'hidden':'free');
    eq(q.mode,mode==='trolley'?'hunt':'patrol');
    if(caught)eq([row.result.win,row.result.caughtBy,row.result.jobsFixed,row.result.faultsAtEnd],
      [false,'listener',1,['J11']]);
    if(k===17913)eq([row.cur.code,row.cur.held,row.intent.use],['H4',true,true]);
    if(k===17986)eq(q.pace,'sneak');
    if(k===21256)eq([row.recorder.pressed,row.recorder.use,row.alerts[1].worked],[0,true,4]);
    if(face)eq([q.cam,q.face,q.nightClock,q.strip[1]],[+(k===21661),completed?'picture':'card',
      completed?'3:00 AM':'2:28 AM',completed?'Nothing broken right now.':'Broken: Cameras (Security office)']);
    const counts=q.eyes.map(a=>a.seen?.strong??a.face?.parts[0].visible??null);
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=b.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(b.again.equals(b.held));
    eq([out.equals(b.held),q.same],[!completed,!completed]);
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
