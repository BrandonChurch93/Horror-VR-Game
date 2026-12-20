// Closed control pictures only. See xr-cover-read for the separate full
// report check. Nothing in the plate generator can supply a test verdict.
// node tools/lib/xr-cover-plates.mjs CHECKOUT SHOTS OLD write|read OUT
// node tools/lib/xr-cover-plates.mjs CHECKOUT SHOTS OLD actions [--complete]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {basename,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {cover,load} from './xr-cover-read.mjs';
import {sha,candidate} from './xr-split-evidence.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const {status,export:names}=JSON.parse(read('config/showcase.json'));
const raw=(width,height)=>({raw:{width,height,channels:3}});
const calls=[
  ['switch','bfdd566cc68b5924d220a02a71bb8b2b936e5767db0d7b7cd9330203042ad240'],
  ['holding','1ee0e7674c42b0090598dbd00675c95b762f7dd1e706a4a180bd6d49419b4b14'],
  ['fixing','260b6962ad785cad530c5185d15cc4c2d1691e5fb6b62db7b9bf531c7f7d2c0d']
];

// Differences are measured at native resolution in two distinct eyes.
// One changed image is NOT equivalent to one changed pixel.
export function delta(current,before,eye) {
  eq([current.length,before.length],[3*640*320,3*640*320]);assert(eye===0||eye===1);
  let changed=0,max=0,firstMax=null,sad=0;
  const histogram=[0,0,0];
  for(let y=0;y<320;y++)for(let x=0;x<320;x++){
    const k=3*(y*640+eye*320+x);
    let d=0;
    for(let i=k;i<k+3;i++){
      const v=Math.abs(current[i]-before[i]);sad+=v;d=Math.max(d,v);
    }
    histogram[Math.min(d,2)]++;
    if(!d)continue;
    changed++;
    if(d>max){
      max=d;firstMax={x,y,prior:[...before.subarray(k,k+3)],now:[...current.subarray(k,k+3)]};
    }
  }
  return {eye,changed,max,sad,firstMax,histogram};
}

export function actionRecord(r,folder) {
  const {switch:s,throw:t,job:j}=r;
  eq([s.room,s.near.kind,s.farNear,s.litFar,s.lit,s.prompt],['dock','switch',false,false,true,'Left trigger: light on']);
  eq([t.name,t.i,t.held,t.notHeld,t.after,t.farCan,t.nearCan,t.promptHeld],
    ['Crate of empty bottles',2,2,-1,-1,false,true,'Left grip: throw bottles (Crate of empty bottles)']);
  eq([j.code,j.secs,j.byHand,j.farW,j.trigW,j.fixed,j.took,j.moved,j.holding,j.prompt],
    ['J5',6,'buttons',0,0,true,6,0,-1,'Hold the hoist button until the door is down (6.0 s)']);
  const a=r.pictures.filter(p=>calls.some(([tag])=>tag===p.tag));
  eq(a.map(p=>p.tag),calls.map(c=>c[0]));
  for(const [i,p] of a.entries()){
    eq([p.phase,p.catchStep,p.file],['night',null,folder+'/eye-'+p.tag+'.png']);
    assert(Number.isSafeInteger(p.step)&&p.step>(a[i-1]?.step??0));
  }
  const van=r.pictures.find(p=>p.tag==='hidden-look-point');
  assert(a[0].step<van.step&&van.step<a[1].step);
  return {shots:a.map(({tag,step})=>[tag,step]),switch:s,held:t.held,prompt:t.promptHeld,job:j};
}

export async function actions(root,dir,previous,complete=false) {
  assert(/^out\/work\/[A-Za-z0-9-]+$/.test(dir));
  const c=candidate(root),frames={},rgb={};
  for(const [tag,pin] of calls){
    const name='eye-'+tag+'.png',path=dir+'/'+name;
    const prior=await load(join(previous,name));eq(prior.file,pin);
    const {rgb:pixels,...f}=await load(join(root,path));
    rgb[tag]=pixels;
    frames[tag]={tag,path,prior:pin,...f,eyes:[0,1].map(i=>delta(pixels,prior.rgb,i))};
  }
  eq(new Set(Object.values(frames).map(q=>q.decoded)).size,3);
  const result={identity:c.identity,frames,scope:'closed pictures only'};
  if(complete){
    const {runs:[r],pictures,result:p}=c.reports(1);
    for(const f of Object.values(frames))eq(pictures.find(v=>v.path===f.path)?.sha256,f.file);
    result.controls=actionRecord(r,dir);
    result.report=p.readings[0].sha256;result.scope='part 1 only';
  }
  return {result,rgb};
}

function scale(src,w,x,y,n,h,s){
  assert(x>=0&&y>=0&&x+n<=w&&(y+h)*w*3<=src.length);
  const tile=Buffer.alloc(n*h*s*s*3);
  for(let j=0;j<h*s;j++)for(let i=0;i<n*s;i++){
    const k=3*((y+Math.floor(j/s))*w+x+Math.floor(i/s));
    tile.writeUIntBE(src.readUIntBE(k,3),3*(j*n*s+i),3);
  }
  return tile;
}

export async function boards(root,shots,previous) {
  const a=await cover(root,shots,previous),b=await actions(root,shots,previous);
  eq(a.test.identity,b.result.identity);
  const rgb={...a.rgb,...b.rgb},out=[];
  eq(new Set(Object.values(rgb).map(sha)).size,7);
  const width=1280;
  async function finish(n,title,w,h,parts,used){
    const pixels=Buffer.concat(parts);eq(pixels.length,3*w*h);
    assert(w>=status.pictureWidth[0]&&w<=status.pictureWidth[1]&&h<=status.pictureMaxHeight);
    const name=names.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',w).replace('<height>',h);
    eq(name,basename(name));
    const b=await sharp(pixels,raw(w,h)).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const decoded=await sharp(b).raw().toBuffer();
    out.push({b,pixels,record:{n,name,width:w,height:h,used,sha:sha(b),bytes:b.length,rgb:sha(decoded),master:sha(pixels)}});
  }

  const field=(id,left,right,alarm=false)=>({id,left,right,alarm,rect:[0,0,640,320],zoom:2,gain:1});
  const detail=(top,height,left,right,gain)=>({id:'van',left,right,alarm:gain>1,rect:[0,top,320,height],zoom:4,gain});
  async function sheet(n,title,layout){
    const used=[],parts=[];let y=0;
    for(const {id,left,right,alarm,rect,zoom,gain} of layout){
      const [x,from,w,h]=rect;
      eq(w*zoom,width);
      const tile=scale(rgb[id],640,x,from,w,h,zoom);
      if(gain!==1){
        eq([id,x,from,w,h,zoom,gain],['van',0,120,320,92,4,4]);
        for(let k=0;k<tile.length;k++)tile[k]=Math.min(255,tile[k]*gain);
      }
      const label=heading(left,right,alarm);
      eq(label.length,60*width*3);
      parts.push(label,tile);y+=60;
      used.push({id,x:0,y,rect,zoom,gain,sha:sha(tile)});
      y+=h*zoom;
    }
    await finish(n,title,width,y,parts,used);
  }
  // The two details below the complete stereo row are contiguous.
  // No contrast or exposure changes except the marked central band.
  await sheet(912,'Under the delivery van with the exit grip and a brighter look down the lane in emulated VR',[
    field('van','Under the delivery van','Both eyes   /   Game view'),
    detail(120,92,'The lane beyond the wheels','Left eye   /   4× size, 4× RGB',4),
    detail(212,80,'Exit grip and instructions','Left eye   /   4× size',1)]);
  await sheet(913,'Looking ahead then left and behind from the Workshop spray booth in emulated VR',[
    field('forward','Workshop spray booth','Straight ahead'),
    field('side','Looking left','Quarter turn   /   90°'),
    field('back','Looking behind','Half turn   /   180°')]);
  await sheet(914,'Light switch, bottle pickup and roller door alarm in the Loading dock in emulated VR',[
    field('switch','Loading dock light switch','Before the trigger pull'),
    field('holding','Bottle pickup','Jar in the left grip'),
    field('fixing','Roller door alarm','Before the button press',true)]);
  assert(out.length>=status.attachments[0]&&out.length<=status.attachments[1]);
  return {out,record:{summary:a.test,actions:b.result,quality:status.jpgQuality,pictures:out.map(v=>v.record)}};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,shots,old,op,path,...rest]=process.argv.slice(2);
  eq(rest,[]);
  if(op==='actions'){
    assert(path===undefined||path==='--complete');
    const {result}=await actions(root,shots,old,!!path);
    for(const f of Object.values(result.frames))console.log(f.tag,f.file,f.eyes.map(e=>[e.changed,e.max,e.sad]));
    console.log(JSON.stringify(result));
  }else{
  assert(path&&['write','read'].includes(op));
  const {out,record}=await boards(root,shots,old);
  if(op==='write'){
    const st=fs.statfsSync('.');assert(st.bsize*st.bavail>2101248*1024+2e6+out.reduce((m,p)=>m+p.b.length,0));
    fs.mkdirSync(path);
  }
  function file(name,b){
    const p=join(path,name);if(op==='write')fs.writeFileSync(p,b,{flag:'wx',flush:true});
    assert(b.equals(read(p)));console.log(name,b.length,sha(b));
  }
  out.forEach(p=>file(p.record.name,p.b));
  file('record.json',Buffer.from(JSON.stringify(record,null,2)+'\n'));
  eq(fs.readdirSync(path).sort(),[...out.map(p=>p.record.name),'record.json'].sort());
  }
}
