// R564. Read both recordings without changing either. The long visit
// samples the display; the entire opening was previously drawn normally.
import assert from 'node:assert/strict';
import {mat4,quat} from 'gl-matrix';
import {clockText} from '../../src/game/session.js';
import {hash,hz,per,rules,dt} from './listener-walk.mjs';
import {controls,gesture} from './tree-xr-check.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {seed} from './tree-xr-route.mjs';
import {load as previous,network} from './tree-xr-valve-live.mjs';

const eq=assert.deepEqual,deg=180/Math.PI,round=x=>+x.toFixed(6);
const fields=(a,keys)=>keys.map(k=>a[k]);
const near=(a,b,tol,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,id+': '+a+' / '+b);
const ticks=rules.night/dt,finish=(ticks-1)*per+1,dawn=rules.stage.dawn,limit=(dawn.doors+dawn.words)*hz;
eq([seed,hz,per,dt,ticks,finish,limit],[666,60,15,.25,2880,43186,390]);

export function packets(v,p){
  const {log,interruption:hit}=v,{rows,timeline,payload:{allow,photos,compare,tail}}=p;
  const end=rows.length-1,origin=log[2].clock,draw=new Set(allow);
  eq([v.before,v.device,v.first.brain,v.first.seed],[{phase:'title',night:0},'Meta Quest 3',null,seed]);
  eq([log.length,rows.length,tail.length,hit.i,hit.phase,hit.step,hit.t,hit.result],
    [rows.length+tail.length,1100,10,end,'dawn',finish,rules.night-dt,v.final.result]);
  eq([log[2].player.room,log[2].alerts,log[2].rule,log[2].t],['office',[],0,0]);
  eq(rows.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),[[0,0],[hz,0],[0,1]]);
  assert(Number.isSafeInteger(origin)&&origin>=hz);
  let k=-hz,count=log[0].count,canvas=0,offscreen=0,skipped=0;
  const shots=[];
  for(const [i,r] of log.entries()){
    const ext=i>end?[...tail[i-end-1]]:null;
    const expected=ext?{...rows[end],n:finish+ext[0]-k}:rows[i];
    const label=ext?ext[1]:photos[i]??'',id='packet '+i+' '+label;
    assert(Number.isSafeInteger(expected.n)&&expected.n>=(i<3?0:1)&&expected.n<=hz,id);
    k+=expected.n;
    if(!ext)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id+' tape');
    const step=Math.max(0,Math.min(k,finish)),age=k-finish,closing=age>=0;
    const phase=i<2||age>=limit?'title':closing?'dawn':'night';
    // The literal in the page is JSON. Lifting the head at packet
    // 1002 produces the tape's only negative zero (pitch quaternion).
    if(i===1002){
      assert(Object.is(expected.head[3],-0));
      eq(r.controls,{...expected,head:expected.head.map(x=>x||0)},id+' controllers');
    }else eq(r.controls,expected,id+' controllers');
    eq([r.i,r.label,r.clock,r.phase,r.game.steps,r.nightSteps,r.asked,r.count],
      [ext?null:i,label,origin+k,phase,step,step,step,count],id);
    eq([r.pads,r.present,r.source,r.seen,r.views,r.tier,r.light,r.wish.hands],
      [['left','right'],true,'VR sticks and hands','visible',2,'quest','right',2],id+' headset');
    if(i>=2){
      const steps=Math.ceil(step/per),t=Math.max(0,steps-1)*dt;
      eq([r.t,r.rule,r.result,r.clockText,r.catch,r.caught],
        [t,steps-Number(closing),closing?hit.result:null,clockText(closing?rules.night:t,rules.night),null,null],id+' rules');
      eq(r.actors.map(c=>c.id),['statue','lamp','listener'],id);
    }
    if(!closing)eq(r.reports,[],id+' early report');
    const a=r.draws,omit=!ext&&!draw.has(i);
    eq([a.omit,a.canvas>0,a.skipped>0],[omit,!omit,omit],id+' draws');
    canvas+=a.canvas;offscreen+=a.other;skipped+=a.skipped;
    if(label){
      assert(!omit,id);
      const n=compare.includes(label)||label==='read-recorder'?3:1;
      // The first photo and X.after belong to the SAME headset draw.
      // Only the omit/restore and forced-feed probes request more.
      shots.push([i,label,origin+k,step,n]);count+=n-1;
    }
    count++;
  }
  eq([hit.clock,log[end].clock,p.payload.age,k-finish],[origin+timeline[end].k,hit.clock,15,450]);
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  const captured=shots.reduce((n,r)=>n+r[4],0);
  eq([draw.size,shots.length,captured],[62,42,60]);
  eq(rows.flatMap((q,i)=>q.right.buttons[0]?[i]:[]),[2,p.begin]);
  eq(rows.filter(q=>q.left.buttons[0]).length,0);
  return {origin,packets:rows.length,tail:tail.length,steps:finish,planned:timeline.at(-1).k,drawn:draw.size,
    skippedPackets:rows.length-draw.size,canvas,offscreen,skipped,shots:shots.length,captured,
    grips:rawGrips(v,p),tree:hash(gesture(v,{...p,late:false}))};
}

export function opening(v,prior,build){
  const {v:b,plan,visit,observations}=previous(prior,'ten');
  const timing=controls(b,plan),net=network(b,build);
  eq([timing.packets,b.beats.length],[282,620]);
  for(const key of ['device','script','card','version','iwer','query','eye','before','first'])eq(v[key],b[key],key);
  // No recorded pose, prompt, input, glove, creature, water or job is
  // excluded. The old visit has additional picture-only samples.
  const base=[];
  for(const [i,old] of b.log.entries()){
    const {count,clock,...a}=old,q=v.log[i];
    eq(q.clock-v.log[2].clock,clock-b.log[2].clock,'relative clock '+i);
    for(const key of Object.keys(a))eq(q[key],a[key],'opening '+i+' '+key);
    base.push(a);
  }
  for(const [i,old] of b.beats.entries()){
    const {security,...q}=v.beats[i];eq(q,old,'opening rules '+i);
  }
  const a=b.shots.find(s=>s.index===249),d=v.shots.find(s=>s.label==='end-turn');
  eq([a.step,a.index,d.index,d.step],[7917,249,249,7917]);
  eq(a.frames[0].image,d.frames[0].image,'full-draw control vs sampled opening');
  return {timing,net,visit,observations,packets:hash(base),rules:hash(b.beats),common:d.frames[0].image};
}

// XRFrame.getPose extracts a quaternion from the Float32 matrix;
// XRRigidTransform normalizes that result. The controller-only replay
// instead uses the supplied quaternion. Predict both, never change a
// recorded pose to make the two visits match.
export function pose(q){
  const m=mat4.fromQuat(mat4.create(),q),v=mat4.getRotation(quat.create(),m);
  return quat.normalize(v,v);
}
function ray([x,y,z,w]){
  const u=-2*(x*z+w*y),v=-2*(y*z-w*x),a=2*(x*x+y*y)-1,l=Math.hypot(u,a);
  assert(l>1e-3);return [u/l,a/l,v/l];
}
export function beam(input,q){
  // Compare in the same horizontal basis as the controller replay.
  // Only the local ray changes. The world yaw cancels out.
  const [x,z]=ray(q),[u,v,fup]=ray(pose(q)),c=x*u+z*v,s=x*v-z*u;
  return {fx:c*input.fx-s*input.fy,fy:s*input.fx+c*input.fy,fup};
}

export function callbacks(v,p,replay){
  const {ref,seen}=replay;
  const loss=p.turn==='fixed',total=loss?2509:ticks;
  eq([v.beats.length,ref.beats.length],[total,total]);
  const events=[],keys=['fx','fy','fup'],security=[],work=[[],[],[]],scores=[0,0,0];
  const codes=['J4','J6','J11'],fail=[26,294.5,533.25],fixed=[131.75,324.5,625];
  let index=3,worst=0,delta=0,position=0,distance=0;
  for(const [i,b] of v.beats.entries()){
    const {step,rule,phase,input,sounds,events:told,jobs,security:s}=b;
    const {t,guard,hidden,entering,mode,at,dist,heard}=b.witness,id='rules '+i;
    eq([step,t,s.t],[i*per,i*dt,t],id);
    const target=ref.beats[i];
    while(p.timeline[index].k<step)index++;
    // rulesStep() is called BEFORE the new movement step. It sees
    // the final ray of the immediately preceding body step.
    const expected=i?beam(target.input,p.rows[index].right.rot):{};
    const a={...target.input,...expected};
    for(const k of keys){
      if(Object.is(a[k],input[k]))continue;
      near(input[k],a[k],3e-11,id+' '+k);
      worst=Math.max(worst,Math.abs(input[k]-a[k]));
      delta=Math.max(delta,Math.abs(input[k]-target.input[k]));
      a[k]=input[k];
    }
    // Chromium and Node accumulate slightly different last bits on
    // the long rotation past 256 degrees. Bound the actual linear
    // differences separately; do not round the traces, times or events.
    for(const j of [0,1]){
      near(guard[j],target.guard[j],2**-46,id+' position '+j);
      position=Math.max(position,Math.abs(guard[j]-target.guard[j]));
    }
    near(dist,target.dist,2**-45,id+' range');
    distance=Math.max(distance,Math.abs(dist-target.dist));
    if(i){
      eq([input.x,input.y],guard,id+' sent position');
      eq([target.input.x,target.input.y],target.guard,id+' replay position');
      [a.x,a.y]=guard;
    }
    eq({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events:told,sounds,input,jobs},
      {...target,guard,dist,input:a},id);
    for(const e of told)events.push({step,t,...e});
    if(input.fix>=0&&input.fix!=null){
      assert(Number.isInteger(input.fix)&&input.fix<3,id);
      work[input.fix].push(t);scores[input.fix]+=dt;
    }
    const active=codes.filter((_,j)=>t>=fail[j]);
    eq(jobs,active.map((k,j)=>[k,t<fixed[j]?-1:fixed[j]]),id+' job');
    eq(b.progress,active.map((k,j)=>[k,scores[j]]),id+' work');
    eq(b.wet,t>=fail[0]&&t<fixed[0]?[1,5]:[],id+' water');
    eq([!!s.strobe,!!s.blind],[t>=fail[1]&&t<fixed[1],t>=fail[2]&&t<fixed[2]],id+' outages');
    if(t>=609){
      const {strobe,...sweep}=s;
      security.push({...sweep,at:s.at.map(round),range:round(s.range)});
      eq(security.at(-1),seen[security.length-1],id+' Statue');
    }
  }
  eq(events,ref.events);eq(security.length,seen.length);eq(scores,[6,4,8]);
  eq(work.map(a=>a.length),[24,16,32]);
  eq(events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),codes.map((q,i)=>[q,fixed[i]]));
  eq(events.filter(e=>e.type==='break').map(e=>[e.job,e.t]),codes.map((q,i)=>[q,fail[i]]));
  eq(work[0],Array.from({length:24},(_,i)=>126+i*dt));
  eq(work[2],Array.from({length:32},(_,i)=>617.25+i*dt));
  const lights=security.filter(q=>q.lit);
  eq([lights.length,lights[0].t,lights.at(-1).t,new Set(lights.map(q=>q.at.join())).size],
    [loss?71:443,609.25,loss?626.75:719.75,1]);
  const alert=v.beats.find(b=>b.witness.t===591.5);
  assert(alert.events.some(e=>e.type==='aware'&&e.who==='listener'));
  const music=alert.sounds.find(s=>s.what==='music');
  assert(music.near.some(e=>e.who==='listener'));
  const hall=v.beats.filter(b=>b.witness.t>=591.5&&b.witness.t<609);
  const slow=hall.find(b=>b.input.pace==='sneak');
  eq([slow.witness.t,slow.witness.heard],[592.5,131.75]);
  assert(!v.beats.some(b=>b.sounds.some(s=>s.what==='knocked'&&s.thing==='N13')));
  return {ticks:total,digest:hash(v.beats),events:hash(events),work,fail,fixed,lit:lights.length,first:lights[0],
    last:lights.at(-1),worst,delta,position,distance,warning:[alert.witness.t,music,slow.witness.t]};
}

export function path(v,p,ref){
  const {summary:s}=ref;
  eq([s.steps,s.t,s.tape,ref.frames.length,ref.publicResult],[finish,719.75,p.commands,p.rows.length-2,v.final.result]);
  eq([s.body,s.rules],['f145c2ae8e2e584c51f3c5b27ad463d54b8dc382ec3750b71558fd8d8e041d78',
    'c63e96f0b24bce1a4decc4108abb0c189fc83a37cd559521e77e4e58438cd19c']);
  eq(s.changes,[[2536,42.25,'entering'],[2611,43.5,'hidden'],[3766,62.75,'exiting'],[3811,63.5,'free']]);
  const rooms=[],words=[],clipped=[],tablets=[],pulses=[];
  for(const a of ref.frames){
    const r=v.log[a.i],b=r.game,id='body '+a.i;
    eq([b.steps,r.t,b.phase,b.pace,b.torch,b.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])near(b[k],a[k],2**-46,id+' '+k);
    if(r.player.room!==rooms.at(-1)?.[1])rooms.push([r.t,r.player.room]);
    const yaw=a.yaw*deg;
    assert(Math.abs(yaw)<271,id);
    near(b.yaw,yaw,2**-44,id+' yaw');
    if(a.k>3860){
      const q=p.rows[a.i].head.slice(3),view=pose(q);eq(q.slice(1,3),[0,0]);
      near(a.pitch,2*Math.atan2(q[0],q[3]),1e-14,id+' controller pitch');
      near(b.pitch,Math.asin(2*view[0]*view[3])*deg,2e-14,id+' viewer pitch');
    }else near(b.pitch,a.pitch*deg,1.3e-6,id+' pitch');
    if(r.phase!=='night')continue;
    if(r.pulses>v.log[a.i-1].pulses)pulses.push([b.steps,b.phase]);
    const keys=['pulses','last','near','cur','bar','inner','panel'];
    eq(fields(r,keys),fields(a,keys),id+' hiding');
    eq(b.prompt??'',a.prompt??'',id+' request');
    eq(r.lines.join(' | ')||null,r.prompt,id+' words');
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      words.push(a.i);
      if(!r.inside.every(e=>e.whole))clipped.push([a.i,a.t,r.prompt,r.inside.map(e=>e.across)]);
    }
    eq(!!r.tabletWords,b.tablet,id+' tablet');
    if(!b.tablet)continue;
    const q=r.tabletWords;
    eq([r.tablet,r.onGlove,q.camera,!!q.noPicture],[true,true,b.cam+1,!!r.out],id+' camera');
    eq(q.jobs.map(j=>j.code),r.alerts.filter(j=>j.fixedAt<0).map(j=>j.code),id+' list');
    if(r.alerts.length&&!q.jobs.length)eq(q.sheet,'Nothing broken right now.',id);
    tablets.push([a.i,a.t,q.camera,q.noPicture,q.sheet,r.feed.drawn]);
  }
  eq(pulses,[[2535,'free'],[3761,'hidden']]);
  eq([words.length,tablets.length],[257,18]);
  eq(clipped,[[953,616,'Hold the recorder button until the timer ends (8.0 s)',[[.582,1.095],[.557,1.058]]]]);
  return {steps:s.steps,body:s.body,rules:s.rules,rooms,changes:s.changes,pulses,words:words.length,clipped,tablets};
}
