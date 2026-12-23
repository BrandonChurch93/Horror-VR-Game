// R601. Compare the actual, restored views of one unmodified game with
// one different GLB. Never combine the two eyes of different instants.
// node tools/lib/slat-check.mjs OLD_PREFIX NEW_PREFIX [crate|lean]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {run} from './court-crate.mjs';
import {hash,hz} from './listener-walk.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {contrast,sensitivity} from './xr-booth-meter.mjs';
import {candidate,load,itinerary} from './passage-live.mjs';
import {entry,matchLean,packets,reading,replay,tracking} from './passage-check.mjs';
import {loadCopy,room,original,changed,stockIntact,variant} from './slat-live.mjs';

const eq=assert.deepStrictEqual;
const refVisits={
  crate:'ebe4cd7b36d4edc0934d8512528c020b42261145f354c5b58af7f251ca427b68',
  lean:'cd5ee982c0218f7d71e2ffbfa6c73517fa888ee30064c7eab336735536fabbcd'
};
export const testManifest='2f2c22a059eb03ea42d63840ceb4ec349f4047d4d360415e1b226daa98ad8cf6';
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

// This test accepts no clock drift and no change to the projected
// masks, sampled hands, view cones, flashes, prompts, AI or actual input.
// Exclude the response order, never the body or number of responses.
export function paired(a,b){
  eq([a.summary.manifest,b.summary.manifest,b.downloaded],[b.summary.control,testManifest,changed]);
  eq(b.summary,{...a.summary,manifest:testManifest,control:a.summary.manifest,copy:{room,original,changed}});
  const list=v=>v.requests.map(r=>JSON.stringify(r.key===room?{...r,hash:null}:r)).sort();
  eq(list(a),list(b));
  for(const [v,h] of [[a,original],[b,changed]])eq(v.requests.filter(r=>r.key===room).map(r=>r.hash),[h]);
  // Compare every state field, including any that are added to the reader.
  const uniform=({summary,requests,downloaded,shots,log,beats,...other})=>other;
  eq(uniform(a),uniform(b),'client and final state');
  eq([a.log.length,a.beats.length,a.shots.length],[b.log.length,b.beats.length,b.shots.length]);
  const A=onTape(a),B=onTape(b);
  for(const [i,r] of A.entries())eq(B[i],r,'packet '+i);
  for(const [i,r] of a.beats.entries())eq(b.beats[i],r,'rule '+i);
  eq(nomedia(a),nomedia(b),'stopped samples including each eye projection');
  return {packets:hash(A),rules:hash(a.beats),samples:hash(nomedia(a)),requests:hash(list(a)),
    startup:[a,b].map(v=>({origin:origin(v),gloves:v.log[0].gloves,raw:hash(v.log)}))};
}
export const pixels=(dir,s,n)=>unpack(s,k=>read(join(dir,k)),n);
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
export async function grid(dir,s,n){
  const rgb=await pixels(dir,s,n),[full,without,again]=rgb;
  assert(full.equals(again));
  const primary=contrast(full,without,n);
  return {rgb,primary,shifts:sensitivity(full,without,n,primary)};
}
const short=(a,e)=>[a.eyes[e].blocks,a.eyes[e].mean,a.eyes[e].strong];
async function test(mode,before,after,stock,copy,api){
  const base=load(before,mode),trial=loadCopy(after,itinerary(mode));
  const {v:a,plan:p}=base,{v:b}=trial,n=p.eye;
  eq(base.visit,refVisits[mode]);eq(p,trial.plan);
  const net=network(a,stock);eq(network(b,copy),net);
  const states=paired(a,b),timing=packets(b,p),grips=rawGrips(b,p),sight=tracking(b,p);
  const path=replay(b,p,run(api,p)),pull=entry(b,p);
  const basePhotos=await examine(a,before,'statue'),trialPhotos=await examine(b,after,'statue');
  const old=reading(a,p,basePhotos),now=reading(b,p,trialPhotos);
  eq([n,old.rows.length,now.rows.length,path.rules,path.steps],[640,12,12,747,11205]);
  const approach=basePhotos.filter(o=>o.step<p.labels.patrol).map(o=>{
    const t=trialPhotos.find(q=>q.step===o.step);
    return [o.step,t.rgb===o.rgb,t.offered,t.words];
  });
  const rows=[];
  for(const [i,first] of old.rows.entries()){
    const second=now.rows[i],{t,step,fromSpot,root,at}=first;
    eq([second.t,second.step,second.fromSpot,second.root,second.at],[t,step,fromSpot,root,at]);
    const s=a.shots.find(o=>o.step===step),u=b.shots.find(o=>o.step===step);
    const A=await grid(before,s,n),B=await grid(after,u,n);
    const eyes=[0,1].map(e=>{
      const d=compareHead(n,e,s.head[e],A.rgb,B.rgb);
      eq([d.retained+d.lost,d.retained+d.gained,d.projected],
         [first.eyes[e].strong,second.eyes[e].strong,first.eyes[e].head]);
      const alignments=[A.shifts[e].originsClearing,B.shifts[e].originsClearing];
      if(t===179.75||t===180)eq([short(first,e),alignments[0]],[[0,0,0],0]);
      return {before:short(first,e),after:short(second,e),alignments,...d};
    });
    const delta={t,step,fromSpot,eyes,both:[first.both,second.both],head:[first.heads,second.heads]};
    rows.push(delta);console.log('View',mode,JSON.stringify(delta));
  }
  eq(rows.filter(r=>r.t===179.75||r.t===180).map(r=>r.step),[10800,10815]);
  eq(rows.reduce((u,v)=>v.fromSpot<u.fromSpot?v:u).t,180);
  // Falsification controls are in-memory record copies only.
  const alter=(xs,i,x)=>xs.map((o,j)=>i===j?x:o);
  const last=b.log.at(-1);
  assert.throws(()=>paired(a,{...b,downloaded:original}));
  assert.throws(()=>paired(a,{...b,log:alter(b.log,b.log.length-1,{...last,head:{...last.head,x:last.head.x+.001}})}),/packet /);
  assert.throws(()=>paired(a,{...b,beats:alter(b.beats,720,b.beats[719])}),/rule /);
  const record={mode,control:base.visit,trial:trial.visit,program:b.program,tape:b.commands,
    version:b.version,renderer:b.card,states,net,timing,grips,sight,path,pull,approach,
    before:{both:old.contrast,heads:old.head},after:{both:now.contrast,heads:now.head},
    photos:[hash(basePhotos),hash(trialPhotos)],rejected:['stock GLB','1 mm shift','substituted callback'],rows:hash(rows)};
  console.log('Checked visit',JSON.stringify(record));
  return {record,a,b,p,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [control,trial,one,...more]=process.argv.slice(2);eq(more,[]);assert(control&&trial&&control!==trial);
  if(one)assert(Object.hasOwn(refVisits,one));
  const stock=await candidate(),copy=variant(stock),{api}=await engine(),results=[];
  eq(copy.summary.manifest,testManifest);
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
  }finally{stockIntact();stock.site.clean();}
}
