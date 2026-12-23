// R640. The images are the normal stereo readbacks, not projections,
// synthetic letter masks or a second rendering of the same moment.
// node tools/lib/pulse-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {read,check} from './repair-line-live.mjs';
import {plan} from './repair-line-route.mjs';
import {gl} from './xr-edge-pair.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof397',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pins=[485,487].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const spec=[
 [1260,'Camera 2 and the breaker countdown before and after the layout change in emulated VR',[
  [0,'release',22509,'Plant room  /  before','Camera 2  /  1.5 s left'],
  [1,'release',22509,'Same view  /  revised','Camera 2  /  1.5 s left']]],
 [1261,'Case key with the tablet raised and the first view after lowering it in emulated VR',[
  [0,'key',7204,'Case key  /  before','0.3 s left'],
  [1,'key',7204,'Same view  /  revised','0.3 s left'],
  [1,'key',7220,'First view without tablet','0.3 s left']]],
 [1262,'Storage wheel prompt before the change and with either grip in emulated VR',[
  [0,'left',242,'Storage  /  before','Left grip  /  5.5 s left'],
  [1,'left',242,'Revised  /  left grip','5.5 s left'],
  [1,'right',242,'Revised  /  right grip','5.5 s left']]],
 [1263,'Lowering the tablet at the breaker and a separate completed repair in emulated VR',[
  [1,'release',22575,'Tablet lowering','1.5 s left'],
  [1,'release',22597,'Back at the lever','1.5 s left'],
  [1,'full',22567,'Separate full lift','Only the sensor remains']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const receipt=JSON.parse(rd(w+'/line487-cloud/receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length],[true,pins[1].game,10]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,mode,k,left,right,crop='whole'] of items){
    const side=version?'trial':'base',onGPU=true;
    const label=side+'-'+mode,dir=w+'/line487-'+(onGPU?'cloud/':'')+label;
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
    if(k===22597)eq([row.game.tablet,f.draw.drawn],[false,false]);
    if(k===22575)eq([row.game.tablet,f.draw.drawn],[false,true]);
    if([22508,22509].includes(k))eq(row.game.cam,k-22508);
    if(k===7220)eq([row.game.tablet,f.draw.drawn],[false,false]);
    if(k===7204||k===7220)eq(row.prompt,'Turn the key until the light is green (0.3 s)');
    if(k===242)eq(row.prompt,'Turn the wheel valve shut (5.5 s)');
    const original=frame(s),eye=v.eye;
    if(onGPU)eq(receipt.entries[label+'/'+f.image.file],[original.length,sha(original)]);
    const raw={width:eye*2,height:eye,channels};
    const {data,info}=await sharp(original,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,sha(data)],[eye*2,eye,channels,f.rgb]);
    eq([gl(data,eye,0),gl(data,eye,1)],f.gl);
    eq(crop,'whole');const detail=false,zoom=eye===320;
    // Never trim the outer edge to fit a larger label. Preserve the two
    // whole eyes; duplicate each source pixel on the smaller recordings.
    const x0=0,y0=0,scale=zoom?2:1;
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
