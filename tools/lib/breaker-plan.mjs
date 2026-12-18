// QA 10, live route. All commands FOLLOW their stop; never move an actor
// by writing to the game. Predict using its own ordinary keyboard handler
// in Node. A prediction is neither a page observation nor the timing test.
// node tools/lib/breaker-plan.mjs BUILT_CHECKOUT
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {atBody,checkout,game,js,digest} from './locker-night.mjs';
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
  const w=await world(site);
  return Object.fromEntries(Object.keys(seeds).map(k=>[k,plan(w,k)]));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const site=checkout(process.argv[2]),p=await predictions(site);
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
