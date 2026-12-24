// R661. Use each unmodified, complete live eye pair, never a stopped
// layer. Keep the catch timer separate from the paused night clock.
// node tools/lib/portico-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {managed} from './portico-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof418',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial507.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1333,'Pushing out of the office locker and running into the Lobby in emulated VR',[
   ['miss',32344,0,'149 mm push','The locker stays shut'],
   ['dash',32503,0,'151 mm push','Back in the office aisle'],
   ['dash',32659,0,'Into the Lobby','The Listener is hunting']]],
 [1334,'Listener and Statue stand-ins catching three exits in emulated VR',[
   ['dash',32791,42,'Sprint  /  Lobby','Listener catch at 546.5 s'],
   ['quiet',34666,42,'Sneak  /  Paintings','Statue catch at 577.75 s'],
   ['early',39466,22,'Wait 74 s  /  Sneak','Listener catch at 657.75 s']]],
 [1335,'Closing the Antiquities case, green signal and clear tablet in emulated VR',[
   ['secure',40876,0,'Wait 78 s  /  Sneak','Swinging the door shut'],
   ['secure',41026,0,'After the key turn','The light goes green'],
   ['secure',41103,0,'5:42 AM  /  Camera 2','All three repairs complete']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/portico508-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels508.json'));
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
    const face=k===41103,caught=age>0,locked=mode==='miss',done=k>=41026;
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.prompt,f.rgb,row.actors[0].mode],
       [640,q.phase,face,q.cover,q.t,q.prompt,q.live,q.statue]);
    eq([row.water,row.wheel.work,q.phase,q.black,q.outage,q.torch,q.dark,q.cover],
       [[],6,caught?'caught':'night',false,false,[40876,41026].includes(k),0,locked?'hidden':'free']);
    eq(row.alerts.map(a=>[a.code,a.fixedAt]),[['J4',125.25],['J11',358.25],['J7',done?683.75:-1]]);
    if(caught){
      eq([row.result.win,row.result.caughtBy,row.result.jobsFixed,row.result.faultsAtEnd,row.caught.since],
        [false,mode==='quiet'?'statue':'listener',2,['J7'],+(age/60).toFixed(3)]);
      eq([q.t,q.room],[{dash:546.5,quiet:577.75,early:657.75}[mode],mode==='dash'?'lobby':'paintings']);
    }
    if(locked)eq([row.edge.code,row.edge.held,row.edge.spent,row.pulses],['H22',true,false,5]);
    if(k===32503)eq([row.game.pace,row.pulses],['sneak',6]);
    if(k===32659)eq([q.room,q.action],['lobby','hunt']);
    if(k===40876)eq([row.cabinet.parts[0].held,row.cabinet.parts[1].held],[true,false]);
    if(k===41026)eq([q.led,q.fixed,row.cabinet.parts[1].value],['#30d060',683.75,90]);
    if(face)eq([q.cam,q.face,q.strip[1],q.nightClock],[1,'picture','Nothing broken right now.','5:42 AM']);
    const counts=q.eyes.map(a=>a.lens?.green??a.body?.strong??a.strip?.parts[1].bright??null);
    const b=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=b.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(b.again.equals(b.held));
    eq(out.equals(b.held),q.same);
    if(!q.same)assert(face);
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
