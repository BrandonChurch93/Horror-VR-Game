// R683. Show original pairs in full, plus one detail at the top
// edge using the same pixel rectangle in each eye and both builds.
// No tone mapping, relighting, interpolation, or synthetic eye.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {size as eye,impact} from './dusk-replay.mjs';
import {current} from './keyway-id.mjs';
import {pair} from './sidestep-check.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {progress} from './catch-poses.mjs';
import {heading} from './second-xr-stills.mjs';

const eq=assert.deepStrictEqual,rd=fs.readFileSync,dest='out/work/proof440';
const cfg=JSON.parse(rd('config/showcase.json')).status;
const width=2*eye,band=60,rowHeight=eye+band,quality=cfg.jpgQuality;
const spec=[
  [1411,'Statue stand-in on three running steps in the shoulder test in emulated VR',[
    ['B',-4,'The Statue reaches the aisle','Test  /  4 ticks left'],
    ['B',-3,'The guard runs past its shoulder','Test  /  3 ticks left'],
    ['B',-2,'The hand swings low','Test  /  2 ticks left']]],
  [1412,'Last step before the Statue catch in the game and shoulder test in emulated VR',[
    ['A',-1,'Game  /  Last running step','Flashlight off'],
    ['B',-1,'Test  /  Same step','Flashlight off']]],
  [1413,'Top edge of both eyes at the last step and first flash in emulated VR at 4x',[
    ['A',-1,'Game  /  Top of the coat','4x  /  Last step'],
    ['B',-1,'Test  /  Lower edge of the head','4x  /  Last step'],
    ['B', 0,'First flash  /  Both poses match','4x  /  Contact']]]
];
function detail(b){
  const out=Buffer.alloc(b.length);
  for(let i=0;i<2;i++)for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const from=3*((y>>2)*width+i*eye+320+(x>>2)),to=3*(y*width+i*eye+x);
    out[to]=b[from];out[to+1]=b[from+1];out[to+2]=b[from+2];
  }
  return out;
}
// Shared by the two Antiquities studies. Each eye is shown as submitted.
export async function plates({op,dest,spec,sources,proof,rows,mark,detailSheet}){
  assert(['write','read'].includes(op));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  const pictures=[],files=new Map(),seen=new Set();
  sharp.cache(false);sharp.concurrency(1);
  for(const [n,title,list] of spec){
    const used=[],blocks=[];
    for(const [id,k,left,right] of list){
      const step=impact+Math.min(k,0),lib=sources[id],{v,visit}=lib;
      const i=v.shots.findIndex(s=>s.step===step&&s.age===(k>0?k:undefined));assert(i>=0);
      const {s,r,b}=await lib.get(i),f=s.frames[0],beam=k>=0&&progress(0,k/hz).lit;
      eq([s.step,s.actor,r.phase,r.player.room,r.game.torch,r.torch.on,r.veil.dark],
         [step,0,k<0?'night':'caught','antiq',false,beam,0]);
      eq([r.player.hidden,r.game.tablet,r.game.pace,r.alerts.map(x=>x.fixedAt)],
         [null,false,'run',[116.75,343.5,602.25]]);
      eq([f.mode,f.copy,b.live.length,r.count],['live',null,3*width*eye,f.frame]);
      const zoom=n===detailSheet,scale=zoom?4:1,crop=zoom?[320,0,160,160]:'whole';
      const warm=mark(id,beam),y=band+blocks.length*rowHeight;
      const display=zoom?detail(b.live):b.live;
      assert(!seen.has(sha(display)));seen.add(sha(display));
      used.push({id,step,k,eye,beam,left,right,warm,y,frame:f.frame,layer:f.mode,live:f.rgb,
        removed:sha(b.pursuer),display:sha(display),manifest:v.summary.manifest,visit,scale,crop});
      blocks.push(Buffer.concat([heading(left,right,warm),display]));
    }
    const height=blocks.length*rowHeight;assert(height<=cfg.pictureMaxHeight);
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(blocks);eq(master.length,width*height*3);
    const b=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    const metric=blocks.map((x,i)=>{
      const row=rgb.subarray(i*x.length,(i+1)*x.length);let sum=0;
      for(let j=0;j<x.length;j++)sum+=Math.abs(row[j]-x[j]);
      const mean=+(sum/x.length).toFixed(5);assert(mean<8);
      return {y:i*rowHeight,rgb:sha(row),mean};
    });
    files.set(name,b);
    pictures.push({name,n,width,height,used,bytes:b.length,master:sha(master),rgb:sha(rgb),sha:sha(b),metric});
    console.log(name,b.length,sha(b));
  }
  eq([seen.size,files.size],[rows,spec.length]);
  const {game,tree,manifest}=current;
  const record={game,tree,manifest,test:sources.B.v.summary,proof:hash(proof),
    visits:Object.values(sources).map(t=>t.visit),renderer:sources.A.v.card,band,quality,pictures};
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
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);
  const {a,b,proof}=pair(true);
  await plates({op,dest,spec,sources:{A:a,B:b},proof,rows:8,detailSheet:1413,
    mark:(id,beam)=>id==='B'&&!beam});
}
