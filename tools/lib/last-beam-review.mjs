// R478. Check the look back SEPARATELY from the A/B pair. Read the
// original RGB samples, not colours inferred from the viewing JPEGs.
// node tools/lib/last-beam-review.mjs GAME FOLDER PAIR REPORT [--verify]
import assert from 'node:assert/strict';
import {dirname,resolve,join} from 'node:path';
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,digest,size} from './locker-night.mjs';
import {model,hz} from './last-beam-plan.mjs';
import {glance,deviation,start} from './last-beam-glance.mjs';
import {load,measure,paired} from './last-beam-read.mjs';

const eq=assert.deepEqual;
const nightPhotos=['corner','aisle','approach','near','reach','last'];
export function patch(p,g){
  const {x,y,data}=p.bulb,b=Buffer.from(data,'base64');
  eq([x,y],g.bulb.xy.map(Math.round));
  eq(data,b.toString('base64'));eq(b.length,32*32*3);
  assert(x>=16&&y>=16&&x<=size.width-16&&y<=size.height-16);
  const centre=Array.from(b.subarray(3*528,3*529));
  let amber=0,inner=0;
  // This is a colour count, not a mask or a visibility score. A projection
  // alone cannot show if a display case stood between camera and bulb.
  for(let i=0;i<32*32;i++){
    const [r,g,bv]=[b[i*3],b[i*3+1],b[i*3+2]];
    if(r>180&&r-g>20&&g-bv>25&&g>100){
      amber++;
      if(Math.hypot(i%32-15.5,Math.floor(i/32)-15.5)<=3)inner++;
    }
  }
  return {x,y,centre,amber,inner,hash:sha(b)};
}

// Reuse the exact pre-JPEG sample for both branches. The JPEG is for
// viewing: check its registration without treating it as lossless RGB.
export async function sampleBulb(visit,projection){
  const {name,body,head,calls}=projection;
  const p=visit.v.photos.find(p=>p.name===name);
  const region=p.bulb?patch(p,projection):null;
  if(region){
    const rgb=await sharp(readFileSync(join(visit.dir,p.filename))).removeAlpha()
      .extract({left:region.x-16,top:region.y-16,width:32,height:32}).raw().toBuffer();
    const original=Buffer.from(p.bulb.data,'base64');eq(rgb.length,original.length);
    const mae=rgb.reduce((s,n,i)=>s+Math.abs(n-original[i]),0)/rgb.length;
    assert(mae<10);region.jpegMAE=mae;
  }
  return {name,body,head:head.xy,parts:calls,region};
}

export function turnChecks(late,sample,forward,turned){
  eq(sample.v.id,'glance');
  eq(turned.identity,forward.identity);eq(turned.rig,forward.rig);
  eq(turned.replies,forward.replies);eq(sample.v.entry.bulb,sample.r.rig.bulb);
  eq(turned.order.detect,forward.order.detect);eq(turned.order.alerts,forward.order.alerts);
  eq(turned.order.warnings,forward.order.warnings);eq(turned.order.lit,forward.order.lit);
  eq(turned.order.triggers,forward.order.triggers);eq(turned.ending,forward.ending);
  eq(turned.story,forward.story);
  eq(sample.v.photos.map(p=>p.name),[...nightPhotos,'black','report']);
  const variation=deviation(late.r,sample.r);
  const motion=turned.projections.filter(p=>p.body>start&&p.body<34636);
  eq(motion.map(p=>p.body),[...Array.from({length:11},(_,i)=>start+1+i*15),34635]);
  const pass=motion.map(v=>{
    const other=forward.projections.find(f=>f.body===v.body);
    assert(other.excluded&&other.behind&&other.shown&&!other.calls);
    const q=sample.v.frames.find(f=>f.name===v.name);
    eq([q.phase,q.screen.black,q.screen.hidden,q.screen.tablet,q.torch],['night',0,0,false,false]);
    assert(v.shown);
    return {name:v.name,body:v.body,before:(34636-v.body)/hz,head:v.head.inside,
      bulb:v.bulb.inside,angle:v.head.bearing,parts:v.calls,excluded:v.excluded};
  });
  return {variation,pass};
}

export async function inspect(m,late,sample,forward,browser){
  const tape=glance();
  const turned=await measure(m,sample,tape,browser);
  const {variation,pass}=turnChecks(late,sample,forward,turned);
  const patches=[];
  for(const name of nightPhotos){
    const v=turned.projections.find(o=>o.name===name);
    patches.push(await sampleBulb(sample,v));
  }
  console.log('Turned with W+D, D, S+D and S',variation);
  console.log('Motion',JSON.stringify(pass));
  console.log('Exact colour checks',JSON.stringify(patches));
  return {commands:digest(tape.commands),planned:tape.commands.length,turned,variation,pass,patches};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [game,folder,base,report,mode,...more]=process.argv.slice(2);
  assert(report&&(!mode||mode==='--verify')&&!more.length);
  eq(dirname(resolve(report)),resolve('out/work'));
  const b=readFileSync(base),pair=JSON.parse(b),m=await model(game);
  const [early,late,sample]=[34245,34260,'glance'].map(k=>load(folder,k));
  eq(m.pin,pair.pin);eq(pair.views.map(x=>[x.page,x.views]),[early,late].map(x=>[x.page,x.views]));
  eq(paired(early,late,pair.views),pair.proof);
  const {launch}=await m.pkg.site.load('tools/lib/harness.mjs'),browser=await launch();
  let result;
  try{
    result={pair:sha(b),...await inspect(m,late,sample,pair.views[1],browser)};
  }finally{await browser.close();m.pkg.site.clean();}
  const json=JSON.stringify(result)+'\n';
  if(!mode)writeFileSync(report,json,{flag:'wx'});
  eq(readFileSync(report,'utf8'),json);
  console.log('Separate replay',sha(json));
}
