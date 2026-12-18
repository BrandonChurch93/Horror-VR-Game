// QA 7 only. Stay still, dark and quiet at the desk for patrol tests.
// Observe NEW patrol destinations after a fault, not just F.lure and not
// rooms a creature happens to be passing through. Never change any rules.
// node tools/lib/fault-patrol.mjs CHECKOUT [out/work/RESULT.json]
import assert from 'node:assert/strict';
import {dirname,resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import {setup,faults} from './fault-route.mjs';
import {walker} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';
const [dir,out]=process.argv.slice(2),m=await setup(dir);
const {nav,map,rules}=m.data,eq=assert.deepEqual;
const room=k=>nav.rooms[nav.room[k]].id;
// First fault while the guard remains in the office. The first to wake
// is the specific creature to watch. The dock therefore has two visits.
const cases=[
  ['J2','listener',78],['J5','listener',10],['J5','lamp',73],
  ['J6','lamp',54],['J7','listener',98],['J8','listener',61]
];
const list=Object.entries(faults).flatMap(([code,fx])=>(fx.pull??[]).map(q=>code+':'+q.who));
eq(cases.map(([code,id])=>code+':'+id).sort(),list.sort());

function watch(code,id,seed){
  const w=walker(m,seed),{n,b,s,step}=w,c=n.C[n.order[0]],statue=id==='statue';
  const ordinary=map.creatures.find(q=>q.id===id).ring;
  const diverted=faults[code].pull.find(q=>q.who===id)?.rooms;
  eq(c.id,id);eq(!!diverted,!statue);
  eq([n.jobTimes.length,n.cfg.faults,c.wakeAt],[rules.jobs.count,true,rules.wakes[0]]);
  const atDesk=[b.x,b.z],stop=Math.min(rules.wakes[1],n.jobTimes[1]);
  const choices=[],flashes=[],trace=[];
  const now=()=>({node:c.node,pos:n.posOf(c),index:c.ringPos,station:c.station});
  let prior=now(),switched,carry,awake,arrived=0,lit=0,free=0,walked=0,still=0,advance=0;
  const moved=()=>prior.pos.some((v,i)=>v!==n.posOf(c)[i]);
  s.onStep((sounds,events)=>{
    const t=n.t,job=n.jobs[0],active=!!job;
    assert(t<stop&&n.jobs.length<=1&&!n.C.some(o=>o!==c&&o.awake));
    eq([b.x,b.z],atDesk);
    if(t>=rules.dt)eq([n.P.flash,n.P.tablet,n.P.hidden],[false,false,-1]);
    if(job){
      eq([job.code,job.fixedAt,job.prog],[code,-1,0]);
      if(switched===undefined){
        eq(t,job.brokeAt);switched=t;
        carry=prior.station<0?null:{station:prior.station,room:room(prior.station)};
      }
    }
    if(c.awake)awake??=t;
    if(t>=c.graceUntil&&c.awake){
      const r=room(prior.node);
      if(statue){
        eq(!!n.F.strobe,active);
        const on=active&&r==='armour'&&t%1.2<.6;
        eq(c.lit,on);
        if(active&&r==='armour'){
          if(flashes.at(-1)?.on!==on)flashes.push({t,on,node:prior.node});
          if(on){
            eq([c.node,n.posOf(c)],[prior.node,prior.pos]);lit++;
          }else{
            free++;
            if(moved()){walked++;if(flashes.some(q=>q.on))advance++;}
            else still++;
          }
        }
      }else{
        const ring=active?diverted:ordinary;
        if(prior.station<0&&c.station>=0){
          eq(c.mode,'patrol');
          const target=room(c.station),ordinal=(prior.index+1)%ring.length;
          assert(ring.includes(target),code+' unexpected '+target+' at '+t);
          if(!c.pressed)eq([c.ringPos,target],[ordinal,ring[ordinal]]);
          const next=ordinary[(prior.index+1)%ordinary.length];
          choices.push({t,active,node:c.station,target,pressed:c.pressed,index:c.ringPos,
            ordinaryCycle:c.pressed?null:next,differentCycle:!c.pressed&&target!==next});
        }
        const choice=choices.at(-1);
        if(choice?.active&&c.station===choice.node&&c.node===c.station&&!choice.reached){
          choice.reached=t;arrived++;
        }
        if(carry&&c.station!==carry.station&&carry.left===undefined)carry.left=t;
      }
    }
    trace.push([t,c.awake,c.node,n.posOf(c),c.station,c.ringPos,c.pressed,c.mode,c.lit,active]);
    prior=now();
  });
  // End before the next break or wake, without disabling either. No
  // resets: a goal already chosen at the break may finish much later.
  while(!s.over&&n.step*rules.dt<stop)step({flashlight:false});
  eq(n.jobs.length,1);assert(awake!==undefined&&switched!==undefined);
  eq(n.jobs[0].brokeAt,Math.ceil(n.jobTimes[0]/rules.dt)*rules.dt);
  eq(s.story.filter(e=>e.type==='break').map(e=>e.job),[code]);
  eq(s.story.filter(e=>e.type==='wake').map(e=>e.who),[id]);
  const fresh=choices.filter(q=>q.active),cycle=fresh.filter(q=>!q.pressed);
  const common={code,id,seed,awake,switched,until:n.t,ended:s.over?s.state().result.reason:'before next event',
    trace:digest(trace),callbacks:trace.length,commands:b.steps};
  return statue?{...common,lit,free,walked,still,advance,flashes}:
    {...common,diverted,carry,choices,after:fresh.length,arrived,
      cyclic:cycle.length,changed:cycle.filter(q=>q.differentCycle).length};
}
const patrols=[];
for(const [code,id,seed] of cases){
  const row=watch(code,id,seed);patrols.push(row);
  console.log(code,id,seed,'active choices',row.after,'reached',row.arrived,
    'cyclic',row.cyclic,'different from ordinary cycle',row.changed,'carried',row.carry,'end',row.until,row.ended);
  if(out)assert(row.after&&row.arrived&&row.changed);
}
const lights=[];
for(const seed of [13,90,104]){
  const row=watch('J6','statue',seed);lights.push(row);
  console.log('Armour hall',seed,'lit and stationary',row.lit,'dark',row.free,
    'moving',row.walked,'moving after light',row.advance,'through',row.until,row.ended);
  eq(row.walked+row.still,row.free);
}
if(out)assert(lights.some(r=>r.lit&&r.advance));

// Verify the Listener's own hearing, not loudness to a human. Start
// running only after both the natural break and the natural wake. Stop at
// the first reported response to the guard's steps; do not play a chase.
function footsteps(code,seed){
  const w=walker(m,seed),{b,s,n,step}=w,{g,hz}=m,c=n.C[n.order[0]];
  eq(c.id,'listener');
  // A normal session does not request the simulator's extra 'heard'
  // messages. Observe heardAt and hunt on that session. In a second
  // rules instance replay its inputs exactly, with trace on for the
  // pre-move distance and radius, and cross-check the results every step.
  const trace=m.data.sim.openNight(structuredClone(n.cfg),null,seed,{tell:true,trace:true});
  const responseState=q=>[q.t,q.P.node,q.jobs.map(x=>x.code),q.sounds,
    q.C.map(v=>[v.node,v.dP,v.mode,v.awake,v.heardAt,v.last])];
  s.onStep(()=>{
    trace.tick(structuredClone(s.inputs.at(-1)));
    eq(responseState(trace),responseState(n));
  });
  if(code==='J9'){
    const start=map.jobs.find(j=>j.code==='J4');w.go(g.cell(start.x,start.y));
  }
  while(!n.jobs.length||!c.awake||c.graceUntil>n.t)step({flashlight:false});
  eq(n.jobs.map(q=>q.code),[code]);eq(c.mode,'patrol');
  const start=n.t,scale=code==='J9'?rules.noise.paHear:code==='J7'?1:rules.noise.maskHear;
  const responses=[],emitted=[];
  s.onStep(()=>{
    eq([n.jobs.length,n.jobs[0].fixedAt,n.C.filter(q=>q.awake).length],[1,-1,1]);
    eq([n.F.pa,n.F.mask],[code==='J9',['J2','J8'].includes(code)]);
    eq(n.C.map(v=>n.musicR(v)),n.C.map(()=>rules.music));
    const foot=n.sounds.find(v=>v.self&&v.what==='run');
    if(foot){
      eq(foot.r,rules.listener.hearRun);
      emitted.push([n.t,foot.node,foot.r,c.heardAt===n.t]);
    }
    const heard=trace.told.filter(q=>q.type==='heard'&&q.what==='run');
    eq(heard.length,Number(c.heardAt===n.t));
    for(const ev of heard){
      assert(foot?.byPlayer);eq(c.mode,'hunt');
      eq(n.sounds.filter(v=>v.byPlayer),[foot]);eq(ev.r,foot.r*scale);assert(ev.from<=ev.r);
      responses.push({t:n.t,original:foot.r,radius:ev.r,distance:ev.from,mode:c.mode});
    }
  });
  // Straight grid runs as in shelter-route. Follow the first position,
  // not a prediction of where it will end up. An unrelated hit is not a
  // substitute for a response to running.
  const to=g.cell(nav.x[c.node],nav.y[c.node]),from=g.cell(b.x,b.z);
  const stride=rules.player.run/hz;
  for(const k of [from,...m.route(from,to)]){
    if(s.over||responses.length)break;
    const [x,z]=g.centre(k),dx=x-b.x,dz=z-b.z;
    const count=Math.ceil(Math.hypot(dx,dz)/stride-1e-8);
    for(let i=0;i<count&&!s.over&&!responses.length;i++)
      step({pace:'run',turn:[-b.yaw,-b.pitch],move:[dx/(count*stride),-dz/(count*stride)]});
  }
  return {code,seed,start,until:n.t,origin:from,target:to,responses,emitted:emitted.length,
    commands:b.steps,callbacks:s.inputs.length,input:digest(s.inputs),cues:digest(emitted)};
}
const ranges=[];
for(const [code,seed] of [['J2',78],['J8',61],['J9',22],['J7',98]]){
  const r=footsteps(code,seed);ranges.push(r);
  console.log('running',code,seed,r.emitted,JSON.stringify(r.responses));
  eq(r.responses.length,1);
}
m.pkg.site.clean();
const result={pin:m.pin,patrols,lights,ranges};
console.log('QA 7 night effects',digest(result));
if(out){
  eq(dirname(resolve(out)),resolve('out/work'));
  writeFileSync(out,JSON.stringify(result)+'\n',{flag:'wx'});
}
