// R801. Matching cameras on two cold replays. No hand, prop or light
// placement from a different step. These are not museum shader captures.
// node --max-old-space-size=3900 tools/h22-stills.mjs write|check out/work/h22
import assert from 'node:assert/strict';
import {fork} from 'node:child_process';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {Vector3} from 'three';
import sharp from 'sharp';
import {sha,hash} from './lib/listener-walk.mjs';
import {heading} from './lib/second-xr-stills.mjs';
import {light,views} from './lib/caddy-light.mjs';

const eq=assert.deepStrictEqual;
const width=1280,height=500,band=60,panel={width:width/2,height:height-band,channels:3};
const {status,export:patterns}=JSON.parse(fs.readFileSync('config/showcase.json'));
assert(status.pictureWidth[0]<=width&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
const shots={
  heard:{n:1788,t:49,step:35764,part:'pull',travel:[200,0,0],
    view:[[21.32,1.001,38.95],[-.58,.115,-.39],.235],
    title:'Right glove at the full locker pull before and after fitting the crank',
    label:['Right hand   /   200 mm pull','Old crank     |     Wider rest']},
  exitL:{n:1789,t:24,step:42964,part:'push0',travel:[0,150,0],
    view:[[21.151,1.251,39.0],[.18,-.112,.666],.261],
    title:'Left glove pushing out of the locker with the old grip and the linked pads',
    label:['Left hand   /   150 mm push','Old grip     |     Linked pads']}
};
const shapes=['986d467e436bea58369af3b6ee540244ec89547d428ecf1b62e970a5fa7e5a13',
  '21d105b0e287c604dfc532efc89f91ba2a6e308dd03f6df689827dc15399e715'];
const name=({n,title})=>patterns.statusPicture.replace('NN',n).replace('<what it shows>',title)
  .replace('<width>x<height>',width+'x'+height);
sharp.cache(false);sharp.concurrency(1);
async function take(key,rev){
  const {borrow}=await import('./lib/knuckle-front.mjs');
  const {surface}=await borrow('knuckle-plates',
    '2feae0809ba312714c76a392483065b43fef4cd8a035d2fdac9a514034e38d80','surface');
  const {run}=await import(rev?'./h22-replay.mjs':'./lib/knuckle-test.mjs');
  const {t,step,part,travel,view}=shots[key];
  const eye=new Vector3(...view[0]).add(new Vector3(...view[1]));
  let scene;
  const record=await run(key,(tag,{row,raw,pieces})=>{
    eq([tag,row.step,row.phase,row.fade,row.burst,row.travel],[t,step,'night',0,0,travel]);
    eq([row.steel,row.frame,row.other],[{},{},{}]);
    assert(row.gripError!=null&&row.gripError<1e-8);
    if(rev)eq(row.grip,{});else assert(row.grip['hand: left/'+part]);
    const glove=raw.world.filter(o=>['hand: left','hand: right','torch'].includes(o.name)).map(o=>surface(o,eye));
    const prop=pieces.map(o=>surface(o,eye));
    eq([glove.length,prop.length],[3,10]);
    const base=[{obj:false,part:'backdrop',surface:'air',piece:'empty',pts:[],idx:[]}];
    scene={glove,prop,deck:[],base,notes:{step}};
  },[t],{picturesOnly:true});
  eq([record.proof.stamp,record.selected.length],[shapes[rev],1]);
  const id='H22:'+key;
  assert(!Object.hasOwn(views,id));views[id]=view;
  const {pixels,notes:{coverage:c}}=await light(scene,id,false,panel.width,panel.height);
  eq(c.obstacles,{});eq(c.seen,c.footprint);assert(c.pieces['hand: left']>0&&c.pieces[part]>0);
  return {pixels,pose:record.selected[0],path:hash(record.path),gloves:hash(scene.glove),
    visible:[c.pieces['hand: left'],c.pieces[part]],frame:sha(pixels)};
}
function fresh(key,rev){
  return new Promise((ok,no)=>{
    const child=fork(new URL(import.meta.url),['take',key,String(rev)],{serialization:'advanced'});
    let q;
    child.once('error',no);
    child.on('message',v=>{assert(!q);q=v;});
    child.once('exit',(code,signal)=>code||signal||!q?no(new Error('Missing '+key+' '+rev)):ok(q));
  });
}
const [mode,dir,index,...extra]=process.argv.slice(2);
eq(extra,[]);
if(mode==='take'){
  assert(process.connected&&Object.hasOwn(shots,dir)&&['0','1'].includes(index));
  const q=await take(dir,Number(index));
  await new Promise((ok,no)=>process.send(q,e=>e?no(e):ok()));process.disconnect();
}else{
  assert(!index&&['labels','write','check'].includes(mode));
  const outputs=[];
  for(const [key,s] of Object.entries(shots)){
    const label=heading(...s.label,false);
    if(mode==='labels'){console.log(name(s),sha(label));continue;}
    const a=await fresh(key,0),b=await fresh(key,1);
    eq(a.path,b.path);eq(a.gloves,b.gloves);assert(a.frame!==b.frame&&a.pose!==b.pose);
    const raw=Buffer.alloc(width*height*3);
    label.copy(raw);
    for(const [i,{pixels}] of [a,b].entries()){
      const stride=3*panel.width;
      eq(pixels.length,stride*panel.height);
      for(let j=0;j<panel.height;j++)pixels.copy(raw,((band+j)*2+i)*stride,j*stride,(j+1)*stride);
    }
    const bgr=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality:status.jpgQuality,
      chromaSubsampling:'4:4:4',optimiseCoding:true}).toBuffer();
    const rgb=await sharp(bgr).removeAlpha().raw().toBuffer();
    eq(rgb.length,raw.length);
    let diff=0;for(let i=0;i<raw.length;i++)diff+=Math.abs(raw[i]-rgb[i]);
    const mean=+(diff/raw.length).toFixed(4);assert(mean<2);
    outputs.push({bytes:bgr,proof:{name:name(s),step:s.step,key,pose:[a.pose,b.pose],path:a.path,
      gloves:a.gloves,visible:[a.visible,b.visible],frames:[a.frame,b.frame],mean,size:bgr.length,sha:sha(bgr),rgb:sha(rgb)}});
  }
  if(mode!=='labels'){
    assert(dir?.startsWith('out/work/')&&resolve(dir).startsWith(resolve('out/work')+'/'));
    if(mode==='write'){
      const stat=fs.statfsSync('.');
      const margin=stat.bavail*stat.bsize-2101248*1024;
      const need=outputs.reduce((s,o)=>s+Math.ceil(o.bytes.length/stat.bsize)*stat.bsize,stat.bsize);
      console.log('Sheets',need,'bytes with directory; available over reserve',margin);
      assert(margin>need+240*1024);
      assert(!fs.existsSync(dir));fs.mkdirSync(dir);
    }
    eq(fs.realpathSync(dir),resolve(dir));
    for(const {bytes,proof} of outputs){
      const path=join(dir,proof.name);
      if(mode==='write')fs.writeFileSync(path,bytes,{flag:'wx',flush:true});
      const actual=fs.readFileSync(path);
      if(mode==='write')assert(actual.equals(bytes));
      const meta=await sharp(actual).metadata();eq([meta.format,meta.width,meta.height],['jpeg',width,height]);
      eq(sha(await sharp(actual).removeAlpha().raw().toBuffer()),proof.rgb);
      console.log('Still',JSON.stringify(proof));
      console.log('Checked',mode,proof.key,sha(actual));
    }
    eq(fs.readdirSync(dir).sort(),outputs.map(o=>o.proof.name).sort());
  }
}
