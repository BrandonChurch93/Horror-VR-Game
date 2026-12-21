// R509 rehearsal only. Drive an ordinary new night from the title. No
// renderer, cut, collision bypass, steering feedback or rule-state input.
// node tools/lib/amphora-inputs.mjs [--grip]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {world,map,nav,rules,hz,per,hash} from './listener-walk.mjs';
import {duration,fade} from './doorway-route.mjs';
import {follow} from './dock-handoff.mjs';
import {engine} from './egress-controls.mjs';
import {start,goal,base,count,packet,course,route} from './sarcophagus-route.mjs';

const eq=assert.deepEqual,copy=structuredClone,rad=Math.PI;
const room=makeBody({map,nav,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8'))});
const m=room.makers.find(t=>t.code==='N22'),pots=room.makers.find(t=>t.code==='N23');
eq([m.x,m.z,m.kind,m.canThrow,m.knock,pots.canThrow],[44.2,19.3,'shatter',false,.45,false]);
const outside=route('hush'),f=Math.fround;
const cases={
  early:[0,'walk','run'],fast:[60,'walk','run'],slow:[60,'walk','walk'],soft:[60,'sneak','walk']
};

// Use the same hand arc relative to the player as for the direct H17
// route. Do not move the grip target to compensate for the last footstep.
export function plan(id){
  assert(Object.hasOwn(cases,id));
  const [wait,cross,away]=cases[id],rows=copy(outside.payload.rows.slice(0,count));
  const timeline=copy(outside.timeline.slice(0,count)),marks=[base],legs=[];
  let k=base,[x,z]=start,near=Infinity,other=Infinity;
  function send(n,label,posture,sample=false){
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    rows.push({...posture,n});k+=n;timeline.push({k,label,sample});
    if(sample)marks.push(k);
  }
  function rest(n,label,p){
    while(n>0){const span=Math.min(hz,n);send(span,label,p,n===span);n-=span;}
  }
  function move(to,pace,label,look,down=-.17){
    const dx=to[0]-x,dz=to[1]-z,d=Math.hypot(dx,dz),speed=rules.player[pace]/hz;
    const steps=Math.round(d/speed),bearing=Math.atan2(-dx,-dz);
    const yaw=look??bearing,a=yaw-bearing,tilt=pace==='sneak'?.5:.95;
    const axes=[Math.sin(a)*tilt,-Math.cos(a)*tilt].map(u=>{
      if(Math.abs(u)<1e-10)return 0;
      assert(Math.abs(u)>=XR.stick.dead,label+' stick dead zone');return f(u);
    });
    const pad=packet(yaw,down);pad.left.axes=[null,null,...axes];
    const first=k,from=[x,z],inside=[];
    for(let i=1;i<=steps;i++){
      x+=dx*speed/d;z+=dz*speed/d;
      // Check the actual split-axis integration order, not just a line
      // drawn on an overhead map. follow() also checks every real step.
      assert(room.ok(x,z-dz*speed/d)&&room.ok(x,z),label+' blocked on step '+i);
      const range=Math.hypot(x-m.x,z-m.z);
      near=Math.min(near,range);other=Math.min(other,Math.hypot(x-pots.x,z-pots.z));
      if(range<=m.knock)inside.push(first+i);
    }
    if(label==='clip')assert(inside.length>0);else eq(inside,[]);
    let left=steps;
    while(left){
      const click=pace==='run'&&left===steps&&label==='west-aisle';
      const span=label==='clip'||click?1:Math.min(left,30);
      const p=copy(pad);p.left.buttons[3]=Number(click);
      send(span,label,p,left===span||k+span===inside[0]||k+span===inside[0]-1);
      left-=span;
    }
    legs.push({label,pace,first:first+1,last:k,from,to:[x,z],inside:inside.length?[inside[0],inside.at(-1)]:[]});
  }
  rest(wait*hz,'at-case',rows.at(-1));
  move([49.75,23.30],'walk','south-of-head');
  move([44.90,19.65],'walk','between-cases');
  move([44.52,18.70],'walk','north-of-amphora',2.15,-.53);
  const north=k;
  move([x,19.90],cross,'clip',rad-.57,-.73);
  const clear=k;
  move([44.65,27.65],away,'west-aisle');
  move(goal,away,'past-plinth',course);
  const door=k;
  assert(other>pots.knock&&Math.hypot(x-goal[0],z-goal[1])<.04);
  const shift=door-outside.arrive,request=outside.request+shift,startIn=Math.ceil(request/per)*per+1;
  const hidden=startIn+duration;
  for(const [i,t] of outside.timeline.entries()){
    if(t.k<=outside.arrive||t.k>outside.request+12)continue;
    const row=copy(outside.payload.rows[i]);send(row.n,t.label,row,t.sample);
    eq(k,t.k+shift);
  }
  eq(k,request+12);
  const still=packet(rad,-.11);
  while(k<hidden+fade+1)send(1,'cover',still,[hidden,hidden+fade].includes(k+1));
  rest(hidden+20*hz-k,'listen',still);
  eq(timeline.filter(t=>t.sample).map(t=>t.k),marks);
  return {id,wait,cross,away,rows,commands:hash(rows),timeline,marks,legs,north,clear,door,
    near,other,request,startIn,hidden,end:k};
}

export async function rehearse(id){
  const p=plan(id),session=follow(await engine(),p.rows);
  eq(p.commands,session.commands);
  const after=session.beats.filter(b=>b.step>=base);
  const bumps=after.filter(b=>b.input.bumps.length),hunt=after.filter(b=>b.events.some(e=>e.type==='hunt'&&e.who==='listener'));
  const act=after.flatMap(b=>b.events.map(e=>[b.step,b.witness.t,e.type,e.who??e.what??e.job??null]));
  const requests=after.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]);
  const nearest=lines=>lines.reduce((a,b)=>a&&a[1]<=b.witness.dist?a:[b.witness.t,b.witness.dist],null);
  const at=step=>after.find(b=>b.step>=step)?.witness.guard??null;
  const passage=p.legs[3].inside;
  // The last common decision is at 7,440, four steps before the fork.
  // At 7,455 the first walking steps can already start a hunt.
  const before=session.beats[Math.floor(base/per)];
  eq([before.step,before.witness.t,before.witness.mode,after[0].step],[7440,124,'patrol',7455]);
  eq(after.flatMap(b=>b.input.throws),[]);
  assert(after.every(b=>!b.input.flash&&!b.input.tablet));
  const t=bumps[0],pulse=t&&{k:t.step,what:t.input.bumps,at:t.witness.t,
    position:t.witness.guard,range:t.witness.dist,mode:t.witness.mode,
    noises:t.witness.sound,events:t.events,cues:t.sounds.map(o=>o.what)};
  return {id,commands:p.commands,steps:[p.north,p.clear,p.door,p.request,p.startIn,p.hidden,p.end],
    legs:p.legs.map(l=>[l.first,l.last,l.pace]),path:hash(p.legs),minimum:[p.near,p.other],
    passage,expected:Math.ceil(passage[0]/per)*per,observed:at(passage[0]),door:at(p.door),
    prefix:hash(session.beats.slice(0,Math.ceil(base/per))),bump:pulse??null,bumps:bumps.length,
    starts:hunt.map(b=>[b.step,b.witness.t]),requests,events:act,closest:nearest(after),
    hidden:nearest(after.filter(b=>b.witness.hidden===16)),end:session.end,
    phases:session.phases.filter(a=>a[0]>base),caught:session.result?.caughtBy??null,
    decisions:hash(session.beats),track:session.track};
}

// Change only the final held location in a duplicate of the fast
// controller tape. The direction comes from the original movement.
// Leave the original approach, grip, release and every rule untouched.
export function pullPlan(id,mm=201){
  assert(['fast','slow','soft'].includes(id));
  assert(mm===201||id==='fast'&&[204,205].includes(mm));
  const p=plan(id),rows=copy(p.rows);
  const i=p.timeline.findIndex(t=>t.k===p.request);
  const a=rows[i-12].left,b=rows[i].left;
  eq([p.timeline[i-12].label,p.timeline[i].label,p.timeline[i+1].label],['take','pull','release']);
  eq([a.buttons[1],b.buttons[1],rows[i+1].left.buttons[1]],[1,1,0]);
  const travel=()=>Math.hypot(...b.pos.map((x,j)=>x-a.pos[j]))*1000;
  assert(Math.abs(travel()-201)<.001);
  if(mm!==201){
    const factor=mm/travel();
    b.pos=b.pos.map((x,j)=>f(a.pos[j]+factor*(x-a.pos[j])));
  }
  assert(Math.abs(travel()-mm)<.001);
  const audit=copy(rows);audit[i].left.pos=p.rows[i].left.pos;
  eq(audit,p.rows);
  return {...p,rows,commands:hash(rows),mm};
}

export async function inspectPull(id,mm=201){
  const p=pullPlan(id,mm),env=await engine(),samples=[];
  function makeWay(o){
    const way=env.api.makeWay(o);
    return {...way,step(b,h,flags){
      const answer=way.step(b,h,flags);
      if(b.steps>=p.door&&flags.grab){
        const c=way.state().cur;
        eq([c.code,c.held,c.need,c.way],['H17',true,.2,[0,0,-1]]);
        const hand=h.left.grip.slice(),axis=c.rest[2]-hand[2];
        assert(Math.abs(c.d-Math.min(c.need,Math.max(0,axis)))<1e-9);
        // step() is queried just before the body increments its counter.
        samples.push({k:b.steps+1,hand,axis,door:c.d,pulse:answer});
      }
      return answer;
    }};
  }
  const s=follow({...env,api:{...env.api,makeWay}},p.rows);
  eq(s.commands,p.commands);
  eq(samples.map(x=>x.k),Array.from({length:13},(_,i)=>p.request-12+i));
  const a=samples[0],b=samples.at(-1),metres=b.axis-a.axis;
  assert(Math.abs(metres*1000-mm)<.001);
  const pulses=samples.filter(x=>x.pulse).map(x=>x.k);
  const requests=s.beats.filter(x=>x.step>p.door&&x.input.hide>=0).map(x=>[x.step,x.input.hide]);
  eq(pulses,b.axis<.2?[]:[p.request]);
  eq(requests,pulses.map(k=>[Math.ceil(k/per)*per,16]));
  return {id,mm,commands:p.commands,first:a,last:b,metres,pulses,requests,end:s.end,
    phases:s.phases.filter(q=>q[0]>p.door),track:s.track,decisions:hash(s.beats),
    before:hash(s.beats.filter(q=>q.step<p.request))};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url&&process.argv[2]==='--grip'){
  const results=[];
  for(const [id,mm] of [['slow',201],['soft',201],['fast',201],['fast',204],['fast',205]]){
    const r=await inspectPull(id,mm);results.push(r);console.log('Grip',JSON.stringify(r));
  }
  const [short,stillShort,long]=results.slice(2);
  eq([short.before,stillShort.before],[long.before,long.before]);
  eq([short.track,short.decisions],[stillShort.track,stillShort.decisions]);
  eq(results.map(r=>r.pulses.length),[1,1,0,0,1]);
  console.log('GripOnly',hash(results));
}else if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);
  const kept=[];
  for(const id of Object.keys(cases)){
    const q=await rehearse(id);kept.push(q);console.log('Offline',JSON.stringify(q));
  }
  eq(new Set(kept.map(q=>q.prefix)).size,1);
  console.log('ControllerOnly',hash(kept));
}
