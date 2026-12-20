// R477: compare the *same* controller samples, not just the end of a
// round trip. Only the old package is ever opened as a fault witness.
// node tools/lib/stick-pair.mjs OLD PREFIX REPORT NEW PREFIX REPORT write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {heldReturn,stickReturn,inspectBuild} from './comfort-release.mjs';
import {digest,sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {changes} from './held-read.mjs';
import {hands,near} from './stick-read.mjs';
import {audit} from './stick-audit.mjs';

const eq=assert.deepEqual;
const pick=(o,keys)=>keys.map(k=>o[k]);
const setup=['hand','device','size','version','query','card','title','entry','actions','errors'];
const shared=['tag','frame','k','views','nightSteps','reads','phase','screen','night','seed','t',
  'sources','visibility','masked','pads','controllers','light','boards','settingsWrites',
  'ruleCount','beam','handViews','visible'];
const controls=['turn','flashlight','grab','use','tablet','hands'];
const fixed=['phase','steps','yaw','pitch','torch','tablet','cam','holding','hidden'];
const sample=f=>[...pick(f,shared),pick(f.wish,controls),pick(f.game,fixed)];
const cues=v=>v.a.history.rules.map(r=>[r.step,r.cues.map(c=>c.what==='cloth'?c.why:c.pace)]);

// The rules sample the fastest movement since their previous callback.
// In particular, a few pre-loss steps of sprint can still count at 1575.
function sound(a,b){
  const old=cues(a),now=cues(b);
  eq(old.map(q=>q[0]),now.map(q=>q[0]));
  const delta=old.flatMap(([step,before],i)=>{
    const after=now[i][1];
    return before.join()===after.join()?[]:[{step,before,after}];
  });
  const at=(step,was,next)=>{
    const row=q=>q.find(r=>r[0]===step)[1];
    eq([row(old),row(now)],[was,next],'requested cues at step '+step);
  };
  at(210,[],[]);at(390,['stand'],[]);at(405,['crouch'],['stand']);
  at(450,['sneak'],['sneak']);at(750,['stand','walk'],['sneak']);
  at(870,['walk'],['walk']);at(1365,['run'],['walk']);at(1395,['run'],['run']);
  at(1485,['run'],['walk']);at(1575,['run'],['run']);at(1590,['run'],['walk']);
  at(1635,['crouch','walk'],['walk']);at(1650,['stand'],['crouch']);
  return delta;
}

function match(a,b){
  eq(pick(a.a,setup),pick(b.a,setup),'recording setup');
  eq(a.a.history.screen,b.a.history.screen);
  const input=a.a.frames.map(sample);
  eq(input,b.a.frames.map(sample),'controller, display, clock or unrelated action changed');
  const changed={},same=[],prompts=[],bodyChanges=[],paceChanges=[],first=[];
  let compared=0;
  for(const [i,x] of a.a.frames.entries()){
    const y=b.a.frames[i],{tag}=x;
    const stance=x.game.crouch!==y.game.crouch,pace=x.game.pace!==y.game.pace;
    if(stance)bodyChanges.push(tag);
    if(pace)paceChanges.push(tag);
    if(!first.length&&(stance||pace))first.push(tag,x.game.steps,x.head.y,y.head.y);
    if(x.game.prompt!==y.game.prompt)prompts.push([tag,x.game.prompt,y.game.prompt]);
    if(/^(kneel|walk|run)-(plain|up|pose|menu)-/.test(tag)){
      eq([stance,pace],[false,false],tag+' unaffected actions');
      for(const k of ['x','z','speed'])near(x.game[k],y.game[k],tag+' feet '+k);
      for(const k of ['x','y','z'])near(x.head[k],y.head[k],tag+' head '+k);
      compared++;
    }
    eq(!!x.raw,!!y.raw,tag+' exposure');
    if(!x.raw)continue;
    const before=a.rgb(tag),trial=b.rgb(tag);
    const affected=/^(kneel|walk)-gone-(held|fresh)$|^run-(gone|late)-held$|^active-held$|^late-(held|fresh)$/.test(tag);
    const equal=before.equals(trial);
    eq(equal,x.raw===y.raw,tag+' recorded pixels');
    if(!affected){
      eq(x.gl,y.gl,tag+' control eyes');assert(equal,tag+' control RGB');same.push(tag);
    }else{
      const diff=changes(before,trial);
      assert(diff.every(e=>e.pixels>0),tag+' two changed eyes');changed[tag]=diff;
    }
  }
  eq(first.slice(0,2),['kneel-gone-back',381]);
  near(first[2],1,'before view at first changed step');near(first[3],1,'trial view at first changed step');
  eq(prompts.map(p=>p[0]),['active-held']);
  assert(prompts[0][1].includes('The crate the bronze came in'));eq(prompts[0][2],'');
  return {sessions:[a.meta.session,b.meta.session],samples:digest(input),frames:input.length,
    controls:compared,first,bodyChanges,paceChanges,prompts,cues:sound(a,b),same,changed};
}

export async function pair(before,prefix,baseReceipt,trial,next,trialReceipt){
  local(before,prefix,baseReceipt,trial,next,trialReceipt);
  const companions=[before,trial].map(dir=>{
    const pkg=inspectBuild(dir);pkg.site.clean();
    return pkg.list.filter(([f])=>f!=='index.html'&&f!==pkg.site.asset);
  });
  eq(companions[0],companions[1]);eq(companions[0].length,128);
  const old=await audit(before,prefix,true);
  const current=await audit(trial,next);
  eq([old.report.release,current.report.release],[heldReturn,stickReturn]);
  eq(old.report.cfg,current.report.cfg);
  receipt('read',baseReceipt,old.report,'R477 original SHA-256');
  receipt('read',trialReceipt,current.report,'R477 trial SHA-256');
  const events=['reconnectToggles','reconnectRuns','menuToggles','menuRuns'];
  eq(pick(old.report.counts,events),[8,4,2,2]);
  eq(pick(current.report.counts,events),[0,0,0,0]);
  const pairs={};
  for(const hand of hands){
    const x=old.report.records[hand],y=current.report.records[hand];
    eq(x.timing,y.timing);
    for(const k of ['lost','presses','visits'])eq(x.trace[k],y.trace[k],hand+' '+k);
    const {kneel,walk,run,active,late}=y.results;
    for(const test of [kneel,walk,run])for(const key of ['eyes','low','pace','speed','actual','drawn'])
      eq(test.gone[key],test.plain[key],hand+' corrected held return '+key);
    eq([walk.gone.actual[0],run.gone.actual[0],run.gone.actual[1],run.late.actual[0]],[.25,.5,1,.5]);
    eq(active,{speed:[4,0,2],metres:.5});eq(late,[1.62,1.62,1]);
    const p=pairs[hand]=match(old.visits[hand],current.visits[hand]);
    console.log('PAIR',hand,p.frames,'controls',p.controls,'unchanged',p.same,'changed',Object.keys(p.changed));
  }
  for(const k of ['controls','bodyChanges','paceChanges','cues','first'])eq(pairs.left[k],pairs.right[k],k);
  const rows=Object.values(pairs),sum=f=>rows.reduce((n,r)=>n+f(r),0);
  eq(new Set(rows.flatMap(r=>r.sessions)).size,4);
  const totals={frames:sum(r=>r.frames),controls:sum(r=>r.controls),
    same:sum(r=>r.same.length),changed:sum(r=>Object.keys(r.changed).length)};
  eq(totals,{frames:356,controls:224,same:8,changed:10});
  const report={games:[heldReturn.game,stickReturn.game],companions:digest(companions[0]),
    reports:[baseReceipt,trialReceipt].map(f=>sha(read(f))),totals,pairs};
  return {report,old,current};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,8);
  const [op,out]=args.splice(6);local(out);
  const {report}=await pair(...args);
  receipt(op,out,report,'R477 comparison SHA-256');
  console.log('Different requested cues per route',JSON.stringify(report.pairs.right.cues));
  console.log('R477 paired totals',JSON.stringify(report.totals));
}
