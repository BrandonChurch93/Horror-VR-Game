// R591. Compare the two pads from the first title. The browser reads
// local poses, the player sees the rendered world and the rules use a
// completed movement step. Don't exchange those three clocks.
import assert from 'node:assert/strict';
import {Vector3,Quaternion,Euler} from 'three';
import {mat4,quat} from 'gl-matrix';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {hash,hz,dt,per,map,rules,nav,world} from './listener-walk.mjs';
import {guardAt,separation} from './listener-geometry.mjs';
import {start,seed,prove,grip,edge,slowMark} from './locker-dash-route.mjs';
import {idle} from './locker-pair-live.mjs';
import {pullOnly} from './locker-dash-choice.mjs';
import {near,gap} from './return-xr-trace.mjs';
import {segment} from './hand-beam-trace.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,first=Math.ceil(start/per);
const sq=x=>+x.toFixed(6),angle=(x,z)=>Math.atan2(-x,-z)/rad;
const jobs=[['J3',222.75],['J6',343.5],['J11',565.75]];
const W=XR.way,H=map.hides.find(q=>q.code==='H22');
eq([first,hz,per,dt,seed,map.hides.indexOf(H),W.pull,W.grip,XR.dark.cut],[2280,60,15,.25,19,21,.20,.14,.3]);
export const at=(v,k)=>v.log.find(r=>r.game.steps===k);
export const get=(v,p,key)=>at(v,p.labels[key]);

// Compare the controls and observed game, not metadata about the
// observer: only R590 saved a mesh scan, only R591 reads chain matrices.
export function common(v,p,old){
  const {v:a,visit}=old;
  eq([visit,p.split,prove(p).prefix],
    ['efba99a989dd72f61de3eb5e585510ad0a5f73f716e375ae596707047f66a01a',1314,
     '81c4f4d07758ae50ab748e0d0fce186f437887bdc6fea375d803625a5f07228a']);
  for(const k of ['summary','script','version','card','iwer','query','first','before'])eq(v[k],a[k],k);
  const initial=x=>x.log.slice(0,p.split).map(({portal,links,...row})=>row);
  const states=hash(initial(v)),callbacks=hash(v.beats.slice(0,first));
  eq(states,hash(initial(a)),'different opening');eq(callbacks,hash(a.beats.slice(0,first)));
  const shot=v.shots[0];
  eq([shot.step,shot.head,shot.frames.map(f=>f.image.rgb)],
    [start,a.shots[0].head,a.shots[0].frames.map(f=>f.image.rgb)]);
  for(const [s,cam] of [['court-feed',4],['next-feed',5]]){
    const r=get(v,p,s);
    eq([r.phase,r.game.tablet,r.climate.words.camera,r.climate.words.noPicture,r.climate.words.jobs],
      ['night',true,cam,null,[]]);assert(r.recorder.feed.calls>0&&r.recorder.feed.triangles>0);
  }
  return {visit,states,callbacks,shared:p.split,rules:first,rgb:shot.frames[0].image.rgb};
}

export function match(wait,take){
  const delta=pullOnly(wait.plan,take.plan),L=wait.plan.labels;
  const a=wait.v,b=take.v,i=get(b,take.plan,'commit').i;
  eq([a.mode,b.mode,delta[0][0],i],['wait','take',L.commit,1612]);
  const frames=v=>hash(v.log.slice(0,i)),before=v=>hash(v.beats.filter(q=>q.step<L.threshold));
  eq(frames(a),frames(b),'different game before pull');eq(before(a),before(b),'different rules before request');
  const actual=[];
  for(const [j,t] of b.log.slice(0,b.interruption.i+1).entries()){
    const c=a.log[j].controls,q=t.controls;
    eq(q,{...c,left:{...c.left,pos:q.left.pos}},'unmatched controller '+j);
    if(gap(q.left.pos,c.left.pos))actual.push([take.plan.timeline[j].k,gap(q.left.pos,c.left.pos)]);
  }
  eq(actual,delta);
  const rgb=v=>v.shots.filter(s=>s.index<i).map(s=>[s.step,s.frames.map(f=>f.image.rgb)]);
  eq(rgb(a),rgb(b),'different pre-pull pixels');
  eq([a.log[i].pulses,b.log[i].pulses],[6,7]);
  return {delta,packets:i,states:frames(a),rules:before(a),commonPhotos:rgb(a).length,rgb:hash(rgb(a)),
    through:take.plan.timeline[b.interruption.i].k,difference:a.final.t-b.final.t};
}

export function packets(v,p){
  const {first:f,interruption:h,log}=v,{rows,timeline,payload:{marks,after,afterDawn}}=p;
  const win=p.name==='wait',last=h.i,origin=log[2].clock,end=log[last],age=h.clock-origin-h.step;
  const c=rules.stage.catch,d=rules.stage.dawn,cut=Math.round((c.turn+c.face)*hz);
  const length=Math.round((win?d.doors+d.words:c.turn+c.face+c.black)*hz);
  eq([v.stop,v.mode,v.commands,v.device,v.version,/SwiftShader/.test(v.card),v.before],
    [null,p.name,p.commands,'Meta Quest 3','159.0.8154.6',true,{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq([h.step,h.t,h.phase,age,h.result.caughtBy,h.result.jobsFixed,h.result.win],
    win?[rules.night*hz-per+1,rules.night-dt,'dawn',15,null,3,true]:
      [34546,575.75,'caught',2,'statue',3,false]);
  eq(h,{i:last,clock:end.clock,step:end.game.steps,phase:end.phase,t:end.t,result:end.result,catch:end.catch});
  assert(age>=0&&age<rows[last].n&&Number.isSafeInteger(origin)&&origin>=hz);
  eq([timeline[last].k,h.step],[h.step+age,h.t*hz+1]);
  const tail=(win?afterDawn:after).filter(k=>k>age);
  eq(log.length,last+1+tail.length);
  const queue=new Set(idle(p).filter(i=>i<=last));
  const draws={omitted:queue.size,skipped:0,canvas:0,other:0,photos:0},shots=[];
  function check(d,omit,why){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[omit,!omit,omit,0],why);
    for(const key of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(d[key])&&d[key]>=0);draws[key]+=d[key];
    }
  }
  let clock=-hz,count=log[0].count;
  assert(Number.isInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const why='packet '+i,extra=i>last,over=i>=last,j=i-last-1;
    const q=extra?{...rows[last],n:tail[j]-(tail[j-1]??age)}:rows[i];
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,why);
    clock+=q.n;
    if(!extra)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,clock)],why);
    const step=over?h.step:Math.max(0,clock),k=over?clock-step:0,ticks=Math.ceil(step/per);
    const ph=i<2||k>=length?'title':over?h.phase:'night';
    eq(r.controls,q,why+' pad');
    eq([r.i,r.clock,r.count,r.phase,r.game.steps,r.asked,r.nightSteps],[extra?null:i,origin+clock,count,ph,step,step,step],why);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],why);
    if(i>=2){
      eq([r.rule,r.t,r.result],[ticks-Number(over),Math.max(0,ticks-1)*dt,over?h.result:null],why);
      eq(r.actors.map(a=>a.id),['statue','lamp','listener']);
    }
    if(ph==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [k,0,'statue',+(k/hz).toFixed(3),k>cut],why+' catch');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(over){eq(r.reports,end.reports);eq(r.reports.length,1);}else eq(r.reports,[]);
    check(r.draws,queue.has(i),why);
    if(over||marks.includes(step)){
      const label=extra?'end-'+k:over?'interrupted':'step-'+step;
      if(!['end-120','end-180'].includes(label)){
        const n=ph==='night'||ph==='caught'&&!r.caught.black?3:1;
        shots.push([i,label,r.clock,step,n,0]);count+=n;
      }
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length,s.subject]),shots);
  const ids=new Set();
  for(const s of v.shots)for(const f of s.frames){
    check(f.draws,false,s.label);draws.photos++;ids.add(f.frame);
  }
  eq(ids.size,draws.photos);
  const r=log.at(-1),a=r.reports[0],clockLabel=clockText(win?rules.night:h.t,rules.night);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    ['title',r.rule,r.t,r.result,r.player,r.actors]);
  eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win,a.jobsFixed,a.jobs,a.clock],
    [1,seed,h.t,h.phase,win?null:'statue',win,3,jobs.map(j=>j[0]),clockLabel]);
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),win?[]:[85,120]);
  return {origin,packets:last+1,tail:tail.length,age,atEnd:r.clock,controls:hash(log.map(q=>q.controls)),
    report:a.line,shots:shots.length,draws};
}

// Independent simulation from both controllers. Compare all patrols and
// all callbacks after the proven R590 prefix. Only tolerate arithmetic
// rounding in position/angle conversions, never event or time changes.
export function history(v,p,ref){
  const {summary:s,watch:checks}=ref,win=p.name==='wait',L=p.labels;
  eq([s.steps,s.t,s.tape,v.interruption.result],[v.interruption.step,v.interruption.t,p.commands,ref.publicResult]);
  eq([v.beats.length,ref.beats.length,ref.creatures.length,checks.length,ref.frames.length],
    [s.t/dt+1,s.t/dt+1,s.t/dt+1,s.t/dt-first+1,v.interruption.i-1]);
  const residual={scalar:0,angular:0,beam:0},held=[],dark=[],requests=[],turns=[],cues=[];
  const same=(a,b,why,key='scalar')=>{
    near(a,b,key==='beam'?2**-49:key==='angular'?2**-40:2**-37,why);
    residual[key]=Math.max(residual[key],Math.abs(a-b));return b;
  };
  const pose=v.beats[first-1].track[0][4];
  for(const [i,b] of v.beats.entries()){
    const {witness:w,track,step,rule,phase,input,events,sounds,bucket,open,direct,guardNode,watch}=b;
    const {guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide,t}=w;
    const why='callback '+i;
    eq([step,t,b.holding,b.options,open,b.sentry],[i*per,i*dt,-1,[0,1,1],[1,0],[1,0]],why);
    eq(track,ref.creatures[i],why+' patrol');
    eq([b.awake,watch.t,watch.room,watch.hidden,watch.entering],[track.filter(a=>a[1]).map(a=>a[0]),t,guardNode,hidden,entering]);
    if(i<first)continue;
    const actual=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,
      node,by,hide,direct,guardNode,events,sounds,input,bucket,open,jobs:b.jobs}),target=ref.beats[i];
    for(const k of ['x','y','fx','fy','fup'])actual.input[k]=same(input[k],target.input[k],why,k.startsWith('f')?'beam':'scalar');
    for(const k of [0,1])actual.guard[k]=same(guard[k],target.guard[k],why);
    for(const k of ['direct','dist'])actual[k]=same(actual[k],target[k],why);
    eq(actual,target,why);eq(watch,checks[i-first],why+' senses');
    const active=!win&&step>=L.threshold,hit=win||step<=L.threshold;
    eq([b.jobs,b.recorder.blind,b.recorder.job.prog,b.recorder.office,hidden,watch.office,watch.seen[0][4],
      input.leave,input.flash,input.sw,input.tablet,input.bumps,input.throws,input.lures],
      [jobs,false,8,1,-1,1,-1,false,true,-1,false,[],[],[]],why+' no cover');
    if(input.hide>=0)requests.push([step,input.hide,t]);
    // The rules move to H22's map point on admission. The player
    // camera still has a distance to travel behind the cut.
    const [,x,y]=guardAt(...guard,active?21:-1);
    const q=segment({...input,x,y},v.beats[i-1].track[0][4]),lit=watch.seen[0][1];
    eq([q.lit,b.recorder.lit,lit],[hit,hit,hit],why+' ray');
    if(lit)eq(track[0][4],pose,why+' feet moved');
    (lit?held:dark).push(t);
    if(step>=L.threshold){
      const deg=angle(input.fx,input.fy);
      near(deg,hit?59:-116,2e-5,why+' world yaw');
      if(step<=L.threshold+per*2||i===v.beats.length-1)
        turns.push({step,t,deg,active,entering,hidden,seen:watch.seen[0],position:track[0][4],mode:track[0][2]});
    }
    for(const e of sounds)if(['dawn','scream','catch hit','in hiding'].includes(e.what))cues.push([t,e]);
  }
  eq(requests,win?[]:[[L.threshold,21,575.25]]);
  eq([held[0],held.at(-1),dark],[570,win?719.75:575.25,win?[]:[575.5,575.75]]);
  const clipped=[],offers=[],close=[],firsts=[];
  for(const a of ref.frames.slice(p.split-3)){
    const r=v.log[a.i],g=r.game,why='body '+a.k;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],why);
    for(const k of ['x','z'])same(g[k],a[k],why);
    for(const k of ['yaw','pitch'])same(g[k],a[k]/rad,why,'angular');
    if(r.phase!=='night')continue;
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],why+' '+k);
    if(a.panel){
      assert(r.panel,why);const turn=same(r.panel.turn,a.panel.turn,why,'angular');
      eq({...r.panel,turn},a.panel,why+' leaf');
    }else eq(r.panel,null,why+' door gone');
    eq([g.prompt??'',r.lines.join(' | ')||null,r.player.room,r.player.hidden,g.cam,r.player.cam],
      [a.prompt??'',r.prompt,'office',null,a.cam,a.cam],why+' instructions');
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,...r.inside.map(e=>e.whole)]);
    }
    if(g.focus?.kind==='hide'&&g.focus.i===21)firsts.push(a.k);
    if(r.cur?.code==='H22'){offers.push(a.k);if(r.near)close.push(a.k);}
    const cm=x=>+x.toFixed(2)||0;
    eq(r.figures,a.shown.map(({id,awake,x,z,up},j)=>({name:id,shown:j===0||awake,at:[cm(x),j?0:cm(.5*up),cm(z)]})),why+' drawing');
  }
  const uses=s.uses.filter(q=>q[0]>start),changes=s.changes.filter(q=>q[0]>start);
  eq([uses,changes],win?[[],[]]:[[[L.commit,'free']],[[L.cross,575.25,'entering']]]);
  eq(s.offer,firsts[0]);assert(close.length&&offers[0]>=s.offer);
  return {body:s.body,steps:s.steps,rules:v.beats.length,t:s.t,callbacks:hash(v.beats),actors:hash(ref.creatures),
    uses,changes,requests,turns,pose,held:held.length,dark,cues,residual,clipped,first:[s.offer,offers[0],close[0]]};
}

// Derive detection and contact from different ends of the quarter-
// second. No saved path table, path distance or target for the walker
// enters the reconstruction of its partial edge.
const grid=n=>[Math.fround(nav.x[n]),Math.fround(nav.y[n])];
function place([id,awake,,n,[x,z]],t){
  eq([id,awake],['statue',true]);
  const [a,b]=grid(n),dx=x-a,dz=z-b,edges=[];
  if(!dx&&!dz)return [n,x,z,null];
  for(let j=nav.indptr[n];j<nav.indptr[n+1];j++){
    const m=nav.indices[j],[u,v]=grid(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(nav.weights[j]);edges.push([m,w,w*f]);
  }
  eq(edges.length,1,'partial stride '+t);
  return [n,x,z,edges[0]];
}
function sight(a,b){
  const [x,z]=grid(a),[u,v]=grid(b),h=Math.max(2,Math.ceil(Math.hypot(u-x,v-z)/.1));
  for(let i=1;i<h;i++){
    const j=Math.floor((x+(u-x)*(i/h))/nav.res),k=Math.floor((z+(v-z)*(i/h))/nav.res);
    if(world.sight[j+nav.NX*k])return false;
  }
  return true;
}
export function exposure(v,p){
  const {catchR,statue:S,flash,player}=rules,take=p.name==='take',L=p.labels;
  eq([catchR,flash.half,flash.range,S.seeLit,player.hideEnter],[1,25,14,30,1.2]);
  const window=[],hits=[],cups=[],seen=[],locks=[],before=[],after=[];
  // An earlier admission counted down in whole rules ticks. The
  // simulation retains the remainder until the next admission.
  const inactive=player.hideEnter-Math.ceil(player.hideEnter/dt)*dt;
  eq(v.beats[first-1].witness.entering,inactive);assert(inactive<=0);
  let error=0;
  for(const [j,b] of v.beats.slice(first).entries()){
    const {step:k,witness:{guard,t,entering,hidden},watch,track,input}=b,prev=v.beats[first+j-1].track[0];
    const inMotion=take&&k>=L.threshold;
    const foot=guardAt(...guard,inMotion?21:-1),[n,x,y]=foot;
    eq([n,watch.room,hidden,watch.seen[0][4],input.flash],[b.guardNode,n,-1,-1,true],t+' rules position');
    eq(entering,inMotion?player.hideEnter-(k-L.threshold)/hz:inactive,t+' entry timer');
    const prior=place(prev,t),now=place(track[0],t),a=separation(prior,foot),d=separation(now,foot);
    const [watched,held,path,direct]=watch.seen[0],line=sight(prior[0],n);
    const saw=line&&a.direct<=S.seeLit,light=segment({...input,x,y},prev[4]);
    const contact=!held&&saw&&(inMotion?track[0][2]==='chase'&&d.path<=catchR+.5:
      d.direct<=catchR&&d.path<=catchR+1.2);
    const err=Math.max(Math.abs(light.d-a.direct),Math.abs(path-d.path),Math.abs(direct-d.direct));
    near(err,0,2**-37,t+' pursuit distance');error=Math.max(err,error);
    eq([watched,held,!!b.caught],[saw,light.lit,contact],t+' pre-move light and post-move catch');
    eq(b.events.filter(e=>e.type==='found'||e.type==='hide'),[],t+' premature locker credit');
    if(saw)seen.push(t);
    if(contact)hits.push(t);
    if(held){eq(now,prior,t+' moved while lit');locks.push(t);}
    if(inMotion)cups.push(t);
    before.push(a.direct);after.push(d.path);
    if(!j||k>=L.threshold-per&&k<=L.threshold+2*per||j+first===v.beats.length-1){
      window.push({k,t,guard,node:n,target:[x,y],at:track[0][4],mode:track[0][2],entering,saw,held,
        line,angle:light.angle,clear:light.clear,prior:a,after:d,contact});
    }
  }
  eq([hits,cups,locks.length],take?[[575.75],[575.25,575.5,575.75],22]:[[],[],600]);
  return {n:before.length,seen:seen.length,hits,entering:cups,held:locks.length,error,window,
    minSight:Math.min(...before),minPath:Math.min(...after)};
}

// The left glove must actually follow the hinge. Don't count squeezing
// air, hitting a trigger, a press on a previous step, or a fake prompt.
export function door(v,p){
  const L=p.labels,take=p.name==='take',rows=[],entries=[];
  const handle='Left grip on the edge, pulled open: hide in here (Office locker)';
  const ref=get(v,p,'watch'),before=get(v,p,'threshold'),first=get(v,p,'offer');
  const width=W.aside*2,pivot=[grip[0]-width,grip[1],grip[2]];
  const names=['offer','grasp','arc-50','arc-100','arc-150','arc-199','commit','open-hand','threshold'];
  const depth=[0,0,50,100,150,199,...Array(3).fill(take?201:199)];
  eq([ref.game.steps,ref.pulses,pivot.map(sq),width,W.back],[start,6,[21.02,1.02,39.15],.36,.4]);
  let pull=0,maximum=0,rotation=0,dist=0,prior=[ref.game.x,ref.game.z];
  for(const r of v.log.slice(p.split,get(v,p,'brake').i+1)){
    const {game:g,controls:q}=r,pt=[g.x,g.z];
    eq([g.pace,g.phase,g.crouch,q.n,q.left.buttons[3],q.right.axes[2],g.tablet,r.pulses],
      ['sneak','free',false,1,0,-.1875,false,6]);
    const step=gap(pt,prior);near(step,rules.player.sneak/hz,1e-8,'sneak');
    dist+=step;prior=pt;
  }
  eq(L.brake-start,288);near(dist,4.8,1e-8,'approach');near(gap(prior,[slowMark[0],slowMark[2]]),0,1e-9,'stop');
  for(const [i,key] of names.entries()){
    const r=get(v,p,key),{game:g,cur:c,panel,controls:q,hand,bar}=r;
    const k=g.steps,pressed=k>=L.grasp&&k<=L.commit,accepted=take&&k>=L.commit,mm=depth[i];
    eq([g.phase,g.pace,g.crouch,r.player.hidden,g.torch,g.tablet,r.fit.leftShown,r.fit.rightShown,
      q.left.buttons[1],q.left.buttons[0],q.right.buttons[1],q.right.buttons[0]],
      ['free','still',false,null,true,false,true,true,+pressed,0,0,0],key+' hands');
    eq([c.code,c.mode,c.kind,c.open,c.given,c.rest,c.way,c.need,c.held,c.spent,r.prompt,r.pulses,r.near],
      ['H22','in','shut',true,true,grip,[0,0,-1],W.pull,pressed,pressed&&accepted,handle,6+Number(accepted),true],key);
    if(accepted)eq(r.last,{code:'H22',mode:'in',kind:'shut',open:true,step:L.commit-1});
    else eq(r.last,ref.last,key+' previous request');
    near(gap(hand,edge(mm/1000)),0,2e-6,key+' glove');
    if(pressed)pull=Math.min(W.pull,mm/1000);
    else pull=Math.max(0,pull-q.n/hz*W.pull/W.back);
    near(c.d,pull,2e-6,key+' travel');
    const end=edge(c.d),mid=pivot.map((x,j)=>(x+end[j])/2),deg=Math.asin(c.d/width)/rad;
    const err=Math.max(gap(bar,end),gap(c.handle,end),gap(panel.at,mid),Math.abs(gap(pivot,bar)-width));
    near(err,0,1e-12,key+' hinge');near(panel.turn,deg,1e-9,key+' angle');
    eq([panel.wide,r.inner],[width,null]);maximum=Math.max(maximum,err);rotation=Math.max(rotation,deg);
    rows.push({key,k,t:r.t,mm,held:c.held,spent:c.spent,travel:c.d*1000,deg,offset:gap(hand,bar)*1000,
      pulses:r.pulses,prompt:r.inside.map(e=>e.whole)});
  }
  const duration=hz*rules.player.hideEnter;
  eq([duration,L.threshold,L.cross,L.slat,before.game.steps],[72,34515,34516,34592,34515]);
  for(const r of v.log.slice(before.i+1,v.interruption.i)){
    const {game:g,veil,pulses,hide,player}=r,k=g.steps,a=take?(k-L.threshold)/duration:0;
    assert(a>=0&&a<1);
    eq([g.phase,pulses,g.pace,g.torch,player.hidden,hide.on,veil.cut,veil.dark,r.controls.left.buttons[1]],
      [take?'entering':'free',6+Number(take),'still',true,null,false,+take,+take,0],'door state '+k);
    near(g.x,prior[0]+a*(H.x-prior[0]),1e-12,'entry x');near(g.z,prior[1]+a*(H.y-prior[1]),1e-12,'entry z');
    if(take)entries.push([k,r.t,g.x,g.z,veil.dark]);
  }
  const end=v.log[v.interruption.i-1];
  if(!take)eq([end.game.phase,end.cur?.d,end.pulses,end.player.hidden],['free',0,6,null]);
  else eq([entries.length,end.game.steps,v.beats.at(-1).caught],[8,34544,'getting in']);
  return {dist,ticks:L.brake-start,position:prior,grasp:L.grasp,pivot,width,maximum,rotation,reach:gap(first.hand,grip),
    rows,entries,duration,ends:end.game.steps};
}

// Recover the world-space lamp from controller orientation, not from
// the other lamp reading. On the first cut the rules used the old
// orientation, then the rig turned; that is not a turn of the wrist.
export function light(v,p){
  const L=p.labels,take=p.name==='take',rows=v.log.slice(p.split-1,v.interruption.i);
  const unit=a=>new Vector3(...a),up=unit([0,1,0]),turns=[],samples=[];
  const frozen=m=>hash([m.root,m.mesh,m.bones]),held=frozen(rows[0].meter);
  const right=get(v,p,'brake').controls.right.rot;
  const error={origin:0,axis:0,lag:0,rig:0,ray:0,beam:0};
  const check=(id,n,k,tol=2e-6)=>{near(n,0,tol,k+' '+id);error[id]=Math.max(error[id],Math.abs(n));};
  let facing=54;
  for(const r of rows){
    const {controls:q,meter:m,torch:t,game:g,rig,head,fit}=r,k=g.steps;
    const rot=new Euler(0,rig.yaw*rad,0,'YXZ'),base=unit([rig.x,rig.y,rig.z]);
    eq([r.phase,m.shown,t.on,m.on,m.pos,m.aim],['night',true,true,true,t.pos,t.aim],'world lamp '+k);
    if(r.actors[0].lit)eq(frozen(m),held,'held mesh '+k);
    const pos=unit(q.right.pos).applyEuler(rot).add(base);
    const axis=unit([0,0,-1]).applyQuaternion(new Quaternion(...q.right.rot).normalize()).applyEuler(rot);
    const drawn=unit(t.aim).sub(unit(t.pos)).normalize(),yaw=angle(drawn.x,drawn.z);
    check('origin',pos.distanceTo(unit(t.pos)),k);check('axis',axis.distanceTo(drawn),k);
    // The lens rotation was read back as a second Float32 transform.
    // Get the stick delta from the pad and local head pose instead of
    // subtracting independently rounded lens and body Euler angles.
    const pose=mat4.fromRotationTranslation(mat4.create(),q.head.slice(3),q.head);
    const h=mat4.getRotation(quat.create(),pose);
    const localHead=new Euler().setFromQuaternion(new Quaternion(...quat.normalize(h,h)),'YXZ').y/rad;
    const delta=-q.right.axes[2]*XR.turn.smooth/hz;
    const inputYaw=facing+q.n*delta;
    const change=take&&k===L.cross?inputYaw+localHead:0;
    facing=inputYaw-change;
    check('lag',fit.body.look-(facing+localHead),k,1e-9);
    check('rig',rig.yaw-(facing-delta),k,1e-9);
    const intent=unit(r.intent.beam.dir).normalize();
    const prior=drawn.clone().applyAxisAngle(up,(inputYaw-rig.yaw)*rad);
    check('ray',prior.distanceTo(intent),k);
    if(k>=L.brake){
      eq(q.right.rot,right,'wrist changed at '+k);
      const after=take&&k>=L.cross;
      near(yaw+delta,after?-116:59,2e-5,'lamp after last stick step '+k);
      near(rig.yaw+delta,after?-40:135,2e-5,'rig heading '+k);
      const local=axis.clone().applyAxisAngle(up,-rig.yaw*rad);
      if(k<=L.cross+28||r===rows.at(-1))
        turns.push({k,rig:rig.yaw,head:head.yaw,local:angle(local.x,local.z),yaw,intent:angle(intent.x,intent.z),
          lit:r.actors[0].lit,black:r.veil.dark,held:frozen(m)===held});
    }
    if(k%per===0){
      const b=v.beats[k/per].input,h=Math.hypot(prior.x,prior.z);
      check('beam',gap([b.fx,b.fy,b.fup,b.fh],[prior.x/h,prior.z/h,prior.y/h,t.pos[1]]),k);
      eq([b.x,b.y,b.flash],[g.x,g.z,true]);samples.push(k);
    }
  }
  assert(samples.includes(L.threshold));
  return {steps:rows.length,held,samples,error,right,turns};
}
