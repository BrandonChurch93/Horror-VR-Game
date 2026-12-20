// R492. At normal game speed, does the actor still change the picture
// AFTER the saved instant? A large change does not identify facial detail.
// node tools/lib/xr-strike-read.mjs out/work/trial384
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {coverage,inspect,stills} from './xr-impact-read.mjs';
import {candidate,sha} from './xr-split-evidence.mjs';
const eq=assert.deepEqual;
const C=JSON.parse(read('config/rules.json')).stage.catch;

// Compare BOTH eyes at the SAME instant. A maximum over one eye and a
// minimum over another need not come from the same pose.
export function tail(f,result){
  const start=result.shotAt,end=result.lastStep;
  const walk=f.walk.filter(([step])=>step>=start);
  eq(walk.length,end-start+1);
  eq(walk[0][0],start);eq(walk.at(-1)[0],end);
  const seen=f.series.filter(s=>s.steps>=start).map((p,i)=>{
    eq(p.steps,start+4*i);
    const eyes=coverage(p);
    assert(p.steps<=end&&p.steps>=result.end);
    eq([p.steps,Math.round(p.off*100)/100,Math.round(p.far*1000)/1000],walk[i*4].slice(0,3));
    eq(typeof p.lightOn,'boolean');eq(typeof p.lightOut,'boolean');
    const changed=eyes.map(e=>e.changed),head=eyes.map(e=>e.head);
    return {step:p.steps,changed,head,lit:eyes.map(e=>e.lit),light:p.lightOn&&p.lightOut};
  });
  eq(seen.length,1+Math.floor((end-start)/4));eq(seen[0].changed,result.shot.map(e=>e.changed));
  const both=predicate=>seen.filter(predicate).map(v=>v.step);
  const minimum=[0,1].map(i=>{
    const n=Math.min(...seen.map(r=>r.changed[i]));
    return {cells:n,first:seen.find(r=>r.changed[i]===n).step};
  });
  return {who:f.who,hz,start,end,shotSeconds:start/hz,secondsToLastRead:(end-start)/hz,
    measuredSteps:walk.length,signals:seen.length,lastSignalTest:seen.at(-1).step,
    minimum,initial:seen[0],final:seen.at(-1),
    zeroInEither:both(t=>t.changed.includes(0)),noHeadInEither:both(t=>t.head.includes(0)),
    noLightControl:both(t=>!t.light),maxHeadOffsetRounded:Math.max(...walk.map(t=>t[1])),
    farRangeRounded:[Math.min(...walk.map(t=>t[2])),Math.max(...walk.map(t=>t[2]))]};
}

// Look for nearly uniform areas in the ORIGINAL image, not in the
// rescaled status JPEG. Count local luma contrasts in the middle half.
// This is a crop for measurement only. It is NOT a face mask or a score.
export function centre(buf,eye){
  eq(buf.length,640*320*3);assert(eye===0||eye===1);
  const luma=(x,y)=>{
    const p=((y*640)+320*eye+x)*3;
    return 2126*buf[p]+7152*buf[p+1]+722*buf[p+2];
  };
  let pairs=0,over8=0,white=0,black=0,high=-1,low=2550000;
  for(let y=80;y<240;y++)for(let x=80;x<240;x++){
    const current=luma(x,y);
    high=Math.max(high,current);low=Math.min(low,current);
    white+=+(current===2550000);black+=+(current===0);
    if(x>80){pairs++;over8+=+(Math.abs(luma(x-1,y)-current)>80000);}
    if(y>80){pairs++;over8+=+(Math.abs(luma(x,y-1)-current)>80000);}
  }
  eq(pairs,2*159*160);
  return {pairs,over8,low:low/1e4,high:high/1e4,white,black};
}

export async function readVisit(c){
  const {result,runs:[r],pictures}=c.reports(2);
  const checked=inspect(r),photos=await stills(c.root,pictures);
  eq(r.catchFills.map(f=>f.torch),[false,true,true]);
  const after=r.catchFills.map((f,i)=>tail(f,checked.results[i]));
  const images={},frames={};
  for(const [i,p] of r.pictures.entries()){
    const meta=photos[i];eq(p.file,meta.path);
    const b=read(join(c.root,p.file));eq(sha(b),meta.sha256);
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    const sample=[0,1].map(e=>centre(rgb,e));
    images[p.tag]=rgb;
    frames[p.tag]={tag:p.tag,step:p.step,catchStep:p.catchStep,path:p.file,file:sha(b),
      decoded:sha(rgb),eyes:meta.eyes.map(e=>e.sha),centre:sample};
    if(i)eq([p.catchStep,p.tag],[after[i-1].start,'catch-'+after[i-1].who]);
  }
  const summary={identity:c.identity,report:result.readings[0].sha256,
    timing:{hz,turnSeconds:C.turn,faceSeconds:C.face},after,frames,
    scope:'Normal game timings in three staged catches. Removal tests every four body steps. Centre detail is a luminance count, not a facial feature detector.'};
  return {images,summary};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,...rest]=process.argv.slice(2);eq(rest,[]);
  console.log(JSON.stringify((await readVisit(candidate(dir))).summary));
}
