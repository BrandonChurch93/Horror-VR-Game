// R545. Did a hand-operated escape work after real detections? Check
// every rules input, stick packet, released grip, hold and fresh press.
// node tools/lib/storage-paced-check.mjs NEW.json TURN_REPORT TURN_DIR EASE_DIR
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,statfsSync,realpathSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {prepare,game,tree} from './storage-cover-plan.mjs';
import {open,measure,refuge} from './storage-cover-check.mjs';
import {replay} from './storage-cover-rules.mjs';
import {depart,walk,ease,watch,marks,masks,peeks,stops} from './storage-paced-input.mjs';
import {digest,sha} from './locker-night.mjs';

const eq=assert.deepEqual;
function prefix(v){
  const finish=(a,tag)=>{const i=a.findIndex(x=>x.tag===tag);assert(i>0);return a.slice(0,i+1);};
  const packets=finish(v.history.packets,'arc-22'),actions=finish(v.actions,'arc-22');
  const until=packets.at(-1).clock;
  eq([until,packets.at(-1).job.fixedAt,packets.at(-1).job.worked],[7549,125.75,6]);
  const rules=v.history.rules.filter(q=>q.step<until),first=v.shots[0];eq(first.label,'half');
  const {summary,card,browser,query,plan,driver,flat,entry,wheel}=v;
  return {until,packets:packets.length,actions:actions.length,rules:rules.length,
    sha:digest({summary,card,browser,query,plan,driver,flat,entry,wheel,packets,actions,rules,first})};
}
function comparePaces(v,input){
  const h=v.history,tag=t=>h.packets.find(p=>p.tag===t),p=v.plan;
  const release=tag('green'),edge=tag('at-edge'),reach=tag('squeeze');
  eq([release.n,release.clock,release.raw.left.buttons[1]],[p.period,7564,0]);
  eq(tag('east').clock,depart);
  eq(tag('leg-0-'+ease).game.pace,'walk');
  eq(tag('leg-0-'+(ease+1)).game.pace,'sneak');
  const frames=h.packets.filter(q=>q.clock>depart&&q.clock<=stops.at(-1));
  const right=frames.filter(q=>q.raw.head[4]!==0);
  assert(right.length>1);
  eq([frames[0].clock,frames.at(-1).clock],[depart+1,stops.at(-1)]);
  const motion=frames.reduce((a,q)=>{a[q.game.pace]+=q.n;return a;},{walk:0,sneak:0});
  eq(motion,{walk,sneak:stops.at(-1)-ease});
  const align=h.packets.filter(q=>q.tag==='align'&&q.clock>tag('offer').clock&&q.clock<edge.clock);
  const handSteps=align.reduce((n,q)=>n+q.n,0);
  eq([edge.clock-tag('offer').clock,reach.clock-edge.clock],[handSteps+1,1]);
  const after=h.rules.filter(r=>r.step>=depart),moving=after.filter(r=>r.step<stops.at(-1));
  assert(after.length&&after.every(q=>!q.end&&!q.sees&&q.actor==='listener'&&q.awake[0]==='listener'));
  const heard=after.filter(r=>r.heard===r.t),last=heard.at(-1);
  eq(heard.map(r=>[r.input.pace,r.mode]),[['walk','hunt'],['walk','hunt']]);
  eq(heard.map(r=>r.t),input.signals.heard);
  eq(input.signals.changes,[[127.25,'hunt'],[133,'search'],[143,'patrol']]);
  eq(heard.map(r=>r.step),[7770,7785]);
  // The first slower body step does not retroactively silence a walk
  // impulse already queued by the body for the next rules tick.
  const nearest=rows=>{
    assert(rows.length);
    const best=k=>{const a=rows.reduce((a,b)=>a[k]<=b[k]?a:b);return [a.t,a[k]];};
    return {path:best('path'),straight:best('gap')};
  };
  const near={open:nearest(after.filter(x=>x.hidden<0&&x.t<input.cover.hidden)),
    hidden:nearest(after.filter(x=>x.hidden===3))};
  const hide=h.rules.find(q=>q.t===input.cover.hidden);
  eq([hide.mode,hide.heard,hide.hidden,hide.heardHide],['search',last.t,3,-1]);
  eq([input.cover.exit.still-input.cover.exit.bar,reach.clock],[watch*p.hz,input.cover.grip]);
  assert(!after.some(q=>q.heardHide===3||q.knows===3));
  eq(after.at(-1).hidden,-1);eq(after.at(-1).mode,'patrol');
  const signals=['walk','sneak'].map(pace=>{
    const q=moving.filter(a=>a.noise.some(e=>e.byPlayer&&e.self&&e.what===pace));
    return [pace,q.length,q.filter(r=>r.t===r.heard).length];
  });
  return {motion,turning:right.length,handSteps,signals,near,entry:[hide.t,hide.gap,hide.path],
    heard:heard.map(q=>[q.t,q.step,q.input.pace,q.pos,q.at]),green:release.clock,
    alignment:align.map(q=>[q.clock,q.n])};
}
export async function paced(report,prior,dir){
  assert(realpathSync(prior)!==realpathSync(dir));
  const old=read(report),a=JSON.parse(old),run=a.results[2],baseline=open(prior);
  eq([a.game,a.tree,run.id,baseline.v.lookBack,baseline.v.pace],[game,tree,baseline.id,true,'run']);
  const pack=await prepare(),{v,result:r}=await measure(dir,pack);
  eq([r.name,r.seed,r.pace,r.valve.fixed,r.valve.depart],['listener',666,'ease',125.75,depart]);
  eq([r.browser,r.card,r.replies,r.sequence],[run.browser,run.card,121,run.sequence]);
  r.assets=digest(v.requests.map(q=>[q.key,q.hash,q.n]).sort((x,y)=>x[0].localeCompare(y[0])));
  eq(r.assets,run.assets);const common=prefix(v);eq(common,prefix(baseline.v));
  r.cover=refuge(v);
  console.log('COVER',JSON.stringify(r.cover),'HUNT',JSON.stringify(r.signals.changes));
  r.confirm=replay(v,pack.m.data);
  eq([r.rules,r.confirm.valve],[r.confirm.rules,run.confirm.valve]);
  const check=comparePaces(v,r);
  const steps=a=>a.map(k=>'step-'+k);
  eq(r.frames.map(f=>f.label),['half','green',...steps(marks),'offer','last-free','first-clear',...steps(peeks),'held','out']);
  const views=r.frames.filter(f=>f.view).map(f=>({tag:f.label,step:f.clock,mode:f.mode,
    body:f.body,head:f.view.eyes.map(e=>e.head),change:f.pixels,over:f.view.eyes.map(e=>e.overRig),
    words:!!f.view.words}));
  eq(views.map(x=>x.tag),[...steps(masks.filter(x=>x<stops.at(-1))),'first-clear',...steps(masks.filter(x=>x>stops.at(-1)))]);
  for(const f of views)console.log('VIEW',JSON.stringify(f));
  const frames=r.frames.reduce((n,f)=>n+f.count,0);
  const wordMasks=views.filter(v=>v.words).length;
  eq(frames,r.frames.length+2*views.length+3*wordMasks);
  return {game,tree,package:pack.summary,report:sha(old),common,results:[run,r],check,views,frames,wordMasks};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [out,report,prior,dir]=process.argv.slice(2);eq(dirname(resolve(out)),realpathSync('out/work'));
  const result=await paced(report,prior,dir),b=Buffer.from(JSON.stringify(result)+'\n');
  const st=statfsSync('.');assert(st.bavail*st.bsize-b.length>2101248*1024);
  writeFileSync(out,b,{flag:'wx',flush:true});assert(read(out).equals(b));
  console.log('CHECK',JSON.stringify(result.check));
  console.log('PACED',sha(b),result.results[1].id,result.frames,result.wordMasks,result.common.sha);
}
