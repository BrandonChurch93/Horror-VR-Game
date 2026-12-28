// R798. Compare the actual loaded front and the removable insert.
// node tools/lib/vented-plates.mjs labels
// node --max-old-space-size=3900 tools/lib/vented-plates.mjs write|read|delivered out/work/plates555
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels,expose} from './alms-plates.mjs';
import {fixtures} from './firstlight-run.mjs';
import {fit} from './grille-front.mjs';
import {track} from './grille-test.mjs';

const eq=assert.deepStrictEqual,eye=640;
const renderer='Security office. The actual front mesh under a work light, then paired depth views from two seed 19 controller replays. Not museum lighting or headset captures.';
export const spec=[
  [1779,'Office locker grooves and the trial openings under a work light',[
    ['grooves','Current front   /   Shallow grooves','Work light   ·   Outside',false],
    ['vents','Trial front   /   Open vents','Work light   ·   Outside',false]]],
  [1780,'The Listener behind the office locker on the last step before contact in stereo depth at 4x',[
    ['before','Current front   /   Before contact','Stereo depth 4x   ·   35895',true],
    ['after','Trial front   /   Same step','Stereo depth 4x   ·   35895',false]]],
  [1781,'The Listener lunging at the original and vented office locker in stereo depth',[
    ['oldLunge','Current front   /   Lunge','Stereo depth   ·   0.30 s',true],
    ['newLunge','Trial front   /   Same lunge','Stereo depth   ·   0.30 s',true]]]
];
const view={steel:[[21.20,1.435,39.154],[.61,.255,-2.08],1.037]};
const crop=[365,277,160,160,4];
// Isolate the door faces, in place, at a fixed oblique angle. Use the
// same plain work material in both views; no paint or lighting claim.
function surface(pool){
  const g=pool.pool.room.group.getObjectByName('office_metal').geometry;
  const {position:p,normal:n}=g.attributes,pts=[],idx=[];
  for(let k=0;k<g.index.count;k+=3){
    const tri=[0,1,2].map(j=>g.index.getX(k+j));
    if(!tri.every(i=>p.getX(i)>=20.29999&&p.getX(i)<=22.10001&&p.getY(i)>=-.00001&&
      p.getY(i)<=1.90001&&p.getZ(i)>=39.14999&&p.getZ(i)<=39.17501))continue;
    for(const i of tri){
      idx.push(pts.length);
      pts.push([p.getX(i),p.getY(i),p.getZ(i),n.getX(i),n.getY(i),n.getZ(i),0,0]);
    }
  }
  const prop=[{obj:true,part:'locker',surface:'metal',piece:'steel',tint:[.124,.174,.204],pts,idx}];
  // Request a coverage mask from the shared rasterizer without adding
  // a single background triangle behind the vents.
  const base=[{obj:false,part:'backdrop',surface:'air',piece:'empty',pts:[],idx:[]}];
  return {prop,glove:[],deck:[],base,notes:{triangles:idx.length/3,front:hash(prop),angle:view.steel}};
}
async function fronts(pool,images){
  const take=()=>expose(surface(pool),'steel',false,view);
  const old=await take(),trial=fit(pool);
  let next;
  try{next=await take();}finally{trial.restore();}
  eq(old.notes.triangles,977);
  eq(next.notes.triangles,977+trial.proof.after-trial.proof.before);
  eq(surface(pool).notes.front,old.notes.front);
  assert(next.notes.blank>old.notes.blank&&next.notes.coverage.seen>0);
  for(const {notes:n} of [old,next]){
    eq(n.coverage.obstacles,{});
    eq(n.blank+n.coverage.seen,4*1280*640);
  }
  images.set('grooves',old);images.set('vents',next);
  console.log('Panels',old.notes.triangles,next.notes.triangles,old.notes.blank,next.notes.blank);
  return trial.proof;
}
// The detail is cut from both original 640-sample views. Do not use
// different windows per eye or track an actor with the crop.
function enlarge(pair,controls){
  const out=Buffer.alloc(pair.length),[x,y,w,h,z]=crop;
  eq([pair.length,w*z,h*z,controls.length],[6*eye*eye,eye,eye,2]);
  assert(x>=0&&y>=0&&x+w<=eye&&y+h<=eye);
  for(const [e,{bounds:b}] of controls.entries()){
    if(b)assert(b[0]>=x&&b[1]>=y&&b[2]<x+w&&b[3]<y+h,JSON.stringify(b));
    for(let v=0;v<eye;v++)for(let u=0;u<eye;u++){
      const from=3*((y+Math.floor(v/z))*2*eye+e*eye+x+Math.floor(u/z));
      const to=3*(v*2*eye+e*eye+u);
      out[to]=pair[from];out[to+1]=pair[from+1];out[to+2]=pair[from+2];
    }
  }
  return out;
}
async function replay(){
  const f=await fixtures(),images=new Map(),proof=await fronts(f.stock,images),runs=[];
  for(const mm of [0,12]){
    const {record,result}=await track(f,'turn',mm,(k,{pair,row,controls})=>{
      const zoom=k===35895,key=zoom?(mm?'after':'before'):(mm?'newLunge':'oldLunge');
      eq([row.fade,row.phase],[0,zoom?'night':'caught']);
      if(!zoom)eq(row.elapsed/hz,.30);
      const pixels=zoom?enlarge(pair,controls):pair;
      assert(!images.has(key));
      images.set(key,{pixels,notes:{mm,sample:row,controls,full:sha(pair),crop:zoom?crop:null}});
      console.log('Pair',key,JSON.stringify(controls.map(c=>c.bounds)),sha(pixels));
    },[35895,'c18']);
    runs.push({record,full:result.full,restart:result.restart});
  }
  for(const key of ['full','restart'])eq(runs[0][key],runs[1][key]);
  for(const key of ['cameras','motion','black','partial'])eq(runs[0].record[key],runs[1].record[key]);
  for(const [a,b] of [['before','after'],['oldLunge','newLunge']]){
    const l=images.get(a).notes,r=images.get(b).notes;
    for(const k of ['view','actor','phase','step','elapsed','fade'])eq(l.sample[k],r.sample[k],k);
    eq(l.crop,r.crop);assert.notEqual(l.full,r.full);
  }
  const heads=k=>images.get(k).notes.sample.eyes.map(e=>e.m.clear-(e.leak.head??0));
  eq(heads('before'),[0,0]);eq(heads('after'),[972,1236]);
  eq(images.size,6);
  const evidence={renderer,proof,view,crop,runs};
  console.log('Matched',hash(evidence));
  return {images,evidence};
}
export function plates(op,dest='out/work/plates555'){
  if(op==='labels'){for(const item of spec)console.log('Labels',item[0],labels(item).length);return;}
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...extra]=process.argv.slice(2);
  eq(extra,[]);await plates(op,dest);
}
