// R590. Read back the same two pads from title; the headset and the
// simulation are separate visits. No pose, patrol or checkpoint crosses
// between them. One step in a loss animation is NOT a step of the guard.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Euler,Quaternion,Vector3} from 'three';
import {seed,start,prove,grip} from './locker-dash-route.mjs';
import {idle} from './locker-dash-live.mjs';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {hash,hz,per,dt,nav,rules} from './listener-walk.mjs';
import {gap,near} from './return-xr-trace.mjs';
import {segment} from './hand-beam-trace.mjs';
import {guardAt,separation} from './listener-geometry.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,first=Math.ceil(start/per);
const hitAt=34276,end=(hitAt-1)/hz,ident='listener',jobs=[['J3',222.75],['J6',343.5],['J11',565.75]];
eq([first,hz,per,dt,seed,end],[2280,60,15,.25,19,571.25]);
const stamp='96708fb162963c5955c5df202720f216c76f80d35d2141becb37146228d94a60';
const key='169e7af84e3097da96471c56c05ed5526ba8c76ffd59c69c498353f6cab6637f';

export function prefix(v,p,old){
  const {v:c,visit}=old;
  eq([visit,v.mode,p.name,p.split,v.commands,p.commands],[key,'dash','dash',1314,stamp,stamp]);
  eq([v.summary,v.script,v.version,v.card,v.iwer,v.query],[c.summary,c.script,c.version,c.card,c.iwer,c.query]);
  const inputs=prove(p);
  eq(inputs.prefix,'81c4f4d07758ae50ab748e0d0fce186f437887bdc6fea375d803625a5f07228a');
  // The number of diagnostic pictures differs. Compare the controller,
  // physical camera, actor readings and actual recorded game instead.
  const frames=h=>h.log.slice(0,p.split).map(r=>[r.controls,r.phase,r.game,r.head,r.rig,r.torch,r.player,
    r.actors,r.figures,r.meter,r.pulses,r.hand,r.cur,r.near,r.panel]);
  const states=hash(frames(v)),beats=hash(v.beats.slice(0,first).map(({watch,...b})=>b));
  eq(states,hash(frames(c)),'different game or poses before leaving the recorder');
  eq(beats,hash(c.beats.slice(0,first)),'different night before leaving the recorder');
  const k=p.split-1,last=v.log[k];
  eq([last.game.steps,last.t,last.game.tablet,last.torch.on,last.game.pace,last.pulses],[start,569.75,false,true,'still',6]);
  eq([c.interruption.step,c.interruption.t,c.interruption.result.caughtBy],[34306,571.75,'statue']);
  eq([c.log[k+1].controls.right.buttons[0],v.log[k+1].controls.right.buttons[0]],[1,0]);
  const photos=[p.labels['court-feed'],p.labels['next-feed']].map((s,i)=>{
    const r=v.log.find(r=>r.game.steps===s),z=r.climate.words;
    eq([r.phase,r.game.tablet,z.camera,z.jobs,z.noPicture],['night',true,4+i,[],null]);
    assert(r.recorder.feed.calls>0&&r.recorder.feed.triangles>0);
    return [s,z.camera,r.recorder.feed.drawn];
  });
  const a=c.shots.find(h=>h.step===start);
  eq(a.head,v.shots[0].head);
  return {visit,inputs:inputs.prefix,states,beats,shared:p.split,rules:first,photos,
    from:c.interruption.t,to:v.interruption.t,oldRGB:a.frames[0].image.rgb,newRGB:v.shots[0].frames[0].image.rgb};
}

export function packets(v,p){
  const {first:f,interruption:hit,log}=v,{rows,timeline,payload:{marks,after}}=p;
  eq([v.stop,v.device,v.before,v.version,/SwiftShader/.test(v.card)],[null,'Meta Quest 3',{phase:'title',night:0},'159.0.8154.6',true]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  const last=hit.i,t=log[last],origin=log[2].clock,shots=[],queue=idle(p).filter(i=>i<=last);
  eq([hit.step,hit.t,hit.catch.steps,hit.result.caughtBy,hit.result.jobsFixed],[hitAt,end,0,ident,3]);
  eq(hit,{i:last,clock:t.clock,step:t.game.steps,phase:'caught',t:t.t,result:t.result,catch:t.catch});
  eq([timeline[last].k,hit.clock,log.length,p.labels.grasp],[hitAt,origin+hitAt,last+1+after.length,hitAt+1]);
  eq(queue,Array.from({length:p.split-4},(_,i)=>i+3));
  const draws={omitted:queue.length,skipped:0,canvas:0,other:0,photos:0},skip=new Set(queue);
  function inspect(q,omit,why){
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[omit,!omit,omit,0],why);
    for(const key of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(q[key])&&q[key]>=0);draws[key]+=q[key];
    }
  }
  const {turn,face,black}=rules.stage.catch,cut=Math.round((turn+face)*hz),duration=Math.round((turn+face+black)*hz);
  let k=-hz,count=log[0].count;
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  for(const [i,r] of log.entries()){
    const why='packet '+i,tail=i>last,j=i-last-1,over=i>=last;
    const q=tail?{...rows[last],n:after[j]-(after[j-1]??0)}:rows[i];
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,why);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],why);
    const age=over?k-hitAt:0,step=over?hitAt:Math.max(k,0),ticks=Math.ceil(step/per);
    const phase=i<2||age>=duration?'title':over?'caught':'night';
    eq(r.controls,q,why+' pads');
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps],[tail?null:i,phase,origin+k,count,step,step,step],why);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],why);
    if(i>=2){
      eq([r.rule,r.t,r.result],[ticks-Number(over),Math.max(0,ticks-1)*dt,over?hit.result:null],why);
      eq(r.actors.map(a=>a.id),['statue','lamp','listener']);
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
         [age,2,ident,+(age/hz).toFixed(3),age>cut],why+' lunge');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(over){eq(r.reports,t.reports);eq(r.reports.length,1);}else eq(r.reports,[]);
    inspect(r.draws,skip.has(i),why);
    if(over||marks.includes(step)){
      const label=tail?'end-'+age:over?'interrupted':'step-'+step;
      if(!['end-120','end-180'].includes(label)){
        const n=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
        shots.push([i,label,r.clock,step,n,step===start?0:2]);count+=n;
      }
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length,s.subject]),shots);
  const ids=new Set();
  for(const s of v.shots)for(const f of s.frames){
    inspect(f.draws,false,s.label);draws.photos++;ids.add(f.frame);
  }
  eq(ids.size,draws.photos);
  const r=log.at(-1),a=r.reports[0];
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    ['title',r.rule,r.t,r.result,r.player,r.actors]);
  eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win,a.jobsFixed,a.jobs,a.clock],
    [1,seed,end,'caught',ident,false,3,jobs.map(j=>j[0]),clockText(end,rules.night)]);
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  return {origin,packets:last+1,tail:after.length,atEnd:r.clock,controls:hash(log.map(q=>q.controls)),
    report:a.line,shots:shots.length,draws};
}

// Match a rules callback with the last FULLY completed body step.
// The 'watch' array records all three kinds of detection, even when
// another creature ends the current night first.
export function history(v,p,ref){
  const s=ref.summary;
  eq([s.steps,s.t,s.tape,v.interruption.result],[hitAt,end,stamp,ref.publicResult]);
  eq([v.beats.length,ref.beats.length,ref.creatures.length,ref.watch.length,ref.frames.length],
    [end/dt+1,end/dt+1,end/dt+1,end/dt-first+1,v.interruption.i-1]);
  const residual={scalar:0,angular:0,beam:0},readings=[];
  const same=(a,b,name,kind='scalar')=>{
    near(a,b,kind==='beam'?2**-49:kind==='angular'?2**-40:2**-37,name);
    residual[kind]=Math.max(residual[kind],Math.abs(a-b));return b;
  };
  for(const [i,b] of v.beats.entries()){
    const {witness:w,track,step,rule,phase,input,events,sounds,bucket,open,direct,guardNode,watch}=b;
    const {guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide,t}=w;
    const why='rule '+i;
    eq([step,t,b.holding,b.options,open,b.sentry],[i*per,i*dt,-1,[0,1,1],[1,0],[1,0]],why);
    eq(track,ref.creatures[i],why+' patrol');
    eq([b.awake,watch.t,watch.room,watch.hidden,watch.entering],[track.filter(a=>a[1]).map(a=>a[0]),t,guardNode,hidden,entering]);
    if(i<first)continue;
    const actual=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,
      node,by,hide,direct,guardNode,events,sounds,input,bucket,open,jobs:b.jobs}),target=ref.beats[i];
    for(const k of ['x','y','fx','fy','fup'])actual.input[k]=same(input[k],target.input[k],why,k.startsWith('f')?'beam':'scalar');
    for(const k of [0,1])actual.guard[k]=same(guard[k],target.guard[k],why);
    for(const k of ['direct','dist'])actual[k]=same(actual[k],target[k],why);
    eq(actual,target,why);eq(watch,ref.watch[i-first],why+' senses');
    eq([b.jobs,b.recorder.blind,b.recorder.job.prog,b.recorder.sees,b.recorder.lit,b.recorder.office,watch.hidden,
      input.hide,input.leave,input.flash,input.sw,input.tablet,input.bumps,input.throws,input.lures],
      [jobs,false,8,true,true,1,-1,-1,false,true,-1,false,[],[],[]],why+' no invented cover');
    const old=v.beats[i-1].track[0][4],test=segment(input,old);
    eq([test.lit,track[0][4],watch.seen[0].slice(0,2)],[true,old,[true,true]],why+' hold');
    readings.push({step,t,pace:watch.mode,angle:test.angle,h:test.h,at:old,d:test.d,position:guard,
      heard,noise,mode,range:dist,direct,listener:at,events});
  }
  const markers=[],offered=[],clipped=[],prompt=[];
  for(const a of ref.frames.slice(p.split-3)){
    const r=v.log[a.i],g=r.game,why='body '+a.k;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],why);
    for(const k of ['x','z'])same(g[k],a[k],why);
    for(const k of ['yaw','pitch'])same(g[k],a[k]/rad,why,'angular');
    if(r.phase!=='night')continue;
    for(const k of ['pulses','last','near','bar','cur','inner','panel'])eq(r[k],a[k],why+' '+k);
    eq([g.prompt??'',r.lines.join(' | ')||null,r.player.room,r.player.hidden,r.pulses,g.cam,r.player.cam],
      [a.prompt??'',r.prompt,'office',null,6,a.cam,a.cam],why+' instructions');
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(g.focus?.kind==='hide'){
      eq([g.focus.i,a.focus,r.prompt],[21,'H22','Left grip on the edge, pulled open: hide in here (Office locker)']);
      prompt.push(a.k);
    }
    if(r.cur?.code==='H22'){
      eq([r.cur.mode,r.cur.kind,r.cur.open,r.cur.held,r.cur.d,r.controls.left.buttons[1]],
        ['in','shut',true,false,0,0],why+' offered, not used');
      offered.push([a.k,r.near,gap(r.hand,grip)]);
    }
    if(a.label)markers.push([a.label,a.k,a.t,a.phase,a.pace,g.x,g.z,r.prompt]);
  }
  const before=v.log[v.interruption.i-1],touched=offered.filter(q=>q[1]);
  eq([before.game.steps,before.cur.code,before.near,before.pulses,before.game.phase,before.game.pace],
    [hitAt-1,'H22',true,6,'free','still']);
  near(gap(before.hand,grip),0,1e-5,'left hand reached the handle');
  // The source consumes focus BEFORE movement. The body computes a
  // fresh offer AFTER movement. They need not agree on the first step.
  eq([s.offer,prompt[0],offered[0][0],touched[0][0]],[34250,34250,34251,34267]);
  eq(prompt.slice(1),offered.map(e=>e[0]));
  eq([s.uses.filter(a=>a[0]>start),s.changes.filter(a=>a[0]>start),v.beats.at(-1).caught],
    [[],[],'travel']);
  eq([prompt.at(-1),clipped],[hitAt-1,[]]);
  // The rule uses the highest pace in the completed quarter, whereas
  // the displayed pace falls to still immediately at the brake.
  eq(ref.steps.slice(-per-1,-1).map(a=>a[4]),[...Array(8).fill('run'),...Array(7).fill('still')]);
  eq(v.beats.at(-1).input.pace,'run');
  return {body:s.body,steps:s.steps,rules:v.beats.length,t:s.t,callbacks:hash(v.beats),actors:hash(ref.creatures),residual,
    offered,prompt,firstNear:touched[0][0],planned:p.labels.grasp,last:offered.at(-1),markers,clipped,readings};
}

// Normalized left stick in head space. Use the heading AFTER a smooth
// right-stick turn. Each coordinate is clipped separately by the game.
const grid=readFileSync('data/free.u8'),R=rules.hand.body;
eq(grid.length,nav.NX*nav.NY);
function free(x,z){
  return [-R,R].every(i=>[-R,R].every(j=>grid[Math.floor((z+j)/nav.res)*nav.NX+Math.floor((x+i)/nav.res)]===1));
}
export function crossing(ref){
  const {steps,plan:p}=ref,L=p.labels;
  let [x,z]=steps[start-1],length=0,turn=0,error=0;
  const clicked=[],blocked=[],from=[x,z],positions=[];
  const dead=u=>Math.abs(u)<XR.stick.dead?0:u;
  for(let i=p.split;i<p.timeline.length;i++){
    const a=p.timeline[i],c=p.rows[i];
    if(a.k>L.brake)break;
    eq([c.n,a.k],[1,start+positions.length+1]);
    const [u,w]=c.left.axes.slice(2).map(dead),len=Math.hypot(u,w);
    if(c.left.buttons[3])clicked.push(a.k);
    const [bx,bz,yaw,,pace,phase,,torch,tablet]=steps[a.k-1];
    eq([pace,phase,torch,tablet],['run','free',true,false]);
    const cos=Math.cos(yaw),sin=Math.sin(yaw),d=rules.player[pace]/hz;
    const dx=d*(cos*u+sin*w)/len,dz=d*(cos*w-sin*u)/len,old=[x,z];
    if(free(x+dx,z))x+=dx;else blocked.push([a.k,'x']);
    if(free(x,z+dz))z+=dz;else blocked.push([a.k,'z']);
    length+=gap([x,z],old);turn-=dead(c.right.axes[2])*XR.turn.smooth/hz;
    positions.push([x,z]);error=Math.max(error,gap([bx,bz],[x,z]));
  }
  eq([clicked,blocked,positions.length,turn],[[L.launch],[],72,81]);
  near(error,0,1e-10,'path');near(length,4.8,1e-10,'sprint length');
  for(const step of steps.slice(L.brake))eq(step.slice(0,2),steps[L.brake-1].slice(0,2));
  return {from,to:[x,z],steps:positions.length,turn,error,length,clicked,dist:gap(from,[x,z]),hash:hash(positions)};
}

// No catch-light pose belongs to the defensive wrist. Check the last
// free packet instead and track the exact frozen skin across the run.
export function handLight(v,p){
  const live=v.log.slice(p.split-1,v.interruption.i),core=m=>[m.root,m.mesh,m.bones];
  const original=hash(core(live[0].meter)),error={position:0,direction:0,yaw:0,reading:0},samples=[];
  const unit=a=>new Vector3(...a);
  const check=(name,d,why)=>{
    near(d,0,2e-6,why+' '+name);error[name]=Math.max(error[name],d);
  };
  for(const r of live){
    const {meter:m,controls:c,torch:t,rig:g,head,game}=r,k=game.steps;
    eq([r.phase,m.shown,t.on,m.on,m.pos,m.aim,r.actors[0].lit,hash(core(m))],
      ['night',true,true,true,t.pos,t.aim,true,original],'held pose '+k);
    const rot=new Euler(0,g.yaw*rad,0,'YXZ'),base=unit([g.x,g.y,g.z]);
    const expected=unit(c.right.pos).applyEuler(rot).add(base);
    const axis=new Vector3(0,0,-1).applyQuaternion(new Quaternion(...c.right.rot).normalize()).applyEuler(rot);
    const d=unit(t.aim).sub(unit(t.pos)).normalize(),off=(r.fit.body.look-head.yaw)*rad;
    check('position',expected.distanceTo(unit(t.pos)),k);
    check('direction',axis.distanceTo(d),k);
    const lag=Math.atan2(Math.sin(off),Math.cos(off));
    check('yaw',Math.abs(lag/rad+c.right.axes[2]*XR.turn.smooth/hz),k);
    const now=d.applyAxisAngle(unit([0,1,0]),lag);
    check('direction',now.distanceTo(unit(r.intent.beam.dir).normalize()),k);
    if(k%per===0){
      const b=v.beats[k/per].input,h=Math.hypot(now.x,now.z);
      check('reading',gap([b.fx,b.fy,b.fup,b.fh],[now.x/h,now.z/h,now.y/h,t.pos[1]]),k);
      eq([b.x,b.y,b.flash],[game.x,game.z,true]);samples.push(k);
    }
  }
  eq(samples,[34200,34215,34230,34245,34260,34275]);
  return {poses:live.length,held:original,error,samples};
}

// Hearing uses a path to the guard BEFORE the creature moves. The
// contact and music rules use separate, post-movement distances.
// Refit partial links from measured positions, not a goal or patrol
// ID, then solve the graph independently of the simulation's table.
function onLink({node:n,at:[x,z],t}){
  const {indptr,indices,weights}=nav;
  const point=i=>[Math.fround(nav.x[i]),Math.fround(nav.y[i])];
  const [a,b]=point(n),dx=x-a,dz=z-b;
  if(!dx&&!dz)return [n,x,z,null];
  const links=[];
  for(let k=indptr[n];k<indptr[n+1];k++){
    const m=indices[k],[u,v]=point(m),sx=u-a,sz=v-b;
    const f=(sx*dx+sz*dz)/(sx*sx+sz*sz);
    if(f<=0||f>1||Math.hypot(dx-f*sx,dz-f*sz)>2**-44)continue;
    const w=Math.fround(weights[k]);links.push([m,w,w*f]);
  }
  eq(links.length,1,'Listener not on a unique map edge at '+t);
  return [n,x,z,links[0]];
}

export function pursuit(v){
  const {music,listener:l,stage:{catch:c}}=rules,subject='listener';
  const after=+(c.turn/2+c.face*c.lunge).toFixed(3),rows=[],heard=[],musicPeriods=[],cue=[],contacts=[];
  eq([l.hearRun,l.touch,l.memory,music,after,v.query.sound],[20,.8,2.5,16,.4,0]);
  let last=v.beats[first-1].witness.heard,error=0;
  eq(v.beats[first-1].witness.mode,'patrol');
  const rounded=d=>+d.toFixed(2);
  for(const [i,b] of v.beats.entries()){
    const {witness:w,sounds,input,track}=b,{t,guard,hidden,mode,dist,at}=w;
    if(t<542)continue;
    const ids=track.map(([id,awake])=>[id,awake]);
    eq(ids,[['statue',true],['lamp',true],[subject,true]]);
    const expected=[];
    for(const [[who],j] of track.map((a,k)=>[a,k])){
      const far=b.watch.seen[j][2];
      if(far<=music)expected.push({who,far:rounded(far),within:music});
    }
    eq(sounds.filter(s=>s.what==='music'),[{what:'music',near:expected}],t+' warning');
    eq(b.watch.seen[2].slice(2,4),[dist,b.direct],t+' discrepancy');
    if(dist<=music&&t<end){
      const p=musicPeriods.at(-1);
      if(p&&p[1]===t-dt)p[1]=t;
      else musicPeriods.push([t,t]);
    }
    if(i<first)continue;
    const id='Listener '+t,previous=v.beats[i-1].witness;
    const feet=guardAt(...guard),where=separation(onLink(previous),feet),post=separation(onLink(w),feet);
    eq([hidden,w.entering>0,b.phase,guard,b.guardNode,w.hide],[-1,false,'free',[input.x,input.y],feet[0],-1],id);
    eq([track[2][2],track[2][3],track[2][4],track[2][6],track[2][8]],[mode,w.node,at,w.heard,true]);
    near(post.path,dist,2**-37,id+' walkable');near(post.direct,b.direct,2**-37,id+' direct');
    error=Math.max(error,Math.abs(post.path-dist),Math.abs(post.direct-b.direct));
    const run=input.pace==='run';
    assert(run||input.pace==='still');
    eq(w.sound,run?[{node:feet[0],r:l.hearRun,loud:true,byPlayer:true,hide:-1,what:'run',self:true}]:[],id);
    const audible=run&&where.path<=l.hearRun;
    if(audible){last=t;heard.push(t);}
    eq([w.heard,w.heard===t],[last,audible],id+' footstep');
    const age=t-last,fresh=['hunt','search'].includes(mode)&&age<=l.memory;
    const contact=fresh&&post.direct<=l.touch&&post.path<=l.touch+1.2;
    if(contact)contacts.push(t);
    eq(contact,!!b.caught,id+' contact');
    const named=sounds.filter(s=>s.who===subject);
    const hit=named.filter(s=>['hunt starts','scream','sting','catch hit'].includes(s.what));
    const event=b.events.filter(e=>e.who===subject).map(e=>e.type);
    eq(event,i===first?['hunt']:contact?['caught']:[],id+' listener event');
    const planned=i===first?[{what:'sting',who:subject},{what:'hunt starts',who:subject}]:
      contact?[{what:'scream',who:subject},{what:'catch hit',who:subject,after}]:[];
    eq(hit,planned,id+' cues');
    if(hit.length)cue.push([t,hit]);
    // The music follows walkable range, the positional emitter reports
    // direct range. A wall or diagonal can make the two disagree.
    eq(named.filter(q=>q.what==='creature').map(q=>[q.mode,q.x,q.z,q.far]),
      [[mode,...at.map(rounded),rounded(post.direct)]],id+' sound position');
    eq(sounds.filter(s=>s.what==='steps').map(s=>s.pace),run?['run']:[],id+' steps');
    eq(sounds.filter(s=>s.what==='breath').map(s=>s.how),['fast'],id+' breath');
    rows.push({t,mode,pace:input.pace,where,post,age,audible,contact,at});
  }
  eq(contacts,[end]);eq(rows.length,6);eq(cue.map(a=>a[0]),[570,end]);
  eq(heard,rows.map(q=>q.t));assert(rows.some(q=>q.post.path-q.post.direct>.1));
  eq(musicPeriods.at(-1)[1],end-dt);
  return {heard,first:heard[0],contact:contacts[0],lead:end-heard[0],memory:l.memory,radius:l.hearRun,touch:l.touch,
    error,rows,musicPeriods,cue,after,output:false};
}
