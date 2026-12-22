// R589. Controller contact, rule credit, cap travel and restored pictures
// are four different things. A threshold crossing alone proves none of
// the other three. Keep the one-quarter-short negative on the same tape.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';
import {hz,dt,per,hash,rules,map} from './listener-walk.mjs';
import {near,initial} from './return-xr-trace.mjs';
import {itinerary,play,keepLight,eye} from './desk-ward-route.mjs';
import {contact,repair} from './desk-ward-trace.mjs';
const eq=assert.deepEqual,J=map.jobs.find(j=>j.code==='J11');
const office=JSON.parse(readFileSync(new URL('../../data/rooms/office.json',import.meta.url)));
const [button]=office.own_things.find(o=>o.code===J.code).move;
const fault=532.25,end=(repair-1)/hz,start=end-J.secs;
const paid=t=>Math.min(J.secs,Math.max(0,t-start));
eq(button,{axis:'z',body:'recorder_restart',from:0,grip:[0,0,.02],kind:'slide',to:-.002});
eq([J.room,J.secs,J.loud,XR.fix.in,start,end],['office',8,false,.006,557.75,565.75]);
const old=[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
  {code:'J6',room:'armour',brokeAt:285.25,fixedAt:343.5,worked:4,secs:4,loud:false}];
const empty='Nothing broken right now.';

export function rulesCheck(v,p){
  const L=p.labels,work=[],fixed=[],camera=[],siren=[];
  for(const b of v.beats.slice(initial)){
    const t=b.witness.t,broken=t<end,id='job '+t,up=b.step>=L.raise&&b.step<L.lower;
    const q=b.recorder,j=q.job,h=b.input;
    eq([q.blind,j.code,j.brokeAt,j.fixedAt,j.prog,j.secs,q.office],
      [broken,'J11',fault,broken?-1:end,paid(t),8,1],id);
    eq([h.tablet,b.climate.tablet,h.fix,b.sensor.strobe],[up,up,t>start&&t<=end?2:-1,false],id+' input');
    if(h.fix===2){
      eq([q.flash,q.lit,h.flash,h.tablet],[true,true,true,false],id+' defence');
      work.push([b.step,t,j.prog]);
    }
    if(up)camera.push(t);
    const sounds=b.sounds.filter(s=>s.what==='fault');
    eq(sounds,broken?[{what:'fault',job:J.code,x:J.x,z:J.y}]:[],id+' alarm request');
    if(sounds.length)siren.push(t);
    for(const e of b.events)if(e.type==='fixed')fixed.push([b.step,t,e.job]);
  }
  eq(work,Array.from({length:J.secs/dt},(_,i)=>[contact-1+(i+1)*per,start+(i+1)*dt,(i+1)*dt]));
  eq(fixed,[[repair-1,end,'J11']]);
  eq(siren.at(-1),end-dt);
  return {fault,start,end,work,fixed,camera,lastAlarm:siren.at(-1)};
}

export function recorder(v,p,ref){
  // The earlier Workshop press has the same label. Keep the full
  // control tape untouched and look up only the office suffix.
  const L=p.labels,get=label=>{
    const i=p.timeline.findIndex(t=>t.i>=p.split&&t.label===label&&t.k===L[label]);
    assert(i>=p.split,label);const r=v.log[i];
    eq([r.i,r.game.steps],[i,L[label]],label);return r;
  },startAt=get('end-desk').i;
  const samples=[],timers=[],miss=get('touch'),press=get('press');
  eq([miss.game.steps,press.game.steps,miss.t,press.t],[contact-1,contact,start-dt,start]);
  const rows=v.log.slice(startAt,v.interruption.i+1);
  eq(rows.length,ref.panel.length);
  for(const [i,r] of rows.entries()){
    const k=r.game.steps,t=r.t,{panel:q,hand,grips,signal}=r.recorder;
    const j=r.alerts[2],b=q.parts[0],f=ref.panel[i],broken=t<end,id='cap '+k;
    const record=[k,t,hand?.tip,b.fromRest,b.value,q.pressed,q.use,j.worked,q.broken,signal.set];
    eq(record,[f.k,f.t,f.tip,f.depth,f.value,f.pressed,f.use,f.worked,f.broken,f.signal],id+' replay');
    eq(r.alerts,[...old,{code:'J11',room:'office',brokeAt:fault,fixedAt:broken?-1:end,
      worked:paid(t),secs:8,loud:false}],id+' task list');
    eq([q.real,q.drawn,b.body,b.kind,b.back,q.broken,f.blind,signal.set==='#30d060'],
      [true,false,'recorder_restart@J11','button',true,broken,broken,!broken],id);
    if(broken)assert(['#400000','#ff2a1a'].includes(signal.set),id+' outage colour');
    eq(grips.map(g=>[g.body,g.value,g.at,g.progress]),[[b.body,b.value,b.face,b.local]],id+' physical cap');
    eq(b.face.slice(0,2),[25.4,1.25],id);
    near(b.face[2],36.2+b.value,1e-9,id+' slide');
    near(b.value,button.to*b.local,1e-9,id+' travel');
    assert(b.value>=button.to&&b.value<=button.from,id+' travel limit');
    // The job closes during the final press. The physical fingertip is
    // still down in that picture even though the marker is already gone.
    const down=k>=contact&&k<=repair;
    eq([q.pressed,q.use,b.ring],[down?0:-1,down,broken],id+' use');
    if(k>=L.hover&&k<=repair){
      for(const side of ['left','right']){
        eq(r.controls[side].buttons,Array(7).fill(0),id+' buttons');
        eq(r.controls[side].axes.slice(2),[0,0],id+' sticks');
      }
      eq([r.game.pace,r.game.tablet,r.game.torch,r.actors[0].lit,r.wish.use],
        ['still',false,true,true,false],id+' no input shortcut');
      near(b.fromRest,36.2-hand.tip[2],1e-9,id+' rest plane');
      near(b.side,Math.hypot(25.4-hand.tip[0],1.25-hand.tip[1]),1e-9,id+' finger offset');
      const inRange=b.side<=XR.fix.press&&b.fromRest>=XR.fix.in&&b.fromRest<=XR.fix.through;
      eq(inRange,k>=contact,id+' fingertip');
      if(k>=contact)eq(hand.tip,press.recorder.hand.tip,id+' hand moved');
      const words=broken?'Hold the recorder button until the timer ends ('+(8-j.worked).toFixed(1)+' s)':null;
      eq(r.prompt,words,id+' words');
      timers.push({k,t,tip:hand.tip,depth:b.fromRest,offset:b.side,slide:b.value,
        down:q.use,worked:j.worked,signal:signal.set,ring:b.ring,words,whole:r.inside?.map(e=>e.whole)??null});
    }
    samples.push(record);
  }
  const touched=timers.filter(x=>x.down);
  eq(touched.map(a=>a.k),[contact,...Array.from({length:31},(_,i)=>contact+per*(i+1)),repair-1,repair]);
  eq([touched[0].worked,touched[1].worked,touched.at(-2).worked,touched.at(-1).worked],[0,dt,8-dt,8]);
  eq([get('release').recorder.panel.parts[0].value,get('release').prompt],[0,null]);
  assert(get('release').recorder.hand.tip[2]>36.2,'hand failed to withdraw');
  const final=v.log.at(-1),report=final.reports[0];
  eq([v.interruption.result.faultsAtEnd,report.jobsFixed,report.win,v.beats.at(-1).caught],[[],3,false,'idle']);
  eq([report.clock,final.title[1]],[clockText(v.interruption.t,rules.night),report.line]);
  eq(report.line,'Night 1: The Statue caught you at '+report.clock+', with 3 of 3 faults fixed.');
  return {threshold:XR.fix.in,required:J.secs,samples:samples.length,sha:hash(samples),timers,
    travel:-Math.min(...timers.map(x=>x.slide)),clipped:timers.filter(x=>x.words&&!x.whole?.every(Boolean)).map(x=>x.k),
    release:get('release').recorder.hand.tip,report:report.line};
}

// The counter and label do not tell us whether the player gets a whole
// tablet. XR reports max(abs(x),abs(y)) of the four projected corners
// in each eye, with 1 at the edge. One unit is half a square viewport.
// Keep the lift separate. Negative signed clearance = outside the lens.
function corners({front,worst,turned}){
  assert(front&&Number.isFinite(worst)&&worst>0,'missing tablet projection');
  assert(Number.isFinite(turned)&&turned>=0&&turned<=180,'invalid tablet angle');
  return {gap:(1-worst)*eye/2,turned,inside:worst<=1,facing:turned<90};
}

// Count only a fresh render of a camera, not a shadow map or label.
export function screen(v,p){
  const L=p.labels,opened=[],changed=[],pages=[],feed=[];
  const at=v.log[p.split-1].recorder.feed.drawn;
  for(const r of v.log.slice(p.split,v.interruption.i)){
    const g=r.game,k=g.steps,t=r.t,c=r.climate,on=k>=L.raise&&k<L.lower;
    const cam=k<L.channel?3:4,name=map.cams[cam].name,id='tablet '+k,q=r.recorder.feed;
    eq([g.tablet,r.player.tablet,c.onHand,g.cam,r.boardState.shown,c.drawn],
       [on,v.beats[t/dt].input.tablet,true,cam,on?cam:-1,q.drawn],id);
    if(r.controls.left.buttons[4])opened.push(k);
    if(r.controls.left.buttons[5])changed.push(k);
    if(k<L.raise)eq(q.drawn,at,id+' stale feed');
    if(!on){eq(c.words,null,id+' lowered');continue;}
    const clock=clockText(t,rules.night);
    eq(c.words,{clock,camera:cam+1,cameras:9,name,sheet:empty,
      lines:[clock+'    Camera '+(cam+1)+' of 9: '+name,empty],jobs:[],noPicture:null},id+' contents');
    eq(r.sensor.clock,clock,id+' clock');
    eq([r.torch.on,r.actors[0].lit,r.recorder.signal.set],[true,true,'#30d060'],id+' light');
    eq(c.eyes,r.boardState.eyes);eq(c.eyes.map(e=>e.front),[true,true]);
    assert(q.calls>0&&q.triangles>0,id+' empty render');
    if(k===L.raise||k===L.channel){
      assert(q.drawn>v.log[r.i-1].climate.drawn,id+' missed refresh');
      feed.push({k,number:cam+1,name,drawn:q.drawn,calls:q.calls,triangles:q.triangles});
    }
    const bounds=c.eyes.map(corners);
    pages.push({k,t,clock,camera:cam+1,name,worst:c.eyes.map(e=>e.worst),drawn:q.drawn,
      lift:k===L.raise,bounds,fits:bounds.every(b=>b.inside&&b.facing)});
  }
  eq([opened,changed,feed.map(q=>q.number),feed[0].drawn],[[L.raise,L.lower],[L.channel],[4,5],at+1]);
  eq(pages.map(x=>x.k),[L.raise,L['court-feed'],L.channel,L['next-feed']]);
  const views=pages.filter(a=>v.shots.some(s=>s.step===a.k));
  eq(views.map(a=>a.k),[L['court-feed'],L['next-feed']]);
  const fit=views.map(({k,camera,bounds,fits})=>({k,camera,gaps:bounds.map(b=>b.gap),fits}));
  return {at,pages,feed,fit};
}

// A counterfactual only: not a second browser visit. Only the left
// position differs and only in the final 15 requested steps of work.
export async function releaseEarly(api,p,ref){
  const earlier=itinerary('short'),diff=[];
  eq(earlier.commands,'1a3e8585ca658bc1267b2dcf5c88b00b213624af024437ce75469b655b8989d2');
  eq(earlier.timeline,p.timeline);
  for(const {i,k} of p.timeline){
    const a=p.rows[i],b=earlier.rows[i];
    eq({...b,left:{...b.left,pos:a.left.pos}},a,'control '+i);
    if(hash(a.left.pos)!==hash(b.left.pos))diff.push([k,a.n]);
  }
  eq(diff,[[repair-1,per-1],[repair,1]]);
  const q=await play(api,earlier),last=q.panel.find(a=>a.k===repair),before=q.panel.find(a=>a.k===repair-per);
  const n=(repair-1)/per;
  eq(hash(ref.beats.slice(0,n)),hash(q.beats.slice(0,n)));
  eq(hash(ref.steps.slice(0,repair-per)),hash(q.steps.slice(0,repair-per)));
  eq([ref.beats[n].input.fix,q.beats[n].input.fix],[2,-1]);
  eq([before.worked,before.use,last.worked,last.use,last.broken,last.blind],[7.75,true,7.75,false,true,true]);
  eq(q.events.filter(e=>e.type==='fixed'&&e.job==='J11'),[]);
  const r=q.publicResult;
  eq([r.faultsAtEnd,r.jobsFixed,r.caughtBy,r.endT],[['J11'],2,'statue',ref.publicResult.endT]);
  return {commands:earlier.commands,diff,before,last,result:r,body:q.summary.body,rules:q.summary.rules};
}

// The guard is allowed to lose after the repair. In the positive
// control there is no forced freeze, hidden player or supplied win.
export async function stayLit(api,p,ref){
  const plan=keepLight(p),q=await play(api,plan);
  const {summary:s,beats,seen,publicResult:r,steps}=q,split=p.labels.out;
  const common=Math.floor((split-1)/per)+1;
  eq(hash(ref.beats.slice(0,common)),hash(beats.slice(0,common)));
  eq(hash(ref.steps.slice(0,split-1)),hash(steps.slice(0,split-1)));
  const before=ref.steps[split-2];
  eq([before[7],ref.steps[split-1][7],steps[split-1][7]],[true,false,true]);
  eq([ref.beats[common].input.flash,beats[common].input.flash],[false,true]);
  eq([beats[common].step,seen.at(-1).t,s.steps,s.t],[34200,r.endT,steps.length,r.endT]);
  eq(q.events.filter(e=>e.type==='fixed'),ref.events.filter(e=>e.type==='fixed'));
  eq([r.jobsFixed,r.faultsAtEnd,r.lightsOn,r.hides],[3,[],0,3]);
  const light=seen.filter(a=>a.t>=beats[common].t);
  const idle=steps.slice(split-1);
  eq(light.length,beats.length-common);
  for(const a of idle)eq(a,before,'changed posture in stationary control');
  for(const a of light)eq([a.blind,a.lit,a.at],[false,true,light[0].at],'unexpected release '+a.t);
  for(const {input:h} of beats.slice(common)){
    eq([h.flash,h.tablet,h.hide,h.fix,h.sw],[true,false,-1,-1,-1]);
  }
  const phases=[];
  for(const a of light){
    const mode=[a.statue,a.lamp,a.listener].join('/');
    if(phases.at(-1)?.[1]!==mode)phases.push([a.t,mode]);
  }
  return {commands:plan.commands,body:s.body,rules:s.rules,split,common,
    first:light[0],last:light.at(-1),phases,lit:light.length,idle:idle.length,
    result:r,events:q.events.filter(e=>e.t>=light[0].t),extension:r.endT-ref.publicResult.endT};
}
