// R715. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/quay-stills.mjs labels
// node tools/lib/quay-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current as installed} from './sunrise-build.mjs';
import {current} from './quay-build.mjs';
import {pair} from './quay-run.mjs';
import {check} from './quay-check.mjs';
import {measure} from './quay-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Every pair shows the same body step and age on one controller tape.
// The black contact is an actual submitted layer, not a missing picture.
export const spec=[
  [1507,'Last free step and both views at the van grip in emulated VR',[
    ['after',3465,0,'Last step before contact','Both runs    /    1 m'],
    ['before',3466,0,'Installed    /    Entry fade','Contact    /    0.30 m'],
    ['after',3466,0,'Trial    /    Still outside','Contact    /    1 m']]],
  [1508,'Lamplighter entering both eyes during the van catch in emulated VR',[
    ['before',3466,6,'Installed    /    During the fade','0.10 s after contact'],
    ['after',3466,6,'Trial    /    No entry fade','0.10 s after contact']]],
  [1509,'Lamplighter stand-in in front of the van at both heights in emulated VR',[
    ['before',3466,12,'Installed    /    Low view','0.20 s after contact'],
    ['after',3466,12,'Trial    /    Crouching height','0.20 s after contact']]],
  [1510,'Last lit view of the Lamplighter before the cut in emulated VR',[
    ['before',3466,84,'Installed    /    Low view','1.40 s after contact'],
    ['after',3466,84,'Trial    /    Crouching height','1.40 s after contact']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [which,,,left,right] of rows)heading(left,right,which==='before');
}
function choose(data,measured,[which,k,age,left,right]){
  const mode='light',old=which==='before';
  const {v,observations}=data[which].result[mode];
  const raw=observations.filter(({s})=>s.step===k&&(s.age??0)===age);
  eq(raw.length,1);
  const [{s,b,r}]=raw,live=sha(b.live);
  const row=measured.focus.find(a=>a.age===k-3466+age)[which];
  eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length],
    ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*width*eye]);
  eq([v.summary,v.eye,r.player.room,r.phase,row.black,r.game.tablet,r.game.torch],
    [old?installed:current,eye,'dock',k===3466?'caught':'night',false,false,true]);
  const cut=old&&k===3466&&age===0;
  eq(row.veil===1,cut);eq(b.live.some(x=>x!==0),!cut);
  if(k===3465)eq(data.before.result.light.observations.find(o=>o.s.step===k).s.frames[0].rgb,live);
  if(age)eq(Number.parseFloat(right),age/hz);
  const info={which,mode,k,age,t:r.t,phase:r.phase,player:r.game.phase,lamp:r.actors[1].mode,torch:r.game.torch,
    frame:r.count,left,right,live,projection:hash(s.draw.eyes),visit:data[which].store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,old),b.live])};
}
export async function plates(op,dir,dest){
  const data=await pair(dir),checked=await check(data),measured=await measure(data);
  const {store,result}=data.after,{game,tree,manifest}=current,renderer=result.dark.v.card;
  eq(renderer,result.light.v.card);assert(renderer.includes('SwiftShader'));
  const receipt={game,tree,manifest,hz,renderer,store,baseline:data.before.store,original:installed.manifest,control:hash(checked),measure:hash(measured)};
  return encode(op,dest,spec,receipt,q=>choose(data,measured,q));
}
// Share the lossless master / JPEG / decoded-RGB checks, not the rules
// for which recording or view is admissible in a given comparison.
export async function encode(op,dest,spec,receipt,select){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  eq([hz,quality],[60,88]);
  const files=new Map(),seen=new Set(),pictures=[];
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  for(const [n,title,list] of spec){
    const height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const q of list){
      const {info,pixels}=select(q);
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
  const doc={...receipt,band,quality,pictures};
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
