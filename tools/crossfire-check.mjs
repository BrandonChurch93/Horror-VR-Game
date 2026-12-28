// R809. The sprint, the last walk and the grip are three different
// controls. Rebuild hearing from each moving link, not the last node,
// the next foot pose, the new hunt target or a rounded log message.
// node --max-old-space-size=3900 tools/crossfire-check.mjs
// Optional, needs Git history: node tools/crossfire-check.mjs --sight
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {cases,fixtures,take,play} from './crossfire-run.mjs';
import {readout} from './lib/between-two.mjs';
import {sim,nav,dt,hz,per,sha,hash,rules} from './lib/listener-walk.mjs';
import {near,beast,guardAt,metres,separation,hiddenReach} from './lib/listener-geometry.mjs';
const eq=assert.deepStrictEqual,round=n=>+n.toFixed(6);
const h=sim.hides[8],ear=rules.listener,rad=Math.PI/180;
eq([h.code,h.kind,h.noisy,h.node,nav.hides[8].node],['H9','under',false,2121,2121]);
eq([hz,per,dt,ear.hearWalk,ear.hearSneak,ear.memory,ear.touch,ear.search],[60,15,.25,9,2.5,2.5,.8,10]);
const event=s=>s.story.map(e=>[e.t,e.type,e.who??e.hide]);
const at=(p,k)=>p.rows[p.timeline.find(q=>q.k===k).i];
const lanes={
  west:[279,280.5,281.75,284.75,13],late:[281,281.25,282.75,285.25,11],
  dark:[279,280.5,285.25,285.75,3],shoulder:[279,280.5,281.75,284.75,13]
};

function corridor(p,{ref:r,result},s){
  const [leave,listener,lamp,t,count]=lanes[p.key],L=p.labels,lit=p.key!=='dark';
  eq([L.go,L.sprint,p.hit,result.catchWhile,result.others],[leave*hz,leave*hz+94,t*hz+1,'travel',1]);
  eq(event(s),[[listener,'hunt','listener'],[lamp,'hunt','lamp'],[t,'caught',p.who]]);
  eq([s.uses,s.changes,s.end],[[],[],[t,p.who,'caught']]);
  eq(s.between.map(b=>b[0]),Array.from({length:count},(_,j)=>lamp+j*dt));
  eq(s.between.at(-1)[0],t);
  const click=at(p,L.sprint);
  eq([click.left.buttons[3],!!click.right.buttons[0]],[1,lit]);
  for(const step of r.steps.slice(L.sprint-1,p.hit-1))
    eq(step.slice(4),['run','free',-1,lit,false,false]);
  const shoulder=p.key==='shoulder';
  eq(p.src.contact-p.hit,shoulder?per:0);
  // Every step of the glance has an actual headset sample. Neither
  // the station on the route nor the head angle is inferred from time.
  let glance=null;
  if(shoulder){
    const {lookStart:a,lookBack:b,lookLast:c,lookEnd:d}=L;
    eq([a,b,c,d],[16851,16923,16959,17031]);
    let walked=0;
    for(let k=a;k<=d;k++){
      const sample=at(p,k),step=r.steps[k-1],before=r.steps[k-2];
      eq([sample.n,sample.right,sample.left.buttons.some(Boolean)],[1,at(p,a).right,false]);
      const q=new Quaternion(...sample.head.slice(3)).normalize(),rot=new Euler().setFromQuaternion(q,'YXZ');
      const t=Math.min(1,(k-a)/(b-a),(d-k)/(d-c)),f=t*t*(3-2*t);
      near(rot.y,-150*rad*f,'voluntary yaw');near(rot.x,-8*rad*f,'downward pitch');
      near(sample.left.axes[2],Math.sin(rot.y));near(sample.left.axes[3],-Math.cos(rot.y));
      if(k>a)walked+=Math.hypot(step[0]-before[0],step[1]-before[1]);
    }
    near(walked,(d-a)*rules.player.run/hz,'uninterrupted sprint');
    glance=[a,b,c,d,round(walked),(c-b)/hz];
  }
  return {key:p.key,from:L.go,hunts:[listener,lamp],between:[s.between[0][0],t,count],
    glance,old:p.src.contact,end:s.end,step:p.hit,guard:s.last.slice(0,2),span:hash(s.between)};
}

// The watch starts before the first heard step. Prove every tick from
// 279 through loss or give-up, not only the two endpoint examples.
function listening(p,{ref:r,links}){
  const start=279,end=p.hit?282.25:292.25;
  eq(links.length,2+(end-start)/dt);
  const records=[],paces=['still','sneak','walk','run'];
  let prior=beast(links[0]),heard=-1e9,place=-1;
  eq(r.beats[(start-dt)/dt].actors[2].heard,heard);
  for(const [i,z] of links.slice(1).entries()){
    const t=start+i*dt,b=r.beats[t/dt],c=b.actors[2],e=b.noise[0];
    eq([z.t,b.t,b.step,c.id,c.awake,z.mask,z.pa,z.grace],[t,t,t*hz,'listener',true,false,false,-1]);
    const hidden=b.hidden>=0,entering=b.entering>0;
    const g=guardAt(...b.guard,hidden||entering?h.i:-1);
    eq(z.guard,g,'guard edge '+t);
    const now=beast(z),{path,direct}=separation(now,g);
    near(path,c.path,'contact path');near(direct,c.direct,'contact line');
    const slice=r.steps.slice(b.step-per,b.step),rank=slice.map(q=>paces.indexOf(q[4]));
    assert(rank.every(v=>v>=0));
    const pace=paces[Math.max(...rank)];
    eq(b.input.pace,pace,'accumulated footfall '+t);
    const entry=p.grip&&t===282;
    const foot=pace!=='still';
    assert(!(foot&&entry));
    const expected=entry?{node:h.node,r:ear.hearSneak,loud:false,byPlayer:true,hide:h.i}:
      foot?{node:g[0],r:{walk:ear.hearWalk,sneak:ear.hearSneak}[pace],loud:false,
        byPlayer:true,hide:-1,what:pace,self:true}:null;
    eq(b.noise,expected?[expected]:[],'noise at '+t);
    eq(b.sounds.filter(a=>a.what==='steps').map(a=>a.pace),foot?[pace]:[]);
    eq(b.sounds.filter(a=>a.what==='in hiding').map(a=>a.spot),entry?[h.code]:[]);
    // Entry is a non-self event at H9. Steps use the last partial
    // creature edge and THIS tick's guard edge. Advance happens later.
    const edge=separation(prior,g).path,node=metres(prior[0],g[0]);
    near(node,sim.dist(prior[0],g[0]),'graph cross-check');
    const range=e?.self?edge:node,heardNow=!!e&&range<=e.r;
    if(heardNow){heard=t;place=e.hide;}
    eq([c.heard,c.heardHide],[heard,place],'listener memory '+t);
    const age=t-heard,fresh=age<=ear.memory;
    const reach=hidden?path<=hiddenReach&&place===h.i:entering?path<=ear.touch:
      direct<=ear.touch&&path<=ear.touch+hiddenReach;
    const caught=fresh&&reach&&['hunt','search'].includes(c.mode);
    eq(b.events.filter(v=>v.type==='caught').map(v=>v.who),caught?['listener']:[]);
    records.push({t,pace,kind:e?.what??(entry?'entry':null),radius:e?.r??null,
      before:prior[0],after:c.node,edge,node,heardNow,heard,place,age,mode:c.mode,hidden,
      path,direct,caught,guard:g,foot:c.at});
    prior=now;
  }
  return records;
}
function trolley(p,run,s){
  const {ref:r,frames,result}=run,L=p.labels,grip=p.grip,caught=!!p.hit;
  const before=p.offset===4,offset=16575+p.offset;
  eq([L.go,L.stand,L.take,L.inside],[offset,offset+191,offset+265,offset+351]);
  eq(s.end,caught?[282.25,'listener','caught']:[309.75,null,null]);
  eq(result?.catchWhile??null,caught?(grip?'hidden':'idle'):null);
  eq(s.uses,grip?[[L.take,'free']]:[]);
  eq(s.changes,grip?[[16846,280.75,'entering'],[16921,282,'hidden']]:[]);
  eq(event(s),[[279.5,'hunt','listener'],...(grip?[[282,'hide','H9']]:[]),
    caught?[282.25,'caught','listener']:[292.25,'giveup','listener']]);
  eq(s.between,[]);
  const hand=frames.find(a=>a[0]===L.take);
  eq([hand[3],hand[4],hand[7],!!at(p,L.take).left.buttons[1]],['night','free',+grip,grip]);
  const shell=frames.find(a=>a[5]);
  eq(shell?.[0]??null,grip?L.inside:null);
  if(grip)near(shell[6],1-(L.inside-16920)/18,'entry fade');
  const fade=[16935,16936].map(k=>frames.find(a=>a[0]===k)[6]);
  fade.forEach((v,i)=>near(v,grip?(3-i)/18:0));
  if(caught)near(run.after[0][1],fade[1]);
  assert(r.steps.slice(L.go).every(a=>!a[7]&&!a[8]));
  const list=listening(p,run),get=t=>list.find(v=>v.t===t);
  const step=get(279.75),enter=get(282),touch=get(282.25),spot=step.guard;
  eq([get(279.25).heardNow,get(279.5).heardNow,get(279.5).pace,spot[0]],[false,true,'walk',2241]);
  eq([step.pace,step.heardNow,step.heard],before?['still',false,279.5]:
    caught?['walk',true,279.75]:['sneak',false,279.5]);
  eq([enter.before,enter.hidden,enter.heardNow,enter.place],[caught?2008:2009,grip,grip&&caught,
    grip&&caught?h.i:-1]);
  const h9=metres(enter.before,h.node);near(h9,caught?2.11:2.61);
  eq([touch.mode,touch.age,touch.caught],caught?['hunt',grip?.25:2.5,true]:['search',2.75,false]);
  if(!caught)eq([list.at(-1).mode,get(287.25).mode],['patrol','search']);
  const trace=list.map(a=>[a.t,a.before,a.after,a.foot,a.mode,a.heard,a.place]);
  return {key:p.key,from:L.go,grip:grip?L.take:null,first:shell?.[0]??null,fade:fade.map(round),
    spot,foot:[step.pace,step.radius,step.edge,step.node,step.heard],h9,entry:enter.heardNow,
    contact:[touch.path,touch.direct,touch.mode,touch.age,touch.place,touch.caught],
    end:s.end,checks:list.length,readings:hash(list),untilGrip:hash(r.beats.slice(0,280.75/dt)),
    beforeEntry:hash(trace.filter(a=>a[0]<282)),trace:hash(trace)};
}
export async function verify(f,p,watch){
  const run=await play(f,p,watch),s=readout(run.ref);
  const record=p.opts.hide?trolley(p,run,s):corridor(p,run,s);
  const stamp=hash([run.proof,record]);
  return {stamp,record,proof:run.proof};
}

// Compare the *recorded inputs* as well as equal outcomes. A sampled
// display can change with the hand; the button cannot change the past.
function pairs(rows){
  const by=name=>rows.find(v=>v.record.key===name).record;
  for(const key of ['four','five','hush','heel','soft']){
    const a=by(key),b=by(key+'-open'),x=take(key),y=take(key+'-open');
    const neutral=structuredClone(x.rows);
    eq(x.timeline,y.timeline);
    const held=neutral.flatMap((r,i)=>r.left.buttons[1]?[x.timeline[i].k]:[]);
    eq(held,[x.labels.take,x.labels.held]);
    for(const r of neutral)r.left.buttons[1]=0;
    eq(neutral,y.rows);
    for(const k of ['from','spot','foot','end','untilGrip','beforeEntry','h9'])eq(a[k],b[k],key+' '+k);
    if(!x.hit)eq(a.trace,b.trace);
  }
  const a=take('hush'),b=take('heel');
  // The survivor gets extra diagnostic displays after the other
  // guard is caught. Through contact, the displays must match. The
  // unsplit tapes must match to the end, including the unused idle.
  const common=p=>p.timeline.filter(q=>q.k<=b.hit);
  eq(common(a),common(b));eq(common(a).at(-1).k,b.hit);
  eq(a.raw.timeline,b.raw.timeline);eq(a.raw.rows.length,b.raw.rows.length);
  const edits=[];
  for(const [i,row] of a.raw.rows.entries()){
    const other=b.raw.rows[i],u=row.left.axes[3],v=other.left.axes[3];
    if(u!==v)edits.push([a.raw.timeline[i].k,u,v]);
    const copy=structuredClone(row);copy.left.axes[3]=v;eq(copy,other);
  }
  eq(edits,[[16770,-1,-.5],[16771,-.5,-1]]);
  for(const suffix of ['','-open']){
    const hush=by('hush'+suffix),heel=by('heel'+suffix);
    eq(hush.spot,heel.spot);eq(hush.foot.slice(2,4),heel.foot.slice(2,4));
    near(hush.foot[2],7.864192591480207);near(hush.foot[3],8.87);
    assert(hush.foot[1]<hush.foot[2]&&heel.foot[1]>heel.foot[2]);
    eq([hush.from,hush.first,hush.grip],[heel.from,heel.first,heel.grip]);
    eq(hush.trace,by('four'+suffix).trace);eq(hush.trace,by('soft'+suffix).trace);
    eq(heel.trace,by('five'+suffix).trace);
    eq(by('four'+suffix).spot,by('five'+suffix).spot);
  }
  return edits;
}

// The old shoulder tape ran for one more rule tick. Only the private
// copy of the controller replay may import the pre-R672 simulator.
// Keep Git and the historical module out of ordinary tests and play.
async function compareSight(){
  const {delivery,changed,original}=await import('./lib/chiller-id.mjs');
  const {readFileSync}=await import('node:fs');
  const {execFileSync}=await import('node:child_process');
  const {register}=await import('node:module');
  const {engine}=await import('./lib/dock-throw-replay.mjs');
  const {runBetween}=await import('./lib/trolley-pass-play.mjs');
  const {replay}=await import('./lib/chiller-sight.mjs');
  const path='src/sim/night.js',parent=new URL('./lib/trolley-pass-play.mjs?nodeSight',import.meta.url);
  const bytes=execFileSync('git',['show',delivery.records+':'+path]);
  eq([sha(bytes),sha(readFileSync(path))],[original,changed]);
  eq(sha(readFileSync(parent)),'3e733a90709a9ba4b7e4cf11f0a57027f02a56b8644fcd09dfe984a514fb22d2');
  const url='data:text/javascript;base64,'+bytes.toString('base64');
  const hook=`let d;export function initialize(data){d=data}
    export function resolve(spec,ctx,next){
      if(ctx.parentURL===d.parent&&spec==='../../src/sim/night.js')return {url:d.url,shortCircuit:true};
      return next(spec,ctx);
    }`;
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{parent:parent.href,url}});
  const {runBetween:prior}=await import(parent.href),old=await import(url),{api}=await engine();
  const expected={
    west:[281.5,284.75,[281.5,0,0,.570548]],late:[283.25,285.25,[282.75,9,.900793,0]],
    dark:[285.25,285.75,null],shoulder:[282.5,285,[281.75,9,.880929,0]]
  };
  const records=[];
  for(const [name,[oldHunt,oldCatch,first]] of Object.entries(expected)){
    const {raw:p,who}=take(name),[,listener,hunt,hit]=lanes[name];
    const a=prior(api,p),b=runBetween(api,p);
    // The guard's positions, head rotation, speed, buttons and rule
    // inputs must match through the earlier of the two catches.
    eq([hash(p.rows),a.steps.length,b.steps.length],[p.commands,oldCatch*hz+1,hit*hz+1]);
    eq(a.steps.slice(0,b.steps.length),b.steps);
    eq(a.beats.slice(0,b.beats.length).map(q=>q.input),b.beats.map(q=>q.input));
    const story=(t,u)=>[[listener,'hunt','listener'],[t,'hunt','lamp'],[u,'caught',who]];
    eq(event(readout(a)),story(oldHunt,oldCatch));eq(event(readout(b)),story(hunt,hit));
    // Observe sees when it is written, not at the hunter's new feet.
    const r=replay(a,old.createSim),s=replay(b);
    for(const q of r)eq(q.sees,!!q.old.length);
    for(const q of s)eq(q.sees,!!q.exact.length);
    const i=s.findIndex((q,j)=>q.sees!==r[j].sees);
    if(first){
      assert(i>=0);eq(r.slice(0,i),s.slice(0,i));
      const before=({sees,after,...rest})=>rest;
      const q=s[i];eq(before(r[i]),before(q));
      eq(a.beats.slice(0,q.t/dt),b.beats.slice(0,q.t/dt));
      eq([q.t,q.graph.hits,q.graph.solid,q.moving.solid],first);
      eq([q.mode,q.flash,q.tablet,q.old,q.exact],['patrol',true,false,
        name==='west'?['beam']:[],name==='west'?[]:['beam']]);
    }else{eq(i,-1);eq(r,s);eq(a.beats,b.beats);}
    const record={name,tape:p.commands,old:[oldHunt,oldCatch,r.length,hash(r)],
      now:[hunt,hit,s.length,hash(s)],first};
    records.push(record);console.log('Rays',JSON.stringify(record));
  }
  console.log('Sight',hash(records));
}
async function batch(keys){
  const f=await fixtures(),rows=[];
  for(const name of keys.length?keys:cases){
    const row=await verify(f,take(name));rows.push(row);
    console.log('Visit',name,row.stamp,JSON.stringify(row.record));
  }
  if(!keys.length){
    eq(new Set(rows.map(r=>r.proof.controls)).size,14);
    const sum=k=>rows.reduce((n,v)=>n+(v.proof[k]??v.record[k]??0),0);
    console.log('Paired',JSON.stringify(pairs(rows)),rows.length,rows.filter(v=>v.proof.report).length,
      sum('steps'),sum('beats'),sum('checks'),hash(rows.map(v=>v.stamp)),hash(rows.map(v=>v.proof.controls)));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const keys=process.argv.slice(2);
  if(keys[0]==='--sight'){
    eq(keys.length,1);await compareSight();
  }else await batch(keys);
}
