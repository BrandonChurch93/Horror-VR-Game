// R763. The original guard cameras. No graphic stamped over a hand.
// node tools/lib/saltire-plates.mjs labels
// node tools/lib/saltire-plates.mjs write|read|delivered out/work/plates520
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
import {bars} from './bivouac-depth.mjs';
import {reader,pair as oldPair,neutral} from './crossbolt-sight.mjs';
import {trial as previous,source as earlier} from './crossbolt-cue.mjs';
import {pair,sample} from './saltire-sight.mjs';
import {trial,source,success,refusal} from './saltire-cue.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,width=2*eye,rh=band+eye,quality=cfg.jpgQuality;
const renderer='Stereo depth at the replayed guard lenses. Not game lighting, a headset recording or a performance test.';

export const spec=[
  [1676,'Shut tent with the original grip and two warning shapes in stereo depth at 4x',[
    ['plain','Game   /   Left grip on the shut tent','Equal grey 4x   ·   33958',false],
    ['earlier','First trial   /   Board cuts the X','Equal grey 4x   ·   33958',true],
    ['raised','Raised X   /   Same left grip','Equal grey 4x   ·   33958',false]]],
  [1677,'Right glove at the shut tent on three consecutive steps in stereo depth at 4x',[
    ['early','Right grip   /   Moving the glove','Equal grey 4x   ·   33957',false],
    ['middle','Right grip   /   One step later','Equal grey 4x   ·   33958',false],
    ['late','Right grip   /   Two steps later','Equal grey 4x   ·   33959',false]]],
  [1678,'Red warning at the tent and a green pull at the sentry box in stereo depth',[
    ['first','Tent   /   First squeeze','Stereo depth   ·   33954',true],
    ['held','Tent   /   Still laced shut','Depth 4x   ·   33973',true],
    ['accept','Sentry box   /   Pull accepted','Depth 4x   ·   34624',false]]]
];
const labels=([,,list])=>list.map(([,left,right,alarm])=>heading(left,right,alarm));
const selection=[
  ['plain','left',33958,'stock','neutral'],
  ['earlier','left',33958,'prior','neutral'],
  ['raised','left',33958,'trial','neutral'],
  ['early','right',33957,'trial','neutral'],
  ['middle','right',33958,'trial','neutral'],
  ['late','right',33959,'trial','neutral'],
  ['first','right',33954,'trial','full'],
  ['held','right',33973,'trial','detail'],
  ['accept','right',34624,'trial','detail']
];
// One fixed rectangle for each location, including the union of both
// lenses, both games, every sampled step AND both hands at that place.
function region(views){
  const rects=views.map(v=>v.notes.barBounds).filter(Boolean);
  assert(rects.length);
  const side=(axis,f)=>f(...rects.map(s=>s[axis]));
  const a=side(0,Math.min),b=side(1,Math.min),c=side(2,Math.max),d=side(3,Math.max);
  const scale=4,size=eye/scale;
  const corner=(x,z)=>Math.max(0,Math.min(eye-size,Math.floor((x+z+1-size)/2)));
  const x=corner(a,c),y=corner(b,d);assert(x<=a&&x+size>c&&y<=b&&y+size>d,JSON.stringify([a,b,c,d]));
  return [x,y,size,size,scale];
}
function cut(pixels,[x,y]){
  const out=Buffer.alloc(pixels.length);
  for(let v=0;v<eye;v++)for(let u=0;u<width;u++){
    const from=(y+(v>>2))*width+(u>=eye?eye:0)+x+((u%eye)>>2);
    out.writeUIntBE(pixels.readUIntBE(3*from,3),3*(v*width+u),3);
  }
  return out;
}
async function replay(pool){
  const old=await previous(pool),alt=await trial(pool),frame=await reader(),images=new Map(),sessions=[],all=[];
  for(const hand of ['left','right']){
    const active=selection.filter(([,h])=>h===hand),keys=[...new Set(active.map(a=>a[2]))].sort((a,b)=>a-b);
    const both={};
    for(const [key,instance] of [['stock',pool],['prior',old],['trial',alt]]){
      const shots=both[key]=new Map();
      const r=await trace(instance,hand,'back',(q,p)=>{
        const k=q.b.steps;if(!keys.includes(k))return;
        assert(!shots.has(k));eq(q.headMotion.dark,0);
        const shot=sample(frame,q,p,key);eq([shot.notes.step,shot.notes.phase],[k,'free']);
        shots.set(k,shot);all.push(shot);
      });
      eq([r.result.win,r.result.jobsFixed,r.steps,r.uses,r.enter],[true,3,43186,[33954,34624],34636]);
      eq([...shots.keys()],keys);
      sessions.push([key,hand,hash(r)]);console.log('Replay',...sessions.at(-1));
    }
    for(const k of keys){
      const orig=both.stock.get(k);
      oldPair(orig,both.prior.get(k));pair(orig,both.trial.get(k));
    }
    for(const [name,,k,key,style] of active){
      const shot=both[key].get(k);
      images.set(name,{shot,hand,key,style});
    }
  }
  const tent=region(all.filter(s=>s.notes.step<=33974));
  const box=region(all.filter(s=>s.notes.step===34624));
  for(const [name,{shot,hand,key,style}] of images){
    const a=shot.notes,full=sha(shot.pixels);
    const crop=style==='full'?null:a.step===34624?box:tent;
    const lane=style==='neutral'?neutral(shot):shot.pixels;
    const pixels=crop?cut(lane,crop):lane;
    if(style==='neutral')for(let i=0;i<pixels.length;i+=3)
      assert(pixels[i]===pixels[i+1]&&pixels[i]===pixels[i+2]);
    const notes={...a,hand,position:a.hand,sample:hash(a),key,full,style,crop};
    images.set(name,{pixels,notes});
    console.log('Exposure',name,hand,key,a.step,hash(a),full,JSON.stringify(bars(a)));
  }
  const get=id=>images.get(id).notes;
  for(const k of ['earlier','raised']){
    const a=get('plain'),b=get(k);eq(a.lenses,b.lenses);eq(a.grip,b.grip);
    eq([a.hex,b.hex],[success,refusal]);eq(a.crop,b.crop);
  }
  eq(get('early').step+1,get('middle').step);eq(get('middle').step+1,get('late').step);
  for(const id of ['early','middle','late','first','held'])eq(get(id).hex,refusal);
  eq(get('accept').hex,success);
  return {images,sessions};
}
export async function plates(op,dest='out/work/plates520'){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  spec.forEach(labels);
  const {game,tree,manifest}=installed;eq([quality,hz],[88,60]);
  const pool=await load(),{images,sessions}=await replay(pool);
  eq(images.size,spec.flatMap(s=>s[2]).length);
  const evidence={renderer,sessions,selection,assets:pool.assets,code:sha(source()),prior:sha(earlier())};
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
