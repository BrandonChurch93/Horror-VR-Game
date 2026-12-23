// R615. Compare the two compiled right-hand runs to the earlier R603
// left-hand controls. Separate builds: input prompts and XR board changes
// intervened. This does not attribute picture differences to handedness.
// node tools/lib/trolley-right-pair.mjs out/work/RIGHT out/work/LEFT [early|late]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {gl} from './xr-edge-pair.mjs';
import {load,visits} from './trolley-right-live.mjs';
import {packets} from './trolley-right-check.mjs';
import {itinerary,observer} from './trolley-pass-live.mjs';
import {measure} from './glance-ink.mjs';
const eq=assert.deepStrictEqual;
const earlier='5f2dfc410eb895698785cab0af681222b18d7a36';
const manifest='040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20';
// Historical recordings are not reconstructed by running today's build.
const recordings={
  pass:'4499dbec9e95ab71eb26b84099dab24cff3fb3ca0cb00d97fb52c0c715e2581d',
  caught:'13f1ccc0ec9407416e6425e7abd3b644acf7526fd4f25c729eda398ea7441e18'
};
const bytes=(dir,f)=>{
  const path=join(dir,f);
  eq(fs.realpathSync(path),resolve(path));
  return fs.readFileSync(path);
};

function calls(a,b){
  // The off-hand light is mirrored. The separate right-hand replay
  // checks the reflected vector in the walking guard's basis. Compare
  // these two browser tapes directly too, including the unlit pitch.
  const controls=({fx,fy,fup,...rest})=>rest;
  let mirrored=0,pitch=0;
  eq(b.beats.length,a.beats.length);
  for(const [i,x] of a.beats.entries()){
    const y=b.beats[i],id='rule '+i;
    eq({...x,input:controls(x.input)},{...y,input:controls(y.input)},id);
    if(i===0){eq(x,y,id);continue;}
    const d=Math.abs(x.input.fup-y.input.fup);
    assert(!x.input.flash&&d<=Number.EPSILON,id+' pitch');
    pitch=Math.max(d,pitch);
    for(const v of [x.input,y.input])assert(Math.abs(Math.hypot(v.fx,v.fy)-1)<1e-10,id+' aim');
    if(Math.hypot(x.input.fx-y.input.fx,x.input.fy-y.input.fy)>.01)mirrored++;
  }
  eq(mirrored,a.beats.length-1);
  return {count:a.beats.length,mirrored,pitch,events:hash(a.beats.flatMap(x=>x.events)),
    actors:hash(a.beats.map(x=>x.track)),sounds:hash(a.beats.flatMap(x=>x.sounds))};
}
function compareStates(a,b){
  eq(b.log.length,a.log.length);
  const blank=({prompt,...rest})=>rest;
  let instructions=0,boards=0;
  for(const [i,x] of a.log.entries()){
    const y=b.log[i],id='packet '+i;
    for(const k of ['i','clock','nightSteps','phase','t','rule','player','actors','figures','caught','result','reports',
      'source','seen','present','views','tier','head','rig','asked','tabletState','pulses','last','veil','hide','catch','rays'])
      eq(x[k],y[k],id+' '+k);
    eq(blank(x.game),blank(y.game),id+' body');
    eq([x.light,y.light,x.controls.n],['left','right',y.controls.n],id+' roles');
    if(x.prompt!==y.prompt)instructions++;
    if(JSON.stringify(x.board)!==JSON.stringify(y.board))boards++;
  }
  return {packets:a.log.length,instructions,boards};
}
async function display(dir,v,s){
  const k=v.eye,parts=s.frames.map(q=>q.mask);
  const frames=await unpack(s,f=>bytes(dir,f),k);
  const [live,without]=frames,r=v.log[s.index];
  eq([s.display.identical,s.display.frame,s.clock,s.step],[true,r.count,r.clock,r.game.steps]);
  eq([0,1].map(e=>gl(live,k,e)),s.display.gl);
  if(parts.length===1){eq(parts,[false]);return {live};}
  eq(parts,parts.length===4?[false,true,'hands',false]:[false,true,false]);
  const read=score(live,without,frames.at(-1),k,s.head,r.rays);
  const eyes=read.map(e=>[e.strong,e.headStrong,e.grid.changed,e.grid.meanDifference,e.grid.clears]);
  return {live,without,eyes};
}
function difference(x,y,n){
  return [0,1].map(e=>{
    let all=0,affected=0,actor=0,signal=0;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const k=3*((2*j+e)*n+i);
      let changed=false,inFigure=false,delta=false;
      for(let t=k;t<k+3;t++){
        if(x.live[t]!==y.live[t])changed=true;
        if(x.without){
          const a=x.live[t]-x.without[t],b=y.live[t]-y.without[t];
          if(a||b)inFigure=true;
          if(a!==b)delta=true;
        }
      }
      all+=+changed;affected+=+(changed&&inFigure);actor+=+inFigure;signal+=+delta;
    }
    return {all,affected,actor,signal};
  });
}
export async function compare(right,left,wait){
  assert(['early','late'].includes(wait));
  const mode=wait==='early'?'pass':'caught',prior=itinerary(mode);
  const {v:a,dir,visit,p}=load(right+'-'+wait+'-retry',wait+'-retry');
  const base=left+'-'+mode,raw=bytes(base,'visit.json.gz'),b=JSON.parse(gunzipSync(raw));
  eq(sha(raw),recordings[mode]);
  eq([b.mode,b.eye,b.summary.game,b.summary.manifest,b.script,b.device,b.version,b.card,b.iwer,b.query],
     [mode,a.eye,earlier,manifest,b.summary.js,a.device,a.version,a.card,a.iwer,{...a.query,xrlight:'right'}]);
  eq([b.before,b.commands,b.program,b.stop,b.errors,b.failed,b.blocked],
     [a.before,p.original,sha(observer(prior)),null,[],[],[]]);
  eq(hash(prior.rows),p.original);
  packets(a,p);
  const states=compareStates(a,b),rules=calls(a,b);
  // A changed pursuit must be detected even if it never entered either eye.
  const last=b.beats.at(-1);
  const altered=structuredClone(last);
  altered.track[1].at[1]+=0.001;
  assert.throws(()=>calls(a,{...b,beats:[...b.beats.slice(0,-1),altered]}),/rule/);
  const tilted=structuredClone(last);
  tilted.input.fup+=.0001;
  assert.throws(()=>calls(a,{...b,beats:[...b.beats.slice(0,-1),tilted]}),/pitch/);
  const rows=[],missed=[];
  for(const s of a.shots){
    if(s.part)continue;
    const match=b.shots.filter(q=>q.label===s.label);
    if(!match.length){missed.push(s.step);continue;}
    eq(match.length,1);
    const t=match[0];eq([s.index,s.step,s.clock,s.head],[t.index,t.step,t.clock,t.head],s.label);
    const x=await display(dir,a,s),y=await display(base,b,t);
    eq(!!x.without,!!y.without);
    const pixels=difference(x,y,a.eye);
    const row={label:s.label,step:s.step,clock:s.clock,night:a.log[s.index].t,
      pixels,current:x.eyes,previous:y.eyes};
    rows.push(row);
    console.log('Hand pair',wait,JSON.stringify(row));
  }
  const t0=p.labels.take;
  eq(missed,[t0-11,t0-6,t0+2]); // three extra close-ups in each R615 run
  eq(rows.length,wait==='early'?15:25);
  eq(new Set(rows.map(q=>q.label)).size,rows.length);
  const seen=rows.filter(q=>q.current);
  const different=rows.filter(q=>q.pixels.some(e=>e.all)).map(q=>q.label);
  const result={wait,original:sha(raw),visit,states,rules,shared:rows.length,compared:seen.length,
    identical:rows.length-different.length,different,
    changes:seen.filter(q=>q.pixels.some(e=>e.signal)).map(q=>q.label),
    visible:seen.filter(q=>q.pixels.some(e=>e.actor)).map(q=>q.label),
    contrast:seen.filter(q=>q.current.some((v,i)=>v.at(-1)!==q.previous[i].at(-1))).map(q=>q.label),
    head:seen.filter(q=>q.current.some((v,i)=>(v[1]>0)!==(q.previous[i][1]>0))).map(q=>q.label),
    samples:hash(rows)};
  console.log('Hand control',JSON.stringify(result));
  return result;
}

// Optional R614 evidence, distinct from the R603 opposite-hand tapes.
// Compare only with the same compiled game, text, scale, board and eye
// matrices. This checks a saved canvas projection, not a new texture read.
export async function lettering(right,reference){
  const raw=bytes(reference,'visit.json.gz'),original=sha(raw);
  eq(original,'36b8eb2d8657afb3a854095da4d73e12a052db30b8a9fb5560e3927ef5a5850f');
  const old=JSON.parse(gunzipSync(raw)),tex=bytes(reference,'texture-4761.png');
  const row=k=>old.log.find(r=>r.game.steps===k),source=row(4761),pose=row(4843);
  const texture=sha(tex);
  eq(texture,'cb7286732f8347be3e57d93ebed8d527b95e7fb59a92a385e197b32d87ec5136');
  eq([source.ink.digest,pose.material.step,pose.lines,pose.prompt,pose.board.small],
     [texture,source.game.steps,source.lines,source.prompt,source.board.small]);
  const {data,info}=await sharp(tex,{failOn:'warning'}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const ink=pose.material,board=pose.board;
  eq([ink.at,ink.yaw,ink.scale,ink.width,ink.height,info.width,info.height,info.channels],
     [[board.x,board.y,board.z],board.yaw,[1,1,1],1024,256,1024,256,4]);
  const eyes=[0,1].map(e=>measure(poseWithInk(pose),e,data));
  function poseWithInk(r){return {...r,ink};}
  const rows=[];
  for(const mode of visits){
    const {v,p}=load(right+'-'+mode,mode),t=p.labels.take;
    eq([v.summary,v.script,v.version,v.card,v.iwer,v.eye],[old.summary,old.script,old.version,old.card,old.iwer,old.eye]);
    const edge=v.log.filter(r=>r.phase==='night'&&r.board?.wall===null&&r.inside?.some(e=>!e.whole));
    eq(edge.map(r=>r.game.steps),[t-1,t,t+1,t+2]);
    for(const r of edge){
      eq([r.board,r.rays,r.inside,r.lines,r.prompt,r.draws.omit],
         [board,pose.rays,pose.inside,pose.lines,pose.prompt,false],mode+' warning pose');
      const actual=[0,1].map(e=>measure(poseWithInk(r),e,data));
      eq(actual,eyes);
      rows.push([mode,r.game.steps,hash(actual)]);
    }
  }
  for(const e of eyes){
    eq([e.cut,e.inkOutside],[0,0]);
    assert(e.margin>e.inkMargin&&e.inkMargin>e.error);
  }
  return {original,texture,rows:rows.length,samples:hash(rows),width:old.eye,eyes};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [right,left,...keys]=process.argv.slice(2);
  assert(right&&left);const results=[];
  if(keys[0]==='--letters'){
    eq(keys.length,1);
    console.log('Letter projection',JSON.stringify(await lettering(right,left)));
  }else{
    for(const wait of keys.length?keys:['early','late'])results.push(await compare(right,left,wait));
    console.log('Hand comparisons',hash(results));
  }
}
