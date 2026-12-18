// QA 1 counterfactual, not a change in balance or a player win rate.
// The duration series changes only the final flashlight taps. A separate
// comparison omits only the press and release of E at the third panel.
// node tools/lib/sunrise-light.mjs COMPILED_GAME BASELINE PLAN REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest} from './locker-night.mjs';
import {setup,visit} from './sunrise-route.mjs';
const eq=assert.deepEqual;
export const baseline='137b5eb07b9be96683a83188baa6d636059647966b557e4158f16b8ee0dd7746';
export const winning='e8b3994fc376cd987c00767fe99391b51b8c10ac68f8a915616b7ed668f10e10';
const read=f=>JSON.parse(readFileSync(f));
export function plans(first,second){
  const a=read(first),p=read(second);
  eq([digest(a),digest(p)],[baseline,winning]);eq(a.pin,p.pin);
  eq(a.trials.map(t=>t.seed),Array.from({length:40},(_,i)=>i+2));
  const counts={lamp:0,statue:0,listener:0},repairs=[0,0,0,0];
  for(const t of a.trials){
    eq([t.stopped,t.result.reason,t.result.win],['','caught',false]);
    counts[t.result.caughtBy]++;repairs[t.result.jobsFixed]++;
  }
  eq([counts,repairs],[{lamp:11,statue:12,listener:17},[13,21,5,1]]);
  const loss=a.trials.find(t=>t.result.jobsFixed===3),win=p.trials[0];
  eq(p.cases,[[32,{wait:0,exit:'sneak',dark:true}]]);
  eq([loss.seed,p.seed,win.seed,loss.t,loss.result.caughtBy,win.result.reason,win.result.win],
    [32,32,32,577.25,'lamp','dawn',true]);
  eq(loss.jobs,win.jobs);eq(loss.order,win.order);
  eq([win.t,win.clock,win.beats,win.body,win.result.jobsFixed,win.result.faultsAtEnd],
    [719.75,'6:00 AM',2880,43186,3,[]]);
  eq(win.events,digest(p.commands));
  return {a,p,counts,repairs,loss,win};
}

function flash(tape,first,length){
  if(!length)return tape;
  const groups=new Map(structuredClone(tape));
  for(const k of [first,first+length]){
    const g=groups.get(k)??[];
    assert(!g.some(([,h])=>h==='KeyF'));
    groups.set(k,[...g,['keydown','KeyF'],['keyup','KeyF']]);
  }
  return [...groups].sort(([a],[b])=>a-b);
}
export function contrast(m,files){
  const {a,p,counts,repairs,loss,win}=files;
  eq(m.pin,p.pin);
  const {period,hz,data:{rules}}=m;
  const repeat=visit(m,p.seed,p.commands);
  eq(repeat.summary,win);eq(repeat.steps,p.steps);
  const after=visit(m,p.seed);
  eq(after.summary,loss);
  const from=p.marks.focus3-3,through=p.marks.green3;
  const at=from*period,last=(through-from)*period;
  eq([at,last],[34005,330]);
  // Putting back exactly these two taps must reproduce the original
  // caught route, including all commands up to its terminal body step.
  const lit=flash(p.commands,at,last);
  // A JS mouse delta can be negative zero. A JSON tape and a DOM
  // MouseEvent both encode that delta as zero.
  eq(JSON.parse(JSON.stringify(after.commands)),lit.filter(([k])=>k<loss.body));
  const unchanged=tuple=>tuple.filter((_,i)=>i!==7);
  const path=repeat.traces.map(unchanged);
  const rows=[];
  for(let q=0;q<=through-from;q++){
    const tape=flash(p.commands,at,q*period);
    const r=q?visit(m,p.seed,tape,null,{untilCaught:true}):repeat;
    const {summary:v,beats,lamp,traces}=r;
    eq(v.jobs,win.jobs);eq(v.order,win.order);
    // All guard positions, looks, hiding states and tablet uses to the
    // last common body step, not just the last selected photo.
    eq(traces.length,v.body);
    eq(digest(traces.map(unchanged)),digest(path.slice(0,traces.length)));
    eq(digest(beats.slice(0,from+1)),digest(repeat.beats.slice(0,from+1)));
    const span=lamp.slice(from+1).filter(o=>o.on).map(o=>o.t);
    eq(span,Array.from({length:q},(_,k)=>(from+1+k)*rules.dt));
    const detect=lamp.find(o=>o.sees),hunt=v.story.find(e=>e.type==='hunt'&&e.who==='lamp');
    let seen=null;
    if(detect){
      const i=lamp.indexOf(detect);
      // The distance calculation in night.tick runs both before and
      // after the creature's step. The previous post-step values only
      // give the entering distance if the guard hasn't moved at all.
      const still=beats[i].pose[6]==='still'&&beats[i-1].pose[6]==='still'&&
        lamp[i].guard.every((v,k)=>v===lamp[i-1].guard[k]);
      seen={t:detect.t,lit:detect.on,beforeIfStill:still?lamp[i-1].after:null,post:detect.after};
    }
    const went=lamp.find(o=>o.t===loss.t);
    assert(went||v.t<loss.t);
    const hide=v.story.find(e=>e.hide==='H12'&&e.type==='hide');
    rows.push({q,seconds:q*period/hz,off:q?(from+q)*period/hz:null,
      seen,hunt:hunt?.t??null,atCatchTime:went?.after??null,hide:hide?.t??null,
      t:v.t,clock:v.clock,win:v.result.win,reason:v.result.reason,caught:v.result.caughtBy,
      body:v.body,inputs:v.inputs,events:v.events,steps:r.steps,callbacks:v.callbacks});
    if(q===through-from)eq(v,loss);
  }
  const switches=rows.slice(1).filter((r,i)=>r.win!==rows[i].win).map(r=>[r.q-1,r.q]);
  // A different question, with NO added flashlight taps. Follow the same
  // route and wait at the panel, but withhold only its E press and release.
  // Report a catch if there is one; only an actual dawn tests the wording.
  const lastJob=win.jobs.at(-1),keys=p.finished[lastJob.code].map(k=>k*period);
  eq(p.commands.filter(([k])=>keys.includes(k)),[[keys[0],[['keydown','KeyE']]],[keys[1],[['keyup','KeyE']]]]);
  const skippedTape=p.commands.filter(([k])=>!keys.includes(k));
  const skip=visit(m,p.seed,skippedTape,null,{untilCaught:true}),r=skip.summary;
  eq(r.jobs.slice(0,2),win.jobs.slice(0,2));
  eq(r.jobs.at(-1),{...lastJob,fixedAt:-1,worked:0});
  eq(r.order,win.order);
  eq(digest(skip.traces),digest(repeat.traces.slice(0,r.body)));
  eq(digest(skip.beats.slice(0,keys[0]/period+1)),digest(repeat.beats.slice(0,keys[0]/period+1)));
  eq([r.result.win,r.result.jobsFixed,r.result.faultsAtEnd],[false,2,[lastJob.code]]);
  if(r.result.reason!=='caught'){
    eq([r.result.reason,r.t,r.clock,r.body,r.beats],['jobs left broken',win.t,win.clock,win.body,win.beats]);
    eq(skip.steps,p.steps);
    eq(skip.beats.at(-1).cues.filter(c=>c.what==='dawn'),[{what:'dawn',chain:false}]);
  }
  const skipLast={removed:keys,steps:skip.steps,summary:r};
  const result={pin:m.pin,baseline:digest(a),winning:digest(p),counts,repairs,seed:p.seed,from:at/hz,
    frequency:1/rules.dt,fixed:win.jobs.map(j=>[j.code,j.fixedAt]),rows,switches,skipLast};
  console.log('Earlier losses',counts,'by number repaired',repairs);
  for(const r of rows)console.log('F seconds',r.seconds,'off key',r.off,'seen',r.seen?.t??'-',
    'hunt',r.hunt??'-','at 577.25',r.atCatchTime,'cover',r.hide??'-',r.reason,r.caught??'',r.t);
  console.log('No E at third panel. Bodies',r.body,'time',r.t,'clock',r.clock,r.result.reason,r.result.faultsAtEnd);
  console.log('Adjacent durations with different outcomes (quarter seconds)',switches,'record',digest(result));
  return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,a,b,out,option,...more]=process.argv.slice(2);
  assert(out&&!more.length&&(!option||option==='--verify')&&dirname(resolve(out))===resolve('out/work'));
  const files=plans(a,b),m=await setup(dir);
  const result=contrast(m,files);m.pkg.site.clean();
  const data=JSON.stringify(result)+'\n';
  if(!option)writeFileSync(out,data,{flag:'wx'});
  assert(readFileSync(out,'utf8')===data,'duration series or omitted repair changed');
}
