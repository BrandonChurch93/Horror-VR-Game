// R580. The browser gets only controls. The independent input driver
// reads the same tape into the game's body, devices, props and night.
import assert from 'node:assert/strict';
import {hz,per,dt,hash,rules,nav,map} from './listener-walk.mjs';
import {readFileSync} from 'node:fs';
import {prefix,modes,seed} from './sentry-xr-route.mjs';

const eq=assert.deepEqual,deg=180/Math.PI;
export const first=20827,from=347,initial=from/dt+1;
const end={dash:[32521,542,null,null],quiet:[32521,542,null,null],
  wall:[32761,546,'statue','idle'],dark:[32761,546,null,null]};
export const near=(a,b,tol,k)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=tol,k+': '+a+' / '+b);
export const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export const named=(v,p,label)=>{
  const i=p.timeline.findIndex(t=>t.label===label),k=p.labels[label];
  assert(i>=2&&i<v.log.length,label);const r=v.log[i];
  eq([r.i,r.game.steps],[i,k],label);return r;
};
eq([hz,per,dt,seed,initial],[60,15,.25,19,1389]);

// These are independent commitments from the *previous* keypad visit,
// 64ef9612…1a78. Leave out only new telemetry or renderer bookkeeping.
export function sameNight(v,p){
  const log=v.log.slice(0,p.cut),beats=v.beats.slice(0,initial).map(({sentry,...b})=>b);
  const poses=log.map(({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw})=>
    ({controls,game,player,actors,head,rig,torch,cur,pulses,hand,raw}));
  const pin={tape:hash(log.map(r=>r.controls)),rules:hash(beats),poses:hash(poses),track:hash(beats.map(b=>b.track))};
  eq(pin.tape,prefix);
  eq(pin.rules,'fffb8213a1970102ec1c8dc1e7d44bc60e9b062eeaeacf50f6a9eaaaa307be39','R579 rules');
  eq(pin.poses,'67e0d67c2af6475cb92097e1fa2b4328af74e856864296489ac7cc2c3f6a27e9','R579 poses');
  eq(pin.track,'090e16b0bfd2b6ba9a9346176ea3b32ab232562ba52cc1513c7acfb4ada7f8ee','R579 patrol');
  eq(hash(log.map(r=>r.figures)),'1d85612f4d6d0477430963db86c4004027aad733b1a2cee396f1d9629c7f755e','R579 display');
  const r=log.at(-1);
  eq([log.length,r.game.steps,r.t,r.game.phase,r.player.hidden,r.pulses,r.game.torch,r.game.tablet,
    r.climate.words,r.alerts.map(j=>[j.code,j.brokeAt,j.fixedAt])],
    [664,first,from,'free',null,4,false,false,null,[['J3',30,222.75],['J6',285.25,343.5]]]);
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
      const a=r.reports[0];eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,seed,hit.t,'caught','statue',false]);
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
  if(hit){
    eq([r.phase,hit.phase,hit.result.caughtBy],['title','caught','statue']);
    eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  }else eq(r.phase,'night');
  return {origin,packets:last+1,tail:extra.length,draws:shots.reduce((n,a)=>n+a[4],0),
    samples:shots.length,atEnd:r.clock,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

export function history(v,p,ref){
  const receipt=sameNight(v,p),s=ref.summary;
  eq(hash(ref.steps.slice(0,first)),'34ac9cf4c36fb3b6f540ea750971de8845ced6dcc0a150a6c54d8b61e6be3256');
  eq([s.tape,s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],[p.commands,...end[p.mode]]);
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
    eq([sensor.job,sensor.strobe,climate.fixing],[v.beats[initial-1].sensor.job,v.beats[initial-1].sensor.strobe,-1],id+' keypad');
    const expected=[['J3',222.75],['J6',343.5]];
    if(t>=532.25)expected.push(['J11',-1]);
    const awake=t<(p.late?530:510)?['lamp','listener']:['statue','lamp','listener'];
    eq([jobs,b.awake,input.flash,input.hide,input.sw,input.bumps,input.throws,input.lures],
      [expected,awake,false,!p.late&&t===352.75?10:-1,-1,[],[],[]],id+' night');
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
    eq([g.cam,r.player.cam,r.player.tablet,r.player.room],
       [a.cam,a.cam,v.beats[r.t/dt].input.tablet,'armour'],id+' camera');
    if(r.player.tablet)assert(r.player.lit,id+' tablet is a light source');
    for(const k of ['pulses','last','near','bar','cur','inner'])eq(r[k],a[k],id+' '+k);
    // The two JS engines differ in the final bits of the hinge angle
    // at half travel. Apply the existing angle check to that value
    // only; the centre, width and handle must still match exactly.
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
  eq(pulses,p.late?[]:[[p.labels['pulse-h11'],5]]);
  eq(changes,s.changes.filter(a=>a[0]>first));
  eq(v.beats.at(-1).caught,end[p.mode][3]);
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
  const g=ref.steps,L=p.labels,wide=p.mode==='dash'||p.mode==='quiet',fast=p.mode!=='quiet';
  const lane=map.furn.filter(q=>q.room==='armour'&&/^wsuit[012]$/.test(q.id)).sort((a,b)=>b.y1-a.y1);
  eq(lane.map(q=>[q.id,q.x1,+q.y1.toFixed(6)]),[['wsuit2',.95,21.35],['wsuit1',.95,18.95],['wsuit0',.95,16.55]]);
  const [ox,oz]=g[first-1],clicks=[],line=[],passed=[],stuck=[];
  let x=ox,z=oz,asked=0,metres=0,error=0,previous=null,slide=0;
  near(gap([x,z],[.95,23.35]),0,1e-6,'panel');
  for(let k=first+1,i=p.cut;k<=g.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,yaw,,pace,phase,,torch,up]=g[k-1],c=p.rows[i].left;
    const [u,v]=c.axes.slice(2),len=Math.hypot(u,v),id='stride '+k;
    const tablet=p.mode!=='dark'&&k>=L['screen-h11']&&k<L['lower-h11'];
    eq([torch,up],[false,tablet],id);
    if(c.buttons[3])clicks.push(k);
    const was=z;
    if(phase==='free'&&len){
      eq(len,fast?1:.5);eq(g[k-2][5],'free');
      const style=fast?'run':'sneak',d=rules.player[style]/hz;
      const dx=d*(u*Math.cos(yaw)+v*Math.sin(yaw))/len,dz=d*(v*Math.cos(yaw)-u*Math.sin(yaw))/len;
      const old=x;
      if(clear(x+dx,z))x+=dx;
      if(clear(x,z+dz))z+=dz;
      const actual=Math.hypot(x-old,z-was);
      eq(pace,actual>1e-4?style:'still',id+' feet');
      if(actual<1e-4)stuck.push(k);else line.push([x,z]);
      asked+=d;metres+=actual;
      for(const suit of lane)if(was>=suit.y0&&z<suit.y0){
        assert(x>suit.x1);passed.push([suit.id,k,x-suit.x1]);
      }
    }else{
      eq([pace,len],['still',0],id+' no movement');
      if(phase==='entering'){
        previous??=[x,z];slide++;
        const f=Math.min(1,slide/(rules.player.hideEnter*hz));
        x=previous[0]+(.9-previous[0])*f;z=previous[1]+(13.9-previous[1])*f;
      }else if(phase==='hidden')eq([x,z],[.9,13.9],id);
      else eq(phase,'free',id);
    }
    const diff=gap([x,z],[a,b]);near(diff,0,1e-10,id);error=Math.max(error,diff);
  }
  eq([clicks,line.length,passed.length,slide], [fast?[20888]:[],wide?(fast?161:644):27,wide?3:0,wide?75:0]);
  if(wide)eq(stuck,[]);else eq(stuck,Array.from({length:98},(_,j)=>20915+j));
  const last=line.at(-1);
  near(gap(last,[.95,wide?23.35-500/hz:21.55]),0,1e-6,'approach');
  near(metres,wide?644/hz:1.8,1e-6,'travel');
  return {line,requested:asked,metres,error,blocked:stuck.length,stopAt:stuck[0]??null,
    last,passed,steps:line.length,slide,firstOffer:ref.offers[0]??null};
}

export function alternatives(records){
  eq(Object.keys(records).sort(),[...modes].sort());
  const result={};
  for(const [mode,a] of Object.entries(records)){
    const {summary:s,beats,events,steps,creatures,plan:p}=a;
    eq([s.steps,s.t,s.result?.caughtBy??null,s.result?.catchWhile??null],end[mode]);
    eq(hash(steps.slice(0,first)),'34ac9cf4c36fb3b6f540ea750971de8845ced6dcc0a150a6c54d8b61e6be3256');
    eq(hash(p.rows.slice(0,p.cut)),prefix);
    eq(beats.at(-1).jobs,[['J3',222.75],['J6',343.5],['J11',-1]]);
    const {line,...travel}=walk(a,p),later=events.filter(e=>e.t>from);
    result[mode]={steps:s.steps,t:s.t,body:s.body,tape:s.tape,rules:s.rules,guard:beats.at(-1).guard,
      travel,events:later,patrols:hash(creatures),who:s.result?.caughtBy??null,changes:s.changes.filter(q=>q[0]>first),
      uses:s.uses.filter(q=>q[0]>first),actor:creatures.at(-1)[0]};
  }
  const {dash,quiet,wall,dark}=records;
  const a=walk(dash,dash.plan).line,b=walk(quiet,quiet.plan).line;
  eq(a.length*4,b.length);
  const diff=Math.max(...a.map((v,i)=>gap(v,b[4*i+3])));
  near(diff,0,1e-10,'same lane');
  eq(result.quiet.changes.at(-1),[21736,362.25,'hidden']);
  eq(result.dash.changes.at(-1),[21241,354,'hidden']);
  eq(dash.creatures,quiet.creatures);
  eq(result.wall.uses,[]);eq(result.dark.uses,[]);
  // The failed route may have consequences long after movement stops.
  // Replay the entire input stream with ONLY the two X presses removed.
  const xx=structuredClone(wall.plan.rows);
  const buttons=['screen-h11','lower-h11'].map(label=>{
    const {i,k}=wall.plan.timeline.find(q=>q.label===label);
    eq(xx[i].left.buttons[4],1);xx[i].left.buttons[4]=0;return k;
  });
  eq(xx,dark.plan.rows);
  const feet=rec=>rec.steps.map(([x,z,yaw,pitch,pace,phase])=>[x,z,yaw,pitch,pace,phase]);
  eq(feet(dark),feet(wall));
  const before=540/dt+1;
  eq(wall.creatures.slice(0,before),dark.creatures.slice(0,before));
  eq(wall.beats.slice(0,before),dark.beats.slice(0,before));
  const changed=wall.creatures.findIndex((v,i)=>hash(v)!==hash(dark.creatures[i]));
  eq([buttons,changed*dt],[[32402,32463],540.25]);
  eq(wall.beats.flatMap(b=>b.t>from&&b.input.tablet?[b.t]:[]),[540.25,540.5,540.75,541]);
  eq(dark.beats.filter(b=>b.t>from&&b.input.tablet),[]);
  eq(dark.events.filter(e=>e.t>from&&['hunt','caught'].includes(e.type)),[]);
  eq(dark.creatures.slice(530/dt).every(a=>a[0][2]==='patrol'),true);
  eq(wall.events.filter(e=>e.t>from&&['hunt','caught'].includes(e.type)).map(e=>[e.type,e.t,e.who]),
    [['hunt',540.25,'statue'],['caught',546,'statue']]);
  return {result,matching:a.length,diff,buttons,feet:hash(feet(wall)),commonCalls:before,
    change:changed*dt};
}
