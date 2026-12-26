// R717. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/gunwale-stills.mjs labels
// node tools/lib/gunwale-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './gunwale-run.mjs';
import {check} from './gunwale-check.mjs';
import {measure} from './gunwale-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Mode / last movement step / age of catch / left caption / right caption.
export const spec=[
  [1515,'Taking the van edge and leaving cover with the left glove in emulated VR',[
    ['rush',3571,0,'Hidden under the van','59.5 s'],
    ['rush',3797,0,'Left grip to get out','63.25 s'],
    ['rush',3916,0,'Sprinting across the dock','65.25 s']]],
  [1516,'Looking back at the Lamplighter stand-in after two exits a quarter second apart in emulated VR',[
    ['rush',3976,0,'Early exit   /   The chase is on','66.25 s'],
    ['slip',3991,0,'Later exit   /   The search is over','66.5 s']]],
  [1517,'Lamplighter stand-in catching the guard on the corridor turn in emulated VR',[
    ['rush',4081,6,'Caught on the turn','0.10 s after contact'],
    ['rush',4081,22,'The Lamplighter lunges','0.37 s after contact'],
    ['rush',4081,82,'The open mouth','1.37 s after contact']]],
  [1518,'Escaping through the Armour hall to the Sculpture court in emulated VR',[
    ['slip',4260,0,'Running through the Armour hall','70.75 s'],
    ['slip',4470,0,'Crossing into the Sculpture court','74.25 s'],
    ['slip',4785,0,'At the PA cupboard','79.5 s']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [mode,,,left,right] of rows)heading(left,right,mode==='rush');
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
    [current,eye,row.room,age?'caught':'night',false,false]);
  assert(row.veil<1&&row.eyes.every(a=>a.mean>0));
  if(right.endsWith(' s'))eq(Number.parseFloat(right),row.t);
  if(age)eq(right,(age/hz).toFixed(2)+' s after contact');
  eq(row.torch,false);
  const info={mode,k,age,t:row.t,phase:row.phase,player:row.body,room:row.room,lamp:row.lamp,torch:row.torch,
    frame:r.count,left,right,live,projection:row.projection,visit:data.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,mode==='rush'),b.live])};
}
export async function plates(op,dir,dest){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),checked=await check(data),measured=await measure(data);
  const {store,result}=data,{game,tree,manifest}=current,renderer=result.rush.v.card;
  eq(renderer,result.slip.v.card);assert(renderer.includes('SwiftShader'));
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
