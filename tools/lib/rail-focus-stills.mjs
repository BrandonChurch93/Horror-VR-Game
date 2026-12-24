// R648. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/rail-focus-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed,schedule} from './valve-glance-live.mjs';
import {warning,place} from './rail-return-fit.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof405',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='T4 and separate software control',pin=JSON.parse(rd(w+'/trial495.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// Full left and right eyes throughout. Both before and after use the
// live frame at the same step. Do not mix renderers within a comparison.
const spec=[
 [1288,'Right edge of the cloakroom prompt before and after the turn fix in emulated VR',[
   ['edgeRight',579,'Before  /  software 2x','Last word cut off at the right',true],
   ['edgeRight',579,'After  /  software 2x','Same turn, full line in both eyes']]],
 [1289,'Left edge of the cloakroom prompt without a tablet visit in emulated VR',[
   ['dryLeft',579,'Before  /  software 2x','First word cut off at the left',true],
   ['dryLeft',579,'After  /  software 2x','Same turn, tablet never raised']]],
 [1290,'Second attempt to hide at the rail and the same turn on the cloud GPU in emulated VR',[
   ['edgeRight',572,'Second press  /  T4 2x','The rail is still blocked'],
   ['oldEdgeRight',579,'Before  /  T4 2x','Two lines at the right edge',true],
   ['edgeRight',579,'After  /  T4 2x','Both lines back in view']]],
 [1291,'Camera 1 as the tablet drops and the last warning after a second press in emulated VR',[
   ['edgeLeft',535,'Lowering the tablet  /  T4 2x','Camera 1 and all nine buttons'],
   ['edgeLeft',721,'After a second press  /  T4 2x','Last step of the warning'],
   ['edgeLeft',722,'One step later  /  T4 2x','Warning gone']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const prior=JSON.parse(rd(w+'/trial494.package')),root=w+'/focus495-cloud/';
const bytes=rd(root+'receipt.json'),receipt=JSON.parse(bytes),proof=JSON.parse(rd(w+'/pixels495.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pin.game,21,[]]);
eq(proof.facts.receipt,sha(bytes));
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right,before=false] of items){
    const control=n<1290,dir=control?w+'/focus495-'+(before?'base':'live'):root+mode;
    const file=dir+'/'+(control?mode+'-':'')+'visit.json.gz';
    if(!cache.has(file)){
      const b=rd(file),visit=sha(b),v=JSON.parse(gunzipSync(b));
      const p=control?schedule(mode,{marks:v.shots.map(r=>r.step)}):managed(mode);
      eq(v.summary,before?prior:pin);
      if(control){
        assert(v.card.includes('SwiftShader'));
        eq(v.shots.map(s=>s.step),mode==='dryLeft'?[500,509,572,579,721,722]:[543,572,579,721,722]);
      }else{
        eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
        eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      }
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);cache.set(file,{v,visit});
    }
    const {v,visit}=cache.get(file),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=file+':'+k;assert(!seen.has(id));seen.add(id);
    const scale=2,x0=[0,0],y0=0;
    eq([row.game.steps,f.frame,row.views,f.mode,f.copy],[k,row.count,2,'live',null]);
    const prompt=k===572||k===579;
    eq([v.eye,row.phase,row.game.cam,row.game.tablet,row.tablet,row.game.hidden,row.hide.on],
      [320,'night',0,false,k===535,-1,false]);
    eq(row.message,[warning,'shut spot',k>=572?722:591]);
    eq(row.lines,k===722?[]:[prompt?place:warning]);
    if(k===579){
      eq(row.inside.map(q=>q.whole),[!before,!before]);
      eq(s.draw.prompt.length,control?1:2);
      if(!control)eq(s.draw.prompt,['Cloakroom rail: rail','empty']);
    }
    const b=rd(dir+'/'+(control?mode+'-'+k+'.png':f.image.file)),raw=await sharp(b).removeAlpha().raw().toBuffer();
    if(control)eq(sha(b),f.png);
    else{
      eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
      eq([f.rgb,f.image.webp,f.image.delta],[sha(raw),sha(b),false]);
    }
    eq(raw.length,6*v.eye*v.eye);
    eq(f.gl,[0,1].map(i=>gl(raw,v.eye,i)));
    const out=Buffer.alloc(1280*640*3);
    // Keep all pixels for the old and new picture of each eye.
    for(let e=0;e<2;e++)for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const r=(Math.floor(y/scale)+y0)*640+320*e+Math.floor(x/scale)+x0[e];
      out.writeUIntBE(raw.readUIntBE(3*r,3),3*((y*2+e)*640+x),3);
    }
    used.push({before,dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:sha(raw),frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale,x0,y0,onGPU:!control,y:band+blocks.length*heightPerRow});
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
