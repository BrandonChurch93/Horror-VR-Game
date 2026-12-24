// R654. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/slip-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed} from './slip-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof411',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial500.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// The entry and search, then an uninterrupted exit. The matched turn
// compares the exact same look direction after a different wait. The
// final contact and the end of the safe hold are not simultaneous.
const spec=[
 [1311,'Hiding in the coats and losing sight of the Listener stand-in in emulated VR',[
   ['sweep',2679,null,'Full slide  /  left grip','The Listener is hunting'],
   ['sweep',2835,null,'Behind the coats','The Listener is close but out of sight'],
   ['sweep',3045,null,'Still in hiding','The Listener comes back into view']]],
 [1312,'Pushing out of the cloakroom and walking five metres in emulated VR',[
   ['escape',3735,null,'Left grip  /  push','The green bar marks the exit'],
   ['escape',3799,null,'Back in the Lobby','The flashlight stays off'],
   ['escape',3949,null,'Five metres on foot','Stopping beside the switch']]],
 [1313,'Looking back at the Listener stand-in after two exits a quarter second apart in emulated VR',[
   ['hurry',3979,null,'Early exit  /  look back','The Listener heard the first step'],
   ['escape',3994,null,'Wait 0.25 s  /  same turn','The Listener stays on patrol']]],
 [1314,'Caught on the early exit and still free after the longer wait in emulated VR',[
   ['hurry',4021,0,'Early exit  /  caught','First contact with the Listener'],
   ['escape',4609,null,'Later exit  /  still free','11 seconds after stopping']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/slip501-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels501.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,9,[]]);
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
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    eq(v.shots.filter(t=>t.step===k).length,1);
    const id=file+':'+k+':'+age;assert(!seen.has(id));seen.add(id);
    const item=proof.views.filter(x=>x.m===mode&&x.k===k&&x.lunge===age);
    eq(item.length,1);const q=item[0];
    eq([row.catch?.steps??null,s.clock,q.lunge,q.cut],[age,row.clock,age,0]);
    eq([q.phase,q.shown,q.both],[age===null?'night':'caught',true,true]);
    const states=q.eyes.map(e=>e.state);
    if(n===1311){
      if(k===2679)eq([q.mode,q.held,q.used,q.cover,q.coats[0][2]],['hunt',true,true,'free',35.72]);
      else{
        eq([q.mode,q.cover,q.torch],['search','hidden',false]);
        eq(states,new Array(2).fill(k===2835?'no signal':'signal'));
        if(k===2835)assert(q.drawDistance<1.22&&q.eyes.every(e=>e.seen.projected>0&&e.seen.changed===0));
        else assert(q.eyes.every(e=>e.seen.headStrong>0));
      }
    }else if(n===1312){
      eq([q.mode,q.torch],['patrol',false]);
      if(k===3735)eq([q.held,q.used,q.cover,q.travel],[true,true,'hidden',.15]);
      else eq([q.cover,row.game.pace],['free',k===3799?'still':'walk']);
      eq([proof.report.pair.distance,proof.report.pair.seconds],[5,11]);
    }else{
      const early=mode==='hurry',pair=proof.report.pair;
      eq([q.cover,q.mode,pair.early.player,pair.late.player],['free',early?'hunt':'patrol',true,false]);
      if(n===1313){
        eq(pair.changes,[[3690,3675,30,15]]);
        assert(pair.matches.some(([a,b,match])=>a===3979&&b===3994&&!match));
        eq(states,['signal','signal']);
        eq(q.head,proof.views.find(x=>x.m==='escape'&&x.k===3994).head);
      }else if(early){
        eq([row.caught.black,row.result.caughtBy,age,states],[false,'listener',0,['signal','signal']]);
      }else eq([row.game.pace,states],['still',['outside','outside']]);
    }
    eq([row.game.steps,f.frame,row.views,s.draw.mode,f.mode,f.copy],[k,row.count,2,'moving','live',null]);
    eq([v.eye,row.phase,row.game.tablet,row.game.phase,row.t,row.catch?.steps??null,row.lines,f.rgb],
      [640,q.phase,false,q.cover,q.t,q.lunge,q.lines,q.live]);
    const b=rd(dir+'/'+f.image.file),{data:out,info}=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
    eq([info.width,info.height,info.channels,f.image.file,f.rgb,f.image.webp,f.image.delta],
      [width,640,3,'step-'+k+'-live.webp',sha(out),sha(b),false]);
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
