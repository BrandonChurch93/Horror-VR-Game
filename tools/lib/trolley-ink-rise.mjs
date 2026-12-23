// R627: before and after standing up at H9. Only the last row is enlarged.
// No resampling or exposure change on either full eye view.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join,basename,dirname} from 'node:path';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {heading} from './second-xr-stills.mjs';
import {gl} from './xr-edge-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {low} from './trolley-ink-build.mjs';
import {load} from './after-cover-live.mjs';
import {rise,identical} from './trolley-ink-night.mjs';

const eq=assert.deepStrictEqual,read=fs.readFileSync;
const [stock,now,packageFile,op,out,...more]=process.argv.slice(2);
eq(more,[]);assert(['write','read'].includes(op));
const before=process.env.OLD_RISE??stock,w=resolve('out/work');
for(const d of [stock,now,packageFile,before,out])eq(dirname(resolve(d)),w);
const bytes=(d,name)=>{
  eq(basename(name),name);const p=join(d,name);
  eq(fs.realpathSync(p),resolve(p));assert(fs.lstatSync(p).isFile());return read(p);
};
const pin=JSON.parse(bytes(w,basename(packageFile)));
const a=load(stock,'sprint'),b=low(now,'sprint',pin),match=identical(b,a);
eq(match.contact,[20251,337.5,'listener','caught']);
const mask=await rise(b,a,before,now);
const eye=640,width=1280,band=60,height=(eye+band)*3,channels=3;
const cfg=JSON.parse(read('config/showcase.json')).status,quality=cfg.jpgQuality;
assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
const views=[],inputs=[];
for(const [{v,visit},d] of [[a,before],[b,now]]){
  const s=v.shots.find(t=>t.step===mask.step),r=v.log[s.index],f=s.frames[0];
  eq([r.i,s.step,s.label,s.display.identical,r.game.phase,r.t,r.views,r.pulses,r.count],
    [415,19877,'step-19877',true,'free',331.25,2,2,s.display.frame]);
  eq([r.player.room,r.player.pace,r.player.hidden,r.player.tablet,r.near,r.torch.on,r.veil.cut],
    ['corridor','still',null,false,false,false,0]);
  eq([Math.round(100*r.head.y),r.head.pitch,r.head.roll],[162,0,0]);
  eq(r.prompt,'Left grip on the edge: hide in here (Trolley under a dust sheet)');
  eq([r.clock,s.frames.map(u=>u.mask),f.gl],[s.clock,[0,1,2,0],s.display.gl]);
  const [rgb,lamp,listener,restored]=await unpack(s,name=>bytes(d,name),eye);
  assert(rgb.equals(restored));
  eq([rgb.length,sha(rgb),[0,1].map(e=>gl(rgb,eye,e))],[width*eye*channels,f.image.rgb,s.display.gl]);
  views.push({rgb,lamp,listener});
  inputs.push({visit,rgb:f.image.rgb,webp:f.image.webp,index:s.index,clock:r.clock,
    boardY:r.board.y,step:s.step,xor:s.frames.slice(1,3).map(t=>t.image.webp)});
}
eq(inputs[0].xor,inputs[1].xor);
const crop={x:260,y:290,width:160,height:160,scale:4};
// Verify that the crop includes every pixel to which either actor
// contributed and that this entire region stayed identical, not just
// the pixels occupied by each actor.
const zoom=Buffer.alloc(eye*width*channels),old=views[0].rgb,{rgb,lamp,listener}=views[1];
for(let e=0;e<2;e++){
  let light=0,hunt=0;
  for(let dy=0;dy<crop.height;dy++)for(let dx=0;dx<crop.width;dx++){
    const k=3*((dy+crop.y)*width+e*eye+dx+crop.x);
    const diff=layer=>rgb[k]!==layer[k]||rgb[k+1]!==layer[k+1]||rgb[k+2]!==layer[k+2];
    assert(!diff(old));light+=+diff(lamp);hunt+=+diff(listener);
    for(let j=0;j<4;j++)for(let i=0;i<4;i++)
      rgb.copy(zoom,3*((4*dy+j)*width+e*eye+4*dx+i),k,k+3);
  }
  eq([light,hunt],[mask.eyes[e].lamp,mask.eyes[e].listener]);
}
const rows=[
  ['Before  /  standing up','After the push out',old],
  ['Now  /  standing up','Same moment and turn',rgb],
  ['Listener stand-in','Corridor detail at 4×',zoom]
];
const master=Buffer.concat(rows.flatMap(([left,right,pixels])=>[heading(left,right,false),pixels]));
eq(master.length,width*height*channels);
const bts=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
const rendered=await sharp(bts).removeAlpha().raw().toBuffer();
const n=1227,name='Horror VR Game - 1227 - Standing up at the trolley and the Listener stand-in ahead in emulated VR - 1280x2100.jpg';
const pictures=[{n,name,width,height,bytes:bts.length,sha:sha(bts),rgb:sha(rendered),master:sha(master),
  rows:rows.map(([left,right,pixels])=>[left,right,sha(pixels)])}];
const receipt={game:pin.game,tree:pin.tree,manifest:pin.manifest,route:hash(match),inputs,mask,crop,band,quality,pictures};
const files=[[name,bts],['record.json',Buffer.from(JSON.stringify(receipt,null,2)+'\n')]];
if(op==='write'){
  const s=fs.statfsSync('.');assert(s.bavail*s.bsize>2101248*1024+bts.length+65536);
  fs.mkdirSync(out);
  for(const [key,buf] of files)fs.writeFileSync(join(out,key),buf,{flag:'wx',flush:true});
}
eq(fs.readdirSync(out).sort(),files.map(([k])=>k).sort());
for(const [k,buf] of files)assert(bytes(out,k).equals(buf));
console.log('Unchanged detail',JSON.stringify(mask),sha(zoom));
console.log(n,name,sha(bts),bts.length);
console.log('record.json',op,sha(files[1][1]));
