// R813. Compare a new session with three ways of finishing a night.
// node --max-old-space-size=3900 tools/firstbell-check.mjs [left|right] [low|reach]
// The game has no dependency on this file. No saved state or forced step.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../src/xr/numbers.js';
import {hash,hz} from './lib/listener-walk.mjs';
import {units,unit} from './pendulum-tape.mjs';
import {fixtures,observe,delta,round,routes,modes} from './firstbell-run.mjs';
import {inspect,points} from './firstbell-depth.mjs';

const eq=assert.deepStrictEqual,keys=['fresh',...routes],hands=['left','right'];
const lines={fresh:'',
  escape:'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.',
  chained:'Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: the cameras drop out. The doors stayed chained.',
  nine14:'Night 1: The Lamplighter caught you at 4:17 AM, with 1 of 3 faults fixed.'};
const end={fresh:0,escape:43186,chained:43186,nine14:30931};
const gate=['1966492baddad9a92b3495d1af00f96510e47b7d9819214ef47131a7c882a0b8',
  '23a9713b498a3ec60533dedc106a76e4fe6cecbcd0b2618cb301747ff6dcd089'];
const mm=(a,b)=>round(delta(a,b)*1000);
eq([hz,units,unit,XR.dark.cut,XR.torch.finger,XR.torch.fist],[60,720,12,.3,.5,.65]);
eq(points,['report','press','f1','f2','f18','f19','f22']);

// The bare test DOM never reads style.cssText back into style.opacity.
// Compare a second cold start which reads just that declaration. No
// other field may differ, including the visibility of the dark sphere.
async function title(f,{rows,steps,record:{hand,mode}}){
  const css=await observe(f,'fresh',hand,mode,null,true);
  eq(rows[0].shade,[NaN,false,0]);
  eq(css.rows,[{...rows[0],shade:[0,false,0]},...rows.slice(1)]);
  eq(css.steps,steps);
  return css;
}
function sample(r){
  const {rows,steps,last,record:d}=r;
  const {key,mode,hand}=d,prior=end[key],low=mode==='low';
  eq([rows.length,steps.length,d.path,d.state],[26,20,...gate]);
  eq([rows[0].k,rows[0].report,rows[0].n],[prior,lines[key],low?30:1]);
  if(prior)eq([last.k,last.asked],[prior,prior]);
  else eq(last,null);
  const rest={left:[0,0],right:[.5,.65]},held=structuredClone(rest);
  const active=hand===(low?'left':'right');
  if(active)held.left[0]=1;else held.right[0]=.65;
  const between=[],errors=[];
  for(const [i,q] of rows.entries()){
    eq(q.contact,[]);
    eq(q.shown.curls,i===1?held:rest);
    eq(mm(q.shown.end,q.target),i===1&&active?91.847492:.352492);
    eq([q.shown.beam.on,q.shown.mirror],[true,hand==='left'?1:-1]);
    if(i<3){
      // Source.last, both hand records and the head must be the ones
      // actually recorded at contact/dawn, not just close to the doors.
      const pos=last?.fix[0].tip??null;
      eq([q.stored,q.fix,q.stale,q.asked],[pos,last?.fix??[null,null,null],last?.stale??null,prior]);
      errors.push(pos?round(delta(pos,q.target)):null);
    }
    if(!i)continue;
    const t=(i-1)*units/72,k=Math.floor((t+1)/unit),a=(t+1)%unit;
    const fade=Math.max(0,1-t/units/XR.dark.cut);
    eq([q.offset,q.n,q.k,q.alpha,q.asked,q.shade],
      [t,k-(i===1?0:rows[i-1].k),k,round(a/unit),prior+k,[round(fade),fade>.001,round(fade)]]);
    if(!k)continue;
    const step=steps[k-1];
    eq([q.stored,q.fix[0].tip,q.stale],[step.tip,step.tip,step.request]);
    if(q.n){
      eq(q.raw,step.input);assert(delta(q.target,q.stored)<1e-7);
    }else{
      const prev=rows[i-1],gap=mm(q.target,q.stored);
      eq(q.fix,prev.fix);eq(q.raw===prev.raw,low);
      eq(q.shown.end.every((v,j)=>v===prev.shown.end[j]),low);
      assert(low?gap===0:gap>7.95&&gap<7.96);
      between.push([q.mark,gap]);
    }
  }
  eq(between.map(a=>a[0]),['f7','f13','f19']);
  eq(rows.slice(1).filter(q=>q.n===0).map(q=>q.mark),['press','f1','f7','f13','f19']);
  return {errors,between};
}
function geometry(p){
  const {frames,rays,shapes,run:{record:{mode},rows}}=p,low=mode==='low';
  eq([shapes.length,frames.length,rays],[26,7,low?112:168]);
  for(const [i,d] of frames.entries()){
    const q=rows.find(q=>q.mark===points[i]);
    eq([d.mark,d.step,d.advance,d.shade,d.marks.length],[q.mark,q.k,q.n,q.shade,2]);
    for(const m of d.marks){
      eq(m.scan.map(s=>s.outside),[low?['bottom']:[],[],[]]);
      eq(m.count.map(n=>n>0),[!low,true,true]);
      eq(m.rays.length,low?8:12);
    }
  }
  // Motion between two draws of one body step must not be a copy
  // of the last sample. Both hands and the instance must follow it.
  const [a,b]=frames.slice(4,6);
  eq([a.step,b.step,a.advance,b.advance,a.eyes],[15,15,1,0,b.eyes]);
  eq(a.mesh.map((v,j)=>v===b.mesh[j]),[low,low,low]);
  eq(a.marks.map((m,j)=>m.feature===b.marks[j].feature),[low,low]);
}
function same(a,base,css){
  const {key}=a.run.record,n=end[key];
  eq(a.run.steps,base.run.steps);
  eq(a.run.record.signal,base.run.record.signal);
  eq(a.shapes,base.shapes);
  // Enumerate all permitted differences, rather than stripping fields
  // first. The old contact cache is allowed only until step 1.
  for(const [i,q] of css.rows.entries()){
    const expected={...q,asked:q.asked+n};
    if(i<3){
      const {fix,stale}=a.run.last;
      Object.assign(expected,{stored:fix[0].tip,fix,stale});
    }
    if(!i)Object.assign(expected,{k:n,report:lines[key]});
    eq(a.run.rows[i],expected,key+' '+q.mark);
  }
  for(const [i,d] of base.frames.entries()){
    const expected=i?d:{...d,step:n,shade:css.rows[0].shade};
    eq(a.frames[i],expected,key+' depth '+d.mark);
  }
}
export async function group(f,hand,mode,visit){
  const list=[];let css;
  for(const key of keys){
    const p=await inspect(f,key,hand,mode,visit?pair=>visit(hand,mode,key,pair):null);
    const r=p.run,v=sample(r);
    geometry(p);
    if(!list.length)css=await title(f,r);
    else same(p,list[0],css);
    console.log('Checked',hand,mode,key,p.stamp,p.rays,JSON.stringify(v));
    list.push(p);
  }
  const old=list.map(p=>p.run.last?.fix[0].tip??null);
  eq(old[1],old[2]);eq(new Set(old.map(hash)).size,3);
  const {frames,shapes,run}=list[0];
  const counts=frames.map(q=>q.marks.map(m=>m.count));
  console.log('Coverage',hand,mode,JSON.stringify(counts));
  console.log('Cold',hand,mode,hash(shapes),run.record.steps,hash(frames.map(d=>d.marks)),css.stamp);
  return list;
}
export async function matrix(onlyHand,onlyMode,visit){
  assert(!onlyHand||hands.includes(onlyHand));assert(!onlyMode||modes.includes(onlyMode));
  const f=await fixtures(),all=[];
  for(const hand of onlyHand?[onlyHand]:hands)
    for(const mode of onlyMode?[onlyMode]:modes)all.push(...await group(f,hand,mode,visit));
  const sum=fn=>all.reduce((n,p)=>n+fn(p),0);
  eq(new Set(all.map(p=>p.stamp)).size,all.length);
  const control=all[0].run;
  for(const {run:r} of all){
    eq(r.rows.slice(1).map(q=>q.state),control.rows.slice(1).map(q=>q.state));
    eq(r.steps.map(s=>s.body),control.steps.map(s=>s.body));
  }
  const totals=[all.length,sum(p=>p.shapes.length),sum(p=>p.frames.length),sum(p=>p.rays),
    sum(p=>p.run.steps.length),sum(p=>p.run.last?.k??0)];
  const stamp=hash(all.map(p=>p.stamp));
  if(!onlyHand&&!onlyMode){
    eq(totals,[16,416,112,2240,320,469212]);
    eq(stamp,'e45925c79278eb040caf4bac8eb3b83cd726c340ad38dc3faa453509e2eba680');
  }
  console.log('Firstbell',...totals,stamp);
  return all;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,mode,...extra]=process.argv.slice(2);
  eq(extra,[]);await matrix(hand,mode);
}
