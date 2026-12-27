// R761. Stereo depth only, made from the same tapes as bivouac-route.
// node tools/lib/bivouac-plates.mjs labels
// node tools/lib/bivouac-plates.mjs write|read|delivered out/work/plates518
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';
import {load,trace} from './bivouac-route.mjs';
import {stereo,counts,trial,bars} from './bivouac-depth.mjs';
import {frames,onTape,signalCheck} from './bivouac-sight.mjs';
import {success,refusal} from './bivouac-room.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1669,'Shut tent in the game and the red grip test then the working sentry box in stereo depth at 4x',[
    ['stock','Shut tent   /   Green in the game','Depth 4x   ·   33973',true],
    ['red','Shut tent   /   Red in the test','Depth 4x   ·   33973',false],
    ['accept','Sentry box   /   Pull accepted','Depth 4x   ·   34624',false]]],
  [1670,'Facing the tent or turning back as the Statue stand-in closes in on the guard in stereo depth',[
    ['front','Still facing the tent','Stereo depth   ·   35340',false],
    ['turn','Same instant   /   Turned back','Stereo depth   ·   35340',false],
    ['statue','Statue   /   Last free step','Stereo depth   ·   35415',true]]],
  [1671,'Turning from the shut tent and sprinting to the sentry box in stereo depth',[
    ['away','Turn back from the tent','Stereo depth   ·   34143',false],
    ['run','Sprint across the hall','Stereo depth   ·   34368',false],
    ['hidden','Inside the sentry box','Stereo depth   ·   34771',false]]],
  [1672,'Lamplighter stand-in passing the sentry box with one repair left in stereo depth',[
    ['arrive','One repair left   /   On patrol','Stereo depth   ·   38490',false],
    ['near','Lamplighter   /   Closest pass','Stereo depth   ·   38551',true],
    ['past','After the closest pass','Stereo depth   ·   38595',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const selection=[
  ['back','right',{33973:'stock',34143:'away',34368:'run',34771:'hidden'}],
  ['signal','right',{33973:'red',34624:'accept'}],
  ['tent','left',{35340:'front'}],
  ['face','left',{35340:'turn',35415:'statue'}],
  ['halt','left',{38490:'arrive',38551:'near',38595:'past'}]
];
// Detail sheets quote a common integer rectangle. Enlarge only by
// replicating original pixels after comparing the complete eye buffers.
function detail({notes:a,pixels}){
  const [l,t,r,b]=a.barBounds,scale=4,size=eye/scale;
  const origin=(a,b)=>Math.max(0,Math.min(eye-size,Math.floor((a+b+1-size)/2)));
  const x=origin(l,r),y=origin(t,b);assert(x<=l&&x+size>r&&y<=t&&y+size>b);
  const out=Buffer.alloc(pixels.length);
  for(let v=0;v<eye;v++)for(let u=0;u<width;u++){
    const from=(y+(v>>2))*width+(u>=eye?eye:0)+x+((u%eye)>>2);
    out.writeUIntBE(pixels.readUIntBE(3*from,3),3*(v*width+u),3);
  }
  return {pixels:out,crop:[x,y,size,size,scale]};
}
async function replay(pool){
  const alt=await trial(pool),frame=await stereo(),images=new Map(),sessions=[];
  for(const [key,hand,poses] of selection){
    const r=await trace(key==='signal'?alt:pool,hand,onTape(key),(q,p)=>{
      const k=q.b.steps,name=poses[k];if(!name)return;
      assert(!images.has(name)&&frames[key].includes(k));eq(q.headMotion.dark,0);
      const item=frame(q,p),a=item.notes;
      eq([a.step,a.phase],[k,p.hide&&k>p.hide?'hidden':'free']);
      images.set(name,{...item,hand,key});
      console.log('Exposure',name,k,JSON.stringify(counts(a)),hash(a),sha(item.pixels));
    });
    if(['tent','face'].includes(key))eq(r.events.at(-1),[35415,'caught','statue']);
    else eq([r.steps,r.result.win,r.result.jobsFixed],[43186,key!=='halt',key==='halt'?2:3]);
    if(key==='halt')eq(r.closest[1].slice(0,3),[1.058041,38551,'patrol']);
    sessions.push([key,hand,hash(r)]);
    console.log('Replay',...sessions.at(-1));
  }
  const get=n=>images.get(n).notes;
  eq(signalCheck(images.get('stock'),images.get('red')),bars(get('stock')).map(r=>r[0]));
  eq(['stock','red','accept'].map(k=>get(k).hex),[success,refusal,success]);
  eq(get('accept').grip,['H11','in',true,true,true,.2]);
  for(const k of ['step','time','at','mode','pose'])eq(get('front')[k],get('turn')[k]);
  assert(hash(get('front').lenses)!==hash(get('turn').lenses));
  assert(counts(get('front')).every(a=>!a[0]));
  for(const k of ['turn','statue','arrive','near'])assert(counts(get(k)).every(a=>a[1]));
  for(const k of ['near','past'])eq(get(k).lenses,get('arrive').lenses);
  assert(counts(get('near')).every(a=>a[3]));
  for(const [name,item] of images){
    const {notes:a,hand,key}=item,full=sha(item.pixels);
    const cut=['stock','red','accept'].includes(name)?detail(item):{pixels:item.pixels,crop:null};
    item.pixels=cut.pixels;
    item.notes={...a,hand,position:a.hand,sample:hash(a),key,full,crop:cut.crop};
  }
  eq(get('stock').crop,get('red').crop);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates518'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await load(),{images,sessions}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,selection,assets:pool.assets};
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,left,right]] of list.entries()){
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([headings[j],pixels]));
      used.push({row:kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  const used=pictures.flatMap(p=>p.used);
  eq(new Set(used.map(u=>u.sample)).size,seen.size);
  eq(new Set(used.map(u=>u.input)).size,seen.size);
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,evidence,proof:hash(evidence),band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);
  else await plates(op,dest);
}
