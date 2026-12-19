// node tools/lib/breaker-read.mjs GAME WALK_REPORT TIMER_DIR OUTAGE_DIR IDLE_DIR
//   [--controls] [--report NEW.json] [--strict]
// Strict includes the blackout notice. Evidence errors (exit 1) are not a
// prompt finding (exit 2). Replays read saved pictures, not a new visit.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,digest,size} from './locker-night.mjs';
import {breakerBuild} from './breaker-build.mjs';
import {original} from './comfort-release.mjs';
import {measure} from './breaker-walk.mjs';
import {predictions} from './breaker-plan.mjs';
import {packageCheck,journey,timing,handsOff} from './breaker-evidence.mjs';

const eq=assert.deepEqual,round=v=>+v.toFixed(5);
const diff=(a,b)=>{eq(a.length,b.length);let sum=0;
  for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i]);return round(sum/a.length);};
const average=a=>round(a.reduce((s,x)=>s+x,0)/a.length);
function meanRGB(rgb,width,x,y,w,h){
  const totals=[0,0,0];assert(x>=0&&y>=0&&x+w<=width&&(y+h)*width*3<=rgb.length);
  for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)
    for(let k=0;k<3;k++)totals[k]+=rgb[3*(width*j+i)+k];
  return totals.map(x=>round(x/(w*h)));
}
function identify([r,g,b]){
  if(g>180&&g-r>50&&g-b>20)return 'ready';
  if(r>190&&g>180&&b>150)return 'hot';
  if(r>160&&r-g>30&&g-b>25)return 'rest';
  if(r<130&&r>g&&r>b)return 'tripped';
  return 'unknown';
}
function letters(buf,box){
  // A high-contrast binary mask of the rendered strokes. No font loaded
  // here. Check the left and right room, not just some bright background.
  // Exclude the rounded corners, where the wall behind the prompt is
  // visible. Put the ink back into screen coordinates before comparing.
  const {width:w,height:h,left,top}=box;
  eq([buf.length,h,top],[3*w*h,31,574]);
  assert(w>24&&left>=0&&left+w<=size.width);
  const samples=[];
  for(let y=3;y<h-3;y++)for(let x=6;x<w-6;x++)samples.push(buf[(y*w+x)*3+1]);
  const stats=[Math.min(...samples),Math.max(...samples)],cut=(stats[0]+stats[1])/2;
  const pixels=Buffer.alloc(size.width*h),rows=[];let ink=0;
  for(let y=3;y<h-3;y++){
    const was=ink;
    for(let x=6;x<w-6;x++)if(buf[(y*w+x)*3+1]>cut){pixels[y*size.width+left+x]=1;ink++;}
    rows.push(ink>was);
  }
  assert(stats[1]-stats[0]>90&&ink>100&&ink<samples.length/3);
  assert(!rows[0]&&!rows.at(-1)&&rows.filter(Boolean).length>6);
  return {pixels,ink,range:stats,sha:sha(pixels)};
}
function iou(a,b){
  eq(a.length,b.length);let both=0,total=0;
  for(let i=0;i<a.length;i++){both+=a[i]&b[i];total+=a[i]|b[i];}
  assert(total>0);return round(both/total);
}
async function pictureCheck(r,dir,views){
  const files={},measurements=[],images={},ink={};
  const readPicture=async(item,key,format,w,h)=>{
    eq(item.key,key);assert(!files[key]);
    const b=read(join(dir,key));eq([sha(b),b.length],[item.hash,item.n]);files[key]=item.hash;
    const img=sharp(b),meta=await img.metadata();
    eq([meta.format,meta.width,meta.height],[format,w,h]);
    const rgb=await img.removeAlpha().raw().toBuffer();eq(rgb.length,w*h*3);
    if(format==='png')eq(sha(rgb),item.rgb);
    return rgb;
  };
  for(const {name,a,b,jpg,band,words,original} of r.frames){
    if(!b){eq([jpg,band,words,original],[undefined,undefined,undefined,undefined]);continue;}
    const v=views.find(q=>q.name===name);
    assert(/^[a-f0-9]{64}$/.test(original));eq([!!words,!!band],[v.facing,v.facing],name);
    const image=images[name]=await readPicture(jpg,name+'.jpg','jpeg',size.width,size.height);
    const row={name,seconds:a.time,mean:average(image)};
    for(const [part,item] of Object.entries({band,words})){
      if(!item)continue;
      const {width:w,height:h,left,top}=item.box;
      const rgb=await readPicture(item,name+'.'+part+'.png','png',w,h);
      // Compare the lossless measurement with the same part of the saved
      // JPEG as well. Every crop is from the exposure it accompanies.
      const jpeg=await sharp(image,{raw:{...size,channels:3}}).extract(item.box).raw().toBuffer();
      const mae=diff(jpeg,rgb);assert(mae<5,name+' '+part+' mismatch '+mae);
      if(part==='band'){
        const [x,y,z]=a.band.projected;
        eq([w,h,left,top],[168,168,Math.floor(x)-84,Math.floor(y)-84]);
        assert(z>=-1&&z<=1);
        // The front of the band is slightly below its projected centre.
        // Use the same 48 x 12 interior in all close views, without the dot.
        const colour=meanRGB(rgb,w,72,91,48,12);
        eq(identify(colour),v.state,name+' band: '+colour.join(','));
        row.band={mae,colour,state:v.state,x:left+72,y:top+91};
      }else{
        const [x,y,W,H]=a.dom[0].rect;
        eq([left,top,w,h],[Math.floor(x),Math.floor(y),Math.ceil(x+W)-left,Math.ceil(y+H)-top]);
        const {pixels,...meta}=letters(rgb,item.box);ink[name]=pixels;
        row.words={mae,...meta};
      }
    }
    measurements.push(row);
  }
  eq(readdirSync(dir).sort(),['record.json.gz',...Object.keys(files)].sort());
  const pairs=r.which==='timer'?[['on','ready'],['lastLight','cut'],['again','rejected'],['again','manual']]:
    r.which==='idle'?[['lastPower','trip'],['trip','lastWait'],['lastWait','message']]:
    [['lastPower','trip'],['trip','cleared']];
  const compared=pairs.map(([a,b])=>{
    const before=r.frames.find(v=>v.name===a),after=r.frames.find(v=>v.name===b);
    eq(before.a.point.pose.slice(1,5),after.a.point.pose.slice(1,5));
    const delta=diff(images[a],images[b]),drop=round(average(images[a])-average(images[b]));
    if(a!=='trip'&&a!=='lastWait')assert(drop>0&&delta>0);
    return {a,b,meanAbsoluteChange:delta,meanDrop:drop};
  });
  return {files,measurements,compared,ink};
}
const visit=(dir,which)=>{
  const bytes=read(join(dir,'record.json.gz')),r=JSON.parse(gunzipSync(bytes));
  eq(r.which,which);return {r,record:sha(bytes)};
};

export async function verify(gameDir,walkReport,timer,outage,idle,controls){
  const site=breakerBuild(gameDir),rules=JSON.parse(site.site.read('config/rules.json'));
  const {game,tree,js}=site.site.release;
  const raw=read(walkReport),offline=JSON.parse(raw);
  const again=await measure(site.site,true);
  eq(sha(raw),sha(JSON.stringify(again)+'\n'));
  const sweep=offline.cases.filter(c=>c.mode==='sweep'),collide=offline.cases.filter(c=>c.mode==='collision');
  const ids=Array.from({length:16},(_,i)=>i+1);
  eq([sweep.map(v=>v.id),collide.map(v=>v.id),offline.power.map(v=>v.id)],[ids,ids,ids]);
  eq([...new Set(sweep.map(v=>v.room))].length,14);
  for(const x of [...sweep,...collide]){
    const dt=(a,b)=>x[a][1]-x[b][1];
    eq([dt('cut','on'),dt('lastRejected','cut'),dt('restart','cut'),dt('afterHand','byHand')],[25,44.75,45,45]);
  }
  eq(sweep.map(v=>v.rejectedAfterCut),ids.map(()=>179));
  eq([offline.pairs.length,offline.rejected.length,offline.legacy.oldCounter,offline.legacy.elapsed],[6,13,44.75,45]);
  const summary={game,tree,js,localOnly:true,physicalHeadset:false,playedByHand:false,
    rules:{report:sha(raw),rooms:14,sweep:sweep.length,collisions:collide.length,pairs:offline.pairs.length,
      afterRepair:offline.power.length,rejections:sweep[0].rejectedAfterCut,legacy:offline.legacy.oldCounter,
      elapsed:offline.legacy.elapsed,controls:offline.rejected},visits:{},controls:[]};
  const models=await predictions(site.site),masks={},prefix={};
  summary.unpressed=await handsOff(site.site,models.outage);
  eq(summary.unpressed.trace,models.idle.head.beats);
  for(const [which,dir] of Object.entries({timer,outage,idle})){
    const {r,record}=visit(dir,which),plan=models[which];
    const pkg=packageCheck(r,site),walk=journey(r,plan,rules),time=timing(r,rules);
    const {ink,...pictures}=await pictureCheck(r,dir,time.views);
    masks[which]=ink;
    summary.visits[which]={record,version:r.version,pkg,walk,time,pictures,trace:digest(r.trace)};
    if(which!=='timer'){
      // Normalise the variable title duration, not the inputs, events
      // or poses. Both visits must agree through the power cut.
      const relative=v=>({...v,steps:v.steps-r.base});
      prefix[which]=digest({keys:r.trace.keys.slice(2,10).map(relative),beats:r.trace.beats.slice(0,109).map(relative)});
    }
    if(!controls)continue;
    const veto=(why,edit,test)=>{
      const change=structuredClone(r);edit(change);
      assert.throws(()=>test(change),{code:'ERR_ASSERTION'},why);
      summary.controls.push(which+': '+why);
    };
    const route=x=>journey(x,plan,rules),circuit=x=>timing(x,rules);
    veto('untrusted key',x=>x.trace.keys.at(-1).trusted=false,route);
    veto('skipped body step',x=>x.trace.beats[4].pose[0]++,route);
    veto('between steps at photograph',x=>x.frames.find(f=>f.jpg).a.clock.alpha=.125,route);
    veto('impossible start fraction',x=>x.frames[0].a.clock.alpha=1,route);
    veto('moved player',x=>x.trace.beats[4].pose[1]+=.01,route);
    veto('extra page failure',x=>x.failed.push(['/unexpected','error']),x=>packageCheck(x,site));
    veto('wrong colour',x=>x.frames.find(f=>f.jpg).a.band.rgb='#123456',circuit);
    veto('wrong cue',x=>x.trace.beats.at(which==='idle'?-2:-1).sounds.pop(),circuit);
    if(game!==original.game&&which!=='timer'){
      // Edit all accounts of the same words together. A check that only
      // compared one of them against another would accept every mutation.
      const change=(r,label,text)=>{
        const {a}=r.frames.find(f=>f.name===label);
        a.prompt=a.dom[0].text=a.point.prompt=text;
      };
      for(const text of ['Power out','Power out · E: switch on','Power out · Left trigger: switch off'])
        veto('wrong first dark action: '+text,x=>change(x,'trip',text),circuit);
      if(which==='idle'){
        veto('wrong action between photographs',x=>change(x,'wait21','Power out · E: switch on'),circuit);
        veto('old words for one update',x=>change(x,'wait9',
          x.frames.find(f=>f.name==='trip').a.prompt==='E: light off'?'Power out · E: switch off':'E: light off'),circuit);
      }
    }
    if(which==='timer'){
      veto('latched at cutoff',x=>x.trace.beats[107].latch=true,circuit);
      veto('miscounted last click',x=>x.trace.beats[286].t+=.25,circuit);
      veto('manual off without rest',x=>x.trace.beats[288].cool=0,circuit);
    }else if(which==='idle'){
      veto('switch turned off with the power',x=>x.trace.beats[108].latch=false,circuit);
      veto('intermediate prompt missing',x=>x.frames.find(f=>f.name==='wait12').a.dom=[],circuit);
      veto('unreported early change',x=>{
        const {a}=x.frames.find(f=>f.name==='wait17');
        a.prompt=a.dom[0].text='E: light switch (the breaker is out)';
      },circuit);
      veto('wrong wait length',x=>x.frames.splice(-4,1),circuit);
    }else{
      veto('wrong power at trip',x=>x.trace.beats[108].lit=true,circuit);
      veto('hidden outage action',x=>x.trace.beats[109].events=[],circuit);
      veto('refused for rest',x=>x.trace.beats[110].events[0].why='resting',circuit);
    }
  }
  eq(prefix.idle,prefix.outage);
  summary.sharedBeforePress=prefix.idle;
  const a=masks.timer,b=masks.outage,c=masks.idle;
  const same={onAgain:iou(a.on,a.again),restAndReject:iou(a.rest,a.rejected),offBeforeTrip:iou(a.on,b.lastPower),
    offAtTrip:iou(b.lastPower,b.trip),outAfterPress:iou(b.cleared,b.refused),different:iou(a.ready,a.on),
    bothTrips:iou(b.trip,c.trip),stillOff:iou(c.trip,c.lastWait),sameWarning:iou(c.message,b.cleared),
    changedAtExpiry:iou(c.lastWait,c.message)};
  assert(same.onAgain>.9&&same.restAndReject>.9&&same.offBeforeTrip>.9&&same.outAfterPress>.9);
  assert(same.bothTrips>.9&&same.stillOff>.9&&same.sameWarning>.9);
  const t=summary.visits.outage.time;
  const {notices,wait}=summary.visits.idle.time,u=summary.unpressed;
  eq([wait.firstNotice,wait.withoutNotice,wait.seconds,wait.coolUntil],
    [u.firstNotice,u.withoutNotice,u.wait,u.coolUntil]);
  if(t.notices.length){
    eq(t.notices.map(v=>[v.name,v.t,v.shown]),[['trip',27,'E: light off']]);
    eq(notices.map(v=>[v.name,v.t,v.shown]),[['trip',27,'E: light off'],['lastWait',34.75,'E: light off']]);
    assert(same.offAtTrip>.9&&same.different<same.offAtTrip);
    assert(same.changedAtExpiry<.9&&u.withoutNotice>0);
  }else assert(same.offAtTrip<.9&&u.withoutNotice===0&&notices.length===0);
  summary.wordOverlap=same;
  eq(summary.visits.timer.time.notices,[]);
  summary.outageNotice=summary.visits.outage.time.notices.length?'missing':'present';
  site.site.clean();return summary;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,timer,outage,idle,...args]=process.argv.slice(2);
  const report=await verify(dir,walk,timer,outage,idle,args.includes('--controls'));
  const encoded=Buffer.from(JSON.stringify(report)+'\n'),dest=args.indexOf('--report');
  if(dest>=0)write(args[dest+1],encoded,{flag:'wx'});
  console.log('QA 10 switch timing: 16 rules sweeps, 16 collision, 6 shared, 16 J1 repairs');
  for(const [which,v] of Object.entries(report.visits)){
    console.log(which,v.record,JSON.stringify(v.walk));
    console.log('Events',JSON.stringify(v.time.events),'notice gaps',JSON.stringify(v.time.notices));
    console.log('Mean RGB in the 48 x 12 switch sample:',v.pictures.measurements.map(m=>[m.name,m.band?.colour]));
    console.log('Exposure pairs',JSON.stringify(v.pictures.compared));
  }
  console.log('Word masks',report.wordOverlap);
  console.log('No press (Node prediction)',JSON.stringify(report.unpressed));
  console.log('No press (browser)',JSON.stringify(report.visits.idle.time.wait));
  console.log('Controls',report.rules.controls.length,'rules,',report.controls.length,'visit');
  console.log('Outage notice:',report.outageNotice);
  console.log('Report SHA-256',sha(encoded));
  if(args.includes('--strict')&&report.outageNotice!=='present')process.exitCode=2;
}
