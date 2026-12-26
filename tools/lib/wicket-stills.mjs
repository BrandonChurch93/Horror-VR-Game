// R745. Same left and right eye matrices as the three scene submissions.
// Colour the nearest opaque surfaces only. No estimates of brightness.
// node tools/lib/wicket-stills.mjs labels
// node tools/lib/wicket-stills.mjs write|read|delivered out/work/plates502
import {execFileSync as run} from 'node:child_process';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {installed} from './rush-build.mjs';

import {paint} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {resolution} from './scuttle-eyes.mjs';
import {measure,pct,beam,replaySeal,coneSeal} from './wicket-cone.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;

const renderer='Stereo depth and beam angles on the Listener stand-in. Not brightness or headset pixels.';
const key=['7fe3d6','ffcd73','f36960'];
const colors=key.map(hex=>Buffer.from(hex,'hex'));
const legend='Head:    Core      Edge      Outside';
export const spec=[
  [1612,'Removing the cupboard trial or leaving the doors open at the same step in stereo depth',[
    ['cut17','Trial on   /   Head in blue','Depth +17   ·   Fade over',false],
    ['cut18','Trial removed   /   Doors shut','Depth +18   ·   Original back',true],
    ['trial18','Trial kept   /   Doors open','Depth +18   ·   Same eyes',false]]],
  [1613,'How much of the Listener head falls inside the flashlight cone in a stereo depth test',[
    ['original64','Original +64',legend,true],
    ['trial64','Trial +64',legend,false],
    ['trial84','Trial +84',legend,false]]]
];
const shots=new Set(spec.flatMap(a=>a[2].map(row=>row[0])));
function labels([n,,list],images){
  return list.map(([kind,title,right,alarm])=>{
    if(n===1612)return {left:title,rgb:heading(title,right,alarm)};
    const [l,r]=images?.get(kind).notes.inCone??[100,100];
    const left=title+'    L '+l+'%   R '+r+'%';
    const rgb=heading(left,right,alarm);
    // Right-align the swatches from the same measured suffixes as the
    // legend. They fit in the blank cells, never over the letters.
    for(const [j,s] of ['Core      Edge      Outside','Edge      Outside','Outside'].entries()){
      const w=Number(run('magick',['-font','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
        '-pointsize','32','label:'+s,'-format','%w','info:'],{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}}));
      const x=width-w-26-32;assert(x>width/2);
      for(let y=19;y<41;y++)for(let i=x;i<x+22;i++){
        const a=3*(y*width+i);assert(rgb.subarray(a,a+3).equals(rgb.subarray(30,33)));
        colors[j].copy(rgb,a);
      }
    }
    return {left,rgb};
  });
}
function headMap(e,rgb){
  // Leave the rest of the visible geometry in slate. Use three colours
  // on the head alone. Do not tint hidden triangles or include the jaw.
  const tally=[0,0,0];
  for(let i=0;i<e.mask.length;i++){
    const a=3*i;
    if(e.mask[i]===id.head){
      const k=e.zones[i]-1;assert(k>=0&&k<3);tally[k]++;
      const slope=.70+.30*rgb[a+2]/255;
      for(let j=0;j<3;j++)rgb[a+j]=Math.round(colors[k][j]*slope);
    }else if(e.zones[i]){
      const g=(rgb[a]+rgb[a+1]+rgb[a+2])/3;
      rgb[a]=Math.round(g*.56);rgb[a+1]=Math.round(g*.72);rgb[a+2]=Math.round(g*.83);
    }
  }
  eq(tally,e.result.head);return rgb;
}
export async function plates(op,dest='out/work/plates502'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);eq(eye,resolution);
  const {eyePixels,together,palette}=await paint(),images=new Map();
  const {trace,log}=await measure((tag,row,data)=>{
    const kind=tag+row.t;
    if(!shots.has(kind))return;
    eq([row.fade,data.length],[0,2]);assert(!images.has(kind));
    const eyes=data.map(e=>e.out),angle=row.t>=64;
    assert(eyes[0].mask!==eyes[1].mask);
    const pixels=together(...data.map(e=>{
      eq(sha(e.zones),e.result.cone);
      const rgb=eyePixels(e);return angle?headMap(e,rgb):rgb;
    }));
    const inCone=row.eyes.map(e=>Math.round(pct(e.head)));
    const notes={source:angle?'angles':'depth',variant:tag,t:row.t,row,eyes,inCone};
    images.set(kind,{pixels,notes});
    console.log('Pair',kind,sha(pixels),hash(row),JSON.stringify(row.eyes.map(e=>e.head)));
  },new Set([17,18,64,84]));
  eq([...images.keys()].sort(),[...shots].sort());
  eq(hash(trace),replaySeal);
  eq(log.cut,[log.trial[0],...log.original.slice(1)]);
  const at=k=>images.get(k).notes;
  eq(at('cut17').row.eyes.map(e=>e.head[0]+e.head[1]),[21080,20335]);
  eq(at('cut18').eyes.map(e=>e.count.head),[1334,1299]);
  eq(at('trial18').eyes.map(e=>e.count.head),[22980,23831]);
  eq(pct(at('original64').row.eyes[0].head),16.269711);
  for(const k of ['cut17','trial18','trial64','trial84']){
    const a=at(k);eq(a.inCone,[100,100]);
    for(const e of a.eyes)assert(e.count.jaw&&e.count.ear0&&e.count.ear1&&!e.overHead.corridor_metal);
  }
  const evidence={renderer,palette,key,beam,room:trace.room,control:trace.control,
    replay:replaySeal,cone:coneSeal,subset:hash(log)};
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item,images),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    for(const [j,[kind,,right]] of list.entries()){
      const {left,rgb:bar}=headings[j];
      const {pixels,notes}=images.get(kind);
      eq(pixels.length,eye*width*3);assert(!seen.has(kind));seen.add(kind);
      rows.push(Buffer.concat([bar,pixels]));
      used.push({kind,y:band+j*rh,left,right,input:sha(pixels),...notes});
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
  if(op==='labels')spec.forEach(item=>labels(item));else await plates(op,dest);
}
   122
