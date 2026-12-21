// R531–532. Inspect a lossless recording. A valid move and a fitted
// prompt are not a test of the pixels. Inspect each view separately.
// node tools/lib/casement-frames.mjs BASELINE DEFAULT SWAP DASH
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {eye,modes} from './casement-route.mjs';
import {original,turn,words} from './casement-replay.mjs';
import {target,previous,load} from './casement-check.mjs';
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
  const {v,plan,digest}=load(file),{mode}=v,old=v.summary.game===previous.game;
  const px={},seen=new Set(),shots=!v.redraw?v.shots:[...v.shots,v.redraw];
  const get=k=>{
    assert(!seen.has(k)&&Object.hasOwn(v.pictures,k));seen.add(k);
    const data=Buffer.from(v.pictures[k],'base64');eq(data.toString('base64'),v.pictures[k]);return data;
  };
  const check=k=>v.log[plan.labels.indexOf(k)];
  for(const s of shots){
    const {label:k,index:i}=s,held=k==='redraw',r=v.log[i];
    eq([r.i,r.label,r.game.steps,r.clock,s.frames.length],[i,held?'verify':k,s.step,s.clock,1],k);
    eq([r.clock,r.count],[v.log[2].clock+plan.k[i],i+1+Number(!old&&s.step>4968)]);
    const f=s.frames[0],want=[r.count+Number(held),s.clock,s.step,r.phase,2,r.prompt];
    eq(f.probe,want,k+' GL');eq(f.frame,want,k+' PNG');
    eq(f.gl.map(g=>g.eye),['left','right']);
    if(k==='black')eq([f.unlike,...f.gl.flatMap(g=>[g.lit,g.mean])],[0,0,0,0,0]);
    else assert(f.unlike>0&&f.gl.every(g=>g.lit>0&&g.mean>0));
    eq(r.prompt,words(s.step,r.state.faults[0]?.worked,old,plan.query.xrlight,mode==='dash')||null,k);
    const [pixels]=await unpack(s,get,eye);eq(sha(pixels),f.image.rgb);
    eq(pixels.length,eye*eye*6);assert(!Object.hasOwn(px,k));px[k]=pixels;
    if(k==='black')assert(pixels.every(b=>b===0));
  }
  eq([...seen].sort(),Object.keys(v.pictures).sort());
  const dash=mode==='dash',outward=dash?plan.photos:
    ['alert','reach','pull-12','release','up','level','hold','regrip','twist-6','fixed','off','verify','clear'];
  const records=outward.map(k=>{
    const r=check(k);return [k,r.game.steps,r.state.t,r.state.faults[0].worked,r.state.effects.mask,
      r.tell.tells.find(t=>t.code==='J8').colour,r.drawn,r.prompt,r.tabletWords?.camera??null];
  });
  const a=check('alert');
  eq([a.state.effects.mask,a.tabletWords.camera,a.tabletWords.noPicture,a.tabletWords.jobs],
    [true,6,null,[{code:'J8',words:'Window (Paintings)',row:2}]]);
  let fresh=null;
  if(dash){
    eq(v.redraw,null);
    const at=k=>check(k).phase;
    eq([at('caught'),at('face'),at('black'),at('title')],['caught','caught','caught','title']);
    for(const k of ['caught','rush','face','black','title']){
      const r=check(k);eq([r.state.t,r.game.steps,r.state.faults[0].worked],[64.25,3856,0]);
    }
    for(const k of ['face','title'])assert(difference(px[k],px.black).every(x=>x.n>0));
  }else{
    const done=check('fixed'),first=check('verify'),settled=check('clear');
    eq([done.game.steps,done.state.t,done.state.effects.mask,done.state.faults[0].worked,done.prompt],
      [4906,81.75,false,3,null]);
    eq(done.tell.tells.find(t=>t.code==='J8').set,'#30d060');
    for(const r of [first,settled]){
      eq([r.tabletWords.camera,r.tabletWords.name,r.tabletWords.noPicture,r.tabletWords.jobs,r.tabletWords.lines[1]],
        [6,'Paintings',null,[],'Nothing broken right now.']);
      eq(r.tabletEyes.map(t=>t.worst>1),[r===first,r===first]);
    }
    eq([first.game.steps,first.drawn,settled.game.steps],[4968,8,4998]);
    if(old)eq(v.redraw,null);
    else{
      eq([v.redraw.step,v.redraw.clock,v.redraw.words,v.redraw.drawn],[first.game.steps,first.clock,first.tabletWords,first.drawn+1]);
      fresh=difference(px.verify,px.redraw);eq(fresh.map(x=>x.n),[0,0]);
      assert(px.verify.equals(px.redraw),'the first natural draw differs from the held refresh');
      for(const k of ['off','verify'])assert(difference(px[k],px.clear).every(x=>x.n>0));
    }
  }
  const record={mode,game:v.summary.game,digest,commands:v.commands,program:v.program,packets:v.log.length,ticks:v.beats.length,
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
    eq([b.count-a.count,b.drawn-a.drawn],s>4968?[1,1]:[0,0]);
    if(s>=4756&&s<4906){
      assert(a.prompt.startsWith(original+' ')&&b.prompt.startsWith(turn+' '));
      eq(a.prompt.slice(original.length),b.prompt.slice(turn.length));
      changed.push([s,a.label]);
    }else eq([a.prompt,a.lines,a.inside],[b.prompt,b.lines,b.inside]);
  }
  eq(changed[0],[4756,'release']);eq(changed.at(-1),[4901,'twist-11']);
  eq(changed.length,20);return changed;
}

// Read each eye, not just the right-hand game's text. The layout boxes
// can be outside the eye even when the printed letters stay on screen.
export async function evidence(...files){
  eq(files.length,modes.length);
  const by={},visits=[];
  for(const [i,file] of files.entries()){
    const r=await frames(file);eq(r.v.mode,modes[i]);
    by[r.v.mode]=r;visits.push(r.record);
  }
  const {baseline:old,default:current,swap,dash}=by;
  const changed=sameInput(old.v,current.v);
  assert(current.v.commands!==swap.v.commands);
  eq(current.record.records,swap.record.records);
  for(const [i,x] of current.v.beats.entries()){
    const y=swap.v.beats[i];
    for(const k of ['t','step','room','jobs','events','sounds','mask','fixing'])eq(x[k],y[k],k+' '+i);
    eq(x.input.fix,y.input.fix);
  }
  // The sprint and the walk have the same alert and the same steps
  // through the turn. Do not equate the steps after the click.
  const split=dash.v.log.findIndex(r=>r.label==='click');
  assert(split>4);eq(dash.v.log.slice(0,split),current.v.log.slice(0,split));
  eq(dash.record.rgb.alert,current.record.rgb.alert);
  const pixels={};
  for(const [k,previous] of Object.entries(old.px)){
    const pair=difference(previous,current.px[k]);pixels[k]=pair;
    if(k==='pull-24')eq(pair.map(t=>t.n),[0,0]);
    else for(const t of pair){
      assert(t.n>0,k+' did not change');
      assert(t.box[1]>eye/2&&t.box[2]<eye/2,k+' changes outside lower left');
    }
  }
  const report={game:target.game,tree:target.tree,previous:previous.game,
    visits,pixels,changed,split,draws:visits.reduce((n,r)=>n+r.images,0)};
  return {by,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {report}=await evidence(...process.argv.slice(2));
  console.log('Stereo',JSON.stringify(report));console.log('Seal',hash(report));
}
