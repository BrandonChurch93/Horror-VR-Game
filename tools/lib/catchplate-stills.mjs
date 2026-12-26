// R720. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/catchplate-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/catchplate-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './catchplate-run.mjs';
import {check} from './catchplate-check.mjs';
import {measure} from './catchplate-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Mode / last movement step / age of catch / left caption / right caption.
export const spec=[
  [1527,'From the Staff phone to a left grip on the locker in emulated VR',[
    ['pull',21767,0,'Turn from the repaired phone','362.75 s'],
    ['pull',21898,0,'Take the handle with the left glove','364.75 s'],
    ['pull',21904,0,'202 mm pull   /   Entry requested','365 s']]],
  [1528,'Missing the locker by a millimetre and the two views after release in emulated VR',[
    ['short',21904,0,'199 mm pull   /   No entry request','365 s'],
    ['short',22109,0,'Short pull   /   Still outside','368.25 s'],
    ['pull',22109,0,'Longer pull   /   Inside the locker','368.25 s']]],
  [1529,'Lamplighter patrol and the Antiquities case alert from the Staff locker in emulated VR',[
    ['pull',24016,0,'In hiding   /   Lamplighter passes','400.25 s'],
    ['pull',31696,0,'In hiding   /   Case alarm starts','528.25 s'],
    ['pull',32221,0,'Camera 1   /   Open case in Antiquities','537 s']]],
  [1530,'Lamplighter stand-in catching the guard after the short pull in emulated VR',[
    ['short',24075,0,'Outside the locker   /   Last free step','401 s'],
    ['short',24076,22,'Lamplighter   /   The lunge','0.37 s after contact'],
    ['short',24076,82,'Close-up before black','1.37 s after contact']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [mode,,,left,right] of rows)heading(left,right,mode==='short');
}
function choose(data,measured,[mode,k,age,left,right]){
  const {v,observations}=data.result[mode];
  const raw=observations.filter(({s})=>s.step===k&&(s.age??0)===age);
  eq(raw.length,1);
  const [{s,b,r}]=raw,live=sha(b.live);
  const row=measured.rows.find(a=>a.mode===mode&&a.k===k&&a.age===age);
  eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,live,b.live.length],
    ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,row.live,3*width*eye]);
  eq([v.summary,v.eye,r.player.room,r.phase,row.black,r.game.tablet],
    [current,eye,row.room,age?'caught':'night',false,k===32221]);
  assert(row.veil<1&&row.eyes.every(a=>a.mean>0));
  if(right.endsWith(' s'))eq(Number.parseFloat(right),row.t);
  if(age)eq(right,(age/hz).toFixed(2)+' s after contact');
  eq(row.torch,false);
  const info={mode,k,age,t:row.t,phase:row.phase,player:row.body,room:row.room,lamp:row.lamp,cover:row.cover,body:row.eyes.map(e=>e.bodyStrong),bulb:row.eyes.map(e=>e.bulb.strong),torch:row.torch,tablet:row.tablet,
    frame:r.count,left,right,live,projection:row.projection,visit:data.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,mode==='short'),b.live])};
}
export async function plates(op,dir,dest){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),checked=await check(data),measured=await measure(data);
  // The decision is a *different* pose, not a different rule or a
  // brightness adjustment. At the shared clock, the eyes face opposite
  // ways because only the longer pull has turned the guard to look out.
  const {nights:{pull,short}}=checked,at=(m,k,age=0)=>measured.rows.find(q=>q.mode===m&&q.k===k&&q.age===age);
  eq([pull.handle.taken,short.handle.taken,pull.handle.samples[7][5],short.handle.samples[7][5]],
    [true,false,true,false]);
  eq([at('pull',22109).cover,at('short',22109).body],['H6','free']);
  eq([at('pull',21904).projection,at('pull',21904).t],[at('short',21904).projection,365]);
  assert(at('pull',22109).projection!==at('short',22109).projection);
  eq(pull.ledger.news.at(-1),[31695,528.25,'break','J7']);
  for(const k of [24016,31696])assert(at('pull',k).eyes.every(e=>e.head>0&&e.bulb.strong>0));
  eq(short.hunt.contact,[401.25]);
  const alert=at('pull',32221);
  eq([alert.cover,alert.strip[1]],['H6','Broken: Open case (Antiquities)']);
  assert(alert.eyes.every(e=>e.screen.whole&&e.screen.changed>0));
  assert(at('short',24076,85).black);
  const {store,result}=data,{game,tree,manifest}=current,renderer=result.pull.v.card;
  eq(renderer,result.short.v.card);assert(renderer.includes('SwiftShader'));
  eq([hz,quality],[60,88]);
  const files=new Map(),seen=new Set(),pictures=[];
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const q of list){
      const {info,pixels}=choose(data,measured,q);
      eq(pixels.length,width*rh*3);assert(!seen.has(info.live));seen.add(info.live);
      used.push({...info,y:band+rows.length*rh});rows.push(pixels);
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let sum=0;for(let i=0;i<row.length;i++)sum+=Math.abs(row[i]-decoded[i]);
      const mean=+(sum/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,store,control:hash(checked),measure:hash(measured),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));
    fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[...files.keys()].sort());
  for(const [f,b] of files){
    const t=join(dest,f);
    eq(fs.realpathSync(t),resolve(t));eq(fs.lstatSync(t).nlink,1);
    assert(read(t).equals(b),f);
    console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')labels();else await plates(op,dir,dest);
}
