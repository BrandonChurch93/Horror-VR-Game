// R643. No brightening, crop, mask, or scene edits. The third sheet
// is a rejected drawing trial from a separate tree, NOT a game change.
// node tools/lib/pass-stills.mjs write|read
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha} from './listener-walk.mjs';
import {readEyes} from './pass-pair.mjs';
import {stock} from './pass-build.mjs';
import {game as candidate} from './pass-id.mjs';
import {eyeHashes} from './rack-pair.mjs';
const eq=assert.deepStrictEqual,w='out/work',dest=w+'/proof400',rd=fs.readFileSync;
const [op,...rest]=process.argv.slice(2);eq(rest,[]);
assert(['write','read'].includes(op));
if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
const render='gpu',pins=[489,490].map(i=>JSON.parse(rd(w+'/trial'+i+'.package')));
eq(pins[0],stock);eq(pins[1].game,candidate);
const config=JSON.parse(rd('config/showcase.json')).status,quality=config.jpgQuality;
const width=1280,heightPerRow=700,band=60,channels=3;
assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]);
const moments=[2775,3000,3375];
const follow=version=>moments.map((k,i)=>[version,'aisle',k,
  version?'Rejected detour':'Current game',
  ['First pass  /  searching','Second pass  /  searching','Back on patrol'][i]+'  /  step '+k]);
const spec=[
  [1272,'Looking ahead down and back at the same step outside the tent in emulated VR',[
    [0,'level',3061,'Facing the tent','Looking straight ahead'],
    [0,'down',3061,'Facing the tent','Looking down 65°'],
    [0,'aisle',3061,'Turned 171° toward the aisle','Looking down 52°']]],
  [1273,'Listener stand-in searching and returning to patrol outside the tent in emulated VR',follow(0)],
  [1274,'Rejected Listener detour on the same three steps in emulated VR',follow(1)]
];
const cache=new Map(),files=new Map(),pictures=[],seen=new Set();
sharp.cache(false);sharp.concurrency(1);
const root=w+'/pass490-cloud/',receipt=JSON.parse(rd(root+'receipt.json'));
eq([receipt.ok,receipt.game,receipt.passes.length,receipt.errors],[true,pins[1].game,21,[]]);
for(const [n,title,items] of spec){
  const used=[],blocks=[];
  for(const [version,mode,k,left,right] of items){
    const label=(version?'trial':'base')+'-'+mode,dir=root+label;
    if(!cache.has(dir)){
      const b=rd(dir+'/visit.json.gz'),visit=sha(b),v=JSON.parse(gunzipSync(b));
      eq(v.summary,pins[version]);eq(receipt.entries[label+'/visit.json.gz'],[b.length,visit]);
      eq(v.card,receipt.test.name);assert(/NVIDIA.*T4/.test(v.card));
      eq([v.mode,v.eye,v.device,v.ticks.length],[mode,640,'Meta Quest 3',4177]);
      cache.set(dir,{v,visit});
    }
    const {v,visit}=cache.get(dir),s=v.shots.find(t=>t.step===k),row=v.log[s.index],f=s.frames[0];
    const id=dir+':'+k;assert(!seen.has(id));seen.add(id);
    const q=row.now;
    eq([row.k,f.frame,row.views],[k,row.frame,2]);
    eq([q.k,q.phase,q.pace,q.torch,q.mode,q.copy.kind,q.item.drawn],
       [k,'free','still',false,k===3375?'patrol':'search','rack','fallen']);
    eq([row.phase,s.frames.map(x=>x.mask),s.restore.identical],['night',[0,2],true]);
    assert(q.figure.visible&&q.figure.space.shape);
    assert(Math.abs(q.at[0]-12.5)<1e-6&&Math.abs(q.at[1]-27.96666667)<1e-6);
    const b=rd(dir+'/'+f.image.file),[out]=await readEyes(dir,s,true);
    eq(receipt.entries[label+'/'+f.image.file],[b.length,sha(b)]);
    eq(eyeHashes(out),f.eyes);eq(f.rgb,sha(out));eq(out.length,1280*640*3);
    used.push({dir,visit,version,mode,step:k,eye:v.eye,source:sha(b),rgb:f.rgb,frame:f.frame,
      display:sha(out),left,right,crop:'whole',scale:1,x0:0,y0:0,onGPU:true,y:band+blocks.length*heightPerRow});
    blocks.push(Buffer.concat([heading(left,right,version===1),out]));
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
const {game,tree,manifest}=pins[0],record={game,tree,manifest,rejected:pins[1],render,band,quality,pictures};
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
