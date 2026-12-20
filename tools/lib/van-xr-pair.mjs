// R493. Compare the recorded controller paths, not events inferred from
// a screenshot. The earlier module tests are only a cross-check.
// node tools/lib/van-xr-pair.mjs GAME SPRINT WALK [PAIR_LOG]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {inspect} from './van-xr-read.mjs';
import {names,original,schedule} from './van-xr-route.mjs';
import {engine} from './dock-throw-replay.mjs';
import {visit} from './dock-diversion.mjs';
import {sha,hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
const fmt=value=>+value.toFixed(6);
const equal=(a,b)=>hash(a)===hash(b);
const gap=({guard,at})=>fmt(Math.hypot(...guard.map((q,i)=>q-at[i])));
// The archived module trace and the compiled game compute their own
// rule inputs. Never overwrite a false exact comparison. The module
// replay already uses 2e-6 for pose vectors (dock-throw-replay);
// here the only non-exact fields allowed are the three beam direction
// components and the throw's horizontal position. Measure both vector
// norms independently. Timing, actions, item ID and other positions
// have no tolerance. Compare the entire chase witness separately.
export function residuals(moduleInputs,compiled){
  const limit=.000002;
  const fields={},norms={direction:0,throwMetres:0};
  const a=JSON.parse(JSON.stringify(moduleInputs));
  eq(a.length,compiled.length);
  let different=0;
  const delta=(key,u,v,tick)=>{
    assert(Number.isFinite(u)&&Number.isFinite(v),key);
    const d=Math.abs(u-v);
    if(d){
      const f=fields[key]??={count:0,max:0};
      f.count++;
      if(d>f.max)Object.assign(f,{max:d,tick,module:u,browser:v});
    }
    return d;
  };
  for(const [i,x] of a.entries()){
    const y=compiled[i];
    const plain=({fx,fy,fup,throws,...r})=>r;
    eq(plain(x),plain(y),'rule input '+i);
    eq(Object.keys(x),Object.keys(y));
    if(!equal(x,y))different++;
    // Before the first tracked beam, body.js sends the planar view
    // direction. Neither trace has fup, fh or ftall on that update.
    // Key lists above must match; never convert a missing axis to zero.
    const axes=['fx','fy'];
    if(Object.hasOwn(x,'fup'))axes.push('fup');
    else eq([i,Object.hasOwn(x,'fh'),Object.hasOwn(x,'ftall')],[0,false,false]);
    const dir=Math.hypot(...axes.map(k=>delta(k,x[k],y[k],i)));
    assert(dir<limit,'beam direction '+i);norms.direction=Math.max(norms.direction,dir);
    eq(x.throws.length,y.throws.length);
    for(const [j,q] of x.throws.entries()){
      const p=y.throws[j];
      const rest=({x,y,...r})=>r;
      eq(rest(q),rest(p));eq(Object.keys(q),Object.keys(p));
      const dist=Math.hypot(...['x','y'].map(k=>delta('throws.'+k,q[k],p[k],i)));
      assert(dist<limit,'landing '+i);norms.throwMetres=Math.max(norms.throwMetres,dist);
    }
  }
  const same=equal(a,compiled);
  eq([same,!different],[!Object.keys(fields).length,!Object.keys(fields).length]);
  return {ticks:a.length,exact:same,different,limit,fields,norms,module:hash(a),browser:hash(compiled)};
}

export function crossCheck(lab,record,plan){
  const {v,report,summary}=record;
  eq(plan.name,v.mode);
  const {release:r}=plan,q=visit(lab,true,36*hz,plan.walk);
  // Before measuring any deltas, prove the replay IS the archived one.
  eq([q.rows,hash(q.inputs),hash(q.beats),hash(q.track),q.reach.step,q.end[1],q.outcome],
     [r.tape,r.inputs,r.rules,r.track,r.hand,r.stop,r.outcome]);
  const d=residuals(q.inputs,v.beats.map(b=>b.input));
  const witnesses=v.beats.filter(b=>b.step>=q.due-per).map(b=>b.witness);
  eq(witnesses,JSON.parse(JSON.stringify(q.beats)),'different Listener trace');
  eq([d.module,d.browser,hash(witnesses),v.tape],[r.inputs,report.path.signature.inputs,r.rules,r.tape]);
  eq(summary.proof.prior,{agrees:d.exact,checks:{inputs:d.exact,listener:true,hand:true,end:true,result:true}});
  return {mode:v.mode,...d,exactWitnesses:witnesses.length,from:witnesses[0].t,through:witnesses.at(-1).t};
}
const compact=p=>({
  label:p.label,t:p.t,phase:p.phase,body:p.body,who:p.actor,cut:p.cut,
  black:p.black,words:p.words,step:p.step,catchStep:p.catchStep,drawn:p.drawn,
  changed:p.eyes?.map(e=>e.changed),strong:p.eyes?.map(e=>e.strong),
  head:p.eyes?.map(e=>e.projected),within:p.eyes?.map(e=>e.inside),
  cells:p.eyes?.map(e=>e.grid.changed),delta:p.eyes?.map(e=>e.grid.meanDifference),
  clears:p.eyes?.map(e=>e.grid.clears)
});
function points(beats,get){
 const out=[];
 for(const b of beats){
   const x=get(b),last=out.at(-1);
   if(!last||!equal(x,last.value))out.push({t:b.witness.t,step:b.step,value:x});
 }
 return out;
}
function firstDifferent(a,b,get){
 for(let i=0;i<Math.min(a.length,b.length);i++)if(!equal(get(a[i]),get(b[i])))return i;
 return a.length===b.length?null:Math.min(a.length,b.length);
}

function ranges(chase){
 const rows=chase.filter(b=>b.witness.hidden===1);
 if(!rows.length)return null;
 const at=b=>{
   const q=b.witness;
   return {t:q.t,mode:q.mode,metres:gap(q),graph:q.dist,heard:q.heard,rememberedHide:q.hide};
 };
 const closest=rows.reduce((a,b)=>gap(a.witness)<=gap(b.witness)?a:b);
 const search=rows.find(q=>q.witness.mode==='search');
 const exit=search&&rows.find(q=>q.step>search.step&&q.witness.mode!=='search');
 const asking=rows.filter(b=>b.witness.sound.some(s=>s.byPlayer&&s.hide===1));
 return {first:at(rows[0]),last:at(rows.at(-1)),closest:at(closest),
   search:search?at(search):null,after:exit?at(exit):null,
   count:rows.length,recognized:rows.filter(b=>b.witness.hide===1).length,
   searchSteps:rows.filter(b=>b.witness.mode==='search').length,
   entries:asking.map(b=>({at:at(b),sounds:b.witness.sound.filter(s=>s.byPlayer&&s.hide===1)}))};
}

// The type can fit its board even while a corner of that board is outside
// one eye. Measure the reach as well as the last open hand and the grip.
// The game reports rounded corner bounds. A boundary rounded to 0 or 1
// is not enough to override the original, full-precision "whole" flag.
export function reachRead(v,route){
 const rows=[];
 for(const [i,t] of route.timeline.entries()){
  if(!['reach','take','let go'].includes(t.label))continue;
  const r=v.log[i];
  eq([r.i,r.game.steps,r.cur?.code,r.cur?.mode,r.board?.fits,r.inside?.length],
    [i,t.k,'H2','in',true,2]);
  assert(r.lines.join(' ').includes('Under the delivery van'));
  const sides=r.inside.map(({ahead,across,down,whole})=>{
    eq([ahead,typeof whole],[true,'boolean']);
    for(const pair of [across,down]){
      assert(pair.length===2&&pair.every(Number.isFinite)&&pair[0]<=pair[1]);
    }
    const [l,t,r,b]=[across[0],down[0],1-across[1],1-down[1]];
    const margin=Math.min(l,t,r,b);
    if(margin!==0)eq(whole,margin>0);
    return {whole,left:l,margin:fmt(margin)};
  });
  rows.push({step:t.k,label:t.label,close:r.near,sampled:v.shots.some(s=>s.index===i),sides});
 }
 eq(rows.map(q=>q.label),[...Array(12).fill('reach'),'take','let go']);
 return {samples:rows.length,firstClose:rows.find(q=>q.close)?.step??null,
  outside:rows.filter(q=>q.sides.some(s=>!s.whole)),lastReach:rows.at(-3),atGrip:rows.at(-2)};
}

export function detail(v,z){
 const {log,beats}=v;
 eq([z.mode,z.record.length,z.timing.shots],[v.mode,64,v.shots.length]);
 const route=schedule(v.mode);
 const landed=z.path.landings.filter(x=>x[2].thing==='N3');
 eq(landed.length,1);
 const [[at,t,noise]]=landed;
 eq([at,t,noise.kind],[t*hz,t,'shatter']);
 const j=beats.find(b=>b.step===at);
 eq([j.witness.t,j.witness.air,j.witness.mode,j.broken],[t,false,'hunt',true]);
 const throwEvent=j.witness.sound.find(e=>e.what==='thrown');
 assert(throwEvent&&!throwEvent.byPlayer&&throwEvent.loud);
 eq(j.witness.last,throwEvent.node);
 const chase=beats.filter(b=>b.step>=at);
 const modes=points(chase,b=>b.witness.mode);
 const states=points(chase,b=>b.witness.hidden);
 const heard=chase.filter(b=>b.witness.heard===b.witness.t).map(b=>({
    step:b.step,t:b.witness.t,hide:b.witness.hide,
    player:b.witness.sound.filter(s=>s.byPlayer).map(s=>s.what??'entry')
 }));
 const steps={};
 for(const [i,x] of route.timeline.slice(0,z.timing.packets).entries()){
   if(['run','walk','sneak'].includes(x.label))steps[x.label]=(steps[x.label]??0)+log[i].controls.n;
 }
 const take=log.find(r=>r.game.steps===z.path.hand&&r.i!==null);
 const action=beats.filter(b=>b.input.hide===1);
 eq(action.length,1);assert(take&&take.pulses===1&&take.controls.left.buttons[1]===1);
 const enter=action[0].witness;
 assert(take.game.steps<=action[0].step&&action[0].step-take.game.steps<per);
 const offer=log[take.i-1];
 eq([offer.cur?.code,offer.pulses,offer.controls.left.buttons[1]],['H2',0,0]);
 eq([offer.board?.fits,offer.inside?.map(e=>e.whole),offer.lines],[true,[true,true],take.lines]);
 assert(take.lines.join(' ').includes('Under the delivery van'));
 eq(log.filter((r,i)=>i>0&&r.pulses>log[i-1].pulses).map(r=>r.i),[take.i]);
 const stopped=!!z.timing.interrupted;
 const last=beats.at(-1).witness;
 const atCatch=stopped?{
   t:last.t,by:z.timing.interrupted.by,when:beats.at(-1).caught,
   heard:last.heard,age:fmt(last.t-last.heard),within:last.t-last.heard<=rules.listener.memory,
   heardHide:last.hide,metres:gap(last),firstShown:z.timing.interrupted.firstShown,
   black:z.photos.filter(p=>p.phase==='caught'&&p.black).map(p=>p.catchStep),
   title:z.photos.filter(p=>p.phase==='title').map(p=>p.label),report:z.timing.interrupted.report
 }:null;
 const delta=[0,1].map(i=>enter.guard[i]-j.witness.guard[i]);
 const eyes=z.photos.map(compact);
 const inside=eyes.filter(p=>p.phase==='night'&&p.body==='hidden');
 const search=inside.filter(p=>p.who==='search');
 const shown=eyes.filter(p=>p.changed);
 const view=p=>({t:p.t,counts:p.changed,clears:p.clears});
 const first=shown.find(p=>p.changed.every(x=>x>0));
 const firstClear=shown.find(p=>p.clears.every(Boolean));
 const count=rows=>({views:rows.length,both:rows.filter(q=>q.changed.every(x=>x>0)).length,
   either:rows.filter(q=>q.changed.some(x=>x>0)).length,
   contrast:rows.filter(q=>q.clears.every(Boolean)).length,
   head:rows.filter(q=>q.within.every(x=>x>0)).length});
 const before=shown.filter(p=>p.phase==='night'&&p.body!=='hidden');
 const during=shown.filter(p=>p.phase==='caught');
 return {
   mode:z.mode,tape:v.tape,record:z.record,observations:z.observations,
   landed:{at,t,what:noise.kind,node:throwEvent.node,byPlayer:throwEvent.byPlayer,playerKnown:j.witness.player},
   steps,distanceToEntry:fmt(Math.hypot(...delta)),start:j.witness.guard,atEntry:enter.guard,
   grip:{packet:take.i,step:take.game.steps,words:take.lines,rule:enter.t,hide:action[0].input.hide,
     offer:{step:offer.game.steps,words:offer.lines,fits:offer.board?.fits,inside:offer.inside?.map(e=>e.whole)}},
   reach:reachRead(v,route),modes,states,heard,hides:z.path.hides,cover:ranges(chase),atCatch,end:{t:last.t,phase:v.final.phase},
   proof:{network:z.network,timing:z.timing,signatures:z.path.signature,prior:z.compared},
   readout:{shots:eyes.length,compared:shown.length,approach:count(before),cover:count(inside),catch:count(during),firstBoth:first?.label??null,
      firstBothClear:firstClear?.label??null,inside:inside.map(view),search:search.map(view)},
   eyes
 };
}

export async function load(game,dir,mode,file){
 const report=await inspect(game,dir,mode,file);
 const archive=read(join(dir,'visit.json.gz'));eq(sha(archive),report.record);
 const v=JSON.parse(gunzipSync(archive));
 return {report,v,summary:detail(v,report)};
}

export function together(a,b){
 eq([a.mode,b.mode],names);
 for(const key of ['summary','script','version','card','iwer','eye','query','device','before','first'])eq(a[key],b[key],key);
 const packets=firstDifferent(a.log,b.log,q=>q.controls);
 assert(packets>0&&packets<Math.min(a.log.length,b.log.length));
 const last=a.log[packets-1].game.steps;
 const beats=a.beats.filter(q=>q.step<last).length;
 eq([packets,last],[219,3375]);
 const branch=[a,b].map(r=>r.log[packets]);
 const before=r=>r.log.slice(0,packets);
 for(const key of ['phase','game','prompt','t','rule','jar','player','actors','head','torch','reports','raw','gloves','rig']){
   const keep=r=>before(r).map(row=>row[key]);
   eq(hash(keep(a)),hash(keep(b)),key);
 }
 eq(hash(a.beats.slice(0,beats)),hash(b.beats.slice(0,beats)));
 const prefix=v=>v.shots.filter(s=>s.index<packets);
 const shots=prefix(a).map((s,i)=>{
   const t=prefix(b)[i];eq([s.label,s.index],[t.label,t.index]);eq(s.frames.length,t.frames.length);
   return {label:s.label,same:s.frames.map((p,k)=>p.image.rgb===t.frames[k].image.rgb)};
 });
 eq(prefix(b).length,shots.length);eq(shots.length,4);
 assert(!!a.interruption!==!!b.interruption);
 return {packets,last,beats,commonInputs:hash(before(a).map(r=>r.controls)),commonBeats:hash(a.beats.slice(0,beats)),
   next:branch.map(q=>({steps:q.controls.n,axes:q.controls.left.axes,click:q.controls.left.buttons[3]})),
   firstDifferentRule:firstDifferent(a.beats,b.beats,q=>q.input),
   firstDifferentListener:firstDifferent(a.beats,b.beats,q=>[q.witness.mode,q.witness.node,q.witness.at]),
   shots,sameRGB:shots.every(q=>q.same.every(Boolean))};
}

export async function pair(game,sprint,walk,file){
 assert(realpathSync(sprint)!==realpathSync(walk));
 const a=await load(game,sprint,names[0],file),b=await load(game,walk,names[1],file);
 const split=together(a.v,b.v);
 const r=a.summary,s=b.summary;
 eq(r.landed,s.landed);eq(r.start,s.start);
 let comparison=null;
 if(file){
   const plans=original(file),lab=await engine();
   comparison=[a,b].map((v,i)=>crossCheck(lab,v,plans[i]));
 }
 const finalGap=Math.hypot(...r.atEntry.map((v,i)=>v-s.atEntry[i]));
 const result={game:a.v.summary.game,card:a.v.card,version:a.v.version,split,hz,per,
   entrySeparation:fmt(finalGap),gripGap:s.grip.step-r.grip.step,
   ruleGap:fmt(s.grip.rule-r.grip.rule),visits:[r,s],comparison,
   scope:'Two recorded controller lists in emulation. RGB comparisons use the unmodified stereo views. Not physical Quest timing or unaided recognition.'};
 return {a,b,result};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [game,sprint,walk,file,...extra]=process.argv.slice(2);eq(extra,[]);assert(game&&sprint&&walk);
 const {result}=await pair(game,sprint,walk,file);
 console.log(JSON.stringify(result));
 // The strict comparison in van-xr-read keeps its nonzero status on
 // any mismatch. This separate diagnostic reports exact:false and the
 // measured residuals, or throws on any unexplained discrepancy.
}
