// R665. Compare two real draws of the same views, then show the new exit.
// Nothing is cropped, relit, enlarged or erased. Labels are outside each eye.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {decode} from './valve-glance-cloud.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof422',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pin=JSON.parse(rd(w+'/trial512.package')),previous=JSON.parse(rd(w+'/trial510.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
  [1345,'Statue stand-in under the low roof before and after the bend in emulated VR','hold',[
    [42016,'Before the bend','At the glass case',true],
    [42016,'Ducking under the roof','Same step, same view']]],
  [1346,'Statue stand-in approaching the gilded shrine before and after the bend in emulated VR','tomb',[
    [41911,'Before the bend','At the shrine',true],
    [41911,'Leaning toward the guard','Same step, same view']]],
  [1347,'Statue stand-in coming out of the tomb into the aisle in emulated VR','hold',[
    [42046,'Under the stone','Flashlight off'],
    [42061,'At the opening','A quarter second later'],
    [42076,'In the aisle','Half a second after the first view']]]
];
const files=new Map(),pictures=[],seen=new Set(),cache=new Map();
sharp.cache(false);sharp.concurrency(1);
const book=rd(w+'/pixels512.json'),proof=JSON.parse(book),depth=JSON.parse(rd(w+'/depth512.json'));
const priorDepth=rd(w+'/depth511.json');
eq([depth.input,depth.previous,proof.surfaces],[sha(book),sha(priorDepth),sha(priorDepth)]);
for(const [n,title,mode,items] of spec){
  const used=[],blocks=[];
  for(const [k,left,right,old=false] of items){
    const root=w+(old?'/parallax511-cloud/':'/stoop512-cloud/'),dir=root+mode;
    const test=old?previous:pin,age=0,layer='live',id=dir+' '+k;
    if(!cache.has(dir)){
      const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes);
      eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors,sha(bytes)],
        [true,test.game,5,[],old?proof.ref:proof.receipt]);
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,test);eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
      eq([v.mode,v.eye,v.device,v.card],[mode,640,'Meta Quest 3',receipt.test.name]);
      assert(/NVIDIA.*T4/.test(v.card));
      cache.set(dir,{visit,v,receipt});
    }
    const {visit,v,receipt}=cache.get(dir);
    const shots=v.shots.filter(t=>t.step===k&&!t.age);
    assert(!seen.has(id));seen.add(id);
    const one=rows=>{const a=rows.filter(x=>x.m===mode&&x.k===k&&!x.age);eq(a.length,1,id);return a[0];};
    const current=one(proof.views),prior=one(proof.before[mode]),room=one(depth.views);
    const q=old?prior:current;
    eq([shots.length,current.pose.root,current.pose.rule],[1,prior.pose.root,prior.pose.rule]);
    const was=one(JSON.parse(priorDepth).views);
    eq([prior.lens,prior.position,prior.prompt,prior.pose],[current.lens,current.position,current.prompt,current.pose]);
    if(n!==1347){
      assert(prior.live!==current.live&&was.pose!==room.pose);
      assert(was.eyes.every(e=>e.head.blocks.tomb_roof>.9*e.head.mesh));
    }
    assert(current.eyes.every(e=>e.body.changed));
    for(const eye of room.eyes)assert(eye.head.mesh&&eye.head.open===eye.head.mesh&&eye.head.lit);
    const [s]=shots,row=v.log[s.index],f=s.frames[0];
    eq([row.game.steps,s.clock,f.frame,row.views,s.draw.mode,f.mode,f.copy],
       [k,row.clock,row.count,2,'moving',layer,null]);
    eq([row.phase,row.game.tablet,row.game.phase,f.rgb,row.night,row.seed],
       ['night',false,'free',q.live,1,1180]);
    eq([row.water,row.wheel.work,row.veil.dark,row.outage,row.game.torch,row.player.room],
       [[],6,0,false,false,'antiq']);
    eq([row.actors[0].mode,row.figures[0].at,row.figures[0].shown,!!s.audit],['chase',q.pose.root,true,true]);
    eq(row.alerts.map(r=>[r.code,r.fixedAt]),[['J4',125.25],['J11',358.25],['J7',683.75]]);
    const images=await decode(s,v.eye,name=>{
      const bytes=rd(dir+'/'+name);
      eq(receipt.entries[mode+'/'+name],[bytes.length,sha(bytes)]);
      return bytes;
    });
    const out=images.live;
    eq([f.image.file,f.image.delta,f.rgb],['step-'+k+'-live.webp',false,sha(out)]);
    assert(images.again.equals(images.held)&&images.held.equals(out));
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
