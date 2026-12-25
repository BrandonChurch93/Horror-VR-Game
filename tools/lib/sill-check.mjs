// R687. The R686 recording is the control. Keep both recordings intact:
// the two new removal layers and six more samples cost pictures, not time.
// node tools/lib/sill-check.mjs [site root] [recording] [R686 directory]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules,per,map} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {wolves} from './trolley-pass-play.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {entry,witness,paired} from './diorama-check.mjs';
import {motion} from './diorama-motion.mjs';
import {schedule as original} from './diorama-live.mjs';
import {order,early,late} from './diorama-route.mjs';
import {current as prior} from './skylip-build.mjs';
import {candidate,current} from './sill-build.mjs';
import {schedule,extra} from './sill-live.mjs';
import {control,open} from './sill-run.mjs';

const eq=assert.deepStrictEqual,hide=map.hides[15];
const titleHashes={
  blocks:'f1cb40d3acffbbad5eaa401c927f6aefb08e6a1061df98dddb658fc2912d89dc',
  gloves:'04128300c07b35b279b91a26cd8c7adc9b5e6e1acef187fcc71c188326471235'
};
const without=(o,...keys)=>Object.fromEntries(Object.entries(o).filter(([k])=>!keys.includes(k)));
const remaining=v=>v.requests.filter(r=>!['index.html',v.summary.asset].includes(r.key)).map(r=>hash(r)).sort();
const motionId='a90ced29adf32859197fb34ba0cd67aafb43a6a354a0fcefa811557cbdcb4645';
export const enter='Left grip on the edge: hide in here (Inside the wolf diorama)';
export const leave='Left grip on the edge: get out';
export function placement(r){
  if(!r.board||r.phase!=='night'||r.said||r.game.tablet||r.prompt!==r.game.prompt)return null;
  const g=r.game;
  if(r.prompt===enter&&g.phase==='free'&&g.focus?.kind==='hide'&&g.focus.i===15&&!r.hide.on)return 'in';
  if(r.prompt===leave&&g.phase==='hidden'&&g.hidden===15&&r.hide.on&&r.hide.i===15&&r.board.wall==='front')return 'out';
  return null;
}
function title(v){
  const [a,b]=v.log;
  assert(Object.hasOwn(titleHashes,a.gloves));eq(hash(a),titleHashes[a.gloves]);
  eq([a.phase,b.phase,a.game.steps,b.game.steps,b.gloves],['title','title',0,0,'gloves']);
  assert(v.shots.every(s=>s.index>1));
  if(a.gloves==='gloves')eq([a.drawn,a.fit.lowest,a.fit.curls],[b.drawn,b.fit.lowest,b.fit.curls]);
  return a.gloves;
}
function compareShot(s,t,r,at,slots){
  const {frames,draw}=s;
  eq([s.index,s.clock,s.step,s.label,draw.mode,draw.step,draw.eyes.length,s.actor,s.head.length],
    [r.i,r.clock,r.game.steps,'step-'+r.game.steps,'moving',r.game.steps,2,0,2],at);
  assert(s.parts>0);
  const board=!!draw.board;
  eq([board,!!s.letters,draw.drawn,draw.prompt.join(' ')||null],[!!r.board,board,false,r.prompt],at);
  if(board){
    assert(placement(r),at+' unrelated board');
    eq([s.hands,s.edges],[2,[!!r.bar,!!r.inner]],at);
    eq(draw.calls,[['board',0],['board',1]],at);
  }else eq([s.hands,s.edges],[undefined,undefined],at);
  const names=['live','held',...board?['bare']:[],'pursuer',
    ...board?['barePursuer','bareHands','bareGrip']:[],
    ...slots.includes(s.step)?['slot','slotPursuer']:[],'again'];
  eq(frames.map(f=>f.mode),names,at);eq(frames[0].draws,r.draws,at);
  const unique=new Map();
  for(const [j,f] of frames.entries()){
    eq([f.frame,f.draws.error,f.draws.omit,f.draws.skipped,f.gl.length],[r.count+j,0,false,0,2],at);
    assert(f.draws.canvas>0);
    if(f.copy!==null){
      const x=unique.get(f.copy);assert(x&&x.copy===null,at);eq([f.gl,f.rgb],[x.gl,x.rgb],at);
    }else assert(f.png?.length===64,at);
    unique.set(f.mode,f);
  }
  for(const f of [frames[1],frames.at(-1)])eq([f.copy,f.gl,f.rgb],['live',frames[0].gl,frames[0].rgb],at);
  if(!t){eq(s.age,undefined);return;}
  // This includes the catch age, neck, head and feet matrices, the
  // projection of the skull, both view and projection matrices and all
  // tablet, light and camera observations, not just the game coordinates.
  const common=x=>without(x,'frames','draw','letters','hands','edges');
  eq(common(s),common(t),at+' pose');
  const fields=x=>board?without(x,'prompt','board'):x;
  eq(fields(draw),fields(t.draw),at+' lenses and tablet');
  eq(board,!!t.draw.board,at);
  eq(t.draw.prompt.join(' '),draw.prompt.join(' '),at);
  const previous=frames.filter(f=>!['bareHands','bareGrip'].includes(f.mode));
  eq(previous.map(f=>f.mode),t.frames.map(f=>f.mode));
  for(const [j,f] of previous.entries()){
    const old=t.frames[j];
    eq(f.draws,old.draws,at+' '+f.mode+' draw calls');
    if(!board||f.mode.startsWith('bare'))eq([f.rgb,f.gl],[old.rgb,old.gl],at+' '+f.mode+' changed world');
  }
}
export function aligned(a,b){
  const mode=a.mode,p=schedule(mode),old=original(mode),added=extra[mode]??[];
  const stats=observe(a,old,prior);
  eq([a.summary,b.summary,b.script,b.program,b.commands],[prior,current,current.js,sha(p.code),p.commands]);
  eq([p.rows,p.timeline,p.ages],[old.rows,old.timeline,old.ages]);
  const rest=v=>without(v,'summary','script','program','requests','log','shots');
  eq(rest(b),rest(a),mode+' all rules, events and endpoints');
  eq(remaining(b),remaining(a),mode+' other assets');
  eq(b.log.length,a.log.length);
  const titles=[title(a),title(b)],list=b.shots;
  eq(list.map(s=>s.step),p.marks);eq(list.length,stats.shots+added.length);
  const shots=new Map(list.map(s=>[s.index,s])),previous=new Map(a.shots.map(s=>[s.index,s]));
  eq([...shots.keys()],[...shots.keys()].sort((x,y)=>x-y));eq(shots.size,list.length);
  const found=[];
  let count=0,frames=0,delta=0,boards=0,moved=0;
  for(const [i,r] of b.log.entries()){
    const u=a.log[i],at=mode+' packet '+i,s=shots.get(i),t=previous.get(i);
    eq(r.i,i);eq(r.count,u.count+delta,at+' picture count');
    if(i===0)continue; // Both complete unsampled title records are pinned above.
    let want={...u,count:u.count+delta};
    if(s&&!t){
      found.push(s.step);
      assert(u.draws.omit&&u.draws.skipped>0&&!u.draws.canvas,at);
      want.draws={...u.draws,omit:false,skipped:0,canvas:u.draws.skipped};
    }
    const which=placement(u);
    eq(placement(r),which,at+' zone');
    if(which){
      boards++;if(hash(u.board)!==hash(r.board))moved++;
      eq([r.board.fits,r.board.wall,r.inside.length],[true,u.board.wall,2],at);
      if(which==='in')eq(without(r.board,'x','y','z','yaw'),without(u.board,'x','y','z','yaw'),at);
      want.board=r.board;want.inside=r.inside;
    }
    eq(r,want,at+' input, lighting, hunt, text, fade, hand and grip state');
    if(t)assert(s,at+' missing sample');
    if(!s)continue;
    compareShot(s,t,r,at,p.slots);count++;frames+=s.frames.length;
    delta+=s.frames.length-(t?.frames.length??1);
  }
  eq([count,found,delta],[list.length,added,frames-stats.frames-added.length]);
  return {...stats,shots:count,frames,boards,moved,titles,added,delta,calls:b.beats.length,
    events:hash(b.beats),controls:hash(b.log.map(r=>r.controls)),resources:hash(remaining(b)),
    poses:hash(list.map(s=>[s.index,s.age,s.draw.eyes,s.head,s.drawnPose]))};
}
// R685 compared the live images between routes. R687 also reads the
// text canvas, and the two observed exit rasters are not byte-identical.
// Pair the original no-text renders separately; test the actual live RGB
// (including all four redraws) below. Never modify either recording.
function unlabelled(result){
  return Object.fromEntries(order.map(k=>{
    const {v}=result[k];
    const shots=v.shots.map(s=>{
      if(!s.draw.board)return s;
      const frames=['live','held','pursuer','again'].map(mode=>{
        const target=mode==='pursuer'?'barePursuer':'bare';
        const {rgb,gl}=s.frames.find(f=>f.mode===target);
        return {mode,rgb,gl};
      });
      return {...s,frames};
    });
    return [k,{v:{...v,shots}}];
  }));
}
const rasters=['94888001d4c730a73df04f24644f061425ab7ec7f1bd64b7bee4e55fc4b6753e',
  'd4b18adaa0c299fe98b69533ca7ef1c47c9432777a9ac303683a8d0c6e897f45'];
const pigment='630dc156188c54acdd2a2d4757a97b67e6af34d30217ed7d4d689fafd8dcaf20';
const bright=(a,i)=>Math.min(a[i],a[i+1],a[i+2])>=128;
const hit=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
export function inkDifference(x,y,under){
  eq([x.length,y.length,under.length],Array(3).fill(1280*640*3));
  if(x.equals(y))return 0;
  const d=Buffer.alloc(x.length);let count=0;
  for(let i=0;i<x.length;i+=3){
    if(!hit(x,y,i))continue;
    assert(hit(x,under,i)&&hit(y,under,i),'changed a non-letter pixel');
    eq(bright(x,i),bright(y,i),'changed the bright lettering mask');
    let amount=0;
    for(let j=i;j<i+3;j++){amount+=Math.abs(x[j]-y[j]);d[j]=x[j]-y[j];}
    eq(amount,1,'magnitude of letter difference');count++;
  }
  eq(count,7);eq(sha(d),pigment,'unrecognised letter positions or channel signs');
  return count;
}
function pairedInk(result){
  const fixes=[];
  for(const mode of ['stick','lean'])for(const o of result[mode].observations){
    const k=o.s.step;
    if(mode==='lean'&&k<5250)continue;
    const a=result.still.observations.find(q=>q.s.step===k);
    eq(a.s.drawnPose,o.s.drawnPose);eq(a.s.draw.eyes,o.s.draw.eyes);
    eq([a.r.board,a.r.prompt,a.r.inside],[o.r.board,o.r.prompt,o.r.inside]);
    const seal=q=>sha(Buffer.from(q.s.letters.png.split(',')[1],'base64'));
    const same=a.b.live.equals(o.b.live);
    if(!same){
      eq(a.r.prompt,leave);eq([seal(a),seal(o)],rasters);
      fixes.push([mode,k,7]);
    }
    for(const key of ['live','held','pursuer','again']){
      if(same){assert(a.b[key].equals(o.b[key]));continue;}
      const under=key==='pursuer'?'barePursuer':'bare';
      assert(a.b[under].equals(o.b[under]));
      eq(inkDifference(a.b[key],o.b[key],a.b[under]),7);
    }
  }
  return fixes;
}
export async function audit(base,next,build,log=false){
  const {api}=await engine(),body={},both={},report={};
  for(const mode of order){
    const a=base.result[mode].v,b=next.result[mode].v,p=schedule(mode),stats=aligned(a,b);
    const received=network(b,build);
    eq(received,{requests:a.requests.length,distinct:new Set(a.requests.map(r=>r.key)).size});
    const ref=wolves(api,p),s=ref.summary,seen=mode==='seen',offset=seen?per:0,end=mode==='early'?early:late;
    eq([s.tape,s.steps,s.calls,s.t],[p.commands,p.last,b.beats.length,b.final.t]);
    const points=[[4189+offset,41+1/6,14+1/30],[4276+offset,hide.x,hide.y],
      ...seen?[]:[[end+61,hide.ex,hide.ey]]];
    const play=matchPlay(b,{...p,points},ref,t=>t>=rules.wakes[0]?['statue']:[]);
    const actual=witness(b,ref),sight=entry(b.beats,seen);
    eq([actual,sight],[witness(a,ref),entry(a.beats,seen)]);
    eq(s.uses,[[4189+offset,'free'],...seen?[]:[[end+1,'hidden']]]);
    eq(b.beats.filter(z=>z.input.leave).map(z=>z.step),seen?[]:[end+15]);
    const caught=s.result?.catchWhile??null;
    eq(caught,seen?'hidden':mode==='early'?'travel':null);
    if(caught)eq([b.interruption.t,b.interruption.result.caughtBy,b.log.at(-1).catch.steps],[seen?72:80,'statue',85]);
    body[mode]={body:s.body,sim:s.rules};
    both[mode]={v:{...b,shots:b.shots.filter(x=>!extra[mode]?.includes(x.step))}};
    report[mode]={...stats,received,actual,sight,uses:s.uses,transitions:s.changes,caught,
      orders:play.orders,errors:play.errors,clipped:play.clipped};
    if(log)console.log('Route',mode,JSON.stringify(report[mode]));
  }
  const comparison=paired(base.result,body);
  const world=paired(unlabelled(both),body);
  eq(world,paired(unlabelled(base.result),body));
  const ink=pairedInk(next.result);
  if(log)console.log('Raster',JSON.stringify(ink),hash(world));
  const joints=await motion({result:both});eq(hash(joints),motionId);
  const sum=k=>Object.values(report).reduce((n,row)=>n+row[k],0);
  const counts=['packets','calls','shots','frames','boards','moved'].map(sum);
  eq(counts.slice(0,4),[854,1696,73,496]);
  return {current,before:hash(base.store),after:hash(next.store),counts,report,
    physical:hash(joints),inputs:hash(comparison),world:hash(world),ink};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,dir,from,...more]=process.argv.slice(2);eq(more,[]);
  const a=await control(from),b=await open(dir,a),site=await candidate(root);
  try{
    const report=await audit(a,b,site,true);
    console.log('Aligned',...report.counts,report.after,hash(report));
  }finally{site.site.clean();}
}
