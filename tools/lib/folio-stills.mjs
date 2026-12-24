// R663. Live paired images from the same GPU. Endings are rendered by
// the candidate. Rows two and three compare old and new at the same tick.
// No hidden actor, enhanced exposure, mirroring, retyping or resampling.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {base,old,ends} from './folio-live.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof420',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial510.package')),previous=JSON.parse(rd(w+'/trial507.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1339,'Listener catch and the night report before and after in emulated VR','run',
   '5:45 AM  /  The Listener','Caught on the sprint'],
 [1340,'Statue catch and the night report before and after in emulated VR','near',
   '5:58 AM  /  The Statue','Caught in Antiquities'],
 [1341,'Front doors at dawn and the night report before and after in emulated VR','bull',
   '6:00 AM  /  Front doors','The chain drops']
];
const files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/folio510-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels510.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,7,[]]);
eq(proof.receipt,sha(bytes));
for(const [n,title,m,opening,description] of spec){
  const used=[],blocks=[],k=ends[m],win=m==='bull',at=win?450:240;
  const result=proof.findings.results.find(r=>r.m===m);
  eq(result.before.line,result.now.line);
  const items=[
    [m,win?180:22,opening,description],
    [old(m),at,'Before  /  Night 1','Previous report'],
    [m,at,'After  /  Night 1','Larger report and controls']
  ];
  for(const [mode,age,left,right] of items){
    const dir=root+mode,file=dir+'/visit.json.gz',b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b));
    const test=mode===m?pin:previous;
    eq(v.summary,test);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
    eq([v.mode,v.eye,v.device,v.card,base(mode)],[mode,640,'Meta Quest 3',receipt.test.name,m]);
    assert(/NVIDIA.*T4/.test(v.card));
    const shots=v.shots.filter(t=>t.step===k&&t.age===age),id=mode+' '+k+' +'+age;
    assert(!seen.has(id));seen.add(id);
    const found=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
    eq([shots.length,found.length],[1,1],id);
    const [s]=shots,[q]=found,row=v.log[s.index],f=s.frames[0],layer='live';
    const phase=age===at?'title':win?'dawn':'caught';
    eq([row.game.steps,row.clock-v.interruption.clock,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,age,row.count,2,'moving',layer,null]);
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,row.night,row.seed],[phase,false,'free',q.live,1,1180]);
    eq([row.water,row.wheel.work,q.phase,q.black,q.outage,q.torch,q.tablet,q.room],
       [[],6,phase,false,false,false,false,'antiq']);
    const saved=row.reports[0];
    eq([row.nightClock,saved.line,saved.clock,saved.win,saved.jobsFixed,saved.jobs],
       [opening.slice(0,7),result.now.line,row.nightClock,win,3,['J4','J11','J7']]);
    if(phase==='title'){
      eq([row.screen,row.title[1],row.titleSteps,row.veil.dark,q.ink.length],
         ['title',saved.line,61,0,2]);
      eq(f.rgb,result[mode===m?'now':'before'].rgb);
    }else if(win){
      eq([q.screen,q.closing,Math.round(row.links[13]*100)],['words','6 AM. The chain drops from the front doors.',5]);
    }else{
      eq([row.result.caughtBy,row.catch.steps],[m==='run'?'listener':'statue',22]);
    }
    const images=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=images.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    if(images.held)assert(images.again.equals(images.held)&&images.held.equals(out));
    else eq(Object.keys(images),['live']);
    used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,game:test.game,
      live:f.rgb,rgb:f.rgb,frame:f.frame,draw:f.frame,display:sha(out),left,right,crop:'whole',
      scale:1,x0:[0,0],y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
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
