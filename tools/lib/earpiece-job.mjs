// R719. The phone broke first. Match the complete loading bay and
// cupboard ledger, then count J2 with its actual index on this night.
// The controller, the spring, the fault clock and the tablet differ.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {hash,dt,hz,per,map,rules} from './listener-walk.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
import {feeds} from './tablet-motion-pixels.mjs';
import {arc} from './phone-route.mjs';
import {tilt} from './phone-replay.mjs';
import {ledger as throughPA} from './intercom-job.mjs';
import {first,panel,receiver} from './earpiece-live.mjs';

const eq=assert.deepStrictEqual;
const close=(x,y,id,tol=1e-7)=>assert(Number.isFinite(x)&&Math.abs(x-y)<tol,id+': '+x+' / '+y);
const near=(a,b,id,tol)=>{eq(a.length,b.length,id);a.forEach((x,i)=>close(x,b[i],id,tol));};
const job=code=>map.jobs.find(j=>j.code===code);
const phone=job('J2'),pa=job('J9'),paDone=18870;
const answered=m=>m==='wait',take=21332,green=21571,credits=phone.secs/dt;
const paid=Array.from({length:credits},(_,i)=>green-1-(credits-i-1)*per);
const ticks=(m,k)=>answered(m)?paid.filter(s=>s<=k).length:0;
const round=x=>+x.toFixed(6);
eq([hz,per,dt,credits,paid[0],paid.at(-1),phone.room,pa.secs],[60,15,.25,16,21345,21570,'staff',2]);
eq([XR.fix.grip,XR.fix.hold,XR.fix.slack,rules.stage.move.trip],[.12,.2,.03,.25]);

export function ledger(v){
  const prefix=throughPA({mode:'later',beats:v.beats.filter(b=>b.step<panel)});
  const m=v.mode,actions=[],entries=[],counts=[];
  eq(v.log[first-1].game.steps,panel);
  for(const b of v.beats){
    const {step:k,witness:w}=b;
    if(k<panel)continue;
    const name=m+' rule '+k,work=ticks(m,k)*dt,done=work===phone.secs;
    const fixing=answered(m)&&paid.includes(k);
    eq(b.jobs,[['J2',done?(green-1)/hz:-1],['J9',paDone/hz]],name);
    eq(b.progress,[['J2',work],['J9',pa.secs]],name);
    eq([w.t,w.mask,w.pa,b.input.fix],[k/hz,!done,false,fixing?0:-1],name);
    if(fixing)actions.push([k,w.t,b.input.fix,work]);
    for(const e of b.events)if(['break','fixed'].includes(e.type))entries.push([k,w.t,e.type,e.job]);
    counts.push([k,b.jobs,b.progress,w.pa,w.mask,b.input.fix,b.input.tablet]);
  }
  eq(entries,answered(m)?[[21570,359.5,'fixed','J2']]:[]);
  eq(actions.map(o=>o[0]),answered(m)?paid:[]);
  return {before:prefix.counts,entries:[...prefix.entries,...entries],actions,counts:hash(counts)};
}

// Four live displays of each lift. Rebuild the exposure limiter across
// all three lifts; measure the moving frame, never a stopped refresh.
export function tablet(v,p){
  const passes=[],passesAll=[],moving=v.log.filter(r=>r.phase!=='caught');
  const times=feeds({...v,log:moving,cams:v.cameras},passes),strips=[];
  eq(times,p.windows.flatMap(([first,last])=>[first,last-1]));
  const seen=new Map(v.shots.map(s=>[s.index,s]));
  let up=0,rows=[];
  for(const r of v.log.slice(2)){
    const k=r.game.steps,show=p.windows.some(([first,last])=>k>=first&&k<last);
    const id=p.mode+' Camera 1 at '+k,s=seen.get(r.i);
    for(let i=0;i<r.controls.n;i++){
      up+=((show?1:0)-up)*.25;
      if(!show&&up<.01)up=0;
    }
    eq([r.game.tablet,r.tablet],[show,up>0],id);
    if(show){
      const left=[...k<green||!answered(p.mode)?[phone]:[],...k<=paDone?[pa]:[]];
      const jobs=left.map((j,i)=>({code:j.code,row:i+2,words:(j===phone?'Phone':'PA')+' ('+j.place+')'}));
      const clock=clockText(r.t,rules.night),clear='Nothing broken right now.';
      rows=[clock+'    Camera 1 of 9: Lobby',...jobs.map((x,i)=>(i?'        ':'Broken: ')+x.words)];
      if(!jobs.length)rows.push(clear);
      passesAll.push([k,r.t,rows]);
      const q=r.tabletWords;
      eq([r.onGlove,r.game.cam,q.noPicture,q.clock,q.camera,q.cameras,q.name,q.lines,q.jobs],
        [true,0,null,clock,1,9,'Lobby',rows,jobs],id);
      eq(q.sheet,left.length?'Broken: '+left.map(j=>j.what+' ('+j.place+')').join('; '):clear,id);
    }else eq(r.tabletWords,null,id);
    if(!s)continue;
    const lens=times.filter(t=>t<=k).length-1;
    eq([s.draw.drawn,s.draw.strip,s.draw.camera],[up>0,up>0?rows:[],lens],id);
    for(const f of [s.frames[1],s.frames.at(-1)])eq([f.copy,f.rgb],['live',s.frames[0].rgb],id);
    if(show){
      eq(times[lens],k,id+' fresh feed');
      strips.push([k,r.t,lens,rows]);
    }
  }
  eq(passesAll.length,4*p.windows.length);
  eq(strips.map(q=>q[0]),p.caught?[]:[p.labels.phoneList]);
  return {times,strips,passes,passesAll,images:hash(v.cameras.map(c=>[c.step,c.hash,c.lit]))};
}

// Inspect the mounted mesh at the room's local grip. At the last credit
// the spring is already returning, so a 45-degree controller target
// must not be reported as a 45-degree handset on the screen.
export function hand(v,p,ref){
  const m=v.mode,ok=answered(m),l=p.labels;
  if(p.caught){eq(ref.phone,[]);assert(p.last<l.atPhone);return null;}
  const rows=v.log.filter(r=>r.game.steps>=l.atPhone);
  eq([l.atPhone,l.readyPhone,l.takePhone,l.beforeGreen,l.receiver16,l.springBack,l.phoneDown],
    [21276,21331,take,green-1,green,green+per,21616]);
  eq(rows.map(r=>r.game.steps),ref.phone.map(a=>a[0]));
  const samples=[],states=[],signals=[],mesh=[];
  let prev=l.atPhone-1,angle=0;
  for(const [i,r] of rows.entries()){
    const k=r.game.steps,q=r.phone,j=r.alerts[0],id=m+' J2 '+k;
    const n=ticks(m,k-1),work=n*dt,on=n<credits,held=ok&&k>=take&&k<=green;
    const fixing=n&&on?'J2':null,finish=on?-1:(green-1)/hz;
    const prompt=on?tilt+' ('+(phone.secs-work).toFixed(1)+' s)':null;
    eq([r.game.phase,r.player.room,r.game.pace,r.game.torch,r.prompt,r.game.prompt||null],
       ['free','staff',k===l.atPhone?'walk':'still',false,prompt,prompt],id);
    eq([j.code,j.fixedAt,j.secs,j.worked,r.player.fixing],['J2',finish,phone.secs,work,fixing],id);
    eq([r.alerts[1].code,r.alerts[1].fixedAt,r.alerts[1].worked],['J9',314.5,pa.secs],id);
    const colour=on?r.t*2%1<.5?'#ff2a1a':'#400000':'#30d060';
    eq(r.signal,{code:'J2',colour,set:colour},id+' light');
    if(signals.at(-1)?.[1]!==colour)signals.push([k,colour]);
    eq([q.real,q.adopted,q.told,q.drawn,q.body,q.kind,q.parts.length,q.parts[0].kind,q.sweep,q.back],
      [true,true,true,false,'phone_handset@J2','handset',1,'handle',45,true],id+' mesh');
    eq([r.controls.left.buttons[1],q.takes,q.lets,q.broken,q.held,q.use,r.intent.use],
      [+(ok&&k>=take&&k<=green+per),+(ok&&k>=take),+(ok&&k>green),on,held,held,held],id+' grip');
    eq(ref.phone[i],[k,r.t,work,q.held,q.use,finish,false,on],id+' replay');
    const target=fixing?(work-dt+((k-1)%per)/hz)/(phone.secs-dt):0;
    const travel=(k-prev)/hz/rules.stage.move.trip;
    angle=Math.max(angle-travel,Math.min(target,angle+travel));prev=k;
    close(q.local,angle,id+' spring');close(q.angle,angle*45,id+' tilt');close(q.value,q.angle,id+' pose');
    eq([q.share,q.target,q.way.length],[work/phone.secs,work/phone.secs,credits+1],id);
    if(k===take)assert(q.far<=XR.fix.grip,id+' initial reach');
    if(held){
      assert(q.off<=XR.fix.hold&&q.ahead>=-XR.fix.slack,id+' missed arc');
      eq(q.goal,q.target,id+' target');
    }
    near(q.about,[42.476,1.2,2.2],id);near(q.axis,[0,0,-1],id);
    near(q.handle,arc(angle),id+' pivot');
    eq(r.hook.length,1);
    const [g]=r.hook;
    eq(g,{code:'J2',body:q.body,kind:'turn',back:true,at:g.at,value:q.angle,progress:q.local,
      lo:0,hi:1,inTurn:on},id+' hinge');
    near(g.at,q.handle,id+' grip');
    let aim=null;
    if(k>=take-1&&k<=green+per){
      const j=Math.min(credits,Math.ceil((k-take+1)/per));
      aim=j<2?0:j/credits;
      near(r.grasp.grip,arc(aim),id+' controller',1e-6);
    }
    if(receiver.includes(k)){
      const s=v.shots.find(s=>s.step===k),matrix=new Matrix4().fromArray(s.partPose);
      const centre=new Vector3(0,.1,-.25).applyMatrix4(matrix).toArray();
      near(centre,g.at,id+' drawn mesh',1e-6);
      mesh.push([k,centre.map(round),hash(s.partPose)]);
    }
    const corners=r.inside?.map(x=>x.whole)??null;
    const line=[k,r.t,aim===null?null:aim*q.sweep,round(q.angle),work,held,colour,prompt,corners];
    if(receiver.includes(k)||[l.atPhone,l.springBack,l.phoneList,l.afterCall].includes(k))samples.push(line);
    states.push([line,r.grasp.grip,q.handle]);
  }
  eq(mesh.map(x=>x[0]),receiver);
  return {samples,signals,mesh,history:hash(states),controller:hash(ref.phone)};
}
