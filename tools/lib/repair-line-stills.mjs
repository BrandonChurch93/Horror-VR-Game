// R639. The images are the normal stereo readbacks, not projections,
// synthetic letter masks or a second rendering of the same moment.
// node tools/lib/repair-line-stills.mjs write|read [local]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {read,check} from './repair-line-live.mjs';
import {plan} from './repair-line-route.mjs';
import {gl} from './xr-edge-pair.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof396',rd=fs.readFileSync;
const [op,render='gpu',...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op)&&['local','gpu'].includes(render));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const pins=[485,486].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1256,'Plant room repair countdown and the nine camera buttons before and during the VR trial',[
   [0,'release',22567,'Camera 2  /  before','Halfway  /  1.5 s left','detail'],
   [1,'release',22567,'Camera 2  /  trial','Same pose and time','detail']]],
 [1257,'Holding the breaker halfway and completing the full lift in emulated VR',[
   [0,'release',22182,'Plant room  /  left grip','Halfway up'],
   [0,'full',22275,'Full lift  /  before green','0.3 s left'],
   [0,'full',22567,'Camera 2  /  repaired','Only the sensor remains']]],
 [1258,'Changing cameras and lowering the tablet with the breaker still open in the VR trial',[
   [1,'release',22508,'Camera 1  /  trial','Lobby'],
   [1,'release',22509,'Press Y  /  Camera 2','Great Hall'],
   [1,'release',22575,'After X  /  lowering','1.5 s left']]]
];
if(render==='gpu')spec.push([1259,'Case key and both Storage wheel grips on the cloud GPU in emulated VR',[
 [1,'key',7204,'Antiquities key  /  trial','0.3 s left'],
 [1,'left',242,'Storage wheel  /  left grip','5.5 s left'],
 [1,'right',242,'Storage wheel  /  right grip','5.5 s left']]]);
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const receipt=render==='gpu'?JSON.parse(rd(w+'/line486-cloud/receipt.json')):null;
if(receipt)eq([receipt.ok,receipt.game,receipt.passes.length],[true,pins[1].game,10]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,mode,k,left,right,crop='whole'] of items){
    const side=version?'trial':'base',onGPU=render==='gpu'&&n!==1257;
    const label=side+'-'+mode,dir=w+'/line486-'+(onGPU?'cloud/':'')+label;
    if(!cache.has(dir)){
      const a=read(dir);check(a.v,plan(mode));eq(a.v.summary,pins[version]);cache.set(dir,a);
      if(onGPU){
        eq(receipt.entries[label+'/visit.json.gz'][1],a.visit);
        eq(a.v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(a.v.card));
      }else assert(a.v.card.includes('SwiftShader'));
    }
    const {v,visit,frame}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=[dir,k,crop].join(':');assert(!seen.has(id));seen.add(id);
    eq([row.game.steps,f.frame,f.draw.mode],[k,row.count,'moving']);
    if(k===22567){
      eq(row.page.words.name,'Great Hall');
      eq(row.page.words.jobs.map(j=>j.code),mode==='full'?['J6']:['J6','J1']);
      eq(row.prompt,mode==='full'?null:'Lift the lever with your left hand (1.5 s)');
    }
    if(k===22575)eq([row.game.tablet,f.draw.drawn],[false,true]);
    if([22508,22509].includes(k))eq(row.game.cam,k-22508);
    if(k===7204)eq(row.prompt,'Turn the key until the light is green (0.3 s)');
    if(k===242)eq(row.prompt,'Turn the wheel valve shut (5.5 s)');
    const original=frame(s),eye=v.eye;
    if(onGPU)eq(receipt.entries[label+'/'+f.image.file],[original.length,sha(original)]);
    const raw={width:eye*2,height:eye,channels};
    const {data,info}=await sharp(original,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[eye*2,eye,channels,f.rgb]);
    eq([gl(data,eye,0),gl(data,eye,1)],f.gl);
    const detail=crop==='detail',zoom=detail||eye===320;
    // Keep both complete boards and the outer buttons in the same
    // fixed region across eyes and versions, including the right eye.
    const x0=detail?72:0,y0=detail?124:0,scale=detail?1.6:zoom?2:1;
    const out=Buffer.alloc(width*640*channels);
    for(let y=0;y<640;y++)for(let e=0;e<2;e++)for(let x=0;x<640;x++){
      const i=3*((y0+Math.floor(y/scale))*raw.width+e*eye+x0+Math.floor(x/scale));
      const j=3*(y*width+e*640+x);
      out[j]=data[i];out[j+1]=data[i+1];out[j+2]=data[i+2];
    }
    if(!zoom)assert(out.equals(data));
    const l=left+(zoom?'  /  '+scale+'x':'');
    used.push({dir,visit,version,mode,step:k,eye,source:sha(original),rgb:f.rgb,frame:f.frame,
      display:sha(out),left:l,right,crop,scale,x0,y0,onGPU,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(l,right,detail),out]));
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
const {game,tree,manifest}=pins[1],record={game,tree,manifest,render,band,quality,pictures};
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
