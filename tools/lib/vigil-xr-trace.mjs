// R582. Verify the full office visit, including the unchanged R581
// route. A retained recording proves continuity, but is not required
// to play this one. The earlier data NEVER supplies inputs or world state.
import assert from 'node:assert/strict';
import {hz,per,dt,hash,rules,nav,map} from './listener-walk.mjs';
import {readFileSync} from 'node:fs';
import {prefix,modes,seed,afterDawn} from './vigil-xr-route.mjs';
import {near,gap,named} from './sentry-xr-trace.mjs';
import {XR} from '../../src/xr/numbers.js';
export {near,gap,named};

const eq=assert.deepEqual,deg=180/Math.PI;
export const first=36388,from=606.25,initial=from/dt+1;
eq([hz,per,dt,seed,initial],[60,15,.25,19,2426]);
const previousBody='31bed7e197b6339f389535d532771b8358ff98f4aed21ff98dce89415db58db7';
const previousTrack='94792e631dbcd22149ca061dbd5a8b7975aa49fc4968bc119b780b0b8fc90784';

export function sameNight(v,p){
  const log=v.log.slice(0,p.cut),beats=v.beats.slice(0,initial).map(({watch,...b})=>b);
  const poses=log.map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw}));
  const pin={tape:hash(log.map(r=>r.controls)),rules:hash(beats),poses:hash(poses),
    track:hash(beats.map(b=>b.track)),figures:hash(log.map(r=>r.figures))};
  eq(pin.tape,prefix);
  eq(pin.rules,'f83d668b026cb3ad212c27b71784ccda03104c598b3f391fe04df5f313b02765','R581 rules');
  eq(pin.poses,'6b42314f3e58d3bece7d51039eb52d4b97d95186a724bb9e85071cbd630a6cb4','R581 poses');
  eq(pin.track,previousTrack,'R581 patrol');
  eq(pin.figures,'4926256c727600ab7601a8984badfc3925a8841519f8cb346cecf9910ad43db1','R581 display');
  const r=log.at(-1);
  eq([log.length,r.game.steps,r.t,r.game.phase,r.player.hidden,r.pulses,r.game.torch,r.game.tablet,
    r.climate.words,r.alerts.map(j=>[j.code,j.brokeAt,j.fixedAt])],
    [1069,first,from,'free',null,6,false,false,null,[['J3',30,222.75],['J6',285.25,343.5],['J11',532.25,602.5]]]);
  eq(v.commands,hash(p.rows));
  return pin;
}

// Rebuild the expected sampling clock, including the rest of a packet
// that crossed the end of play. A long packet never grants any free body steps.
export function packets(v,p){
  const {log,interruption:hit,first:f}=v,{rows,timeline,after,payload:{marks}}=p;
  eq([v.stop,v.device,v.before],[null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq([rows.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),!!hit],[[[0,0],[60,0],[0,1]],true]);
  const origin=log[2].clock,last=hit?.i??rows.length-1,extra=[],shots=[];
  assert(Number.isSafeInteger(origin)&&origin>=hz&&last>=3&&last<rows.length);
  const win=hit.phase==='dawn',limit=hz*(win?rules.stage.dawn.doors+rules.stage.dawn.words:3);
  if(hit){
    const r=log[last];let a=hit.clock-origin-hit.step;
    if(win)eq([hit.i,a,hit.catch],[rows.length-1,15,null]);
    else eq([hit.phase,hit.catch.steps],['caught',a]);
    assert(Number.isSafeInteger(a)&&a>=0&&a<rows[last].n);
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock,timeline[last].k],[hit.t*hz+1,origin+hit.step+a,hit.step+a]);
    for(const k of (win?afterDawn:after))if(k>a){extra.push({n:k-a,k});a=k;}
  }
  eq(log.length,last+1+extra.length);
  let k=-hz,count=log[0].count;
  assert(Number.isSafeInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const id='packet '+i,tail=extra[i-last-1],ended=!!hit&&i>=last;
    const q=tail?{...rows[last],n:tail.n}:rows[i];
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,id);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id);
    const step=ended?hit.step:Math.max(0,k),age=ended?k-step:0;
    const phase=i<2||age>=limit?'title':ended?hit.phase:'night';
    eq(r.controls,q,id+' input');
    if(i>2)eq([q.left.buttons[0],q.right.buttons[0]],[0,+(k===8882)],id+' only the relight trigger');
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps],
       [tail?null:i,phase,origin+k,count,step,step,step],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
       ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result],[ticks-Number(ended),Math.max(0,ticks-1)*dt,ended?hit.result:null],id);
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,0,'statue',+(age/hz).toFixed(3),age>Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz)],id);
    }else{eq(r.catch,null);assert(!r.caught);}
    if(ended){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,seed,hit.t,win?'dawn':'caught',win?null:'statue',win]);
    }else eq(r.reports,[]);
    if(i>=3&&(ended||marks.includes(step))){
      const name=tail?'end-'+age:ended?'interrupted':'step-'+step;
      const draws=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      shots.push([i,name,r.clock,step,draws]);count+=draws;
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  if(!win){
    eq([r.phase,hit.phase,hit.result.caughtBy],['title','caught','statue']);
    eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  }else eq([r.phase,hit.result.win,hit.step],['title',true,hz*rules.night-per+1]);
  return {origin,packets:last+1,tail:extra.length,draws:shots.reduce((n,a)=>n+a[4],0),
    samples:shots.length,atEnd:r.clock,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

export function history(v,p,ref){
  const receipt=sameNight(v,p),s=ref.summary;
  eq(hash(ref.steps.slice(0,first)),previousBody);
  eq([s.tape,s.steps,s.t],[p.commands,v.interruption.step,v.interruption.t]);
  eq(v.interruption?.result??null,ref.publicResult);
  eq([ref.beats.length,v.beats.length,ref.creatures.length],Array(3).fill(Math.ceil(s.steps/per)));
  eq(ref.frames.length,(v.interruption?.i??p.rows.length-1)-1);
  const residual={err:0,angular:0,beam:0},markers=[],clipped=[],told=[],pulses=[],changes=[];
  const check=(a,b,key,id)=>{
    near(a,b,key==='beam'?2**-49:key==='angular'?2**-40:2**-37,id);
    residual[key]=Math.max(residual[key],Math.abs(a-b));return b;
  };
  for(const [i,b] of v.beats.entries()){
    const {witness:w,track,step,rule,phase,input,events,sounds,jobs,bucket,open,direct,guardNode,climate,sensor}=b;
    const {guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide,t}=w;
    const id='callback '+t;
    eq([step,t,b.holding,b.options,open],[i*per,i*dt,-1,[0,1,1],[1,0]],id);
    eq(b.sentry,[1,0],id+' H11 vs H12');eq(track,ref.creatures[i],id+' patrols');eq(b.awake,track.filter(a=>a[1]).map(a=>a[0]));
    if(i<initial)continue;
    const actual=structuredClone({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,
      node,by,hide,direct,guardNode,events,sounds,input,bucket,open,jobs}),target=ref.beats[i];
    for(const k of ['x','y','fx','fy','fup']){
      actual.input[k]=check(input[k],target.input[k],k.startsWith('f')?'beam':'err',id+' '+k);
    }
    for(const k of [0,1])actual.guard[k]=check(guard[k],target.guard[k],'err',id+' feet');
    for(const k of ['direct','dist'])actual[k]=check(actual[k],target[k],'err',id+' '+k);
    eq(actual,target,id);
    eq(climate.work,v.beats[initial-1].climate.work,id+' Workshop');
    eq([climate.haze,climate.lamp,climate.tablet,climate.fixing,climate.leaving],
      [false,false,input.tablet,sensor.fixing,sensor.leaving],id+' hands');
    eq([sensor.job,sensor.strobe],[v.beats[initial-1].sensor.job,false],id+' keypad');
    const item=ref.watch[i-initial];
    eq(b.watch,item,id+' detection');
    eq([t,b.recorder.lit,b.recorder.sees,b.recorder.range,b.recorder.blind,b.recorder.office],
      [item.t,item.seen[0][1],item.seen[0][0],item.seen[0][2],false,1],id+' optical');
    eq([jobs,b.awake,input.flash,input.tablet,input.fix,input.sw,input.bumps,input.throws,input.lures],
      [[['J3',222.75],['J6',343.5],['J11',602.5]],['statue','lamp','listener'],false,false,-1,-1,[],[],[]],id+' night');
    for(const e of events)told.push({step,t,...e});
  }
  eq(told,ref.events.filter(e=>e.t>from));
  for(const a of ref.frames.slice(p.cut-2)){
    const r=v.log[a.i],g=r.game,id='display '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])check(g[k],a[k],'err',id+' '+k);
    for(const k of ['yaw','pitch'])check(g[k],a[k]*deg,'angular',id+' '+k);
    if(r.phase!=='night')continue;
    eq([r.player.flashlight,r.torch.on,r.game.holding],[false,false,-1],id+' light');
    // The body lifts the screen straight away. Vision is sampled at
    // the next rules callback, not at the time of the button edge.
    eq([g.cam,r.player.cam,r.player.tablet],[a.cam,a.cam,v.beats[r.t/dt].input.tablet],id+' camera');
    const room=g.x>=20?'office':g.z>=30?'sculpture':'armour';
    eq(r.player.room,room,id+' room');
    if(r.player.tablet)assert(r.player.lit,id+' tablet is a light source');
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],id+' '+k);
    // As at the sentry box, the two engines round the hinge angle
    // differently. The physical centre, width and handle are exact.
    if(a.panel){
      assert(r.panel,id+' missing door');
      const turn=check(r.panel.turn,a.panel.turn,'angular',id+' panel angle');
      eq({...r.panel,turn},a.panel,id+' leaf');
    }else eq(r.panel,null,id+' no leaf');
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt,id);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(a.label)markers.push([a.label,a.k,r.t,r.player.room,g.phase,g.pace,g.x,g.z,r.prompt]);
    if(g.phase!==v.log[a.i-1].game.phase)changes.push([g.steps,r.t,g.phase]);
    if(r.pulses!==v.log[a.i-1].pulses)pulses.push([g.steps,r.pulses]);
  }
  eq(pulses,p.mode==='locker'?[[p.labels['pull-last'],7]]:[]);
  eq(changes,s.changes.filter(a=>a[0]>first));
  eq(v.beats.at(-1).caught,s.result.catchWhile??null);
  return {receipt,steps:s.steps,t:s.t,body:s.body,callbacks:hash(v.beats),actors:hash(ref.creatures),
    rules:v.beats.length,events:told,markers,clipped,pulses,changes,residual,report:ref.publicResult};
}

// Reintegrate all stick inputs over the supplied walking grid. In
// particular distinguish "pushed the stick" from "advanced one step".
const free=readFileSync('data/free.u8'),R=rules.hand.body;
eq(free.length,nav.NX*nav.NY);
const clear=(x,z)=>[-R,R].every(a=>[-R,R].every(b=>
  free[Math.floor((z+b)/nav.res)*nav.NX+Math.floor((x+a)/nav.res)]===1));
export function walk(ref,p){
  const g=ref.steps,L=p.labels,h=map.hides.find(q=>q.code==='H22');
  const line=[],stuck=[],thrown=[],turns=[];
  let [x,z,yaw]=g[first-1],step=0,metres=0,error=0,angle=0;
  const n=rules.player.hideEnter*hz,entry=L['before-entry'],inside=L['behind-slat'];
  near(gap([x,z,yaw],[25.3,37.45-44/hz,2*Math.PI]),0,1e-10,'office start');
  const into=p.mode==='locker';
  for(let k=first+1,i=p.cut;k<=g.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,look,,pace,phase,,torch,screen,use]=g[k-1],{left:c,right:r}=p.rows[i];
    const [u,v]=c.axes.slice(2),turn=r.axes[2],id='stride '+k;
    eq([c.buttons[0],c.buttons[3],r.buttons[0],u,torch,screen],[0,0,0,0,false,false],id);
    if(use)thrown.push(k);
    if(turn){
      eq([turn,v],[-1,0],id);turns.push(k);yaw-=turn*XR.turn.smooth/deg/hz;
    }
    if(phase==='free'){
      // The stick turns the rig. The optional rightward glance is a
      // headset yaw *relative* to that rig, also on the short pull.
      const [, , ,qx,qy,qz,qw]=p.rows[i].head;
      if(qy)eq([qx,qz,turn,v],[0,0,0,0],id+' look only');
      const expected=yaw+2*Math.atan2(qy,qw);
      near(look,expected,qy?3e-7:1e-10,id+' yaw');angle=Math.max(angle,Math.abs(look-expected));
    }
    if(v){
      eq([phase,Math.abs(v),turn],['free',.5,0],id);
      const d=Math.sign(v)*rules.player.sneak/hz,old=[x,z];
      const dx=d*Math.sin(yaw),dz=d*Math.cos(yaw);
      if(clear(x+dx,z))x+=dx;
      if(clear(x,z+dz))z+=dz;
      const move=gap([x,z],old);
      eq(pace,move>1e-4?'sneak':'still',id+' feet');
      if(move<1e-4)stuck.push(k);else line.push([x,z]);
      metres+=move;
    }else{
      eq(pace,'still',id);
      if(into&&k>entry){
        eq(phase,k<inside?'entering':'hidden',id);
        const t=Math.min(1,(k-entry)/n),[x0,z0]=line.at(-1);
        x=x0+t*(h.x-x0);z=z0+t*(h.y-z0);
        if(t<1||k===entry+n)step++;
      }else eq(phase,'free',id);
    }
    const diff=gap([x,z],[a,b]);near(diff,0,1e-10,id);error=Math.max(error,diff);
  }
  const moving=p.mode!=='stay',last=line.at(-1)??[x,z];
  eq([line.length,turns.length,stuck,thrown,step],
    [moving?364:0,moving?120:0,[],into?[L['pull-last']]:[],into?n:0]);
  if(moving){
    near(gap(last,[25.3-244/hz,37.45-44/hz+2]),0,1e-10,'in front of locker');
    near(metres,364/hz,1e-10,'office travel');
  }
  return {line,metres,error,angle,turns:turns.length,steps:line.length,last,end:[x,z],slide:step,blocked:stuck.length};
}

// These runs start in the same room at midnight. The stationary control
// is R581's original tape. The negative pull control changes only two
// millimetres of depth (and the corresponding arc) on the last motion.
export function alternatives(models){
  eq(Object.keys(models).sort(),[...modes].sort());
  const result={};
  for(const [name,r] of Object.entries(models)){
    const {plan:p,summary:s,publicResult:f}=r;
    eq(hash(p.rows.slice(0,p.cut)),prefix);
    eq(hash(r.steps.slice(0,first)),previousBody);
    eq(hash(r.creatures.slice(0,initial)),previousTrack);
    eq([f.jobs,f.jobsFixed,f.faultsAtEnd,f.endT],[['J3','J6','J11'],3,[],s.t]);
    const {line,...travel}=walk(r,p);
    result[name]={steps:s.steps,t:s.t,tape:s.tape,body:s.body,rules:s.rules,travel,
      callbacks:r.beats.length,patrols:hash(r.creatures),events:r.events.filter(e=>e.t>from),
      offer:s.offer??null,uses:s.uses.filter(q=>q[0]>first),changes:s.changes.filter(a=>a[0]>first),result:f};
  }
  const {locker,short,stay}=models,L=locker.plan.labels,at=L['pull-last'];
  eq(stay.summary.tape,'a42a5c8c832a01cb62d6ab14fa5f7532a59b4740ac846fb27c79d08976bb61dd');
  eq(stay.summary.body,'4489a492e3b6598a2b06dee98d2126979322a01323fd803c284c65a2f57cb5fe');
  eq([stay.summary.t,stay.publicResult.caughtBy,stay.summary.result.catchWhile],[679.25,'statue','idle']);
  eq(stay.events.filter(e=>e.t>from&&['hunt','caught'].includes(e.type))
    .map(e=>[e.type,e.t,e.who]),[['hunt',677.25,'statue'],['caught',679.25,'statue']]);
  for(const s of stay.steps.slice(first))eq(s,stay.steps[first-1]);
  const changed=[];
  eq(short.plan.timeline,locker.plan.timeline);
  for(const [i,x] of short.plan.rows.entries()){
    const y=locker.plan.rows[i],k=locker.plan.timeline[i].k;
    if(k<at||k>L['release-locker'])eq(x,y);
    else{
      eq({...x,left:{...x.left,pos:y.left.pos}},y);
      near(y.left.pos[2]-x.left.pos[2],.002,1e-7,'last two mm');
      eq(x.left.pos[1],y.left.pos[1]);changed.push(k);
    }
  }
  eq(changed,[at,L['keep-last'],L['release-locker']]);
  eq(short.steps.slice(0,at-1),locker.steps.slice(0,at-1));
  const shared=L['before-entry']/per;
  eq(short.beats.slice(0,shared),locker.beats.slice(0,shared));
  eq(stay.beats.slice(0,initial),locker.beats.slice(0,initial));
  eq([result.locker.uses,result.short.uses,result.stay.uses],[[[at,'free']],[],[]]);
  eq([locker.publicResult.hides,short.publicResult.hides,stay.publicResult.hides],[4,3,3]);
  for(const [mode,m] of Object.entries(models)){
    const f=m.publicResult,lost=mode==='stay',entered=mode==='locker';
    eq([f.win,f.reason,f.caughtBy,f.endT,f.bumps,f.chases,f.closeCalls,f.lightsOn],
      [!lost,lost?'caught':'dawn',lost?'statue':null,lost?679.25:rules.night-dt,1,[+lost,0,1],1,0],mode);
    eq(m.beats.slice(initial).filter(b=>b.input.hide>=0).map(b=>[b.t,b.input.hide]),entered?[[616,21]]:[]);
    eq(m.events.filter(e=>e.t>from&&e.type==='hide').map(e=>[e.t,e.hide,e.forced]),
      entered?[[617.25,'H22',false]]:[]);
    eq(m.watch.filter(q=>q.hidden!==-1).map(q=>[q.t,q.hidden]),
      entered?Array.from({length:411},(_,j)=>[617.25+j*dt,21]):[]);
    if(!lost){
      eq([m.summary.steps,m.beats.length,m.summary.offer,m.frames.at(-1).pulses],[43186,2880,36703,entered?7:6]);
      const pull=m.frames.find(q=>q.k===at);
      eq([pull.cur.held,pull.cur.spent,pull.cur.code],[true,entered,'H22']);
      near(pull.cur.d,entered?.2:.199,1e-7,mode+' amount');
    }
  }
  eq(short.creatures,locker.creatures,'the two routes did not change any patrol');
  eq(result.short.changes,[],'standing outside the door');
  eq(result.locker.changes,[[36961,616,'entering'],[37036,617.25,'hidden']]);
  return {result,changed,shared};
}
