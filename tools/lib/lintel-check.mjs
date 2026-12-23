// R602. Thin slat on both sides. Compare the single height change, every
// callback and controller pose, then read the unscaled stereo images.
// node tools/lib/lintel-check.mjs out/work/slat459 out/work/lintel460 [crate]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {run} from './court-crate.mjs';
import {hash,hz} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {grid} from './slat-check.mjs';
import {itinerary} from './passage-live.mjs';
import {entry,matchLean,packets,reading,replay,tracking} from './passage-check.mjs';
import {loadCopy,room,changed,stockIntact} from './slat-live.mjs';
import {copies,control,reference} from './lintel-live.mjs';
import {over} from './lintel-source.mjs';
const eq=assert.deepStrictEqual;
// XR starts at the title. openGame can deliver one or more title draws
// before the input tape starts. A constant offset at the initial press
// is permitted, never a change in elapsed time or any step of play.
const origin=v=>v.log[2].clock;
const nomedia=v=>v.shots.map(({clock,frames,...s})=>({...s,clock:clock-origin(v),
  frames:frames.map(({gl,image,...f})=>f)}));
function onTape(v){
  const start=origin(v);
  assert(Number.isSafeInteger(start)&&start>=hz);
  eq(v.log.slice(0,3).map(r=>[r.phase,r.game.steps,r.clock-start]),
    [['title',0,-hz],['title',0,0],['night',0,0]]);
  return v.log.map(({clock,...q},i)=>{
    const r={...q,clock:clock-start};
    if(i)return r;
    // The optional glove meshes can finish loading between the two
    // title packets. Retain the input, game and poses on both; only the
    // very first title draw may have the temporary block hands.
    const {gloves,drawn,fit,draws,...other}=r;
    const {lowest,curls,...body}=fit;
    assert(['gloves','blocks'].includes(gloves));eq(drawn.drawn,gloves);
    assert(drawn.end&&lowest.left>0&&curls.right.length===2);
    if(draws)eq([draws.omit,draws.error,draws.canvas>0],[false,0,true]);
    return {...other,fit:{...body,lowest:{right:lowest.right},curls:{left:curls.left}}};
  });
}

const baseline=.2301980963936881;
const extend=(r,leaving=false)=>{
  const h=r.hide;
  // hide.hide() drops the position, index and visibility, but retains
  // the last mesh dimensions. Only the exit itinerary has such rows.
  if(!h.on){
    if(!leaving||h.over===0)return r;
    eq([h.i,h.at,h.place,h.side,h.aimed,h.over,h.tall,h.dim,h.byBand],
       [-1,null,null,null,false,baseline,baseline+h.under,.25,true]);
    return {...r,hide:{...h,over,tall:over+h.under}};
  }
  eq([h.i,h.over,h.tall,h.place,h.at,h.dim,h.side,h.byBand],
     [13,baseline,baseline+h.under,[16.2,1.48,39],[16.2,1.48,38.5],.25,null,true]);
  return {...r,hide:{...h,over,tall:over+h.under}};
};
export function aligned(a,b){
  const {summary:old}=a,{summary:now}=b;
  eq([old.manifest,now.control,now.shell.over,old.game,old.tree],[control,control,over,now.game,now.tree]);
  eq([a.script,b.script],[old.js,now.js]);assert(old.js!==now.js&&old.html!==now.html);
  eq([a.downloaded,b.downloaded],[changed,changed]);
  // network() checks every returned body against its own complete build.
  const list=v=>v.requests.filter(r=>r.key!==v.summary.asset&&r.key!=='index.html').map(r=>JSON.stringify(r)).sort();
  for(const v of [a,b]){
    eq(v.requests.filter(r=>r.key===room).map(r=>r.hash),[changed]);
    for(const [file,h] of [[v.summary.asset,v.script],['index.html',v.summary.html]])
      eq(v.requests.filter(r=>r.key===file).map(r=>r.hash),[h]);
  }
  eq(list(a),list(b));
  const rest=({summary,script,requests,shots,log,beats,...other})=>other;
  eq(rest(a),rest(b),'identical input and final state');
  eq([a.log.length,a.beats.length,a.shots.length],[b.log.length,b.beats.length,b.shots.length]);
  const A=onTape(a),B=onTape(b),corresponding=r=>extend(r,a.mode==='leave');
  for(const [i,r] of A.entries())eq(B[i],corresponding(r),'packet '+i);
  for(const [i,r] of a.beats.entries())eq(b.beats[i],r,'rule '+i);
  const shots=nomedia(a).map(({frames,...s})=>({...s,frames:frames.map(corresponding)}));
  eq(nomedia(b),shots,'all stopped states, head projections and mask controls');
  return {packets:hash(B),rules:hash(a.beats),samples:hash(shots),requests:hash(list(a)),
    hidden:B.filter(r=>r.hide.on).length,startup:[a,b].map(v=>({origin:origin(v),gloves:v.log[0].gloves,raw:hash(v.log)}))};
}

// Compare RGB at the renderer's native 640 by 640 pixels per eye.
// Count lost as well as gained head-region signal pixel by pixel. A
// change in the shadow or the light is not proof of a visible face.
function compareHead(n,e,runs,[a,a0],[b,b0]){
  let gained=0,lost=0,retained=0,projected=0;
  const strong=(x,y,k)=>Math.abs(x[k]-y[k]+x[k+1]-y[k+1]+x[k+2]-y[k+2])>9;
  for(const [start,len] of runs)for(let i=start;i<start+len;i++){
    const k=3*((Math.floor(i/n)*2+e)*n+i%n);
    const x=strong(a,a0,k),y=strong(b,b0,k);
    gained+=+(!x&&y);lost+=+(x&&!y);retained+=+(x&&y);projected++;
  }
  return {gained,lost,retained,projected};
}
const short=(a,e)=>[a.eyes[e].blocks,a.eyes[e].mean,a.eyes[e].strong];

export function pair(before,after,mode){
  const p=itinerary(mode),base=loadCopy(before,p),trial=loadCopy(after,p);
  eq(base.visit,reference[mode]);
  const states=aligned(base.v,trial.v);
  return {base,trial,states,p};
}
async function test(mode,before,after,stock,copy,api){
  const {base,trial,states,p}=pair(before,after,mode);
  const {v:a}=base,{v:b}=trial,n=p.eye;
  const net=network(a,stock);eq(network(b,copy),net);
  const timing=packets(b,p),grips=rawGrips(b,p),sight=tracking(b,p);
  const path=replay(b,p,run(api,p)),pull=entry(b,p);eq(pull,entry(a,p));
  const basePhotos=await examine(a,before,'statue'),trialPhotos=await examine(b,after,'statue');
  const old=reading(a,p,basePhotos),now=reading(b,p,trialPhotos);
  eq([n,old.rows.length,now.rows.length,path.rules,path.steps],[640,12,12,747,11205]);
  const approach=basePhotos.filter(o=>o.step<p.labels.patrol).map(o=>{
    const t=trialPhotos.find(q=>q.step===o.step);
    if(o.body!=='hidden')eq(o.rgb,t.rgb,'exterior or pull '+o.step);
    return [o.step,t.rgb===o.rgb,t.offered,t.words];
  });
  const rows=[];
  // Read the two requested instants first; never substitute an easier sample.
  const key=x=>x.t===179.75?-2:x.t===180?-1:x.t;
  for(const first of [...old.rows].sort((x,y)=>key(x)-key(y))){
    const second=now.rows.find(o=>o.step===first.step),{t,step,fromSpot,root,at}=first;
    eq([second.t,second.step,second.fromSpot,second.root,second.at],[t,step,fromSpot,root,at]);
    const s=a.shots.find(o=>o.step===step),u=b.shots.find(o=>o.step===step);
    const A=await grid(before,s,n),B=await grid(after,u,n);
    const eyes=[0,1].map(e=>{
      const d=compareHead(n,e,s.head[e],A.rgb,B.rgb);
      eq([d.retained+d.lost,d.retained+d.gained,d.projected],
         [first.eyes[e].strong,second.eyes[e].strong,first.eyes[e].head]);
      const alignments=[A.shifts[e].originsClearing,B.shifts[e].originsClearing];
      if(mode==='crate'&&(t===179.75||t===180))eq([first.eyes[e].blocks,alignments[0]],[0,0]);
      return {before:short(first,e),after:short(second,e),alignments,...d};
    });
    const delta={t,step,fromSpot,eyes,both:[first.both,second.both],head:[first.heads,second.heads]};
    rows.push(delta);console.log('View',mode,JSON.stringify(delta));
  }
  eq(rows.slice(0,2).map(r=>r.step),[10800,10815]);eq(rows.reduce((u,v)=>v.fromSpot<u.fromSpot?v:u).t,180);
  // These faults are synthetic copies of saved records, never browser inputs.
  const alter=(xs,i,x)=>xs.map((o,j)=>i===j?x:o);
  const last=b.log.at(-1),bad=delta=>aligned(a,{...b,log:alter(b.log,b.log.length-1,{...last,...delta})});
  assert.throws(()=>bad({hide:{...last.hide,over:baseline}}),/packet /);
  assert.throws(()=>bad({hide:{...last.hide,dim:0}}),/packet /);
  assert.throws(()=>bad({head:{...last.head,x:last.head.x+.001}}),/packet /);
  assert.throws(()=>aligned(a,{...b,beats:alter(b.beats,720,b.beats[719])}),/rule /);
  const record={mode,control:base.visit,trial:trial.visit,program:b.program,tape:b.commands,
    version:b.version,renderer:b.card,states,net,timing,grips,sight,path,pull,approach,
    before:{both:old.contrast,heads:old.head},after:{both:now.contrast,heads:now.head},
    photos:[hash(basePhotos),hash(trialPhotos)],rejected:['stock top','no dimming','1 mm shift','substituted callback'],rows:hash(rows)};
  console.log('Checked visit',JSON.stringify(record));
  return {record,a,b,p,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [control,trial,one,...more]=process.argv.slice(2);eq(more,[]);assert(control&&trial&&control!==trial);
  if(one)assert(Object.hasOwn(reference,one));
  const {base:stock,trial:copy}=await copies(),{api}=await engine(),results=[];
  eq(copy.summary.control,stock.summary.manifest);
  console.log('In memory',JSON.stringify(copy.summary));
  try{
    for(const mode of one?[one]:['crate','lean']){
      results.push(await test(mode,control+'-'+mode,trial+'-'+mode,stock,copy,api));
    }
    if(!one){
      const [a,b]=results,matched=matchLean(a.b,b.b,b.p);
      eq(matched,matchLean(a.a,b.a,b.p));console.log('Matched lean',JSON.stringify(matched));
    }
    console.log('Rendered comparison',hash(results.map(t=>t.record)));
  }finally{stockIntact();copy.site.clean();}
}
