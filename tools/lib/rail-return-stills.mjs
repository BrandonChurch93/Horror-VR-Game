// R647. Original, unadjusted stereo readbacks of the night in motion.
// node tools/lib/rail-return-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {managed,schedule} from './valve-glance-live.mjs';
import {warning,place,pairedTurn} from './rail-return-fit.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof404',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='T4 and separate software control',pin=JSON.parse(rd(w+'/trial494.package'));
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
// Full eyes except on the second sheet, which is a
// nearest-neighbour detail of the nine original buttons in each eye.
// No lines are redrawn over the night and the exposure is unchanged.
const spec=[
 [1284,'Cloakroom warning over Camera 1 and clear of it in emulated VR',[
  ['rail',534,'Camera 1  /  2x','Tablet up, warning hidden'],
  ['rail',535,'Before  /  2x','Words across the camera feed',true],
  ['rail',535,'After  /  2x','Same step, camera feed clear']]],
 [1285,'All nine camera buttons as the tablet drops in emulated VR at 4x',[
  ['rail',536,'Before  /  4x detail','Words across the buttons',true],
  ['rail',536,'After  /  4x detail','All nine buttons clear']]],
 [1286,'Cloakroom warning holding steady and then expiring in emulated VR',[
  ['rail',550,'Last glimpse  /  2x','Tablet at the lower edge'],
  ['rail',551,'Next step  /  2x','Tablet gone, warning still in place'],
  ['rail',591,'Time up  /  2x','Original warning ends']]],
 [1287,'Looking down and turning back to the blocked rail in the VR software test',[
  ['return',543,'Software  /  2x','Looking down 40 degrees'],
  ['return',572,'Second press  /  2x','Hiding still blocked'],
  ['return',579,'On the turn  /  2x','Existing prompt still clips']]]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const prior=JSON.parse(rd(w+'/trial491.package'));
const receipts=new Map();
for(const [root,which] of [['glance492',prior],['rail494',pin]]){
  const dir=w+'/'+root+'-cloud/',bytes=rd(dir+'receipt.json'),doc=JSON.parse(bytes);
  eq([doc.ok,doc.game,doc.passes.length,doc.errors],[true,which.game,13,[]]);
  if(which===prior)eq(sha(bytes),'bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708');
  receipts.set(dir,doc);
}
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [mode,k,left,right,before=false] of items){
    const root=w+'/'+(before?'glance492':'rail494')+'-cloud/',receipt=receipts.get(root);
    const control=mode==='return',dir=control?w+'/rail494-return':root+mode;
    if(!cache.has(dir)){
      const b=rd(dir+(control?'/return-visit.json.gz':'/visit.json.gz'));
      const visit=sha(b),v=JSON.parse(gunzipSync(b)),p=control?schedule(mode):managed(mode);
      eq(v.summary,before?prior:pin);
      if(control){
        assert(v.card.includes('SwiftShader'));pairedTurn(w,v);
      }else{
        eq(receipt.entries[mode+'/visit.json.gz'],[b.length,visit]);
        eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      }
      eq([v.mode,v.eye,v.device,v.commands,v.program],[mode,p.eye,'Meta Quest 3',p.commands,p.program]);
      eq(v.shots.map(s=>s.step),p.marks);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const crop=n===1285,scale=crop?4:2,x0=crop?[110,96]:[0,0],y0=crop?87:0;
    eq([row.game.steps,f.frame,row.views,f.mode,f.copy],[k,row.count,2,'live',null]);
    const line=k>=535&&k<591;
    eq([v.eye,row.phase,row.game.cam,row.game.tablet,row.tablet,row.game.hidden,row.hide.on],
      [320,'night',0,k<535,k<551,-1,false]);
    eq(row.message,[warning,'shut spot',control&&k>=572?722:591]);
    eq(row.lines,line?[control&&k>=572?place:warning]:[]);
    if(!control&&line)assert(Math.abs(row.board.y-row.head.y-(before?-.38:.2))<1e-6);
    const b=rd(dir+'/'+(control?'return-'+k+'.png':f.image.file)),raw=await sharp(b).removeAlpha().raw().toBuffer();
    if(control)eq(sha(b),f.png);
    else{
      eq(receipt.entries[mode+'/'+f.image.file],[b.length,sha(b)]);
      eq([f.rgb,f.image.webp,f.image.delta],[sha(raw),sha(b),false]);
    }
    eq(raw.length,6*v.eye*v.eye);
    eq(f.gl,[0,1].map(i=>gl(raw,v.eye,i)));
    const out=Buffer.alloc(1280*640*3);
    // Select the same crop for the old and new picture of each eye.
    for(let e=0;e<2;e++)for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const r=(Math.floor(y/scale)+y0)*640+320*e+Math.floor(x/scale)+x0[e];
      out.writeUIntBE(raw.readUIntBE(3*r,3),3*((y*2+e)*640+x),3);
    }
    used.push({before,dir,visit,mode,step:k,eye:v.eye,source:sha(b),rgb:sha(raw),frame:f.frame,
      display:sha(out),left,right,crop:crop?'buttons':'whole',scale,x0,y0,onGPU:!control,y:band+blocks.length*heightPerRow});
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
