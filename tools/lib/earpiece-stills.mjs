// R719. Only the moving game view, as delivered, in the two eye buffers.
// All captions sit in a separate strip. No test redraws or exposure lift.
// node tools/lib/earpiece-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/earpiece-stills.mjs write|read out/work/VISITS out/work/PAGES
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './earpiece-run.mjs';
import {check} from './earpiece-check.mjs';
import {measure} from './earpiece-eyes.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;
// Mode / last movement step / age of catch / left caption / right caption.
export const spec=[
  [1523,'Great Hall sprint and Statue stand-in catch in emulated VR',[
    ['now',19666,0,'Leave at once   /   Statue on the right','327.75 s'],
    ['now',19681,0,'Great Hall   /   The Statue closes in','328 s'],
    ['now',19696,82,'Caught   /   Close-up before black','1.37 s after contact']]],
  [1524,'Waiting 15 seconds and running past the Statue to the Staff room in emulated VR',[
    ['wait',20581,0,'Wait at the PA   /   Same stride','343 s'],
    ['wait',21013,0,'Service corridor   /   Staff room ahead','350 s'],
    ['wait',21276,0,'Staff room   /   Reach the phone','354.5 s']]],
  [1525,'Left glove lifting the Staff room handset and finishing the repair in emulated VR',[
    ['wait',21332,0,'Close the left glove','355.5 s'],
    ['wait',21451,0,'Tilt the handset   /   Two seconds left','357.5 s'],
    ['wait',21571,0,'Repair complete   /   Green light','359.5 s']]],
  [1526,'Open glove at the phone and the two tablet results in emulated VR',[
    ['open',21571,0,'Same motion, open glove   /   No repair','359.5 s'],
    ['open',21676,0,'Open glove   /   Phone still broken','361.25 s'],
    ['wait',21676,0,'Closed grip   /   Phone cleared','361.25 s']]]
];
export function labels(){
  for(const [,,rows] of spec)for(const [mode,,,left,right] of rows)heading(left,right,mode!=='wait');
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
    [current,eye,row.room,age?'caught':'night',false,k===21676]);
  assert(row.veil<1&&row.eyes.every(a=>a.mean>0));
  if(right.endsWith(' s'))eq(Number.parseFloat(right),row.t);
  if(age)eq(right,(age/hz).toFixed(2)+' s after contact');
  eq(row.torch,false);
  const info={mode,k,age,t:row.t,phase:row.phase,player:row.body,room:row.room,statue:row.statue,torch:row.torch,tablet:row.tablet,
    frame:r.count,left,right,live,projection:row.projection,visit:data.store.records[mode]};
  return {info,pixels:Buffer.concat([heading(left,right,mode!=='wait'),b.live])};
}
export async function plates(op,dir,dest){
  assert(['write','read'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),checked=await check(data),measured=await measure(data);
  // Back the captions with actual changes in both eyes. The chase flag
  // alone cannot tell us which side of the frame the Statue appeared on.
  for(const k of [19666,19681]){
    const a=measured.rows.find(q=>q.mode==='now'&&q.k===k);
    const b=measured.rows.find(q=>q.mode==='wait'&&q.k===k+900);
    eq([a.projection,a.t+15,a.room,b.room],[b.projection,b.t,'hall','hall']);
    assert(a.eyes.every(e=>e.head>0&&e.box[0]>eye/2));
    assert(b.eyes.every(e=>e.strong===0));
  }
  const end=measured.rows.find(q=>q.age===82),cut=measured.rows.find(q=>q.age===85);
  assert(end.eyes.every(e=>e.head>0)&&!end.black&&cut.black);
  const signal=measured.signal.find(q=>q.k===21571);
  assert(signal.eyes.every(e=>e.whole&&e.centres>0&&e.swapped===e.centres));
  assert(measured.strip.every(e=>e.rows[1][4]>0));
  const {store,result}=data,{game,tree,manifest}=current,renderer=result.now.v.card;
  eq(renderer,result.wait.v.card);eq(renderer,result.open.v.card);assert(renderer.includes('SwiftShader'));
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
