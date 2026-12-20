// R477. One continuous trip per flashlight assignment. The default check
// accepts only deliberate stick clicks. The fault witness is a different,
// opt-in result and is restricted to the original compiled game.
// node tools/lib/stick-audit.mjs CHECKOUT PREFIX write|read OUT [--witness]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {heldReturn,inspectBuild,pins} from './comfort-release.mjs';
import {local,receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';
import {hands,limits,observe} from './stick-read.mjs';
import {walk,observations,imagePairs,wanted} from './stick-check.mjs';

const eq=assert.deepEqual;
// Five distinct responses observed on the pinned VR 261 controls.
// Never derive these acceptance criteria from the file under test.
const original={stand:true,sprint:true,active:true,lateRight:true,lateLeft:true};
// Read actual transitions, independently of the intent and view checks.
// A comparison in each pair is made relative to the last connected
// sample (or the stop in the three-step absence), not a presumed press.
export function outcomes(f){
  const low=tag=>f[tag].game.crouch,fast=tag=>f[tag].game.pace==='run';
  const stand=low('kneel-gone-first')&&!low('kneel-gone-back');
  for(const prefix of ['kneel-gone-','walk-gone-']){
    const l=k=>low(prefix+k);
    eq(l('first'),true);eq(l('held'),l('back'));
    eq([l('first')!==l('back'),l('fresh')!==l('restored')],[stand,stand],prefix+' both returns');
    assert.notEqual(l('release'),l('fresh'));
  }
  const sprint=!fast('run-gone-walk')&&fast('run-gone-back');
  const active=!fast('active-gap')&&fast('active-held');
  const lateLeft=!fast('run-late-walk')&&fast('run-late-back');
  const lateRight=!low('late-wait')&&low('late-held');
  return {stand,sprint,active,lateRight,lateLeft};
}

// Corrupt detached copies one fact at a time. Exercise not just button
// edges but the intermediate display, body motion, stereo and rule cues.
function guards(v,cfg,expected){
  const {a,meta:{light}}=v,names=[];
  const bad=(label,mutate)=>{
    const q=structuredClone(a),f=Object.fromEntries(q.frames.map(r=>[r.tag,r]));
    mutate(f,q);
    assert.throws(()=>walk(q,light,cfg,expected),assert.AssertionError,label);
    names.push(label);
  };
  bad('second night',(_,q)=>q.history.screen.push('night'));
  bad('wrong flashlight',f=>f.court.light=light==='right'?'left':'right');
  bad('beam off',f=>f.court.beam=false);
  bad('used an object',f=>f.court.wish.use=true);
  bad('missing glove shown',f=>f['active-gap'].handViews=[true,true]);
  bad('false hand loss',f=>f['kneel-pose-gap'].masked=0);
  bad('controller returned up',f=>f['kneel-gone-back'].pads.right[1]=0);
  bad('unknown reported as up',f=>f['kneel-gone-gap'].pads.right=[0,0,false,0,0]);
  bad('missing gap',f=>f['walk-gone-gap'].sources.push('right'));
  bad('pressure without press',f=>f['walk-gone-held'].pads.right[2]=false);
  bad('wrong direction',f=>f['walk-gone-undo'].pads.left[4]*=-1);
  bad('extra step',f=>f['walk-gone-gap'].game.steps++);
  bad('motion while missing',f=>f['active-gap'].game.x+=.01);
  bad('no recenter',f=>f['run-gone-center'].pads.left[4]=-1);
  bad('pressed on return up',f=>f['run-up-held'].pads.left[1]=1);
  bad('release swallowed',f=>f['run-gone-release'].pads.left[1]=1);
  bad('lost run latch',f=>f['run-plain-latched'].game.pace='walk');
  bad('no new crouch click',f=>f['kneel-plain-fresh'].pads.right[1]=0);
  bad('extra turn',f=>f['run-menu-gap'].wish.turn=.1);
  bad('tablet appeared',f=>f['late-held'].visible=3);
  bad('menu not blurred',f=>f['late-covered'].visibility.resting=false);
  bad('wrong covered click',f=>f['run-late-covered'].controllers.left[1]=0);
  bad('one eye displaced',f=>f['kneel-gone-held'].eyes[1][1]+=.003);
  bad('both eyes advanced',f=>{
    const q=f['walk-gone-back'];q.rig.x+=.01;q.head.x+=.01;
    for(const e of q.eyes)e[0]+=.01;
    q.game.shownX+=.01;
  });
  bad('wrong body height',f=>f['kneel-gone-back'].body.eye+=.01);
  bad('wrong pace',f=>f['run-gone-back'].wish.pace='still');
  bad('changed player position',f=>f['walk-menu-home'].player.z+=.01);
  bad('lost rules time',(_,q)=>q.history.rules.at(-1).t=0);
  for(const kind of ['cloth','steps']){
    bad('lost '+kind,(_,q)=>{
      const row=q.history.rules.find(r=>r.cues.some(c=>c.what===kind));
      row.cues=row.cues.filter(c=>c.what!==kind);
    });
  }
  for(const k of Object.keys(expected)){
    assert.throws(()=>walk(a,light,cfg,{...expected,[k]:!expected[k]}),assert.AssertionError,k);
    names.push('wrong '+k+' result');
  }
  eq(new Set(names).size,names.length);
  return names;
}

export function examine(v,cfg,expected){
  const {a,frames:f,meta}=v;
  const trace=walk(a,meta.light,cfg,expected),events=outcomes(f);
  eq(events,expected);
  const results=observations(f,cfg),images=imagePairs(v);
  const tags=images.flatMap(s=>s.frames.map(r=>r.tag));
  eq(tags,a.frames.filter(r=>r.raw).map(r=>r.tag));
  for(const tag of tags){
    const [l,r]=f[tag].gl;
    assert.notEqual(l.hash,r.hash,tag+' same image in both eyes');
  }
  const timing=digest(a.frames.map(q=>[q.tag,q.frame,q.k,q.game.steps,q.t,q.ruleCount,q.visibility]));
  const body=digest(a.frames.map(q=>[q.tag,q.wish.pace,q.wish.crouch,q.game.x,q.game.z,q.game.speed,
    q.game.pace,q.game.crouch,q.game.eye,q.head,q.eyes,q.body,q.player]));
  const callbacks=digest(a.history.rules);
  return {...meta,timing,body,callbacks,events,trace,results,images,reject:guards(v,cfg,expected)};
}

export async function audit(dir,prefix,witness=false){
  local(dir,prefix);
  const pkg=inspectBuild(dir),release=pins(pkg.summary.game),cfg=await limits(pkg);
  if(witness)eq(release,heldReturn,'R477 witness requires VR 261');
  const records={},visits={};
  for(const light of hands){
    const v=visits[light]=await observe(pkg,prefix,light);
    const events=outcomes(v.frames);
    console.log('VISIT',light,v.meta.session,v.meta.draws,v.meta.pairs,events);
    const expected=witness?original:wanted;
    records[light]=examine(v,cfg,expected);
  }
  const {right:r,left:l}=records;
  for(const k of ['timing','body','callbacks','events','trace','results','reject','version','card','device'])
    eq(l[k],r[k],'different with light on left: '+k);
  assert.notEqual(l.session,r.session);
  assert.notEqual(visits.right.frames['run-gone-held'].raw,visits.left.frames['run-gone-held'].raw);
  const sum=fn=>hands.reduce((s,h)=>s+fn(records[h]),0);
  const counts={sessions:hands.length,draws:sum(q=>q.draws),steps:sum(q=>q.trace.steps),
    rules:sum(q=>q.trace.ticks),pairs:sum(q=>q.pairs),requests:sum(q=>q.requests),guards:sum(q=>q.reject.length),
    reconnectToggles:sum(q=>q.trace.toggles.filter(t=>/-gone-(back|restored)$/.test(t)).length),
    reconnectRuns:sum(q=>q.trace.starts.filter(t=>['run-gone-back','active-held'].includes(t)).length),
    menuToggles:sum(q=>+q.trace.toggles.includes('late-held')),menuRuns:sum(q=>+q.trace.starts.includes('run-late-back'))};
  eq([counts.sessions,counts.draws,counts.steps,counts.rules,counts.pairs],[2,356,3318,222,18]);
  pkg.site.clean();
  const result=witness?'faults reproduced, not a pass':'only deliberate clicks on these routes';
  return {report:{release,result,cfg,counts,records},visits};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,prefix,op,out,mode,...args]=process.argv.slice(2);
  assert(!args.length&&[undefined,'--witness'].includes(mode));
  local(out);assert(['write','read'].includes(op));
  const {report}=await audit(dir,prefix,mode==='--witness');
  receipt(op,out,report,'R477 SHA-256');
  console.log('R477',report.result,JSON.stringify(report.counts));
}
