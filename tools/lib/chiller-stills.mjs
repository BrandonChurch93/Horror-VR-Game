// R672. Only unaltered moving frames. Check the actual grip, cover,
// rule state and clock for each caption, with both 640 px eyes intact.
// Recreate with node tools/lib/chiller-stills.mjs write, then read.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {XR} from '../../src/xr/numbers.js';
import {BODY_HZ} from '../../src/core/time.js';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof429',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial519.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1368,'Turning past the Lamplighter stand-in on the early sprint in emulated VR',[
    ['sprint',7073,0,'Running from the breaker','Flashlight still on'],
    ['sprint',7113,0,'Rounding the chiller','Flashlight off'],
    ['sprint',7186,0,'Still running at 119.75 s','The old run ended here']]],
  [1369,'Left grip and the view between the boilers as the search ends in emulated VR',[
    ['sprint',7279,0,'Taking the gap','200 mm slide'],
    ['sprint',7456,0,'Between the boilers','Search in progress'],
    ['sprint',7771,0,'The search ends','129.5 s']]],
  [1370,'Chiller turn and Lamplighter catch after checking the tablet in emulated VR',[
    ['check',7156,0,'Looking back on the later run','119.25 s'],
    ['check',7201,0,'The chiller blocks pursuit sight','120 s'],
    ['check',7366,22,'Caught on the way in','Contact at 122.75 s']]],
  [1371,'Lamplighter stand-in catching three late runs at the boiler gap in emulated VR',[
    ['wait',7366,17,'No tablet check','Caught entering at 122.75 s'],
    ['lit',7366,22,'Flashlight left on','Caught entering at 122.75 s'],
    ['miss',7381,42,'Glove left open','Caught outside at 123 s']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels519.json'),proof=JSON.parse(book),root=w+'/chiller519-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
   [true,pin.game,6,[],proof.receipt]);
eq([proof.totals.shots,proof.totals.packets,proof.totals.drift],[74,2245,0]);
eq(proof.stats.map(x=>x.mode),['probe','sprint','wait','check','lit','miss']);
eq([proof.pairs.input.pause,proof.pairs.input.run>0],[77,true]);
const depth=JSON.parse(rd(w+'/depth519.json'));
eq([depth.input,depth.size],[proof.receipt,640]);
const turn=(m,k)=>depth.results.find(x=>x.m===m&&x.k===k);
eq(turn('sprint',7186).sees,false);
eq(turn('check',7156).sees,true);
eq([turn('check',7201).sees,turn('lit',7201).sees],[false,true]);
eq(turn('check',7201).moving,turn('lit',7201).moving);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,age,left,right] of items){
    const build=pin,caught=age>0,inside=mode==='sprint'&&k>=7366,cover=inside?'hidden':caught&&mode!=='miss'?'entering':'free';
    const action=[7113,7201].includes(k)?'goto':[7186,7279,7456].includes(k)?'search':k===7771?'patrol':'chase';
    const dir=root+mode,layer='live',id=dir+' '+k+' '+age;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,build);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq([v.mode,v.eye,v.device,v.card],[mode,640,'Meta Quest 3',receipt.test.name]);
      assert(/NVIDIA.*T4/.test(v.card));
      cache.set(dir,{visit,v});
    }
    const {visit,v}=cache.get(dir);
    const shots=v.shots.filter(t=>t.step===k&&(t.age??0)===age);
    assert(!seen.has(id));seen.add(id);
    const audit=proof.views.filter(x=>x.m===mode&&x.k===k&&x.age===age);
    eq([shots.length,audit.length],[1,1],id);
    const [q]=audit,[s]=shots,row=v.log[s.index],f=s.frames[0];
    eq([row.game.steps,s.clock,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,row.clock,row.count,2,'moving',layer,null]);
    const up=k===7119,lit=k===7073||mode==='lit';
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,v.first.night,v.first.seed],
       [caught?'caught':'night',up,cover,q.live,1,12]);
    eq([row.game.torch,row.player.room,row.actors[1].mode,row.figures[1].shown,
        q.mode,q.cover,q.black,row.player.hidden,row.t],
       [lit,'plant',action,true,action,cover,false,inside?'H7':null,Math.floor((k-1)/15)/4]);
    eq(row.alerts.map(r=>[r.code,r.room,r.fixedAt,r.worked]),[['J1','plant',116.75,3]]);
    eq([s.draw.drawn,q.face],[up,up?'picture':null]);
    if(up)eq([row.game.cam,row.tabletWords.noPicture,s.draw.strip[1]],
      [0,null,'Nothing broken right now.']);
    else eq([row.tabletWords,s.draw.strip],[null,[]]);
    // Keep the actual entry fade. At age 17 it has one step left;
    // at the later samples and on the missed grip it has cleared.
    const fade=caught&&cover==='entering'?Math.max(0,1-age/(BODY_HZ*XR.dark.cut)):0;
    assert(Math.abs(row.veil.dark-fade)<1e-12);
    eq(q.dark,+fade.toFixed(6));assert(q.range.every(e=>e.lit>0));
    if(caught){
      eq([row.catch.steps,row.caught.who,row.caught.black,q.prompt],[age,'lamp',false,null]);
      const hit=v.interruption,r=v.log[hit.i];
      eq([hit.step,hit.t,hit.result.endT,hit.result.reason,hit.result.caughtBy,
          r.game.phase,r.game.pace],[k,q.t,q.t,'caught','lamp',cover,mode==='sprint'?'run':'still']);
      assert(q.eyes.every(e=>e.body.grid.clears&&e.body.headStrong>0));
    }
    if(mode==='miss')eq(q.grip,[0,false,false,2,false]);
    if(inside)assert(q.prompt.endsWith('get out'));
    if(k===7279){
      eq(q.grip,[200,true,true,3,true]);eq(row.controls.left.buttons[1],1);
      assert(q.prompt.includes('Gap between the boilers'));
    }
    if(k<7246)eq(q.pace,'run');
    if([7073,7113,7186,7156,7201].includes(k))
      eq(q.actor.sees,action==='chase');
    const images=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=images.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+(k+age)+'-live.webp',false,sha(out)]);
    assert(images.again.equals(images.held)&&images.held.equals(out));
    used.push({dir,visit,mode,step:k,age,layer,eye:v.eye,source:f.image.webp,game:build.game,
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
eq(new Set(pictures.flatMap(p=>p.used.map(u=>u.rgb))).size,12);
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
