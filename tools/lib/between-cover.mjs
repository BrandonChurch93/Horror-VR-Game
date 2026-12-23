// R624. Does taking the sheet or the timing of the last footfall
// change the outcome? Use the real H9 rule stream and actual displays.
// node tools/lib/between-cover.mjs PREFIX OUTPUT.json
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {dt,hz,sim,rules,hash,sha} from './listener-walk.mjs';
import {game,manifest} from './trolley-right-live.mjs';
import {load,visits} from './between-live.mjs';
import {checks} from './between-audit.mjs';
import {controls,pictures} from './between-eyes.mjs';
import {series} from './between-report.mjs';

const eq=assert.deepStrictEqual,at=(v,t)=>v.beats[t/dt],six=x=>+x.toFixed(6);
export const modes=visits.slice(4);
const entry=sim.hides[8],{listener}=rules;
eq([entry.code,entry.noisy,entry.kind,entry.node],['H9',false,'under',2121]);
const expected={
  // Wait at D11 (movement steps); entry, hidden, loss (night seconds);
  // activity on loss. No loss means stop at 309.75 s, not a win.
  early:[16575,280.75,282,null,null],
  open:[16575,null,null,null,null],
  four:[16579,280.75,282,null,null],
  'four-open':[16579,null,null,null,null],
  five:[16580,280.75,282,282.25,'hidden'],
  'five-open':[16580,null,null,282.25,'idle'],
  edge:[16590,281,282.25,282.25,'hidden'],
  shelter:[16620,281.5,null,282.5,'getting in']
};

// listenerStep() evaluates a non-self event at the node occupied BEFORE
// advance(). The final check for a catch uses distance AFTER advance().
// Neither uses the interpolated position of a rendered foot or hand.
export function hear(v,t){
  const b=at(v,t),last=at(v,t-dt).track[2],c=b.track[2],h=b.witness;
  eq([h.t,last.id,c.id,c.awake,b.h9],[t,'listener','listener',true,1]);
  assert(!b.jobs.some(([id])=>['J2','J8','J9'].includes(id)),'mask or PA');
  const cover=h.sound.filter(e=>e.byPlayer&&e.hide===entry.i);
  const walk=h.sound.filter(e=>e.byPlayer&&e.what==='walk');
  let request=null;
  if(cover.length){
    eq(h.sound,cover);
    eq(cover,[{node:entry.node,r:listener.hearSneak,loud:false,byPlayer:true,hide:entry.i}]);
    const r=cover[0].r,before=sim.dist(last.node,entry.node),after=sim.dist(c.node,entry.node);
    eq([c.heard,c.heardHide],before<=r?[t,entry.i]:[last.heard,last.heardHide]);
    request={r,node:last.node,before:six(before),after:six(after),heard:before<=r};
  }
  const age=t-c.heard,fresh=age<=listener.memory;
  const inside=h.hidden>=0,entering=h.entering>0;
  const contact=inside?c.path<=1.2&&c.heardHide===h.hidden:
    entering?c.path<=listener.touch:c.direct<=listener.touch&&c.path<=listener.touch+1.2;
  const caught=contact&&fresh&&['hunt','search'].includes(c.mode);
  eq(caught,b.events.some(e=>e.type==='caught'&&e.who==='listener'),'Listener rule at '+t);
  return {t,pace:b.input.pace,walk:walk.length,hidden:h.hidden,entering,request,
    heard:c.heard,heardHide:c.heardHide,age,fresh,mode:c.mode,catch:caught,
    path:six(c.path),direct:six(c.direct),fromCover:six(c.fromCover)};
}

export function readCover(item,a,eyes){
  const {p,v,visit,observations}=item,mode=p.mode,{summary:s,views}=eyes;
  const [go,enter,hidden,hit,how]=expected[mode],grip=enter!==null;
  eq([v.mode,a.mode,s.mode,p.labels.go,p.slide,p.opts.hide],[mode,mode,mode,go,go+265,true]);
  eq([a.visit,a.observations,a.commands,a.original,a.program,s.visit,s.records],
    [visit,observations,p.commands,p.original,sha(p.code),visit,hash(views)]);
  eq([a.net,s.displays,s.matched,s.liveOnly,s.readings],
    [{requests:123,distinct:122},views.length,views.length,[],a.timing.redraws]);
  eq([v.summary.game,v.summary.manifest,v.query.sound],[game,manifest,0]);
  eq(views.map(r=>r.index),v.shots.filter(b=>!b.part).map(b=>b.index));
  eq(views.length,p.marks.length+p.after.length);
  for(const r of views){
    const q=v.log[r.index],f=v.shots.find(t=>t.label===r.shown);
    eq([r.step,r.clock,r.t,r.phase,r.body,r.cut,r.grip,r.liveRGB,r.matches],
      [q.game.steps,q.clock,q.t,q.phase,q.game.phase,q.veil.cut,q.controls.left.buttons[1],f.frames[0].image.rgb,true]);
  }
  const timeline=views.filter(r=>r.phase==='night'),end=views.filter(r=>r.phase==='caught'&&!r.black);
  const take=timeline.find(r=>r.step===p.slide),hand=v.log[take.index];
  eq([take.grip,take.pulses,hand.cur.code,hand.cur.open,hand.cur.held,hand.cur.kind],
    [+grip,+grip,'H9',true,grip,'take']);
  assert(timeline.every(r=>!r.torch&&r.body!=='exiting'));
  const {route}=a;
  eq([route.through,route.steps,route.rules],[hit??309.75,hit?hit*hz+1:18600,(hit??309.75)/dt+1]);
  eq(route.uses,grip?[[p.slide,'free']]:[]);
  eq(route.orders,grip?[[hz*enter,enter,8]]:[]);
  const changes=grip?[[hz*enter+1,enter,'entering']]:[];
  if(hidden)changes.push([hz*hidden+1,hidden,'hidden']);
  eq(route.changes,changes);
  eq(a.contact,hit?[hz*hit+1,hit,'listener',how]:null);
  eq(a.sound.impact.length,hit?2:0);
  eq(v.interruption?.step??null,p.contact);
  const stamp=r=>r?[r.step,r.t,six(r.cut)]:null;
  const inside=timeline.filter(r=>r.body==='hidden');
  const first=stamp(inside[0]),clear=stamp(inside.find(r=>!r.cut&&!r.black));
  if(mode==='early')eq([first,clear],[[16926,282,.666667],[16942,282.25,0]]);
  if(mode==='edge'||mode==='shelter')eq([first,clear],[null,null]);
  if(!grip)assert(timeline.every(r=>r.body==='free'));
  const story=route.story.map(e=>[e.t,e.type,e.who??e.hide]);
  const beats=[279.5,279.75,280,280.25,282,282.25,...(hit===282.5?[hit]:[])].map(t=>hear(v,t));
  const slip=beats.find(r=>r.request);
  eq(slip?.t??null,hidden);
  if(hidden)eq(slip.request.heard,!!hit);
  if(hit)eq([beats.at(-1).catch,end[0].age,end[0].step],[true,0,p.contact]);
  else eq([v.interruption,story.at(-1).slice(1)],[null,['giveup','listener']]);
  const sight=series(timeline,'listener'),caught=series(end,'listener');
  eq([sight.grid.both,caught.grid.both],[s.phases.listener.night.clear,s.phases.listener.caught.clear]);
  const image=q=>[q.step,q.age,q.body,six(q.cut),q.listener.eyes.map(e=>e.changed),
    q.listener.eyes.map(e=>e.frame.inset),q.listener.both,q.listener.insetHead];
  const near=route.nearest,nearest=near?{t:near.t,path:six(near.path),range:six(near.fromCover),
    heard:near.heard,mode:near.mode,sample:timeline.filter(r=>r.t===near.t).map(image)}:null;
  if(hidden&&!hit){
    eq([nearest.t,nearest.mode,nearest.heard],[287.25,'search',279.5]);
    assert(nearest.sample.some(r=>r[0]===17236));
    eq(nearest.sample.find(r=>r[0]===17236)[4],[0,0]);
  }
  return {mode,go,grip,take:p.slide,clipped:route.clipped.map(q=>q[0]),
    first,clear,changes,story,nearest,beats,contact:a.contact,through:route.through,
    night:timeline.map(image),catch:end.map(image),grid:caught.grid.firstBoth,inset:caught.inset.firstBoth};
}

export function compareCover(prefix,records){
  eq(Object.keys(records),modes);
  const cache={},totals={displays:0,matched:0,readings:0,steps:0,rules:0},comparisons=[];
  for(const mode of modes){
    const {audit,eyes,read}=records[mode],q=cache[mode]=load(prefix+'-'+mode,mode);
    eq(readCover(q,audit,eyes),read);
    for(const key of ['displays','matched','readings'])totals[key]+=eyes.summary[key];
    for(const key of ['steps','rules'])totals[key]+=audit.route[key];
  }
  for(const [a,b] of [['early','open'],['four','four-open'],['five','five-open']]){
    const {p,v}=cache[a],other=cache[b],rows=structuredClone(p.rows);
    for(const r of rows)r.left.buttons[1]=0;
    eq(rows,other.p.rows);eq(other.p.timeline,p.timeline);
    eq(v.beats.filter(q=>q.step<p.slide),other.v.beats.filter(q=>q.step<p.slide));
    const before=k=>records[k].eyes.views.filter(r=>r.step<p.slide).map(r=>[r.step,r.liveRGB]);
    eq(before(a),before(b));
    const finish=k=>records[k].read.contact?.slice(0,3)??null;
    eq(finish(a),finish(b));
    comparisons.push([a,b,before(a).length,finish(a)]);
  }
  const steps=[];
  for(const name of ['four','four-open','five','five-open']){
    const {v}=cache[name],r=records[name].read,later=name.startsWith('five');
    const x=r.beats[1],y=r.beats.find(s=>s.t===282.25);
    eq([x.t,x.walk,x.pace,x.heard,y.fresh,y.catch],
      [279.75,+later,later?'walk':'still',later?279.75:279.5,later,later]);
    const stop=at(v,x.t).witness.guard;
    eq(stop,at(cache.four.v,x.t).witness.guard);
    steps.push({name,stop,x,y,entry:r.beats.find(q=>q.request)?.request??null});
  }
  return {game,manifest,hz,dt,totals,comparisons,steps,records};
}

export function saveCover(result,out){
  const bytes=Buffer.from(JSON.stringify(result)+'\n'),s=fs.statfsSync('.');
  eq(dirname(resolve(out)),resolve('out/work'));
  assert(s.bavail*s.bsize>2101248*1024+bytes.length+4096);
  fs.writeFileSync(out,bytes,{flag:'wx',flush:true});
  assert(fs.readFileSync(out).equals(bytes));
  console.log('Checked cover',sha(bytes),JSON.stringify(result.totals));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,out,...extra]=process.argv.slice(2);eq(extra,[]);
  const all=await checks(prefix,modes),records={};
  for(const [i,mode] of modes.entries()){
    const item=load(prefix+'-'+mode,mode),audit=all[i],test=await controls(item);
    const eyes={...await pictures(item),test};
    const read=readCover(item,audit,eyes);
    records[mode]={audit,eyes,read};
    console.log('Cover',JSON.stringify(read));
  }
  saveCover(compareCover(prefix,records),out);
}
