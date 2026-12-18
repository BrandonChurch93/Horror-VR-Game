// QA 9 and R450, not another attempt at the Storage repair. Only commands
// sent *after* the specified rules update. No clock, job or spawn controls.
// node tools/lib/tablet-watch-plan.mjs BUILT_CHECKOUT [--find] [--locker REPORT RAW]
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {atBody,checkout,digest,sha,game,js} from './locker-night.mjs';
import {crossing} from './first-repair-plan.mjs';

export const seed=188;
const eq=assert.deepEqual;
const down=k=>['keydown',k],up=k=>['keyup',k],turn=x=>['mousemove',x];
const key=k=>[down(k),up(k)],digit=i=>key('Digit'+i);
const live=[1,2,3,5,6,7,8,9,4],out=[1,2,3,5,6,7,8,9];
export const edges=[12,13,14].flatMap(m=>[8*m,8*m+1,8*m+2]);
export const stops=[
  [0,'start'],[2,'desk',[turn(-1399),down('ShiftLeft'),down('KeyW')]],
  [7,'lobby',[turn(-728)]],[13,'settee',[turn(331)]],[16,'arch',[turn(-1)]],
  [22,'hall',[turn(-328)]],[28,'dais',[turn(-333)]],[34,'north',[turn(331)]],
  [37,'door',[up('KeyW'),up('ShiftLeft'),turn(714)]],[39,'corridor',digit(1)],
  ...live.map((cam,i)=>[45+i*5,'cam'+cam,i+1<live.length?digit(live[i+1]):[]]),
  ...edges.map(n=>[n,'tick'+n]),[118,'before'],[119,'down4',digit(1)],
  ...out.map((cam,i)=>[120+i,'down'+cam,i+1<out.length?digit(out[i+1]):key('Tab')]),
  [130,'lowered']
].map(([rule,name,events=[]])=>({rule,name,events,body:atBody(rule)}));

// One game minute per eight callbacks, indexed from zero. Never round the
// fractional part of an hour. A catch is not the non-catch dawn exception.
export function expected(index,ending=null) {
  assert(Number.isSafeInteger(index)&&index>=0&&index<2880);
  const count=ending&&ending!=='caught'?360:Math.floor(index/8);
  return (Math.floor(count/60)||12)+':'+String(count%60).padStart(2,'0')+' AM';
}

export async function world(site){
  const [{loadWorld},{createSim},{makeBody},{makeKeyboardMouse},{openSession,clockText},time]=
    await Promise.all(['tools/lib/world-node.mjs','src/sim/night.js','src/game/body.js',
      'src/game/input.js','src/game/session.js','src/core/time.js'].map(site.load));
  const map=JSON.parse(site.read('data/map.json')),rules=JSON.parse(site.read('config/rules.json'));
  eq([map.cams.length,map.cam_fov,map.cam_target,rules.dt,rules.night,rules.wakes[0],rules.jobs.count,
    rules.jobs.minWalk,rules.player.run,time.BODY_HZ,time.RULES_HZ,time.BODY_PER_RULE],
    [9,100,1,0.25,720,30,3,25,4,60,4,15]);
  const w=loadWorld(join(site.root,'data'),{losTable:false,keep:1500}),{nav,sight}=w;
  return {rules,map,nav,sight,sim:createSim(w),makeBody,makeKeyboardMouse,openSession,clockText,
    free:new Uint8Array(site.read('data/free.u8'))};
}
export function forecast(data,number=seed){
  const {rules,map,nav,sight,sim,free,makeBody,makeKeyboardMouse,openSession}=data;
  const body=makeBody({nav,sight,rules,map,free}),b=body.state,hooks={},beats=[],points=[],doors=[];
  const canvas={requestPointerLock(){},addEventListener(){}};
  assert(!('document' in globalThis)&&!('addEventListener' in globalThis));
  const pos=()=>[b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.tablet,b.cam,b.torch];
  const traces=[];let metres=0;
  try{
    globalThis.addEventListener=(k,fn)=>(hooks[k]??=[]).push(fn);
    globalThis.document={pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    const source=makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn,lightOff:()=>rules.stage.hide.lightOff,seconds:()=>rules.player.hideEnter}});
    const s=openSession({sim,nav,map,rules,seed:number,body,source}),n=s.night;
    s.onStep((sounds,events)=>beats.push({step:n.step,t:n.t,pose:pos(),tablet:n.P.tablet,clock:s.clock,
      jobs:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]),out:n.F.nocam,haze:n.F.haze,
      awake:n.C.filter(c=>c.awake).map(c=>c.id),events}));
    for(const stop of stops){
      while(b.steps<stop.body&&!s.over){
        const old=[b.x,b.z];s.step();const at=[b.x,b.z];
        const d=Math.hypot(b.x-old[0],b.z-old[1]);
        assert(body.ok(...at)&&Math.abs(d-(b.steps>atBody(2)&&b.steps<=atBody(37)?4/60:0))<1e-8);
        metres+=d;const door=crossing(map,old,at,rules.hand.body);
        if(door)doors.push({body:b.steps,...door});
        traces.push(pos());
      }
      assert(!s.over);eq(n.step,stop.rule);
      points.push({name:stop.name,pose:pos(),clock:s.clock,room:s.state().player.room});
      for(const [type,v] of stop.events){
        assert(hooks[type]?.length);
        for(const fn of hooks[type])fn(type==='mousemove'?{movementX:v,movementY:0,buttons:0}:
          {code:v,repeat:false,preventDefault(){}});
      }
    }
    eq(doors.map(d=>d.door),['D21','D16','D11']);assert(Math.abs(metres-35)<1e-7);
    const head={game,js,seed:number,stops:digest(stops),callbacks:digest(beats),poses:digest(traces),
      walked:+metres.toFixed(6),doors,first:n.jobTimes[0],jobs:s.state().faults,order:s.state().order};
    return {head,beats,points};
  }finally{delete globalThis.document;delete globalThis.addEventListener;}
}

// Optional prior evidence. Verify the observations, not just a list copied
// from the earlier report. Terminal tick number != callback ordinal.
export function locker(report,raw,clockText){
  const bytes=readFileSync(raw),r=JSON.parse(gunzipSync(bytes)),old=JSON.parse(readFileSync(report));
  eq([old.record,r.complete,old.game,old.script,r.beats.length],[sha(bytes),true,game,js,2880]);
  const late=[],errors=[],triples=[];
  for(let i=0;i<r.beats.length;i++){
    const row=r.beats[i],end=i===2879?'jobs left broken':null;
    eq([row.step,row.t,row.clock],[Math.min(i+1,2879),i/4,clockText(end?720:i/4,720)]);
    if(row.clock!==expected(i,end)){
      assert(i>0&&i%8===0&&!row.tablet);eq(row.clock,expected(i-1));late.push(i/8);
    }
  }
  for(let m=1;m<360;m++){
    const pair=[m*8-1,m*8,m*8+1].map(i=>[i/4,expected(i),r.beats[i].clock]);
    triples.push(pair);
    if(pair.some(([,a,b])=>a!==b))errors.push(m);
  }
  eq([old.minutes.withTablet,old.minutes.late,errors,r.beats.at(-1).clock],[[],late,late,'6:00 AM']);
  eq(r.beats.at(-2).clock,'5:59 AM');eq(expected(2879,'caught'),'5:59 AM');
  eq(expected(2879,'dawn'),'6:00 AM');
  return {sha:sha(bytes),callbacks:r.beats.length,triples:triples.length,probes:triples.length*3,
    hash:digest(triples),late:late.length,first:late[0],adjacent:triples.slice(11,14),last:r.beats.at(-1).clock};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,...args]=process.argv.slice(2),site=checkout(dir),data=await world(site);
  const j=args.indexOf('--locker');
  if(j>=0)console.log('Previous run',JSON.stringify(locker(args[j+1],args[j+2],data.clockText)));
  if(args.includes('--find')){
    // Search by timing, not a favourable result. Player only reached the
    // corridor 35 m from start. No changes to minWalk, pick list or jitter.
    const candidates=[];
    for(let i=1;i<=seed;i++){
      const first=data.sim.openNight(data.rules,null,i).jobTimes[0];
      if(first<=28.5||first>29.75)continue;
      const {jobs}=forecast(data,i).head;candidates.push([i,jobs[0].code,jobs[0].brokeAt]);
      if(jobs[0].code==='J11')break;
    }
    console.log('Timing window:',candidates);eq(candidates.at(-1),[seed,'J11',29.5]);
  }
  const {head,beats,points}=forecast(data);
  console.log('Predicted route',JSON.stringify(head));
  for(const i of edges)console.log('Clock',i,beats[i-1].t,expected(i-1),beats[i-1].clock,points.find(p=>p.name==='tick'+i).pose.slice(7,9));
  eq(head.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt]),[['J11',29.5,-1]]);
  eq(beats.filter(t=>t.out).map(t=>t.step),Array.from({length:12},(_,i)=>119+i));
  eq(beats.filter(t=>t.clock!==expected(t.step-1)).map(t=>t.step),[105]);
  site.clean();
}
