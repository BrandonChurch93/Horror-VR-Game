// R588. Verify the whole two-stick run from the controller readback,
// including the last free step and the change from hand light to catch light.
// The historic R586 commitments end at 32641, BEFORE the first trigger.
import assert from 'node:assert/strict';
import {hz,per,dt,hash,rules,nav,map} from './listener-walk.mjs';
import {readFileSync} from 'node:fs';
import {clockText} from '../../src/game/session.js';
import {seed,first as pull,plans,stop,prove} from './turn-run-route.mjs';
import {XR} from '../../src/xr/numbers.js';
import {segment} from './hand-beam-trace.mjs';
import {first,initial,from,near,gap} from './return-xr-trace.mjs';

const eq=assert.deepEqual,deg=180/Math.PI;
const tapes={
  short:'e178c13949d681f9ec2127f7e4b10e556cb6188bd2ff9f27410fc2e0c2552d25',
  long:'ec30757707ab6d874c6a3b9c2d94e5dbcbb365be485a427780b574a60884dcd6'
};
eq([hz,per,dt,seed,first,pull,plans],[60,15,.25,19,32521,32642,{short:32806,long:32954}]);
function sameNight(v,p){
  eq([v.commands,p.commands,hash(p.rows)],Array(3).fill(tapes[p.name]));
  eq([v.mode,p.timeline[939].k,v.log[938].game.steps,v.log[938].t], [p.name,pull,pull-1,544]);
  const poses=v.log.slice(2,939).map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw,figures})=>
    [controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw,figures]);
  const pin=[hash(poses),hash(v.beats.slice(0,2177)),hash(v.log.slice(0,939).map(r=>r.controls))];
  eq(pin,['10f8e68c6c2ee4845bad343e9baa1ca54f8ba2dc5de6b89e861461b161d4c971',
    'e6d211aed788a56467a1ebe817cefad2111d91735b7e80e005909b1fcccd6d9a',
    'b9cfa7a8420a1e3ebd36692bff4fd77ad3be6a12848808303c9f95ecb24e5121']);
  return pin;
}

// Rebuild the expected sampling clock, including the rest of a packet
// that crossed contact. A long packet never grants any free body steps.
export function packets(v,p){
  const {log,interruption:hit,first:f}=v,{rows,timeline,after,payload:{marks}}=p;
  eq([v.stop,v.device,v.before],[null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq([rows.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),!!hit],[[[0,0],[60,0],[0,1]],p.late]);
  eq([v.version,/SwiftShader/.test(v.card),hit.t,hit.step,hit.catch.steps],['159.0.8154.6',true,...stop[p.name],0]);
  const origin=log[2].clock,last=hit?.i??rows.length-1,extra=[],shots=[];
  assert(Number.isSafeInteger(origin)&&origin>=hz&&last>=3&&last<rows.length);
  if(hit){
    const r=log[last];let a=hit.catch.steps;
    assert(Number.isSafeInteger(a)&&a>=0&&a<rows[last].n);
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock,timeline[last].k],[hit.t*hz+1,origin+hit.step+a,hit.step+a]);
    for(const k of after)if(k>a){extra.push({n:k-a,k});a=k;}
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
    const phase=i<2||age>=3*hz?'title':ended?'caught':'night';
    eq(r.controls,q,id+' input');
    if(i>2)eq([q.left.buttons[0],q.right.buttons[0]],[0,+[8882,pull,plans[p.name]].includes(k)],id+' right trigger');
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
      const a=r.reports[0];eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,seed,hit.t,'caught','statue',false]);
    }else eq(r.reports,[]);
    if(i>=3&&(ended||marks.includes(step))){
      const name=tail?'end-'+age:ended?'interrupted':'step-'+step;
      const draws=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      if(!['end-120','end-180'].includes(name)){
        shots.push([i,name,r.clock,step,draws]);count+=draws;
      }
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  if(hit){
    eq([r.phase,hit.phase,hit.result.caughtBy],['title','caught','statue']);
    eq([r.reports[0].clock,r.reports[0].jobsFixed,r.reports[0].jobs],
       [clockText(hit.t,rules.night),2,['J3','J6','J11']]);
    eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  }else eq(r.phase,'night');
  return {origin,packets:last+1,tail:extra.length,draws:shots.reduce((n,a)=>n+a[4],0),
    samples:shots.length,atEnd:r.clock,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

export function history(v,p,ref){
  const receipt=sameNight(v,p),s=ref.summary;
  eq(hash(ref.steps.slice(0,first)),'e533344c08e3da9782456a75ff21f2e2493c452ecf8e9f23442594ea5821b75e');
  // Distinguish the last free step from the rules update which ends
  // play. Do not use the catch beam as a pre-contact reading.
  const brief=p.name==='short',last=v.log[v.interruption.i-1],state=brief?'idle':'fix';
  const off=plans[p.name];
  eq([s.tape,s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],[p.commands,stop[p.name][1],stop[p.name][0],'statue',state]);
  eq([last.phase,last.game.steps],['night',s.steps-1]);
  eq([last.game.pace,last.player.room,...last.controls.left.axes.slice(2),...last.controls.right.axes.slice(2)],
    brief?['still','sculpture',0,0,1,0]:['still','office',0,0,0,0]);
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
      [false,input.flash,input.tablet,sensor.fixing,sensor.leaving],id+' hands');
    eq([sensor.job,sensor.strobe],[v.beats[initial-1].sensor.job,false],id+' keypad');
    const seen=ref.seen[i-initial+1];
    eq([t,b.recorder.lit,b.recorder.sees,b.recorder.range,b.recorder.blind],
      [seen.t,seen.lit,seen.sees,seen.range,seen.blind],id+' optical');
    eq([jobs,b.awake,input.flash,input.hide,input.sw,input.bumps,input.throws,input.lures],
      [[['J3',222.75],['J6',343.5],['J11',-1]],['statue','lamp','listener'],step>=pull&&step<off,-1,-1,[],[],[]],id+' night');
    for(const e of events)told.push({step,t,...e});
  }
  eq(told,ref.events.filter(e=>e.t>from));
  for(const a of ref.frames.slice(p.cut-2)){
    const r=v.log[a.i],g=r.game,id='display '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])check(g[k],a[k],'err',id+' '+k);
    for(const k of ['yaw','pitch'])check(g[k],a[k]*deg,'angular',id+' '+k);
    if(r.phase!=='night')continue;
    eq([r.player.flashlight,r.torch.on,r.game.holding],[v.beats[r.t/dt].input.flash,a.torch,-1],id+' light');
    // The body lifts the screen straight away. Vision is sampled at
    // the next rules callback, not at the time of the button edge.
    eq([g.cam,r.player.cam,r.player.tablet],[a.cam,a.cam,v.beats[r.t/dt].input.tablet],id+' camera');
    // The room label is from the last rule sample, NOT the position
    // just rendered. A door can be crossed between two rule updates.
    const room=nav.rooms[nav.room[v.beats[r.t/dt].guardNode]].id;
    eq(r.player.room,room,id+' room');
    if(r.player.tablet)assert(r.player.lit,id+' tablet is a light source');
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],id+' '+k);
    eq(r.panel,a.panel,id+' leaf');
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt,id);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2);
      if(!r.inside.every(e=>e.whole))clipped.push([a.k,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(a.label)markers.push([a.label,a.k,r.t,r.player.room,g.phase,g.pace,g.x,g.z,r.prompt]);
    if(g.phase!==v.log[a.i-1].game.phase)changes.push([g.steps,r.t,g.phase]);
    if(r.pulses!==v.log[a.i-1].pulses)pulses.push([g.steps,r.pulses]);
  }
  eq(pulses,[[p.labels['push-away'],6]]);
  eq(changes,s.changes.filter(a=>a[0]>first));
  eq(v.beats.at(-1).caught,state);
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
  const off=plans[p.name],dead=a=>Math.abs(a)<XR.stick.dead?0:a;
  const g=ref.steps,L=p.labels,doors=['D15','D20'].map(code=>map.doors.find(d=>d.code===code));
  eq(doors.map(d=>[d.a,d.b,d.wall]),[['sculpture','armour','h'],['office','sculpture','v']]);
  const h=map.hides.find(q=>q.code==='H11'),clicks=[],line=[],passed=[],stuck=[];
  let [x,z]=g[first-1],asked=0,metres=0,error=0,slide=0;
  const n=Math.max(1,(Math.ceil(rules.player.hideExit/dt)-1)*per);
  eq([x,z,n],[h.x,h.y,45]);
  for(let k=first+1,i=p.cut;k<=g.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,yaw,,pace,phase,,torch,up]=g[k-1],c=p.rows[i].left;
    const [rawX,rawZ]=c.axes.slice(2).map(dead);
    const len=Math.hypot(rawX,rawZ),id='stride '+k;
    eq([torch,up],[k>=pull&&k<off,k>=L['screen-j11']&&k<L['close-j11']],id);
    if(c.buttons[3])clicks.push(k);
    const before=[x,z];
    if(phase==='free'&&len){
      eq(g[k-2][5],'free');
      const u=rawX/len,v=rawZ/len;
      const d=rules.player.run/hz;
      const dx=d*(u*Math.cos(yaw)+v*Math.sin(yaw)),dz=d*(v*Math.cos(yaw)-u*Math.sin(yaw));
      if(clear(x+dx,z))x+=dx;
      if(clear(x,z+dz))z+=dz;
      const actual=gap([x,z],before);
      eq(pace,actual>1e-4?'run':'still',id+' feet');
      if(actual<1e-4)stuck.push(k);else line.push([x,z]);
      asked+=d;metres+=actual;
      for(const door of doors){
        const horiz=door.wall==='h',j=horiz?1:0,boundary=horiz?door.y:door.x;
        if(before[j]>=boundary||[x,z][j]<boundary)continue;
        const across=horiz?x:z,margin=door.w/2-Math.abs(across-(horiz?door.x:door.y))-R;
        assert(margin>0,door.code+' frame');passed.push([door.code,k,across,margin]);
      }
    }else{
      eq([pace,len],['still',0],id+' no movement');
      if(phase==='exiting'){
        const f=++slide/n;
        x=h.x+(h.ex-h.x)*f;z=h.y+(h.ey-h.y)*f;
      }else if(phase==='hidden')eq([x,z],[h.x,h.y],id);
      else eq(phase,'free',id);
    }
    const diff=gap([x,z],[a,b]);near(diff,0,1e-10,id);error=Math.max(error,diff);
  }
  const expected=['side-box-start','past-plinth-start','approach-restart-start'].map(k=>L[k]).filter(k=>k<=g.length);
  eq([clicks,slide,stuck],[expected,n,[]]);
  const brief=p.name==='short',last=line.at(-1);
  eq(passed.map(d=>d.slice(0,2)),brief?[['D15',32980]]:[['D15',32980],['D20',33324]]);
  eq(line.length,brief?435:713);
  near(metres,line.length*rules.player.run/hz,1e-6,'distance');
  near(gap(last,brief?[8.5,36.45]:[25.3,37.45-44/hz]),0,.006,'end of run');
  return {requested:asked,metres,error,clicks,passed,last,steps:line.length,slide};
}

// The body light switches on the trigger edge. The simulation samples
// every 15 steps, and only its following step reflects a new hold.
export function sensor(v,p){
  const rows=[],off=plans[p.name];
  for(const [i,b] of v.beats.entries()){
    if(b.step<32655)continue;
    const {recorder:r,input:h,track,witness:w,step}=b,prior=v.beats[i-1].track[0][4];
    const a=segment(h,prior),here=track[0][4],credit=step===stop.long[1]-1;
    eq([h.x,h.y,h.tablet,h.hide,w.hidden,h.sw,b.sensor.strobe,r.flash,r.lit,r.blind,r.job.prog],
      [...w.guard,false,-1,-1,-1,false,step<off,a.lit,true,credit?dt:0],'sensor '+step);
    eq(h.flash,step<off);eq(h.fix,credit?2:-1);
    if(a.lit)eq(here,prior,'lit position '+step);
    rows.push({step,t:w.t,prior,here,guard:w.guard,flash:h.flash,...a,range:r.range,mode:track[0][2],sees:r.sees});
  }
  const last=Math.floor((off-1)/per)*per;
  eq(rows.filter(q=>q.lit).map(q=>q.step),Array.from({length:(last-32655)/per+1},(_,j)=>32655+per*j));
  eq(rows.at(-1).step,v.interruption.step-1);
  return rows;
}

// A warning can precede an unseen catch. Count the game's own requests,
// not sound starts, the flash at contact or what anyone might have heard.
export function warning(v){
  const beats=v.beats.slice(initial-1),spans=[],starts=[],sting=[],hidden=[];
  const radius=rules.music,rows=[];
  eq([from,radius,rules.noise.maskMusic,rules.noise.paMusic],[542,16,1,1]);
  for(const [i,b] of beats.entries()){
    const t=b.witness.t,id='Statue warning at '+t,dist=b.recorder.range;
    eq([t,b.step],[from+i*dt,(from+i*dt)*hz],id);
    assert(Number.isFinite(dist)&&dist>=0,id);
    const music=b.sounds.filter(s=>s.what==='music');
    eq(music.length,1,id);
    const cue=music[0].near.filter(s=>s.who==='statue'),active=dist<=radius;
    eq(cue,active?[{who:'statue',within:radius,far:+dist.toFixed(2)}]:[],id);
    const body=b.sounds.filter(s=>s.what==='creature'&&s.who==='statue');
    eq(body.map(q=>q.still),[b.recorder.lit],id);
    for(const s of b.sounds.filter(s=>s.who==='statue')){
      if(s.what==='sting')sting.push(t);
      if(s.what==='hunt starts')starts.push(t);
    }
    if(active&&t<v.interruption.t){
      const prev=spans.at(-1);
      if(prev&&prev[1]===t-dt)prev[1]=t;
      else spans.push([t,t]);
      if(b.witness.hidden>=0)hidden.push(t);
    }
    rows.push([b.step,t,dist,cue.length,body[0].mode,body[0].still]);
  }
  eq([starts,sting],[[544.25],[544.25]]);
  eq(rows.at(-1)[1],v.interruption.t);
  assert(hidden.includes(from),'no warning from cover');
  const [start,end]=spans.at(-1);
  eq(end,v.interruption.t-dt,'last chance for a pre-contact warning');
  return {spans,radius,starts,sting,hidden,preceding:v.interruption.t-start,
    before:rows.at(-2),at:rows.at(-1),sha:hash(rows)};
}

export function trace(v,p,ref){
  const input=prove(p),timing=packets(v,p),result=history(v,p,ref);
  const travel=walk(ref,p),rows=sensor(v,p),C=rules.stage.catch;
  const cues=v.beats.at(-1).sounds.filter(s=>['scream','catch hit'].includes(s.what));
  const after=+(C.turn/2+C.face*C.gutter).toFixed(3);
  eq(cues,[{what:'scream',who:'statue'},{what:'catch hit',who:'statue',after}]);
  eq(v.log.slice(939,v.interruption.i+1).filter(r=>r.controls.right.buttons[0]).map(r=>r.game.steps),
    [pull,plans[p.name]]);
  eq([v.beats.at(-1).recorder.job.fixedAt,v.interruption.result.lightsOn],[-1,0]);
  const {markers,...details}=result;
  return {input,timing,result:details,markers:hash(markers),travel,rows,cues,warning:warning(v)};
}
