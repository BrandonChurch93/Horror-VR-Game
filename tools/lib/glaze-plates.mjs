// R712. Cut only from the original moving WebXR displays. Paused
// comparisons locate the crop; they cannot supply the picture itself.
// node tools/lib/glaze-plates.mjs write|read PREFIX walk OUT
import ok from 'node:assert/strict';
import fs from 'node:fs';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {contact} from './glaze-live.mjs';
import {collect,versions} from './glaze-run.mjs';
import {delta} from './glaze-sight.mjs';
const eq=ok.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const width=1280,side=640,band=60,quality=cfg.jpgQuality;
const parent='b70eb47442d36f33d83deb80c423f86175f9859d';
const renderer='Emulated Quest 3, SwiftShader, level 3 museum light';
const plan=[
  [1497,'Original jar and trial amphora before contact in emulated VR',[
    ['Original jar','Full view',false,'stock',-9,1,1],
    ['Two-handled amphora','Full view',false,'trial',-9,1,1]]],
  [1498,'Amphora breaking as the hunt starts in emulated VR with RGB x6',[
    ['First contact','Impact',false,'trial',0,2,6],
    ['The handles pull away','50 ms',false,'trial',3,2,6],
    ['The Listener is hunting','183 ms',true,'trial',11,1,6]]],
  [1499,'Looking back at the landing in emulated VR with RGB x6',[
    ['Past the edge of the stand','450 ms',false,'trial',27,1,6],
    ['First pieces on the tiles','600 ms',false,'trial',36,2,6],
    ['The rim settles','1 second',false,'trial',60,2,6]]]
];

function caption([title,at,alarm,,,scale,gain]){
  const right=[at,scale===1?(gain===1?'Both eyes':'Full view'):scale+'x crop',...(gain===1?[]:['RGB x'+gain])].join('  /  ');
  return [title,right,alarm];
}

// A shared square across both eyes, never a separate registration per
// eye. No reprojection or interpolation. The gain, if used, is explicitly
// labelled and applied only after reading the original RGB samples.
function windowFor(shot,scale){
  const {b}=shot;
  if(scale===1)return [0,0,side];
  const boxes=[0,1].map(e=>delta(b.noCast,b.empty,e).box);
  ok(boxes.every(Boolean));
  const size=side/scale;ok(Number.isInteger(size));
  const xy=[0,1].map(k=>{
    const lo=Math.min(...boxes.map(t=>t[k])),hi=Math.max(...boxes.map(t=>t[k+2]));
    const start=Math.min(side-size,Math.max(0,Math.round((lo+hi+1-size)/2)));
    ok(start<=lo&&start+size>hi,'outside '+JSON.stringify([shot.s.step,boxes,size]));
    return start;
  });
  return [...xy,size];
}
function detail(b,[x,y,n],scale,gain){
  eq(b.length,width*side*3);eq(n*scale,side);
  if(scale===1&&gain===1)return b;
  const out=Buffer.allocUnsafe(b.length);
  for(let j=0;j<side;j++)for(let i=0;i<width;i++){
    const u=side*Number(i>=side)+x+Math.floor((i%side)/scale),v=y+Math.floor(j/scale);
    const src=3*(v*width+u),dst=3*(j*width+i);
    for(let k=0;k<3;k++)out[dst+k]=Math.min(255,b[src+k]*gain);
  }
  return out;
}
export async function make(op,prefix,set,dir){
  sharp.concurrency(1);sharp.cache(false);
  ok(['write','read','labels'].includes(op));
  const bars=plan.map(([,,rows])=>rows.map(r=>heading(...caption(r))));
  if(op==='labels'){console.log('Checked labels',bars.flat().length);return;}
  const data=await collect(prefix,set),pictures=[];
  eq(data.stock.turn.v.card,data.trial.turn.v.card);
  ok(data.stock.turn.v.card.includes('SwiftShader'));
  const save=(name,b)=>{
    eq(name,basename(name));const path=join(dir,name);
    if(op==='write'){
      const s=fs.statfsSync('.');
      ok(s.bsize*s.bavail>2101248*1024+b.length+524288);
      fs.writeFileSync(path,b,{flag:'wx',flush:true});
    }
    eq(fs.realpathSync(path),resolve(path));eq(fs.lstatSync(path).nlink,1);
    ok(read(path).equals(b),name);
    console.log('Verified',name,op,b.length,sha(b));
  };
  if(op==='write')fs.mkdirSync(dir);
  eq(resolve(dir),fs.realpathSync(dir));
  for(const [page,[n,title,rows]] of plan.entries()){
    const stack=[],used=[],height=(side+band)*rows.length;
    ok(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
    for(const [index,row] of rows.entries()){
      const [,,,version,offset,scale,gain]=row;
      const step=contact+offset;
      const tape=data[version].turn,shot=tape.observations.find(a=>a.s.step===step);
      const {s,r,b}=shot,frame=s.frames[0];
      eq([s.draw.mode,r.game.torch,r.night,r.game.steps,r.phase,frame.mode,frame.rgb],
        ['moving',false,1,step,'night','live',sha(b.live)]);
      if(n===1498)eq(r.actors[2].mode,row[2]?'hunt':'patrol');
      const region=windowFor(shot,scale),pixels=detail(b.live,region,scale,gain);
      const info={step,version,visit:tape.visit,source:frame.rgb,scale,gain,region,
        label:caption(row),sha:sha(pixels)};
      console.log('Original display',n,JSON.stringify(info));
      stack.push(bars[page][index],pixels);used.push(info);
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const raw=Buffer.concat(stack);eq(raw.length,width*height*3);
    const b=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const q=await sharp(b).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([q.info.width,q.info.height,q.info.channels],[width,height,3]);
    let loss=0;for(let i=0;i<raw.length;i++)loss+=Math.abs(raw[i]-q.data[i]);
    const mean=+(loss/raw.length).toFixed(5);ok(mean<8);
    pictures.push({n,name,width,height,used,master:sha(raw),rgb:sha(q.data),bytes:b.length,sha:sha(b),mean});
    save(name,b);
  }
  const doc={parent,game:versions.stock.game,trial:versions.trial.manifest,archive:hash(data.stored),
    hz,quality,band,renderer,pictures};
  save('record.json',Buffer.from(JSON.stringify(doc)+'\n'));
  eq(fs.readdirSync(dir).sort(),[...pictures.map(p=>p.name),'record.json'].sort());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,prefix,set,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  await make(op,prefix,set,dir);
}
