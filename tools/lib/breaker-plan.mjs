// QA 10, live route. All commands FOLLOW their stop; never move an actor
// by writing to the game. Predict using its own ordinary keyboard handler
// in Node. A prediction is neither a page observation nor the timing test.
// node tools/lib/breaker-plan.mjs BUILT_CHECKOUT
// node tools/lib/breaker-plan.mjs OLD_GAME --stations NEW_GAME
// node tools/lib/breaker-plan.mjs OLD_GAME --pulses NEW_GAME
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {atBody,digest} from './locker-night.mjs';
import {breakerBuild} from './breaker-build.mjs';
import {original,rung,outage} from './comfort-release.mjs';
import {world} from './tablet-watch-plan.mjs';

const eq=assert.deepEqual;
const down=k=>['keydown',k],up=k=>['keyup',k],tap=k=>[down(k),up(k)];
const look=(x,y)=>['mousemove',x,y],press=tap('KeyE');
export const seeds={timer:1,outage:14,idle:14};
export const routes=Object.fromEntries(Object.keys(seeds).map(name=>{
  const rows=[
    [0,'start'],[2,'desk',0,[look(-1243,65),...tap('KeyF'),down('KeyW')]],
    [6,'walk',0,[up('KeyW'),look(-180,0)]],
    ...name==='timer'?[
      [7,'ready',1,press],[8,'on',1,[look(1506,-51)]],
      [9,'turned'],[107,'lastLight',1],[108,'cut',1,[look(-1506,51)]],
      [109,'rest',1,press],[110,'early'],[286,'beforeRetry',0,press],
      [287,'rejected',1,press],[288,'again',1,press],[289,'manual',1,press],[290,'earlyManual']
    ]:[
      [7,'waiting'],[40,'ready',0,press],[41,'on'],
      [108,'lastPower',1],
      ...name==='outage'?[
        [109,'trip',1,press],[110,'cleared',1,press],[111,'refused',1]
      ]:[
        // Control: same place and keys through switch-on. Hold after
        // every update from the fault through the automatic reset.
        [109,'trip',1],...Array.from({length:30},(_,i)=>[110+i,'wait'+(i+1)]),
        [140,'lastWait',1],[141,'message',1],[142,'after']
      ]
    ]
  ];
  return [name,rows.map(([rule,name,photo=0,events=[]])=>({rule,body:atBody(rule),name,photo:!!photo,events}))];
}));

// Save both the state before the body step (callback) and after it
// (held image). This is also the schema for our read-only page listener.
export function sample(s){
  const b=s.body.state,n=s.night,r=s.R.office,h=s.inputs.at(-1);
  return {pose:[b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.tablet,b.torch],
    t:n.t,rule:n.step,focus:b.focus?[b.focus.kind,b.focus.i]:null,prompt:b.prompt,
    sw:h?.sw??-1,room:s.state().player.room,flash:n.P.flash,dark:n.F.dark,
    latch:n.roomLit[r]===1,lit:n.roomLitEff(r),until:n.litUntil[r],cool:n.coolUntil[r],
    awake:n.C.filter(c=>c.awake).map(c=>c.id),faults:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt])};
}
export function plan(data,which,seed=seeds[which],stops=routes[which]){
  const {game,js}=data.release??original;
  const {rules,map,nav,sight,sim,free,makeBody,makeKeyboardMouse,openSession}=data;
  eq([rules.lights.hold,rules.lights.cool,rules.dt,rules.player.walk,rules.hand.use],
    [25,45,.25,2,1.3]);
  const sw=map.switches[13];
  eq(sw,{room:'office',x:25.8,y:38.5});
  const body=makeBody({nav,sight,rules,map,free}),b=body.state;
  const canvas={requestPointerLock(){},addEventListener(){}},hooks={},beats=[],frames=[],path=[];
  let walked=0;
  assert(!('document' in globalThis)&&!('addEventListener' in globalThis));
  try{
    globalThis.addEventListener=(name,fn)=>(hooks[name]??=[]).push(fn);
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn,lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const s=openSession({sim,nav,map,rules,seed,body,source});
    s.onStep((sounds,events)=>beats.push({...sample(s),events,sounds}));
    for(const stop of stops){
      while(b.steps<stop.body&&!s.over){
        const x=b.x,z=b.z;
        s.step();const d=Math.hypot(x-b.x,z-b.z);
        assert(body.ok(b.x,b.z));
        const moving=b.steps>atBody(2)&&b.steps<=atBody(6);
        assert(Math.abs(d-(moving?rules.player.walk/60:0))<1e-9);walked+=d;
        path.push([b.steps,b.x,b.z,b.yaw,b.pitch]);
      }
      assert(!s.over,which+' ended before '+stop.name+' at '+s.night.t);
      const point=sample(s);
      eq([point.rule,point.pose[0],point.room],[stop.rule,stop.body,'office']);
      frames.push(point);
      for(const [type,v,y] of stop.events){
        if(type==='keydown'&&v==='KeyE'){
          assert(Math.hypot(b.x-sw.x,b.z-sw.y)<=rules.hand.use);eq(point.focus,['switch',13]);
        }
        assert(hooks[type]?.length);
        for(const fn of hooks[type])fn(type==='mousemove'?{movementX:v,movementY:y,buttons:0}:
          {code:v,repeat:false,preventDefault(){}});
      }
    }
    const head={game,js,which,seed,walked:+walked.toFixed(6),distance:+Math.hypot(b.x-sw.x,b.z-sw.y).toFixed(6),
      order:s.state().order,stops:digest(stops),path:digest(path),beats:digest(beats),frames:digest(frames)};
    return {head,beats,frames};
  }finally{delete globalThis.document;delete globalThis.addEventListener;}
}
export async function predictions(site){
  const w={...await world(site),release:site.release};
  return Object.fromEntries(Object.keys(seeds).map(k=>[k,plan(w,k)]));
}
// Night 181 saw a different first job at four switches on the same seed. Recreate
// its stationary positions to distinguish an unexercised prompt from
// a wrong one. These are unit checks, NOT walks, images or XR sessions.
async function stations(site){
  const {nav,map,sight,free,rules,sim,makeBody,openSession}=await world(site);
  const {blankIntent,WORDS}=await site.load('src/game/input.js');
  const keys=['keys','keys, drag','headset','headset, flashlight left'];
  eq(keys.map(k=>WORDS[k].use),['E','E','Left trigger','Right trigger']);
  eq([nav.switches.length,sim.jobsAll.length,rules.jobs.minWalk],[16,12,25]);
  const visit=(i,key)=>{
    const body=makeBody({nav,map,sight,free,rules}),b=body.state;
    const source={read:()=>({...blankIntent(),flashlight:false,use:b.steps===atBody(40)})};
    const s=openSession({nav,map,rules,sim,body,seed:seeds.idle,source}),n=s.night;
    const sw=body.switches[i],cell=nav.res,r=s.R[sw.room],words=WORDS[key];
    body.words(words);
    let ok=false;
    for(let k=1;k<=12&&!ok;k++)for(let dz=-k;dz<=k&&!ok;dz++)for(let dx=-k;dx<=k&&!ok;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dz))!==k)continue;
      const x=(Math.floor(sw.x/cell)+dx+.5)*cell,z=(Math.floor(sw.z/cell)+dz+.5)*cell;
      const far=Math.hypot(x-sw.x,z-sw.z);
      if(far>=.8&&far<=1.2&&body.clearLine(x,z,sw.x,sw.z))ok=body.put(x,z,sw.x,sw.z);
    }
    assert(ok);
    const x=b.x,z=b.z;
    while(b.steps<atBody(109)){
      assert(!n.done);s.step();
      assert(b.x===x&&b.z===z&&b.focus?.kind==='switch'&&b.focus.i===i);
      const on=n.t>=10,cut=n.t===27&&n.F.dark;
      assert(!!n.roomLit[r]===on&&n.roomLitEff(r)===(on&&!cut));
      const expect=cut&&site.release===outage?'Power out · '+words.use+': switch off':
        words.use+(on?': light off':': light on');
      eq(b.prompt,expect,'switch '+(i+1)+' at '+b.steps+' '+key);
    }
    const j=n.jobs[0],node=n.P.node;
    const eligible=sim.jobsAll.filter(h=>sim.dist(node,h.node)>=rules.jobs.minWalk).map(h=>h.code);
    // First job: all wings still available. A nonempty distant list
    // precludes the game's fallback to the most distant remaining job.
    assert(eligible.length>0&&eligible.includes(j.code));
    eq([n.jobs.length,j.brokeAt,n.t,n.litUntil[r],n.coolUntil[r],!!n.F.dark],[1,27,27,35,0,j.code==='J1']);
    const metres=sim.dist(node,sim.jobsAll.find(h=>h.code==='J1').node);
    return {id:i+1,room:sw.room,point:[x,z],node,metres,eligible,job:j.code,events:digest(s.story)};
  };
  const rows=nav.switches.map((_,i)=>{
    const [first,...rest]=keys.map(k=>visit(i,k));
    for(const row of rest)eq(row,first);
    return first;
  });
  site.clean();
  return rows;
}
async function compareStations(oldDir,newDir){
  const a=breakerBuild(oldDir).site,b=breakerBuild(newDir).site;
  eq([a.release.game,b.release.game],[rung.game,outage.game]);
  const rows=await stations(a);eq(await stations(b),rows);
  const missed=rows.filter(v=>v.job!=='J1');
  eq(missed.map(v=>[v.id,v.job]),[[4,'J4'],[5,'J4'],[8,'J4'],[11,'J2']]);
  for(const v of rows)console.log('Switch',v.id,v.room,'first',v.job,'J1 walk',v.metres.toFixed(2),
    'eligible',v.eligible.includes('J1'),'of',v.eligible.length);
  console.log('Stationary comparison',rows.length-missed.length,'outages and',missed.length,
    'other faults on seed',seeds.idle,'for four word sets on each release');
  console.log('Station SHA-256',digest(rows));
}
// Isolate a missed second trigger pull. The ordinary XR input reader,
// command source, body and night are real. No headset or renderer:
// feed a fixed in-range grip, no locomotion and synthetic pad samples.
async function switchPulses(site){
  const [{makeInput,makeSource},{XR},{wordsOf},data]=await Promise.all([
    site.load('src/xr/input.js'),site.load('src/xr/numbers.js'),site.load('src/game/input.js'),world(site)]);
  const {rules,nav,map,free,sight,sim,makeBody,openSession}=data;
  const originalHand=XR.hands.light,rows=[];
  try{
    for(const hand of ['left','right'])for(const extra of [false,true])for(const gap of [1,2,6]){
      XR.hands.light=hand==='left'?'right':'left';
      const input=makeInput(),body=makeBody({nav,map,free,sight,rules}),b=body.state;
      const rig={state:{rx:0,ry:0,rz:0,yaw:0},ask:()=>({move:[0,0],turn:[0,0],pace:'still',crouch:false})};
      const hands={nearFocus:(p,h)=>p.focus?.kind==='switch'&&p.focus.i===13&&!!h&&
        Math.hypot(h[0]-25.8,h[2]-38.5)<.15};
      const source=makeSource({input,body:rig,hands});
      const s=openSession({sim,nav,map,rules,seed:seeds.outage,body,source});
      body.words(wordsOf(source));
      assert(body.put(24.85317743429671,38.15215250914539,25.8,38.5));
      const grip={transform:{position:{x:25.71,y:1.25,z:38.46},orientation:{x:0,y:0,z:0,w:1}}};
      const pad={axes:[0,0,0,0],buttons:[]},frame={getPose:space=>space};
      const session={inputSources:[{handedness:hand,targetRaySpace:grip,gripSpace:grip,gamepad:pad}]};
      const sample=down=>{
        pad.buttons[0]={pressed:down,value:Number(down)};
        input.read(session,frame,{},1/60);
        eq(input.wish.use,down);
      };
      input.wish.flashlight=false;
      const beats=[],held=[];
      s.onStep((sounds,events)=>beats.push({sw:s.inputs.at(-1).sw,events}));
      const slice=(down,n)=>{
        sample(down);
        for(let j=0;j<n;j++){
          s.step();
          assert(!s.over&&b.focus?.kind==='switch'&&b.focus.i===13);
          if(b.steps>atBody(110))held.push(source.last.use);
        }
      };
      slice(false,atBody(40));slice(true,15);slice(false,atBody(109)-atBody(41));
      eq([s.night.t,s.night.jobs[0].code,s.night.F.dark,!!s.night.roomLit[s.R.office]],[27,'J1',true,true]);
      slice(true,15);
      if(extra)sample(true); // one more picture without a game step, still down
      slice(false,gap);slice(true,15-gap);
      const missed=extra&&gap===1;
      eq(held,Array.from({length:15},(_,i)=>(extra&&i===0)||i>=gap));
      eq([beats.length,beats[40].sw,beats[109].sw,beats[110].sw,s.night.coolUntil[s.R.office]],
        [111,13,13,missed?-1:13,72.25]);
      eq(beats[110].events,missed?[]:[{type:'click',room:'office',why:'breaker'}]);
      rows.push({hand,extra,gap,held,missed,trace:digest(beats)});
    }
  }finally{XR.hands.light=originalHand;}
  site.clean();return rows;
}
async function comparePulses(oldDir,newDir){
  const a=breakerBuild(oldDir).site,b=breakerBuild(newDir).site;
  eq([a.release.game,b.release.game],[rung.game,outage.game]);
  const rows=await switchPulses(a);eq(await switchPulses(b),rows);
  for(const r of rows)console.log('Trigger',r.hand,'extra held sample',r.extra,'steps up',r.gap,
    'use',r.held.map(Number).join(''),r.missed?'missed':'breaker click');
  console.log('Matched isolated trigger schedules',rows.length,'per release. Misses per release',rows.filter(v=>v.missed).length);
  console.log('Pulse SHA-256',digest(rows));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  if(process.argv[3]==='--pulses'){
    assert(process.argv.length===5);
    await comparePulses(process.argv[2],process.argv[4]);
  }else if(process.argv[3]==='--stations'){
    assert(process.argv.length===5);
    await compareStations(process.argv[2],process.argv[4]);
  }else{
    const {site}=breakerBuild(process.argv[2]),p=await predictions(site);
    for(const [k,{head,beats,frames}] of Object.entries(p)){
      console.log(JSON.stringify(head));
      for(const [i,f] of frames.entries()){
        const b=beats[f.rule-1];
        console.log(routes[k][i].name,f.rule,f.t,f.sw,f.prompt,'lit',f.lit,'switch on',f.latch,
          'dark',f.dark,b?.events,b?.sounds?.map(x=>x.what));
      }
      console.log('First awake',beats.find(b=>b.awake.length)?.t,'fault',frames.at(-1).faults);
    }
    site.clean();
  }
}
