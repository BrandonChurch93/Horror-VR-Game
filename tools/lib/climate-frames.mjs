// R529–530. Inspect a lossless recording. A valid move and a fitted
// prompt are not a test of the pixels. Inspect each view separately.
// node tools/lib/climate-frames.mjs BASELINE DEFAULT SWAP
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {eye,modes} from './climate-route.mjs';
import {original,turn,words} from './climate-replay.mjs';
import {target,previous,load} from './climate-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
const eq=assert.deepEqual;
function difference(a,b){
  eq(a.length,6*eye*eye);eq(b.length,a.length);
  return [0,1].map(e=>{
    let n=0,x0=eye,y0=eye,x1=-1,y1=-1;
    for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
      const j=3*((2*y+e)*eye+x);
      if(a[j]===b[j]&&a[j+1]===b[j+1]&&a[j+2]===b[j+2])continue;
      n++;x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
    }
    return {n,box:n?[x0,y0,x1,y1]:null};
  });
}
export async function frames(file){
  const {v,plan,digest}=load(file),{mode}=v,old=mode==='baseline';
  const px={},seen=new Set(),shots=old?v.shots:[...v.shots,v.redraw];
  const get=k=>{
    assert(!seen.has(k)&&Object.hasOwn(v.pictures,k));seen.add(k);
    const data=Buffer.from(v.pictures[k],'base64');eq(data.toString('base64'),v.pictures[k]);return data;
  };
  const check=k=>v.log[plan.labels.indexOf(k)];
  for(const s of shots){
    const {label:k,index:i}=s,held=k==='redraw',r=v.log[i];
    eq([r.i,r.label,r.game.steps,r.clock,s.frames.length],[i,held?'verify':k,s.step,s.clock,1],k);
    eq([r.clock,r.count],[v.log[2].clock+plan.k[i],i+1+Number(!old&&s.step>3633)]);
    const f=s.frames[0],want=[r.count+Number(held),s.clock,s.step,'night',2,r.prompt];
    eq(f.probe,want,k+' GL');eq(f.frame,want,k+' PNG');
    eq(f.gl.map(g=>g.eye),['left','right']);assert(f.unlike>0&&f.gl.every(g=>g.lit>0&&g.mean>0));
    eq(r.prompt,words(s.step,r.state.faults[0]?.worked,old,plan.query.xrlight)||null,k);
    const [pixels]=await unpack(s,get,eye);eq(sha(pixels),f.image.rgb);
    eq(pixels.length,eye*eye*6);assert(!Object.hasOwn(px,k));px[k]=pixels;
  }
  eq([...seen].sort(),Object.keys(v.pictures).sort());
  const outward=['alert','away','regrip','twist-12','fixed','release','verify','clear','switch','next'];
  const records=outward.map(k=>{
    const r=check(k);return [k,r.game.steps,r.state.t,r.state.faults[0].worked,r.state.effects.haze,
      r.tell.tells.find(t=>t.code==='J3').colour,r.drawn,r.prompt,r.tabletWords?.camera??null];
  });
  const a=check('alert'),done=check('fixed'),first=check('verify'),settled=check('clear');
  eq([a.state.effects.haze,a.tabletWords.camera,a.tabletWords.noPicture,a.tabletWords.jobs],
    [true,4,['No picture.','The cameras see only haze.'],[{code:'J3',words:'Climate alarm (Workshop)',row:2}]]);
  eq([done.game.steps,done.state.t,done.state.effects.haze,done.state.faults[0].worked,done.prompt],
    [3571,59.5,false,5,null]);
  eq(done.tell.tells.find(t=>t.code==='J3').set,'#30d060');
  for(const r of [first,settled]){
    eq([r.tabletWords.camera,r.tabletWords.name,r.tabletWords.noPicture,r.tabletWords.jobs,r.tabletWords.lines[1]],
      [4,'Sculpture court',null,[],'Nothing broken right now.']);
    eq(r.tabletEyes.map(t=>t.worst>1),[r===first,r===first]);
  }
  eq([first.game.steps,first.drawn,settled.game.steps,check('next').tabletWords.name],[3633,6,3663,'Antiquities']);
  let fresh=null;
  if(!old){
    eq([v.redraw.step,v.redraw.clock,v.redraw.words,v.redraw.drawn],[first.game.steps,first.clock,first.tabletWords,first.drawn+1]);
    fresh=difference(px.verify,px.redraw);eq(fresh.map(x=>x.n),[0,0]);
    assert(px.verify.equals(px.redraw),'the first natural draw differs from the held refresh');
    for(const k of ['alert','verify'])assert(difference(px[k],px.clear).every(x=>x.n>0));
    if(px.next)assert(difference(px.clear,px.next).every(x=>x.n>0));
  }else eq(v.redraw,null);
  const record={mode,digest,commands:v.commands,program:v.program,packets:v.log.length,ticks:v.beats.length,
    rules:hash(v.beats),observed:hash([v.log,v.beats,v.shots]),images:shots.length,records,fresh,
    rgb:Object.fromEntries(shots.map(s=>[s.label,s.frames[0].image.rgb]))};
  return {v,px,record};
}
function sameInput(old,current){
  eq(old.commands,current.commands);eq(old.beats,current.beats);
  eq(old.first,current.first);eq(old.final,current.final);
  const changed=[];
  for(const [i,a] of old.log.entries()){
    const b=current.log[i],s=a.game.steps;
    const clean=({count,drawn,prompt,lines,inside,game:{prompt:text,...game},...r})=>({...r,game});
    eq(clean(a),clean(b),'non-text change '+i);
    eq([b.count-a.count,b.drawn-a.drawn],s>3633?[1,1]:[0,0]);
    if(s>=3376&&s<3571){
      assert(a.prompt.startsWith(original+' ')&&b.prompt.startsWith(turn+' '));
      eq(a.prompt.slice(original.length),b.prompt.slice(turn.length));
      changed.push([s,a.label]);
    }else eq([a.prompt,a.lines,a.inside],[b.prompt,b.lines,b.inside]);
  }
  eq(changed[0],[3390,'away']);eq(changed.at(-1),[3566,'twist-20']);
  return changed;
}
// The steady head does not move until after "fixed". Locate the signal
// in a view with no caption. Measure only that green footprint, not the
// whole caption rectangle. Differences are not a legibility score.
export function signalOverlap(old,current){
  const row=(a,k)=>a.v.log.find(o=>o.label===k),fixed=row(current,'fixed');
  const pose=r=>[r.head,r.rig,r.look],mask=current.px.fixed;
  eq([fixed.prompt,fixed.tell.tells.find(t=>t.code==='J3').set],[null,'#30d060']);
  const pairs=['reset-last','away','regrip','twist-12'];
  for(const k of pairs)for(const a of [old,current]){
    const r=row(a,k);eq(pose(r),pose(fixed),k+' signal projection');
    assert(r.prompt&&a.px[k]);eq(a.px[k].length,mask.length);
  }
  return [0,1].map(e=>{
    const ids=[];let x0=eye,x1=-1,y0=eye,y1=-1;
    for(let y=190;y<340;y++)for(let x=187;x<448;x++){
      const i=3*((2*y+e)*eye+x),r=mask[i],g=mask[i+1],b=mask[i+2];
      if(g<=100||g<=1.5*r||g<=1.2*b)continue;
      ids.push(i);x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
    }
    assert(ids.length>0&&x0>187&&x1<447&&y0>190&&y1<339);
    const changes={};
    for(const k of pairs){
      const p=old.px[k],q=current.px[k];
      changes[k]=ids.filter(i=>p[i]!==q[i]||p[i+1]!==q[i+1]||p[i+2]!==q[i+2]).length;
    }
    eq(changes['reset-last'],0);
    return {eye:e?'right':'left',area:ids.length,box:[x0,y0,x1,y1],changes};
  });
}
export async function evidence(...files){
  eq(files.length,modes.length);
  const by={},visits=[];
  for(const [i,file] of files.entries()){
    const r=await frames(file);eq(r.v.mode,modes[i]);
    by[r.v.mode]=r;visits.push(r.record);
  }
  const {baseline:old,default:current,swap}=by;
  const changed=sameInput(old.v,current.v);
  // The torch really changes hands. Don't pretend the two recordings
  // have the same lighting. Pair the work, not their rendered pixels.
  assert(current.v.commands!==swap.v.commands);
  eq(current.record.records,swap.record.records);
  for(const [i,x] of current.v.beats.entries()){
    const y=swap.v.beats[i];
    for(const k of ['t','step','room','jobs','events','sounds','haze','fixing'])eq(x[k],y[k],k+' '+i);
    eq(x.input.fix,y.input.fix);
  }
  const pixels={};
  for(const [k,previous] of Object.entries(old.px)){
    const pair=difference(previous,current.px[k]);pixels[k]=pair;
    if(k==='reset-last')eq(pair.map(t=>t.n),[0,0]);
    else for(const t of pair){
      assert(t.n>0,k+' did not change');
      // Verify that the controls and lower hand are unchanged, not
      // that all the text is legible on the flashing panel.
      assert(t.box[1]>0&&t.box[3]<eye/2&&t.box[0]>0&&t.box[2]<eye-1,k+' not confined above controls');
    }
  }
  const report={game:target.game,tree:target.tree,previous:previous.game,
    visits,pixels,changed,overlap:signalOverlap(old,current),draws:visits.reduce((n,r)=>n+r.images,0)};
  return {by,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {report}=await evidence(...process.argv.slice(2));
  console.log('Stereo',JSON.stringify(report));console.log('Seal',hash(report));
}
