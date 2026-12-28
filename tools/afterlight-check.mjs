// R810. A bright tablet under H9, a run to J1 and a catch during
// the lift. Drive the installed hands, sticks, display and rules.
// node --max-old-space-size=3900 tools/afterlight-check.mjs [edge late]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {play} from './crossfire-run.mjs';
import {fixtures,seal} from './afterlight-room.mjs';
import {prefix,start,tape} from './lib/after-cover-route.mjs';
import {original,visits} from './lib/after-cover-live.mjs';
import {markPackets} from './lib/trolley-pass-play.mjs';
import {replay} from './lib/chiller-sight.mjs';
import {near,beast,guardAt,separation,hiddenReach} from './lib/listener-geometry.mjs';
import {hash,per,hz,dt,rules} from './lib/listener-walk.mjs';
export {fixtures};
const eq=assert.deepStrictEqual,ear=rules.listener,round=x=>+x.toFixed(6);
eq([hz,per,dt,ear.hearRun,ear.hearWalk,ear.hearSneak,ear.memory,ear.touch,rules.lamp.seeTablet],
   [60,15,.25,20,9,2.5,2.5,.8,14]);
const interval=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const ordered=a=>[...new Set(a)].sort((a,b)=>a-b);
const rowAt=(p,k)=>p.rows[p.timeline.find(q=>q.k===k).i];
const dim={watch:0,show:false},hold={wait:300},edge={wait:270};
// pace, changes from the 16 s watch, contact step, activity, first
// restored step, number of rules callbacks on which a step was heard
const table={
  glare:['run',{watch:0},18886,'idle'],cover:['run',{watch:0,exit:false},18886,'hidden'],
  dim:['run',dim,0,null,19906],stay:['run',{exit:false}],
  sprint:['run',{},20251,'travel',0,13],walk:['walk',{},20386,'travel',0,22],
  sneak:['sneak',{},0,null,22276,3],palm:['sneak',{lift:false},0,null,0,3],
  held:['run',hold,0,null,21166],pause:['run',{...hold,exit:false}],
  'held-palm':['run',{...hold,lift:false}],
  edge:['run',edge,20971,'fix',0,33],'edge-palm':['run',{...edge,lift:false},20971,'idle',0,33],
  late:['run',edge,0,null,21136],'late-palm':['run',{...edge,lift:false}],
  extra:['run',{wait:271},0,null,21136]
};
export const cases=Object.keys(table);

// Split one held packet. Prove the edit on the entire tape, including
// the unused reach and return of the hand after the earlier catch.
function moveClick(raw){
  const q=markPackets(raw,[20386]),i=q.timeline.find(x=>x.k===20385).i;
  eq(q.rows.slice(i,i+2).map(r=>[r.n,r.left.buttons[3]]),[[1,1],[1,0]]);
  // Adjacent parts of a split hold share the original controller
  // objects. An expected edit must not touch the next held row.
  const before=q.rows.map(r=>structuredClone(r));
  for(const r of q.rows.slice(i,i+2)){
    r.left=structuredClone(r.left);r.left.buttons[3]^=1;
  }
  for(const [j,u] of before.entries()){
    if(j===i||j===i+1)u.left.buttons[3]=+(j===i+1);
    eq(u,q.rows[j]);
  }
  const commands=hash(q.rows);
  if(q.lift)eq(commands,'6095518ac70d703e04fb1544c96991a872410b4d390a6eedb7b566c30bf75bfc');
  return {...q,commands};
}
export function take(key){
  assert(cases.includes(key),key);
  const [pace,options,hit=0,activity=null,fixed=0,heard=0]=table[key];
  const orig=visits.includes(key)?original(key):tape(pace,{watch:960,...options});
  const moved=key==='late'||key==='late-palm',raw=moved?moveClick(orig):orig;
  const end=hit||raw.timeline.at(-1).k,L=raw.labels;
  const leave=Math.ceil(L.takeOut/per)*per+1,free=leave+45;
  const who=!hit?null:hit===18886?'lamp':'listener';
  const click=pace==='run'&&raw.exit?L.click+Number(moved):null;
  const marks=[start,L.firstUp+15,L.firstRead,L.firstDown,L.firstAway,L.reachOut,L.takeOut,L.takeOut+1,
    leave-1,leave,L.heldOut,free-1,free,L.rise,L.lane,L.after,L.turned,L.settled,L.click,click,
    L.corner1,L.corner4,L.corner9,L.atLever,L.reachLever,L.reachLever+1,L.takeLever,L.takeLever+100,
    L.lifted,L.letLever,L.secondUp,L.secondRead,L.secondDown,end-1,end];
  if(fixed)marks.push(fixed-1,fixed,fixed+1);
  if(!raw.lift&&L.lifted)marks.push(L.lifted-16,L.lifted-6);
  if(raw.wait===270)marks.push(20384,20385,20386,20400,20955,20956,20970,20971,21135,21136);
  // Subdivide the turn and chase, not the start of hiding or the lift.
  // Keep all early tablet samples compatible between paired visits.
  if(who==='listener')marks.push(...interval(L.after,Math.min(end,L.reachLever)));
  if(who==='lamp')marks.push(18780,...interval(18860,end));
  const p=markPackets(raw,ordered(marks.filter(k=>k>=start&&k<=end)));
  eq([p.seed,p.cover,p.hand,p.query.xrlight,p.timeline[360].k,hash(p.rows.slice(0,361))],
     [425,'H9','left','right',18600,prefix]);
  eq(p.marks.slice(-2),[end-1,end]);
  return {...p,key,raw,anchor:orig.commands,click,leave,free,hit,activity,who,end,fixed,heard};
}

// The mounted lever's distance is sampled by step() from the previous
// display. The extra near-top sample can change a final use bit. Do not
// drop that column from the installed comparison or allow a tick to drift.
function compare(p,a,b){
  eq([a.summary.steps,a.summary.rules,a.summary.result,a.summary.changes],
     [b.summary.steps,b.summary.rules,b.summary.result,b.summary.changes]);
  const delta=[];
  for(const [i,u] of a.steps.entries()){
    const v=b.steps[i];
    if(u[9]!==v[9])delta.push([i+1,u[9],v[9]]);
    eq(u.slice(0,9),v.slice(0,9));
  }
  eq(delta,p.key==='sneak'?[[22276,true,false]]:[],p.key+' display cadence');
  return [a.summary.body,delta];
}
const tablet=(p,k)=>p.show&&k>=p.labels.firstUp&&k<p.labels.firstDown||
  k>=p.labels.secondUp&&k<p.labels.secondDown;
function panels(p,ctx,log){
  const {k,phase,b,game,row,state:s,vr}=ctx,L=p.labels;
  if(phase!=='night'||k<start)return;
  const on=game.tablet.group.visible;
  if(k===L.firstRead||k===L.secondRead){
    eq(on,b.tablet);
    if(on){
      const [top,...lines]=game.screen().tabletWords.lines;
      assert(top.endsWith('Camera 1 of 9: Lobby'));
      const faults=['Broken: Motion sensor (Armour hall)'];
      if(k===L.firstRead||!p.fixed)faults.push('        Breaker (Plant room)');
      eq(lines,faults);log.pages.push([k,top,...lines]);
    }
  }
  if(k===L.firstDown||k===L.secondDown)eq([b.tablet,on],[false,k===L.secondDown||p.show]);
  if(k===L.firstAway||k===L.secondAway)eq(on,false);
  if(k===L.takeOut){
    const g=s.way.cur;
    eq([b.phase,g.code,g.mode,g.held,g.spent,vr.source.last.use],['hidden','H9','out',p.exit,p.exit,p.exit]);
  }
  if(k===L.heldOut||k===p.free)eq(b.phase,!p.exit?'hidden':k===p.free?'free':'exiting');
  const z=s.fix.pieces.J1,light=game.things.tellLight().tells.find(t=>t.code==='J1');
  const fixed=!!p.fixed&&k>=p.fixed;
  eq([z.kind,z.real,z.adopted,z.told,z.drawn,z.broken,z.body,light.set],
     ['lever',true,false,true,false,!fixed,'breaker_lever@J1',light.colour]);
  assert(fixed?light.set==='#30d060':['#ff2a1a','#400000'].includes(light.set));
  if(!p.exit||k<L.reachLever)return;
  const grips=game.things.grips().filter(g=>g.code==='J1');
  eq(grips.length,1);
  const [g]=grips;
  eq([g.kind,g.body,g.at,g.value,g.progress],['turn',z.body,z.handle,z.value,z.share]);
  near(z.value,100*(1-z.share));
  if(k===L.reachLever||k===L.reachLever+1){
    const take=p.lift&&k>L.reachLever;
    eq([z.handle,z.held,z.takes,z.lets,!!row.left.buttons[1],vr.source.last.use],
       [[59.5086,.9742,2.6],take,+take,0,take,take]);
  }
  if(!p.lift)eq([z.takes,z.lets,z.value,z.share,z.held],[0,0,100,0,false]);
  if(fixed){
    eq([z.value,z.share,z.takes,z.held,z.lets,z.handle],[0,1,1,k===p.fixed,+(k>p.fixed),z.top]);
    near(z.top[1],1.5257766814475642);
    if(k<=p.fixed+1)eq(row.left.buttons[1],1);
  }
  if(p.marks.includes(k))log.lever.push([k,z.held,z.use,z.takes,z.lets,z.value,z.share,z.target,z.handle,
    light.set,row.left.buttons[1],vr.source.last.use]);
}
function grip(p,r){
  const L=p.labels,s=r.summary;
  const [reach,take,push,release]=[L.reachOut,L.takeOut,L.heldOut,L.letOut].map(k=>rowAt(p,k).left);
  eq([reach.buttons[1],take.buttons[1],push.buttons[1],release.buttons[1]],[0,+p.exit,+p.exit,0]);
  eq(reach.pos,take.pos);eq(push.pos,release.pos);
  near(take.pos[2]-push.pos[2],.18);
  eq(s.changes,[[16846,280.75,'entering'],[16921,282,'hidden'],...(p.exit?
    [[p.leave,(p.leave-1)/hz,'exiting'],[p.free,(p.free-1)/hz,'free']]:[])]);
  const uses=s.uses.filter(([k])=>k>=start);
  eq(uses.slice(0,1),p.exit?[[L.takeOut,'hidden']]:[]);
  if(!p.lift||!p.exit||p.end<=L.reachLever)eq(uses.length,+p.exit);
  else{
    eq(uses[1],[L.reachLever+1,'free']);
    eq(uses.at(-1),[p.key==='sneak'?p.fixed-1:p.fixed||p.hit,'free']);
  }
  if(p.click&&p.click<=p.end)eq([rowAt(p,p.click).left.buttons[3],r.steps[p.click-2][4],
    r.steps[p.click-1][4]],[1,'walk','run']);
  eq(s.result?.catchWhile??null,p.activity);
  assert(r.steps.slice(start).every(q=>!q[7]));
}
function listen(p,{links,ref:r}){
  const rows=[],paces=['still','sneak','walk','run'];
  let prior=beast(links[0]),last=279.5,work=0;
  eq([links[0].t,links.at(-1).t],[309.75,r.summary.t]);
  for(const [i,z] of links.slice(1).entries()){
    const t=310+i*dt,b=r.beats[t/dt],c=b.actors[2];
    eq([z.t,b.t,b.step,z.pa,z.mask,z.grace,c.awake,c.id],[t,t,t*hz,false,false,-1,true,'listener']);
    const hidden=b.hidden>=0;
    const guard=guardAt(...b.guard,hidden||b.phase==='exiting'?8:-1);
    eq(guard,z.guard,p.key+' position '+t);
    const foot=r.steps.slice(b.step-per,b.step).map(q=>paces.indexOf(q[4]));
    assert(foot.every(i=>i>=0));
    const pace=paces[Math.max(...foot)],radius=[0,ear.hearSneak,ear.hearWalk,ear.hearRun][paces.indexOf(pace)];
    eq(pace,b.input.pace);
    eq(b.noise,radius?[{node:guard[0],r:radius,loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true}]:[]);
    eq(b.sounds.filter(a=>a.what==='steps').map(a=>a.pace),radius?[pace]:[]);
    const before=separation(prior,guard).path,heard=radius>0&&before<=radius;
    if(heard)last=t;
    eq([c.heard,c.heardHide],[last,-1],'hearing at '+t);
    prior=beast(z);
    const {path,direct}=separation(prior,guard);
    near(c.path,path);near(c.direct,direct);
    const got=!hidden&&t-last<=ear.memory&&['hunt','search'].includes(c.mode)&&
      direct<=ear.touch&&path<=ear.touch+hiddenReach;
    eq(b.events.some(q=>q.type==='caught'&&q.who==='listener'),got);
    const [alarm,lever]=z.jobs;
    eq(alarm,['J6',0,-1,26.25,4,false]);
    const restored=!!p.fixed&&t*hz>=p.fixed-1;
    eq([lever[0],lever[2],...lever.slice(3),z.dark],
       ['J1',restored?(p.fixed-1)/hz:-1,282.5,3,false,!restored]);
    assert([0,dt].includes(lever[1]-work));work=lever[1];
    rows.push({t,pace,radius,before,heard,last,mode:c.mode,path,direct,work,got});
  }
  const heard=rows.filter(q=>q.heard);
  eq([heard.length,work],[p.heard,p.fixed?3:p.activity==='fix'?1:0]);
  return rows;
}
function sight(p,r){
  const rays=replay(r).filter(q=>q.k>start);
  const found=p.who==='lamp',q=rays.find(q=>q.t===310.25);
  near(q.range,13.780572603876266);
  eq([q.hidden,q.nodes,q.graph.hits,q.sees,q.tablet,q.flash,q.knows,q.after.mode],
    [8,[2451,2121],0,false,found,false,found?8:-1,found?'open':'patrol']);
  let known=-1;
  for(const v of rays){
    const b=r.beats[v.t/dt],locate=v.hidden>=0&&(v.flash||v.tablet)&&
      v.range<=rules.lamp.seeTablet&&!v.graph.hits&&known<0;
    eq(b.events.filter(e=>e.type==='found'&&e.who==='lamp').map(e=>e.hide),locate?['H9']:[]);
    eq(v.sees,!!v.exact.length);
    known=v.after.knows;
  }
  const events=r.events.filter(q=>q.step>=start&&q.type!=='aware')
    .map(q=>[q.t,q.type,q.who??q.job??null]);
  eq(events,[
    ...(found?[[310.25,'found','lamp'],[310.25,'hunt','lamp']]:[]),
    ...(p.exit?[[(p.free-1)/hz,'unhide',null]]:[]),
    ...(p.heard?[[p.heard===33?339.75:331.5,'hunt','listener']]:[]),
    ...(p.heard===3?[[342.75,'giveup','listener']]:[]),
    ...(p.hit?[[(p.hit-1)/hz,'caught',p.who]]:[]),
    ...(p.fixed?[[(p.fixed-1)/hz,'fixed','J1']]:[])
  ]);
  return {events,sight:hash(rays),found:found?[q.t,q.range,rays.at(-1).after.mode]:null};
}
export async function verify(f,p,watch){
  const L=p.labels,log={pages:[],lever:[]};
  const route={seal,from:309.75,hidden:!p.exit,tablet:k=>tablet(p,k),
    calls:[[L.take,'H9','in'],...(p.exit?[[L.takeOut,'H9','out']]:[])],
    compare:(a,b)=>{log.cadence=compare(p,a,b);},
    observe:n=>({dark:n.F.dark,jobs:n.jobs.map(j=>[j.code,j.prog,j.fixedAt,j.brokeAt,j.secs,j.loud])})};
  const run=await play(f,p,ctx=>{panels(p,ctx,log);watch?.({...ctx,pool:f.stock.pool});},route);
  const {ref:r,proof}=run;
  grip(p,r);const trace=listen(p,run),heard=trace.filter(q=>q.heard);
  const from=r.steps[L.atLever-1]?.slice(0,2)??null;
  const record={key:p.key,...sight(p,r),activity:p.activity,pages:log.pages,lever:hash(log.lever),
    cadence:log.cadence,at:from,click:p.click<=p.end?p.click:null,checks:trace.length,trace:hash(trace),
    heard:[heard.length,heard[0]?.t??null,heard.at(-1)?.t??null],work:trace.at(-1).work,
    last:trace.at(-1).got?[trace.at(-1).last,trace.at(-1).path]:null,
    test:trace.filter(q=>q.t===339.75||q.t===340).map(q=>[q.pace,q.radius,round(q.before)])};
  return {record,proof,stamp:hash([proof,record])};
}
function pairs(rows){
  const by=k=>rows.find(r=>r.record.key===k).record;
  for(const [a,b,button] of [['glare','dim',4],['glare','cover',1],['sprint','stay',1],
    ['held','pause',1],['held','held-palm',1],['sneak','palm',1],['edge','edge-palm',1],['late','late-palm',1]]){
    const A=take(a).raw,B=take(b).raw,edits=[];
    eq(A.timeline.slice(0,B.timeline.length),B.timeline);
    for(const [i,v] of B.rows.entries()){
      const u=structuredClone(A.rows[i]);
      if(u.left.buttons[button]!==v.left.buttons[button]){
        edits.push(A.timeline[i].k);eq(u.left.buttons[button],1);u.left.buttons[button]=0;
      }
      eq(u,v);
    }
    const L=A.labels;
    if(button===4)eq(edits,[L.firstUp,L.firstDown]);
    else eq([edits[0],edits.at(-1)],B.exit?[L.takeLever,L.heldLever]:[L.takeOut,L.heldOut]);
  }
  const a=by('edge'),b=by('late'),d=by('extra');
  eq(a.at,d.at);near(Math.hypot(...a.at.map((v,i)=>v-b.at[i])),(rules.player.run-rules.player.walk)/hz);
  eq(a.test[0],['run',20,19.880013]);eq(b.test,[['walk',9,19.85143],['run',20,21.132422]]);
  eq([a.click,b.click,d.click],[20385,20386,20386]);
  eq(by('edge-palm').last,a.last);
  for(const k of ['held','sneak','late'])eq(by(k).at,by(k==='sneak'?'palm':k+'-palm').at);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const keys=process.argv.slice(2),f=await fixtures(),rows=[];
  for(const key of keys.length?keys:cases){
    const r=await verify(f,take(key));rows.push(r);
    console.log('Route',key,r.stamp,JSON.stringify(r.record));
  }
  if(!keys.length){
    pairs(rows);eq(new Set(rows.map(r=>r.proof.controls)).size,cases.length);
    const total=k=>rows.reduce((n,r)=>n+(r.proof[k]??r.record[k]),0);
    console.log('Afterlight',rows.length,rows.filter(r=>r.proof.report).length,total('steps'),total('beats'),
      total('checks'),hash(rows.map(r=>r.stamp)),hash(rows.map(r=>r.proof.controls)));
  }
}
